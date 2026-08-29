# Troubleshooting

- **`npm install` fails**: Use Node 18+ and npm 9+. Delete `node_modules` and retry.
- **Blank page**: Clear browser storage, run `npm run reset-demo`.
- **Routing 404 on refresh**: Configure SPA fallback (Vercel/Netlify do this automatically).
- **IndexedDB errors**: Use a modern browser (Chrome, Firefox, Safari, Edge).
- **Supabase errors**: Verify URL + anon key; check RLS policies.
