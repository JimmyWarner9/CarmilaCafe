# Contributing

Focused fixes to menu browsing, pickup orders, accessibility, tests and docs are welcome. Discuss new workflows in an issue first. Online payment, accounts and administrative tools fall outside the current scope.

1. Follow the [local setup](README.md#quick-start). Use synthetic data only.
2. Branch from `master` and keep one behavior change per patch.
3. Add regression coverage under `test/`. Run `npm test` and `npm run build`. The unit tests use Node's test runner and do not require a live database.
4. For API changes, check Express and the matching Vercel handler against an isolated database. Follow the [receipt check](docs/api.md#verify-storage).
5. For UI changes, check keyboard navigation and phone and desktop widths. Include screenshots without personal data.
6. Open a pull request with reproduction steps, test results and any documentation changes.

Follow the [code of conduct](CODE_OF_CONDUCT.md). Never include credentials or real customer details in an issue or pull request.
