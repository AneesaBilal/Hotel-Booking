# Customization

## Brand

- Logo & name: `src/components/layout/Header.tsx`
- Favicon: replace `public/favicon.svg`
- Colors: `tailwind.config.js` → `theme.extend.colors.brand`

## Demo data

- Seed data: `src/data/seed.ts`
- Hotels, rooms, destinations, reviews, users — all editable there.

## Currency & i18n

- Currencies: `src/config/currencies.ts`
- Languages: `src/locales/*.json`

## Taxes & fees

- `src/config/pricing.ts`

## Images

Hotel and room images use reliable Unsplash URLs. Replace with your own by
editing `src/data/seed.ts`.
