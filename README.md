# freeupai.online — Free AI Workflows Hub

## 🚀 Quick Start (Local)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Pages
| Route | Description |
|-------|-------------|
| `/` | Homepage |
| `/workflows` | All workflows listing |
| `/workflows/[slug]` | Individual workflow page |
| `/admin` | Admin panel |

## 🌐 Deploy to Vercel

### Option A — Vercel CLI
```bash
npm i -g vercel
vercel login
vercel --prod
```

### Option B — GitHub + Vercel Dashboard
1. Push to GitHub: `git init && git add . && git commit -m "init" && git push`
2. Go to [vercel.com](https://vercel.com) → New Project → Import from GitHub
3. Click Deploy
4. Add custom domain `freeupai.online` in Vercel dashboard → Settings → Domains

## 📝 Adding New Workflows
Go to `/admin` → Sign in → Workflows → "Add New Prompt"
- Fill in title, niche, description, steps, prompt
- Upload thumbnail (drag & drop)
- Click Publish → goes live instantly

## ⚠️ Production Note
This uses in-memory storage. For persistent data across deployments, connect a database (Vercel Postgres, Supabase, PlanetScale). The API route at `/api/data` is where you'd replace the in-memory store with DB calls.
