# Deployment

HotelPro is a single-page application. No separate backend is required for demo mode.

## Vercel

1. Push the project to GitHub/GitLab/Bitbucket.
2. On <https://vercel.com>, click **New Project** → Import the repository.
3. Framework Preset: **Vite**.
4. Environment Variables: leave defaults (demo mode works without any).
5. Click **Deploy**.

## Netlify

1. Push the project to Git.
2. On <https://app.netlify.com>, click **Add new site** → **Import an existing project**.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy.

## SPA routing

Both Vercel and Netlify auto-handle SPA routing. If self-hosting, redirect all
requests to `/index.html`.

## Switching to Supabase

Set `VITE_DATA_MODE=supabase` and provide `VITE_SUPABASE_URL` and
`VITE_SUPABASE_ANON_KEY`. See [DATABASE.md](./DATABASE.md).
