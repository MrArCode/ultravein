# UltraVein

Company website of UltraVein and the future training platform: course catalog, registration, online payments, and e-learning.

## Structure

| Directory | Description | Stack |
| --- | --- | --- |
| [`apps/website/client`](apps/website/client/README.md) | Public website, prerendered to static HTML. | Angular 22 |
| `apps/website/server` | API for courses and registrations (planned, not in the repository yet). | ASP.NET Core |

The workflow [`website-pages.yml`](.github/workflows/website-pages.yml) publishes the website to GitHub Pages from `main`.

Rules for contributors and AI agents are defined in [CLAUDE.md](CLAUDE.md) and [AGENTS.md](AGENTS.md).
