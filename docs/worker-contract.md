# The Worker: its contract

What `worker/` does, and what the rest of the project may rely on. The reasons are in the records [0001](adr/0001-a-static-site-served-by-a-cloudflare-worker.md) and [0002](adr/0002-access-by-email-with-a-one-time-pin.md).

## What it is

One Cloudflare Worker, `lag-zero`, with the files of `site/` as its static assets. `wrangler.jsonc` sets `run_worker_first` to `true`, so every request runs the Worker and no file goes out directly [PROVEN: https://developers.cloudflare.com/workers/static-assets/binding/, 2026-12-04, and the run in the local runtime in [how-t07-was-made.md](how-t07-was-made.md)].

| File | What it holds |
|---|---|
| `worker/index.mjs` | The entry: the order of the checks, and the headers that go on every file |
| `worker/access.mjs` | The check of the Access token |
| `wrangler.jsonc` | The name of the Worker, its assets and the three values. It carries no comments, because the check of the configuration reads it as JSON |
| `package.json`, `package-lock.json` | The two packages and their exact versions: `jose`, which checks the token, and `wrangler`, which deploys |
| `tests/worker/worker.test.mjs` | The tests |
| `tools/deploy-check.mjs` | The check of the deployment configuration |

## What it answers

The checks run in this order, and the first one that applies ends the request.

| When | Answer |
|---|---|
| One of the three values is missing, or the address of the team does not have its shape | 503, and no file |
| The request is for an origin that is not `APP_ORIGIN` | 404, and no file |
| The request carries no valid token | 403, and no file |
| The method is not GET or HEAD | 405, and no file |
| Otherwise | What the assets answer: the file of `site/`, the redirect to the address of a folder, such as `/kafka/`, or the 404 when the path is not there |

```mermaid
flowchart TD
    R[Request] --> C{Are the three<br/>values there?}
    C -- No --> A503[503]
    C -- Yes --> O{Is it for<br/>APP_ORIGIN?}
    O -- No --> A404[404]
    O -- Yes --> T{Is the token<br/>valid?}
    T -- No --> A403[403]
    T -- Yes --> M{GET or HEAD?}
    M -- No --> A405[405]
    M -- Yes --> F[File of site/]
```

A token is valid when all of this holds:

- it comes in the header `Cf-Access-Jwt-Assertion`, and it is signed with RS256 by a key that the team publishes at `<ACCESS_TEAM_URL>/cdn-cgi/access/certs` [PROVEN: https://developers.cloudflare.com/cloudflare-one/identity/authorization-cookie/validating-json/, 2026-12-04];
- its issuer is `ACCESS_TEAM_URL` and its audience holds `ACCESS_AUD`;
- it has not expired, with five seconds of tolerance;
- it has the claims `sub`, `email`, `exp` and `iat`, its `type` is `app`, and `sub` and `email` are not empty. That leaves out the token of the whole organization, whose type is `org`, and the token of a service, which has an empty `sub` and no `email` [PROVEN: https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/application-token/, 2026-12-05].

Every file goes out with four headers: `Cache-Control: private, no-store`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: same-origin` and a `Content-Security-Policy` that forbids frames, objects and another base address.

## What it does not do

- **It does not decide who may enter.** The list of addresses is the policy of Access, and only there. The Worker checks that the token is one that Access signed for this application and for a person.
- **It stores nothing and writes no log.** `observability` is off in `wrangler.jsonc`. The email of the reader is read from the token and goes nowhere.
- **It shows no sign-in page.** Access shows it before the request reaches the Worker. The 403 of the Worker is seen only if Access is not in front.

## The three values

They are in `wrangler.jsonc`, under `vars`, and none is a secret.

| Value | What it is |
|---|---|
| `APP_ORIGIN` | The one address the Worker answers on: `https://lag-zero.andresdiegolanda.workers.dev` |
| `ACCESS_TEAM_URL` | The address of the Access team of the owner |
| `ACCESS_AUD` | The audience tag of the Access application of the Worker ([deployment.md](deployment.md)). Without it the Worker answers 503 to everything |

## What is checked

The tests, with `node --test`, call the Worker with tokens made in the test, and with the keys of the team answered by the test. No test goes to the network.

- A valid token gets the page, with its headers. HEAD asks for the file too, a path that is not in the site gets the 404 of the assets, and a redirect of the assets goes out as it is.
- No file goes out with no token, with a token signed by another key, for another audience, of another team, expired, of type `org`, of a service, with an empty subject, with no email, or with a text that is not a token.
- No file goes out, even with a valid token, when a value is missing, when the origin is another one, or when the method is not a read.
- The keys are asked from the address of the team, and from nowhere else.

`tools/deploy-check.mjs` fails when `run_worker_first` is not `true`, when the assets are not `./site`, when `preview_urls` is not `false`, when a route or an environment is added, when one of the three values does not have its shape, when `vars` holds anything else, or when a package or the lock file is missing.

What no program checks here: a request with a real token of Access, and the policy of Access. Both are T09.
