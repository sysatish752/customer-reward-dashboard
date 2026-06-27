describe('fetchTransactions', () => {
  beforeEach(() => {
    jest.resetModules();
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: jest.fn().mockResolvedValue([
        {
          transactionId: 'T001',
          customerId: 'C001',
          customerName: 'Alice Martin',
          purchaseDate: '2026-01-05',
          productPurchased: 'Laptop Stand',
          price: 89.99,
        },
      ]),
    });
  });

  test('caches the first response and avoids repeat fetches', async () => {
    const api = await import('../api/rewardsApi');

    const first = await api.fetchTransactions();
    const second = await api.fetchTransactions();

    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(second).toEqual(first);
  });
});
