// The tests of the Worker (record 0005, step 3). Run by tools/verify.py, with node --test.
// The keys are made here and the address of the keys of the team is answered here: no test goes to the network.
import test from "node:test";
import assert from "node:assert/strict";
import { generateKeyPair, exportJWK, SignJWT } from "jose";
import worker, { handle } from "../../worker/index.mjs";

const TEAM = "https://test-team.cloudflareaccess.com";
const AUDIENCE = "a1".repeat(32);
const ORIGIN = "https://lag-zero.test-account.workers.dev";
const PAGE = "<!DOCTYPE html><title>Lag Zero</title>";

const team = await generateKeyPair("RS256");
const stranger = await generateKeyPair("RS256");
const published = { ...(await exportJWK(team.publicKey)), kid: "key-of-the-team", alg: "RS256", use: "sig" };

// The one address the Worker may ask for: the public keys of the team.
const asked = [];
globalThis.fetch = async address => {
  asked.push(String(address));
  if (String(address) !== TEAM + "/cdn-cgi/access/certs") throw new Error("The Worker asked for " + address);
  return new Response(JSON.stringify({ keys: [published] }), { headers: { "Content-Type": "application/json" } });
};

// A token as Access signs it for a person, with the changes each test asks for.
function token(changes = {}, key = team.privateKey) {
  const { iss = TEAM, aud = [AUDIENCE], exp = "1h", ...claims } = { type: "app", email: "reader@example.test", sub: "reader-1", ...changes };
  for (const name of Object.keys(claims)) if (claims[name] === undefined) delete claims[name];
  return new SignJWT(claims).setProtectedHeader({ alg: "RS256", kid: "key-of-the-team" }).setIssuer(iss).setAudience(aud).setIssuedAt().setExpirationTime(exp).sign(key);
}

// One request to the Worker. It answers with the response and with how many times a file was asked for.
async function ask({ jwt, path = "/", method = "GET", origin = ORIGIN, env = {} } = {}) {
  let files = 0;
  const all = {
    ACCESS_TEAM_URL: TEAM, ACCESS_AUD: AUDIENCE, APP_ORIGIN: ORIGIN,
    ASSETS: { fetch: async request => { files += 1; return new URL(request.url).pathname === "/" ? new Response(method === "HEAD" ? null : PAGE, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=0, must-revalidate" } }) : new Response(null, { status: 404 }); } },
    ...env,
  };
  const response = await handle(new Request(origin + path, { method, headers: jwt ? { "Cf-Access-Jwt-Assertion": jwt } : {} }), all);
  return { response, files: () => files };
}

async function refused(asking, status) {
  const { response, files } = await ask(asking);
  assert.equal(response.status, status);
  assert.equal(files(), 0, "no file was asked for");
  assert.ok(!(await response.text()).includes("Lag Zero</title>"), "no page in the answer");
  assert.equal(response.headers.get("Cache-Control"), "no-store");
}

test("a request with a valid token gets the page", async () => {
  const { response, files } = await ask({ jwt: await token() });
  assert.equal(response.status, 200);
  assert.equal(await response.text(), PAGE);
  assert.equal(files(), 1);
  assert.equal(response.headers.get("Content-Type"), "text/html; charset=utf-8");
  assert.equal(response.headers.get("Cache-Control"), "private, no-store");
  assert.equal(response.headers.get("X-Content-Type-Options"), "nosniff");
  assert.match(response.headers.get("Content-Security-Policy"), /frame-ancestors 'none'/);
});

test("the keys come from the address of the team, and from nowhere else", () => {
  assert.ok(asked.length >= 1);
  assert.deepEqual([...new Set(asked)], [TEAM + "/cdn-cgi/access/certs"]);
});

test("a request with no token gets no file", () => refused({}, 403));

test("a token signed by another key gets no file", async () => refused({ jwt: await token({}, stranger.privateKey) }, 403));

test("a token for another audience gets no file", async () => refused({ jwt: await token({ aud: ["b2".repeat(32)] }) }, 403));

test("a token of another team gets no file", async () => refused({ jwt: await token({ iss: "https://other-team.cloudflareaccess.com" }) }, 403));

test("a token that expired gets no file", async () => refused({ jwt: await token({ exp: Math.floor(Date.now() / 1000) - 600 }) }, 403));

test("a token of the whole organization, and not of this application, gets no file", async () => refused({ jwt: await token({ type: "org" }) }, 403));

test("the token of a service, with no person behind, gets no file", async () => refused({ jwt: await token({ sub: "", email: undefined, common_name: "a-service.access" }) }, 403));

test("a token with an empty subject gets no file", async () => refused({ jwt: await token({ sub: "" }) }, 403));

test("a token with no email gets no file", async () => refused({ jwt: await token({ email: undefined }) }, 403));

test("a text that is not a token gets no file", () => refused({ jwt: "not.a.token" }, 403));

test("without the audience of the application nothing is served, even with a valid token", async () => {
  await refused({ jwt: await token(), env: { ACCESS_AUD: "" } }, 503);
  await refused({ jwt: await token(), env: { ACCESS_TEAM_URL: "https://example.test" } }, 503);
  await refused({ jwt: await token(), env: { APP_ORIGIN: "" } }, 503);
});

test("another origin gets no file, even with a valid token", async () => refused({ jwt: await token(), origin: "https://preview-lag-zero.test-account.workers.dev" }, 404));

test("a request that is not a read gets no file, even with a valid token", async () => {
  const jwt = await token();
  for (const method of ["POST", "PUT", "DELETE"]) await refused({ jwt, method }, 405);
  const { response } = await ask({ jwt, method: "POST" });
  assert.equal(response.headers.get("Allow"), "GET, HEAD");
});

test("HEAD with a valid token asks for the file", async () => {
  const { response, files } = await ask({ jwt: await token(), method: "HEAD" });
  assert.equal(response.status, 200);
  assert.equal(files(), 1);
});

test("a path that is not in the site gets the 404 of the assets", async () => {
  const { response, files } = await ask({ jwt: await token(), path: "/no-such-file.js" });
  assert.equal(response.status, 404);
  assert.equal(files(), 1);
  assert.equal(response.headers.get("Cache-Control"), "private, no-store");
});

test("the address of a course folder gets the redirect of the assets, as it is", async () => {
  const ASSETS = { fetch: async () => new Response(null, { status: 307, headers: { Location: "/kafka/" } }) };
  const { response } = await ask({ jwt: await token(), path: "/kafka/index.html", env: { ASSETS } });
  assert.equal(response.status, 307);
  assert.equal(response.headers.get("Location"), "/kafka/");
  assert.equal(response.headers.get("Cache-Control"), "private, no-store");
});

test("the entry of the Worker is the same function the tests call", () => assert.equal(worker.fetch, handle));
