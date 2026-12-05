# 0002. Access by email with a one-time PIN

- Status: accepted
- Date: 2026-12-04

## Context

The first version is for the owner and for readers the owner invites. The site must not open to anyone who has the address. The owner signs in from machines where no personal account and no password manager are at hand.

## Decision

- Cloudflare Access protects all the traffic of the Worker. The login is the one-time PIN: the reader types an email address and receives a code.
- One Access policy lists the exact addresses that may enter. It starts with the address of the owner. A session lasts six hours.
- The Worker checks the signed token of Access on every request, before it serves anything: the signature against the public keys of the team, the audience of this application, and the claims `sub`, `email`, `exp` and `iat`. A request with no valid token gets no file.
- The values the check needs are in `wrangler.jsonc`: `ACCESS_TEAM_URL`, `ACCESS_AUD` and `APP_ORIGIN`. None of them is a secret.

```mermaid
flowchart LR
    R[Reader] --> A{Cloudflare Access:<br/>is there a session?}
    A -- No --> P[Email and one-time PIN]
    P --> A
    A -- Yes --> W{Worker:<br/>is the token valid?}
    W -- No --> X[No file]
    W -- Yes --> S[File from site/]
```

## Reasons

- With the one-time PIN, the reader enters an email address on the login page of Access and gets a code that expires in 10 minutes. Only an address that a policy allows receives one [PROVEN: https://developers.cloudflare.com/cloudflare-one/identity/one-time-pin/, 2026-12-04].
- Access sends its token in the header `Cf-Access-Jwt-Assertion`. The public keys are at `https://<team>.cloudflareaccess.com/cdn-cgi/access/certs`, and the audience tag identifies one application [PROVEN: https://developers.cloudflare.com/cloudflare-one/identity/authorization-cookie/validating-json/, 2026-12-04].
- The check in the Worker keeps the site closed if the Access application is removed or set up wrongly [INFERRED: the Worker then gets requests with no valid token, and it refuses them].
- The sibling site works this way: one-time PIN, a six-hour policy with the exact address of its administrator, and the check in `worker/auth.mjs` with the library `jose` [PROVEN: `docs/ACCOUNTS-VALIDATION.md` and `worker/auth.mjs` of https://github.com/andresdiegolanda/junior-cycle-higher-maths, 2026-12-04].

## Rejected alternatives

- **An open site.** The first version is by invitation. Opening it is a later record.
- **A password in the page.** It would sit in the source, and the source is public.
- **Accounts of its own.** A table of users and their sessions is a system to build and to keep, for one reader.

## Costs

- The repository is public. The login protects the hosted site and not the content: anyone can clone the repository and open the pages.
- A reader needs an address on the policy, and the owner adds each one by hand.
- A session ends after six hours and asks for a new code.
- The site depends on Cloudflare Access.
- The audience tag exists only after the Access application is created. The Worker is deployed first, closed to everyone, and the tag is written in the configuration after that.

## What would reverse it

The course is opened to everyone, or the corporate network stops showing the login page of Access.
