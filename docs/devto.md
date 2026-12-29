---
title: How to Build a Premier League Live Scores Dashboard with Sportmicro
description: A practical walkthrough of fixing Tailwind's PostCSS plugin boundary and testing a small, documented live-matches client in a Next.js project.
tags: typescript, api, opensource, football
---

# How to Build a Premier League Live Scores Dashboard with Sportmicro

A live-score interface starts with an API boundary, not a scoreboard component. Before drawing team names or goals, we need to know which endpoint is documented, what the response guarantees, and how the application behaves when the service is unavailable.

This walkthrough follows that sequence in a small Next.js and TypeScript repository. It also covers a common build break when a project uses a newer Tailwind CSS PostCSS integration than its config expects.

## 1. Start from the documented capability

The supplied [Sportmicro football API documentation](https://docs.sportmicro.com/openapi/football.json) lists `GET /matches-live` and describes its results as the same as `/matches`. It does not give a concrete response schema for that route in the reference used here, and it declares no authentication schemes.

Those absences matter. A UI cannot responsibly invent `home_team_name`, `away_team_name`, or score properties when the source documentation has not established them. Nor should a client guess that an API key belongs in a bearer header. The first implementation should therefore be narrow: call only the documented route, check transport success, and validate only what the reference actually guarantees—the top-level response is an array.

The repository's client is intentionally small:

```js
const SPORTMICRO_BASE_URL = 'https://football.sportmicro.com';

async function getLiveMatches(fetchImpl = fetch) {
  const response = await fetchImpl(`${SPORTMICRO_BASE_URL}/matches-live`);
  if (!response.ok) {
    throw new Error(`Sportmicro request failed (${response.status})`);
  }

  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error('Sportmicro returned an unexpected response; expected an array.');
  }
  return data;
}
```

Injecting `fetchImpl` is useful beyond testing. It lets server-side callers choose a transport without coupling the data layer to a UI component. The default remains the standard Fetch API.

## 2. Keep unknown data unknown

It is tempting to make a score card immediately, but a visual assumption becomes a data contract surprisingly quickly. If a documented schema does not tell us which property contains the home score, rendering a guessed value can turn absent information into a convincing false score.

A better sequence is:

1. Read the API documentation for the exact endpoint.
2. Obtain an authorized real response in a development environment.
3. Verify the response's fields and nullability against provider material.
4. Add a runtime parser for those verified fields.
5. Build display components over the parsed application type.

TypeScript protects code that already has a type. It cannot prove an external JSON response matches that type at runtime. Until the response schema is established, the example avoids manufacturing a `Match` interface that claims more than the reference supports.

The API documentation used here declares no security scheme. The repository includes `SPORTMICRO_API_KEY` in `.env.example` because that variable is part of the project setup, but the client deliberately does not attach it as an undocumented header. If an account's access requires credentials, confirm the expected mechanism with Sportmicro and keep it in server-only code. Do not move a private key into a `NEXT_PUBLIC_` variable.

## 3. Make failure behavior part of the client

A useful data client should distinguish HTTP failure from an empty array. These outcomes mean different things: a successful empty response says there are no returned records for that request, while a failed request means the application could not retrieve them.

The client throws a descriptive error for a non-2xx response and a separate error when successful JSON is not an array. The calling UI can use those distinct conditions to show a genuine empty state or an actionable unavailable-data message. It should not silently convert an error into `[]`, because that makes an outage look like no matches.

The current landing page is only a starter shell; it does not initiate requests or claim to show current scores. The data-access function is a building block, not evidence that a finished dashboard or polling workflow exists. That boundary is worth stating plainly in an integration example.

## 4. Test the transport boundary without network access

Unit tests should not require a working API account or depend on whatever matches happen to be live. Here, the injected transport lets Jest control both the response and failure behavior:

```js
const fetchMock = jest.fn().mockResolvedValue({
  ok: true,
  json: async () => [],
});

await expect(getLiveMatches(fetchMock)).resolves.toEqual([]);
expect(fetchMock).toHaveBeenCalledWith(
  'https://football.sportmicro.com/matches-live',
);
```

The companion cases verify a `503` response is surfaced and an object response is rejected rather than mistakenly accepted as the expected array. These tests assert the documented request and the client's own validation without relying on live credentials.

A successful mock is not an integration test. If a project later adds opt-in live checks, those should be separate, clearly labelled, and never required by the default test command.

## 5. Repair Tailwind's PostCSS integration

The build failure in this repository came from using `tailwindcss` directly as a PostCSS plugin. In Tailwind's newer package layout, that plugin moved to `@tailwindcss/postcss`. The fix is at the configuration boundary:

```js
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
};
```

The CSS entry also uses the Tailwind v4 import form:

```css
@import "tailwindcss";
```

When a build reports a PostCSS plugin error, changing page code or disabling styles would hide the cause. First verify the installed Tailwind major version, then match the PostCSS plugin and CSS entry syntax to that version. Run the actual production build again after the configuration change.

## 6. Run the project

With Node.js and npm installed:

```bash
npm install
cp .env.example .env.local
npm run dev
```

To validate locally:

```bash
npm test
npm run build
```

Sportmicro is the data provider used as the reference for the endpoint layer. See [Sportmicro](https://sportmicro.com) and its [football documentation](https://docs.sportmicro.com/openapi/football.json).

## What should come next?

A production dashboard needs more than a successful request. The next responsible steps are to confirm the actual response schema, add runtime validation for verified fields, and compose accessible match rows with loading, empty, and error states. Polling and caching should then follow the endpoint's update guidance rather than an arbitrary timer.

Those features are future work, not behavior implemented by this starter. Keeping the current scope explicit makes the code easier to extend without mistaking a small integration example for a complete live-score product.
