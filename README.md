# Dependency update demo

A minimal Node.js app for exercising dependency vulnerability detection and updates.

The initial version intentionally pins a vulnerable lodash release for this exercise. The update pull request should upgrade the dependency, run the tests, and report the vulnerability-audit result.

## Run

```sh
npm ci
npm test
npm start -- red blue red
```
