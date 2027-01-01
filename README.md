# Camilla Cafe

A campus café menu and pickup ordering site for students, staff and visitors at Politeknik Ungku Omar. Choose food and drinks, review quantities and totals, then send your order before heading to the counter.

[Visit Camilla Cafe](https://carmila-cafe.vercel.app/) · [Try a local order](examples/README.md) · [API reference](docs/api.md)

![Camilla Cafe homepage with the campus café introduction and menu navigation](docs/images/homepage.png)

## Pay at the counter

No account or online payment is required. Enter your name and contact details at checkout. Keep the order number and pay at the café when you collect your order. If confirmation is interrupted, check with the café before trying again. The site has no admin dashboard.

## Quick start

Use Node.js 24, npm and a fresh local MySQL instance. The React frontend runs through Vite. Express handles local API calls. The [Vercel handlers](api/) serve the same routes in the serverless layout.

```sh
git clone https://github.com/JimmyWarner9/CarmilaCafe.git
cd CarmilaCafe
npm ci
cp .env.example .env
mysql -u root -p
```

In the MySQL client, run these commands once from the repository root. Replace the sample password before running the account statement.

```sql
SOURCE database/schema.sql
SOURCE database/seed.sql
CREATE USER 'camilla_app'@'127.0.0.1' IDENTIFIED BY 'replace-with-a-local-password';
GRANT SELECT ON camilla_cafe.menu_items TO 'camilla_app'@'127.0.0.1';
GRANT INSERT ON camilla_cafe.orders TO 'camilla_app'@'127.0.0.1';
EXIT
```

Set `DB_PASSWORD` in `.env` to the password you chose. Check [configuration](docs/configuration.md) if your host or ports differ. In separate terminals at the repository root run:

```sh
npm run dev:server
```

```sh
npm run dev
```

Open the URL Vite prints. The menu should load from MySQL. Check the [health endpoint](http://127.0.0.1:4000/api/health) or use the [troubleshooting guide](docs/troubleshooting.md) if it does not.

## Try it

```sh
node --env-file=.env examples/ordering.mjs
npm test
npm run build
```

The [example](examples/) previews a cart without submitting it. See [App.jsx](src/App.jsx) for cart composition and [the API client](src/services/api.js) for menu and receipt handling.

## Documentation

- [Configuration](docs/configuration.md) covers ports, environment variables and deployment.
- [API](docs/api.md) describes payloads, errors and storage checks.
- [Project brief](project-brief.md) defines the audience and scope.
- [Architecture](architecture.md) records the original design. See the API guide for the current runtime paths.
- [Design](design.md) describes the visual direction.
- [Build blueprint](build-blueprint.md) lays out the implementation sequence.
- [Build status](build-status.md) separates current verification from the historical checkpoint.

### Implementation log

The [work cards](work-cards/) record the intended scope of each build step.

| Card | Purpose |
| --- | --- |
| [00](work-cards/00-setup-gate.md) | Check the workspace and prerequisites. |
| [01](work-cards/01-project-skeleton.md) | Start the React and Vite project. |
| [02](work-cards/02-database-backend-foundation.md) | Create the schema, seed data and health check. |
| [03](work-cards/03-menu-api.md) | Read active menu items. |
| [04](work-cards/04-frontend-shell-content.md) | Build navigation and café information sections. |
| [05](work-cards/05-menu-ui.md) | Show menu categories and loading states. |
| [06](work-cards/06-cart-checkout-ui.md) | Review quantities and customer details. |
| [07](work-cards/07-order-api-submission.md) | Validate and persist orders. |
| [08](work-cards/08-mobile-accessibility-proof.md) | Check mobile layouts and keyboard access. |

## Contributing and license

Read [CONTRIBUTING.md](CONTRIBUTING.md) before proposing a change. Run `npm test` and `npm run build` locally. See the [changelog](CHANGELOG.md) and [MIT license](LICENSE).

Ready to explore? [Browse the live menu](https://carmila-cafe.vercel.app/) or [run the example locally](examples/README.md).
