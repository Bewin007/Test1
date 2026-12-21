# Dependency update demo

A minimal Node.js app for exercising dependency vulnerability detection and updates.

The initial version intentionally pins a vulnerable lodash release for this exercise. The branch dependency workflow scans the pushed branch, or all repository branches on a weekly schedule, and creates a branch-targeted pull request only when an available update passes the tests and audit.

Failed installs, updates, tests, and audits are reported in the GitHub Actions run summary. Successful update pull requests are left open for manual review and merge.

To allow the workflow to open pull requests, enable **Settings → Actions → General → Workflow permissions → Allow GitHub Actions to create and approve pull requests**.

## Run

```sh
npm ci
npm test
npm start -- red blue red
```
