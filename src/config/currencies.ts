export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'PKR' | 'AED';
export const CURRENCIES: { code: CurrencyCode; symbol: string; rate: number; label: string }[] = [
  { code: 'USD', symbol: '$',  rate: 1,     label: 'US Dollar' },
  { code: 'EUR', symbol: '€',  rate: 0.92,  label: 'Euro' },
  { code: 'GBP', symbol: '£',  rate: 0.79,  label: 'British Pound' },
  { code: 'PKR', symbol: '₨',  rate: 278,   label: 'Pakistani Rupee' },
  { code: 'AED', symbol: 'د.إ', rate: 3.67,  label: 'UAE Dirham' }
];
