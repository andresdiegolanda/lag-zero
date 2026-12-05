# 0001. A static site served by a Cloudflare Worker

- Status: proposed
- Date: 2026-12-04

## Context

The course is a set of static pages: HTML, CSS and JavaScript, with its content in data files. It has no server logic of its own. It has to open from a corporate network that blocks the domain of the course it comes from. An address under `workers.dev` opens there [INFERRED: the owner reports that the sibling site opens from that network at `junior-cycle-higher-maths.andresdiegolanda.workers.dev`]. Every request has to pass a login ([0002](0002-access-by-email-with-a-one-time-pin.md)).

## Decision

- The site is plain HTML, CSS and JavaScript in `site/`, with no framework and no build step for the pages.
- A Cloudflare Worker named `lag-zero` serves it at `https://lag-zero.andresdiegolanda.workers.dev`. Its Wrangler configuration sets `assets.directory` to `./site` and `run_worker_first` to `true`, so the code of the Worker runs before any file is served.
- The Worker is connected to this repository with Workers Builds. A push to `main` builds and deploys. Builds of other branches are turned off.
- Node.js is used only for the Worker and its tests. The pages need nothing installed.

## Reasons

- `run_worker_first` decides whether the Worker runs before the files are looked up. Its default, `false`, serves a matching file without running the Worker [PROVEN: https://developers.cloudflare.com/workers/static-assets/binding/, 2026-12-04]. With `true`, no file leaves without the check of record 0002.
- Workers Builds connects a Worker to a GitHub repository, and a push builds and deploys it. The name of the Worker has to match the `name` of the Wrangler file at the root, or the build fails [PROVEN: https://developers.cloudflare.com/workers/ci-cd/builds/, 2026-12-04].
- The same arrangement already serves a site of the same owner. Its `wrangler.jsonc` sets `main`, `assets.directory`, `run_worker_first: true` and `workers_dev: true` [PROVEN: `wrangler.jsonc` of https://github.com/andresdiegolanda/junior-cycle-higher-maths, 2026-12-04].
- With no build step, what is served is what is in the repository [INFERRED: the pages are files that the Worker serves as they are].

## Rejected alternatives

- **Cloudflare Pages.** It would serve the same files. The sibling site is a Worker and its login check lives in the code of the Worker. Two arrangements for one owner cost more than one.
- **A domain of its own.** The domain of the earlier course is the one that the corporate network blocks.
- **A framework with a build step.** The pages are small and written by hand. A build adds a tool chain, and a place where the served site can differ from the source.

## Costs

- The address belongs to the Cloudflare account, under `workers.dev`.
- Deploying depends on Node.js and Wrangler, with their versions fixed in `package.json`.
- A push to `main` is a deployment. What is pushed has to be checked first.

## What would reverse it

The corporate network starts to block `workers.dev`, or the course needs server logic that static pages cannot give.
