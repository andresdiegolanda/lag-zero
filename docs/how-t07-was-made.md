# How T07 was made: the Worker that closes the site

T07 is the second slice of [the plan](plan-first-version.md). Its contract is [worker-contract.md](worker-contract.md).

## Where the code came from

The check of the token follows the Worker of the other site of the owner, which is deployed and in use [INFERRED: the repository `junior-cycle-higher-maths` of the owner, read on 2026-12-04]. Lag Zero keeps the check and leaves out the rest: it has no accounts, no database and no scheduled work.

## Why the Worker reads the header itself

Cloudflare can hand a Worker the identity already checked, as `ctx.access`. A Worker with static assets does not receive it: it runs behind a router, and the router does not pass it on [PROVEN: https://developers.cloudflare.com/workers/configuration/cloudflare-access/, 2026-12-05]. So the Worker reads the header and checks the signature, as record 0002 decided.

## The audience is empty until T09

The audience is a value of the Access application, and the application does not exist until T09. Until then:

- `ACCESS_AUD` is empty in `wrangler.jsonc`, and the Worker answers 503 to every request, so a deploy made too early serves nothing.
- `tools/deploy-check.mjs` accepts the empty value and says so in its line. Record 0005 asks for the three values with the right shape, so this is an exception to the record, open until T09. T09 writes the audience and takes the exception out of the check. Both are on its list.

## The packages

- `jose` 6.2.19 and `wrangler` 4.171.0 are the versions in `package-lock.json` [PROVEN: `package-lock.json`, 2026-12-05].
- `npm ci --omit=dev` brings `jose` alone, and that is all the one command needs. `npm ci` brings Wrangler too, about 290 MB on the machine of the session. Only a deploy by hand or a local run needs it.
- The compatibility date, `2026-11-04`, is the one of the other site of the owner [INFERRED: its `wrangler.jsonc`, read on 2026-12-04].

## What was checked

- `python tools/verify.py` ends with "All good: 4 steps passed", with 18 tests of the Worker [PROVEN: run with Python 3 and Node.js 22.23.5 on the machine of the session, and with Python 3.14.0 and Node.js 24.11.0 on the machine of the owner, 2026-12-05].
- From a new clone, the one command fails and says that the packages are missing. After `npm ci --omit=dev` it passes [PROVEN: a new clone on the machine of the session, 2026-12-05].
- The tests fail when the Worker is broken. The Worker was broken in eleven ways, one at a time. Eight make a test fail: no check of the audience, of the issuer, of the type, of the empty subject, of the token, of the origin, of the method or of the configuration. The other three are covered twice, so one break alone changes nothing: the email is asked for as a required claim and again in the payload, and the algorithm is fixed in the Worker and again in the key the team publishes [PROVEN: run on the machine of the session, 2026-12-05].
- Wrangler builds the Worker with this configuration: `npx wrangler deploy --dry-run` reads the assets and lists the binding of the assets and the three values [PROVEN: wrangler 4.171.0 on the machine of the session, 2026-12-05].
- In the local runtime, with `npx wrangler dev`, no file goes out directly. With the configuration of the repository, `/` and `/app.js` get 503. With an audience given on the command line, `/`, `/app.js` and `/downloads/ccdak-labs.zip` get 403 with no token, `/` gets 403 with an invented token, and another origin gets 404 [PROVEN: wrangler 4.171.0 with workerd 1.20261201.1 on the machine of the session, 2026-12-05].
- The runner of GitHub has Node.js: the run for the commit `4dff170` passed, and it runs the content checks with Node.js [PROVEN: the runs of the workflow `check` on GitHub, 2026-12-05].

## What was not done

- Nothing was deployed and nothing was touched in Cloudflare. That is T09.
- No request carried a real token of Access. The tests sign their own. The first real one is the sign-in of the owner, in T09.
- The version of Node.js on the runner of GitHub is the one the runner brings. T08 fixes it, with the browser.
