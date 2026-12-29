const { getLiveMatches } = require('./sportmicro-client');

describe('getLiveMatches', () => {
  test('requests the documented live matches endpoint and returns its array', async () => {
    const matches = [{ id: 42, status: { type: 'live' } }];
    const fetchMock = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => matches,
    });

    await expect(getLiveMatches(fetchMock)).resolves.toBe(matches);
    expect(fetchMock).toHaveBeenCalledWith('https://football.sportmicro.com/matches-live');
  });

  test('surfaces an upstream HTTP failure without attempting to parse a body', async () => {
    const fetchMock = jest.fn().mockResolvedValue({ ok: false, status: 503 });

    await expect(getLiveMatches(fetchMock)).rejects.toThrow('Sportmicro request failed (503)');
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  test('rejects a successful response that is not an array', async () => {
    const fetchMock = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ message: 'not an array' }),
    });

    await expect(getLiveMatches(fetchMock)).rejects.toThrow(
      'Sportmicro returned an unexpected response; expected an array.',
    );
  });
});
