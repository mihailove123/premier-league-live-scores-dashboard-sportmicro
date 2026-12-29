const SPORTMICRO_BASE_URL = 'https://football.sportmicro.com';

/**
 * Fetch live football matches from the documented Sportmicro endpoint.
 * The OpenAPI document declares no authentication scheme, so this client does
 * not invent an Authorization header or expose credentials in browser code.
 */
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

module.exports = { getLiveMatches };
