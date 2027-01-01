# Troubleshooting

- **Menu unavailable or fallback items displayed.** Check `GET /api/health` on the Express port, then `GET /api/menu` on the same port. Confirm the schema and seed ran on the intended local instance.
- **Development API returns HTML or connection refused.** Run both servers from the repository root. Restart them after changing `SERVER_PORT` and use the Vite development URL.
- **Access denied.** Compare the account host and grants with [setup](../README.md#quick-start). Check credentials privately. Avoid running the app as a database administrator.
- **Order rejected.** Refresh the menu, consolidate duplicate items and check quantities and contact fields.
- **Order not confirmed.** Check with the café before retrying. During local development use the [storage check](api.md#verify-storage).
- **Build fails.** Check `node --version`, use Node 24 and run `npm ci` from a clean checkout.
