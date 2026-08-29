# Service / Repository API

The UI never touches raw data. It calls the data provider:

\`\`\`ts
import { dataProvider } from '@/lib/dataProvider';

await dataProvider.hotels.search({ city: 'Paris', checkIn, checkOut, guests });
await dataProvider.hotels.getBySlug(slug);
await dataProvider.bookings.create(payload);
await dataProvider.bookings.cancel(id);
await dataProvider.favorites.add(userId, hotelId);
await dataProvider.reviews.create(payload);
\`\`\`

Two implementations:

- `src/providers/demo/` — IndexedDB + seed
- `src/providers/supabase/` — Supabase client (optional)

Switch via `VITE_DATA_MODE`.
