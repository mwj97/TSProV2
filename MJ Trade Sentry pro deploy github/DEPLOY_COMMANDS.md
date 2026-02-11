# Trade Sentry — Manual Deployment Commands

Use these commands in Claude Code (or terminal) to push Trade Sentry to GitHub.

## Option A: Run the automated script

```bash
cd "Trade Sentry Netlify 2026-02-06"
bash deploy-to-github.sh trade-sentry
```

## Option B: Step-by-step manual commands

### 1. Initialize Git (if needed)

```bash
cd "Trade Sentry Netlify 2026-02-06"
git init
git checkout -b main
```

### 2. Create netlify.toml

```bash
cat > netlify.toml << 'EOF'
[build]
  publish = "."

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    X-XSS-Protection = "1; mode=block"
    Referrer-Policy = "strict-origin-when-cross-origin"

[[headers]]
  for = "/js/*"
  [headers.values]
    Cache-Control = "public, max-age=3600"
EOF
```

### 3. Stage files

```bash
git add index.html js/data/screeningStore.js js/data/workspaceStore.js js/data/jiraIssues.js js/components/screeningModule.js README.md .gitignore netlify.toml
```

### 4. Commit

```bash
git commit -m "feat: Add RPS Screening Module with Kreller/Dow Jones integration

- Party Registry (27 entities, 9 countries, risk scoring)
- Dual-provider screening (Kreller CSL + Dow Jones EDD)
- Compliance Decision Engine (CLEARED/HOLD/BLOCKED/REVIEW_REQUIRED)
- Bidirectional Return Flow (Jira, Teamcenter, Oracle SCM)
- Dashboard Quick Access integration
- Sidebar navigation with 4 new views

DEMO DATA ONLY — Not connected to live screening providers."
```

### 5. Create GitHub repo and push

```bash
gh repo create trade-sentry --private --source=. --remote=origin
git push -u origin main
```

### 6. Connect to Netlify

1. Go to [app.netlify.com](https://app.netlify.com)
2. Click **Add new site** → **Import an existing project**
3. Connect to GitHub and select `trade-sentry`
4. Build settings: leave blank (static site)
5. Publish directory: `.`
6. Click **Deploy site**

## Files included in this deployment

| File | Description |
|------|-------------|
| `index.html` | Main application (16,600+ lines React 18 + Babel + Tailwind) |
| `js/data/screeningStore.js` | RPS data layer (27 parties, 45 screenings, 14 decisions, 21 returns) |
| `js/data/workspaceStore.js` | Workspace/case management data |
| `js/data/jiraIssues.js` | Jira integration mock data |
| `js/components/screeningModule.js` | RPS UI components (5 views: Dashboard, Registry, Decisions, Return Flow, Detail Modal) |
| `README.md` | Project documentation |
| `.gitignore` | Git exclusion rules |
| `netlify.toml` | Netlify deployment config with security headers |
