# The deployment: what is set in Cloudflare

What exists outside the repository, in the Cloudflare account of the owner, so that a new session does not have to look for it. The reasons are in the records [0001](adr/0001-a-static-site-served-by-a-cloudflare-worker.md) and [0002](adr/0002-access-by-email-with-a-one-time-pin.md). What the Worker does with a request is in [worker-contract.md](worker-contract.md).

## The Worker

| What | Value |
|---|---|
| Name | `lag-zero`, the same as in `wrangler.jsonc` |
| Address | `https://lag-zero.andresdiegolanda.workers.dev` |
| Code that runs | The code of `main`, after each push. Until the first build it is the "Hello World" starter of Cloudflare, put there when the Worker was created on 2026-12-05 |
| Builds | Connected to this repository since 2026-12-05. A push to `main` builds and deploys |

## The build

| What | Value |
|---|---|
| Repository | `andresdiegolanda/lag-zero`, through the GitHub application of Cloudflare, which was given this repository by the owner |
| Production branch | `main` |
| Builds of other branches | Off |
| Build command | `npm ci && python3 tools/verify.py`: the one command runs before every deploy, and a failure stops it |
| Deploy command | `npx wrangler deploy` |
| Root directory | `/` |
| Token | The build token that the other Workers of the account use |

## Access

| What | Value |
|---|---|
| Application | `lag-zero - Cloudflare Workers`, made from the Access tab of the Worker |
| Scope | All traffic: every address of the Worker, production and previews |
| Policy | `Lag Zero readers`, a reusable policy: it allows the exact address of the owner, for six hours |
| Session of the application | Six hours |
| Sign-in page | It offers the code by email, and the sign-in with a Cloudflare account. With either, the policy decides who enters |
| Audience tag | The value of `ACCESS_AUD` in `wrangler.jsonc` |
| Team | `young-wood-9dd6.cloudflareaccess.com`, the value of `ACCESS_TEAM_URL` |

```mermaid
flowchart LR
    R[Reader] --> A{Access:<br/>is the address<br/>on the policy?}
    A -- No --> X[No entry]
    A -- "Yes, with a code" --> W[Worker lag-zero]
    W --> S[Files of site/]
    G[Push to main] -. "build, from T09 on" .-> W
```

## What was seen

- The Access tab of the Worker shows the scope, the policy and the audience tag of the table [PROVEN: the Cloudflare dashboard of the owner, 2026-12-05].
- A request with no session to `/`, to `/app.js` and to `/downloads/ccdak-labs.zip` is answered with a 302 to the sign-in page of the team, so Access is in front of every path [PROVEN: `curl` from the machine of the owner, 2026-12-05].
- The sign-in page names the application and offers the code by email [PROVEN: the page, opened without signing in, 2026-12-05].
- The settings of the build are the ones of the table [PROVEN: the Builds settings of the Worker in the dashboard, 2026-12-05].
- A push to `main` builds and deploys. The first build, for the commit `538e633`, ran the one command with Node.js 24.22.1, ended with "All good: 4 steps passed" and deployed with Wrangler 4.171.0, which uploaded the 20 files of `site/` [PROVEN: the log of the build `09a121d8` in the dashboard, 2026-12-05].
- After that deploy, a request with no session to `/`, `/app.js`, `/data/meta.js` and the laboratory kit still gets the 302 to the sign-in page [PROVEN: `curl` from the machine of the owner, 2026-12-05].

## What is left of T09

- **The sign-in.** The owner signs in with a code and sees the course, and an address that is not on the policy gets no code. Until then, no request with a real token of Access has reached the Worker.

## How a reader is added

The address is added to the policy `Lag Zero readers`, in the dashboard, under Zero Trust, Access controls, Policies. Nothing changes in the repository [INFERRED: the policy is the only list of addresses, as record 0002 decided].
