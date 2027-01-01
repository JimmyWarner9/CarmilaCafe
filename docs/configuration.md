# Configuration

Copy `.env.example` to `.env` in the repository root. Keep credentials out of source control, screenshots and client-side variables.

| Variable | Local example | Purpose |
| --- | --- | --- |
| DB_HOST | 127.0.0.1 | MySQL host |
| DB_PORT | 3306 | MySQL TCP port |
| DB_USER | camilla_app | Account with menu read and order insert permissions |
| DB_PASSWORD | Choose locally | Account password |
| DB_NAME | camilla_cafe | Schema created and selected by the SQL scripts |
| SERVER_PORT | 4000 | Local Express port and Vite proxy target |

Run both development commands from the root. Express reads `.env` and Vite loads the server port when it starts. Restart both after changing ports. Keep `SERVER_PORT` identical in both shells.

The browser calls relative `/api` URLs. Vite proxies them to Express during development. On Vercel the root `api/` handlers use server-side database variables configured in the hosting environment. Use the repository root as the project root, `npm run build` as the build command and `dist` as output. A static preview alone does not run the serverless handlers.

Use a disposable database for tests. The supplied SQL targets `camilla_cafe` explicitly. Changing only `DB_NAME` will not redirect the SQL scripts.
