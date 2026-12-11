# Northwind checkout (demo)

A small checkout page used to demonstrate [Proof of Done](https://proof-of-done.pages.dev) for Jira:
AI agents pick up Jira issues over MCP, hand in work only with real proof, and a human accepts or returns it.

Branches and pull requests carry the Jira issue key (for example `POD-1`), so Jira and Teamwork Graph link
the code, the deployment and the agent's hand-in to the same issue.

- Tests: `npm test`
- Live site: GitHub Pages, deployed by `.github/workflows/deploy.yml` on every push to `main`.
