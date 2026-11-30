# Waqas Ashraf — Portfolio

Next.js 16 + Tailwind CSS 4. Dark, security-tech theme. Fully static, so it's fast and free on Vercel.

## Run locally
```bash
npm install
npm run dev     # http://localhost:3000
```

## Edit content
Everything lives in **`data/site.js`**: name, tagline, projects, services, stack, and links.
Before you deploy, fill in these TODOs:
- `github`: your GitHub profile URL
- Cybenty `live`: the project URL
- `code`: GitHub repo links for any project you can make public
- `resumeUrl`: put `resume.pdf` in `/public` and set this to `"/resume.pdf"`
- `url`: your final Vercel URL (used for link previews)

## Deploy to Vercel (free, ~3 minutes)
1. Create a new GitHub repo (e.g. `portfolio`) and push this folder:
   ```bash
   git init && git add . && git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```
2. Go to **vercel.com/new**, import the repo, and click **Deploy**. No settings needed.
3. To choose the URL: Project → Settings → Domains → set it to
   `waqas-ashraf.vercel.app` (or any free name that's available).
4. Update `url` in `data/site.js` to match, then push again. Vercel redeploys automatically.

Every `git push` after this updates the live site.

## Notes
- The contact form opens the visitor's email app pre-filled (no backend needed).
- A link-preview image is generated automatically, so the link looks good when shared on LinkedIn.
