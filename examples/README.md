# Try a local pickup order

Follow the [setup](../README.md#quick-start) and start Express against a **disposable** MySQL database. From the repository root, run:

```sh
node --env-file=.env examples/ordering.mjs
```

The example reads the menu over loopback and prints a request using the first active item's real ID. To insert one synthetic order and verify its receipt, run:

```sh
node --env-file=.env examples/ordering.mjs --submit
```

Each submission creates a separate row. Check the order number against the [database query](../docs/api.md#verify-storage) before retrying an interrupted submission.
