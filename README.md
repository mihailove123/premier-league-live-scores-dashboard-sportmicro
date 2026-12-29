# Premier League Live Scores Dashboard with Sportmicro API

A small Next.js and TypeScript starting point for exploring football data from [Sportmicro](https://sportmicro.com). It includes a Sportmicro transport module for the documented live-matches resource and a minimal landing page. The current interface is intentionally an integration starter rather than a complete score-rendering product.

## Current scope

- Next.js Pages Router with React, TypeScript, and Tailwind CSS.
- A small data-access function for the documented `GET /matches-live` endpoint.
- Graceful handling of non-2xx HTTP responses and unexpected non-array JSON.
- Offline unit tests with an injected/mock transport.

The supplied OpenAPI reference describes the live matches endpoint but does not define a concrete response schema or security scheme. Consequently, the example does not guess team-name or score property names, claim a live-data experience in the UI, or invent an authentication header. It is not a betting product and does not provide predictions.

## Requirements

- Node.js 20 or newer and npm.
- Access to the Sportmicro football API if making a live request. See [Sportmicro](https://sportmicro.com) and the [football API documentation](https://docs.sportmicro.com/openapi/football.json).

## Install and run

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. The provided landing page is static; the data client is available to server-side application code and is not invoked on page load.

Build and start the production app:

```bash
npm run build
npm start
```

Run the unit tests:

```bash
npm test
```

Tests are deterministic and do not contact Sportmicro.

## Environment configuration

`.env.example` documents the configured key name:

```dotenv
SPORTMICRO_API_KEY=your_api_key_here
```

Never commit a real key. The current OpenAPI document declares no authentication scheme, and the client therefore does not send this variable as a header. Keep any account-specific credential use server-side and only add the authentication mechanism confirmed by Sportmicro; do not expose credentials through `NEXT_PUBLIC_` variables.

## Data access

`src/lib/sportmicro-client.js` exports `getLiveMatches(fetchImpl?)`. It requests only the documented `https://football.sportmicro.com/matches-live` endpoint, checks `response.ok`, and verifies the top-level JSON is an array. The optional transport argument supports isolated tests and custom server-side fetch implementations.

```js
const { getLiveMatches } = require('./src/lib/sportmicro-client');

const matches = await getLiveMatches();
```

The API reference says `/matches-live` has the same results as `/matches`; it does not supply a typed schema for this response in the provided material. Inspect actual documented response data before building a typed score card or relying on specific fields.

## Structure

```text
src/
  lib/
    sportmicro-client.js       # documented endpoint transport and response checks
    sportmicro-client.test.js  # mocked success and failure coverage
  pages/
    _app.tsx                   # shared stylesheet entry
    _document.tsx              # document shell
    index.tsx                  # starter landing page
  styles/globals.css           # Tailwind CSS entry point
jest.config.js                 # Node-based unit test configuration
postcss.config.js              # Tailwind v4 PostCSS plugin
```

## Limitations

- The current page is a starter shell, not a finished responsive score dashboard.
- The source reference does not define a complete live-match response schema or a security scheme.
- The data client currently validates only the top-level array shape and HTTP status; it does not validate each match object or reconcile live events.
- No polling, caching, match search, filtering, or live-event state reconciliation is implemented.
- Live requests are not part of the unit-test suite; test behavior is mocked at the fetch boundary.

## Contributing

Keep endpoint paths and request parameters aligned with the supplied Sportmicro API documentation. Add deterministic tests for API success and failure behavior, and avoid asserting undocumented response fields. Pull requests that add UI data rendering should explain what response fields they rely on.

## License

MIT. See [LICENSE](LICENSE).
