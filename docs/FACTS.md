# Verified facts (the only source for site copy)

Name: Udayan Mishra. Software Engineer at Closer Venture Pvt Ltd, full-time, since Dec 2026. Delhi, India.
Email: udayanmishra354@gmail.com | GitHub: https://github.com/Udman06 | LinkedIn: https://www.linkedin.com/in/udayan-mishra
Education: B.Tech Computer Science, Manipal University Jaipur, Sep 2022 to Jul 2026.
Honest Digital: Frontend Developer Intern, May 2025 to Jun 2026. 10+ live products across 6 client engagements, shared component library.
Reelax (Bridgeness Technologies): Frontend Developer Intern, 15 Jun 2026 to 15 Oct 2026. Six production repositories, 220+ commits, 30+ merged PRs.
Reelax: promoted to full-time Junior Software Engineer after the internship (Oct 2026). Left Nov 2026. 400+ non-merge commits across the six repositories, Jun to Nov 2026 (local git history, all branches).
Closer Venture Pvt Ltd: full-time Software Engineer since Dec 2026. Current role. Months only, no exact start date on the site.

Closer Ad Library: SOFTWARE ENGINEER on an existing codebase (started by a teammate; never claim "built from setup" or "sole engineer"). Finds where a creator's video is running as an ad and counts the usage-rights days left. Next.js 16, React 18, TypeScript, Tailwind CSS 3, Firebase Auth, Firestore, Google Cloud Storage and Cloud Run. The video-matching service already existed and is not mine.
  Numbers: 40 non-merge commits on the development branch, 10 to 17 Dec 2026. 17 shared UI components. 6 test files added. The work is on development, not yet on main: say "built", never "shipped to production".
  Built: rights counter (stores each ad's live stretches, counts distinct IST days across all ads, pausing stops the clock; a missed relaunch can overcount but never undercount; ads saved earlier fall back to Meta's start and end dates); live ad check with progress when a video has no saved match; server-side auto-tracking of confirmed matches; tracked videos list and detail pages with search, filters and sort; ad code checker; shared UI library; allowlisted Google sign-in.
  Rights clock example (from the rights tests, not client data): 30-day licence, live days 1 to 10, paused 11 to 30, live 31 to 36. Calendar count 36 used, 6 over. Live count 16 used, 14 left.

Reelax Admin v3: SOLE engineer. React 19, TanStack Start/Router/Query, Tailwind CSS 4, shadcn/ui. ~17,000 lines of TypeScript. 7 Vitest files, 1 Playwright spec. Modules built: auth with roles, dashboard, influencer discovery, organisations, payouts, KYC views. Completed and delivered (Nov 2026).
Spotlyt Marketing: PRIMARY frontend engineer, ~83% of current TypeScript, 48 commits. Lighthouse Performance 95+. Deployment pipeline and API proxy set up by teammates.
Reelax Ads Web: MAJOR CONTRIBUTOR. My Creators CRM (21+ commits, 13 modules, 9 endpoints, ~4,000-line helper module ~91% mine). Advanced analytics refactor (20 commits).
Spotlyt customer app (43 commits) and Spotlyt Delivery (18 commits): CONTRIBUTOR.
Reelax Brand v2: MAJOR CONTRIBUTOR, Oct to Nov 2026. 218 of 489 non-merge commits on the development and production branches (counted Dec 2026). Next.js 16, React 19, TypeScript, Tailwind CSS 4, Zod 4, TanStack Table, Recharts, Radix, Vitest.
  Built: Competitor Analysis and Brand Insight reports (generation-status polling, gated report pages until data is ready, credit-confirmed refresh, market-positioning quadrant charts, influencer-overlap Venn diagrams, PDF download, CSV export across every page, 1-year lookback and Always On period picker); Collections (list CRUD, sharing, bulk select and delete, batch add-influencer rules); auth (email OTP login, sign-up, invite links, contact us); role-based access on the v2 permissions API (session carries role, routes and navigation gated, server actions enforce permissions); header search and discovery fixes; design-system pieces (glass tokens, SidePanel, DateRangeField). Later (Nov 2026): public share links with feedback for collections, Manage Organisation settings, one shared credit confirmation for every charge, choosing the sending account per channel in outreach, template validation shared by form and server. Earlier: WhatsApp Embedded Signup (161-line module), Gmail OAuth, DTO mapping with tests, HTTPS local dev.

Personal projects: Content Broadcasting System (Next.js 16, React 19, Prisma, NextAuth, TanStack React Query, Cloudinary, shadcn/ui, Vercel). Teachers upload content with start and end times, a principal approves it, and a public live page per teacher shows what is in its window. Repo https://github.com/Udman06/Content-Broadcasting-System, live https://content-broadcasting-system-mu.vercel.app. Built May 2026; the live page still uses mock data.
AI-Powered Study Partner: AI-assisted note generation, PDF content processing, chatbot Q&A and student progress tracking. No public repo or demo. Stock Price Prediction (Python, TensorFlow, LSTM, Flask, AWS). Phishing Email Detection (Random Forest, TF-IDF, Flask). AI-Powered Study Partner (PHP, Python, Matplotlib, HTML/CSS/JS).
Learning: backend with Node.js, Express and MongoDB; a small notes API.

Public links: Spotlyt https://spotlyt.in, Reelax https://getreelax.com. Admin v3, Delivery and Brand v2 are behind login: no links.

Ownership: "sole engineer" and "built from setup" apply to Admin v3 only. Closer: no internal details, URLs, vendors, brand names or screenshots in public copy. Never invent metrics, quotes, dates, links or personal details.

## Site-only TODOs

- Production SITE_URL: `https://udayanportfolio.vercel.app` (update when a custom domain is added)
- Resume PDF at `public/Udayan_Mishra_Resume.pdf` (Oct 2026 version, predates the promotion and Closer; replace with an updated one before deploying)
- ADR calendar dates in `src/content/decisions/` (not in verified facts above)
- Personal interests sentence for about section (optional)
- Backend learning: no calendar date verified (listed in FACTS only, mentioned on home about)
