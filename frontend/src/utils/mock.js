export const mockData = {
  savedCalculations: [
    {
      id: 1,
      meetings: 6,
      ote: 120000,
      currency: 'USD',
      hoursSaved: '9.0',
      valueWeek: 519,
      valueLoaded: 669,
      savedAt: '2024-01-15'
    },
    {
      id: 2,
      meetings: 4,
      ote: 180000,
      currency: 'GBP',
      hoursSaved: '6.0',
      valueWeek: 415,
      valueLoaded: 535,
      savedAt: '2024-01-14'
    },
    {
      id: 3,
      meetings: 8,
      ote: 200000,
      currency: 'EUR',
      hoursSaved: '12.0',
      valueWeek: 923,
      valueLoaded: 1190,
      savedAt: '2024-01-12'
    }
  ],
  
  // Mock exchange rates (in real app, these would come from an API)
  exchangeRates: {
    USD: 1.0,
    GBP: 0.79,
    EUR: 0.85
  }
};