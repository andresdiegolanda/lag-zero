// The check of the Access token (record 0002).
// Cloudflare Access puts a signed token in the header Cf-Access-Jwt-Assertion of every request it lets through.
// A Worker that serves static assets does not receive the identity already checked, so it reads the header and checks it here.
import { createRemoteJWKSet, jwtVerify } from "jose";

const TEAM = /^https:\/\/[a-z0-9-]+\.cloudflareaccess\.com$/;
// The public keys of each team, kept between requests. The library fetches them again when a key changes.
const keySets = new Map();

// True when the three values of wrangler.jsonc are there and the address of the team has its shape.
export function configured(env) {
  return Boolean(env && TEAM.test(env.ACCESS_TEAM_URL || "") && env.ACCESS_AUD && env.APP_ORIGIN);
}

// True when the request carries a token that Access signed for this application and for a person.
export async function signedIn(request, env) {
  const token = request.headers.get("Cf-Access-Jwt-Assertion");
  if (!token) return false;
  const team = env.ACCESS_TEAM_URL;
  try {
    if (!keySets.has(team)) keySets.set(team, createRemoteJWKSet(new URL(team + "/cdn-cgi/access/certs")));
    const { payload } = await jwtVerify(token, keySets.get(team), {
      issuer: team,
      audience: env.ACCESS_AUD,
      algorithms: ["RS256"],
      requiredClaims: ["sub", "email", "exp", "iat"],
      clockTolerance: 5,
    });
    // "app" is the token of one application. The token of a service has an empty sub and no email.
    return payload.type === "app" && typeof payload.sub === "string" && payload.sub !== "" && typeof payload.email === "string" && payload.email !== "";
  } catch {
    return false;
  }
}
