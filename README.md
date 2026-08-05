# dear diary 🌙

A calm, cozy diary app — write daily reflections on a lined "paper" page,
pick a mood, and watch the ambient glow and fireflies shift color to match.
Entries are saved locally in your browser (no backend, no sign-up).

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL it prints (usually http://localhost:5173).

## Deploy to Vercel

**Option A — Vercel CLI (fastest)**
```bash
npm install -g vercel
vercel
```
Follow the prompts (accept the defaults — Vercel auto-detects Vite).
Run `vercel --prod` when you're ready to ship the production URL.

**Option B — GitHub + Vercel dashboard**
1. Push this folder to a new GitHub repo.
2. Go to https://vercel.com/new and import that repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output
   directory: `dist`. Leave everything else default.
4. Click **Deploy**.

That's it — no environment variables or backend needed, since entries
live in `localStorage` on whatever device/browser you're using.

## Notes

- Entries are per-browser (not synced across devices). If you clear
  browser data, entries are gone — there's no cloud backup here by design.
- Built with React + Vite, no UI framework, hand-rolled CSS.
