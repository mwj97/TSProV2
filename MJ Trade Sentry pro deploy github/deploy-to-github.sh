#!/bin/bash
# ============================================================================
# Trade Sentry — Deploy to GitHub & Configure for Netlify
# ============================================================================
# Usage: bash deploy-to-github.sh [repo-name]
#   repo-name: GitHub repository name (default: trade-sentry)
#
# Prerequisites:
#   - git installed and configured
#   - gh (GitHub CLI) authenticated
#   - Running from the Trade Sentry project root directory
# ============================================================================

set -euo pipefail

REPO_NAME="${1:-trade-sentry}"
BRANCH="main"

# ==================== PREFLIGHT CHECKS ====================

echo "=== Trade Sentry Deployment Script ==="
echo ""

# Check required tools
for tool in git gh; do
  if ! command -v "$tool" &>/dev/null; then
    echo "ERROR: '$tool' is not installed or not in PATH."
    echo "  git: https://git-scm.com/downloads"
    echo "  gh:  https://cli.github.com/"
    exit 1
  fi
done

# Check gh auth
if ! gh auth status &>/dev/null 2>&1; then
  echo "ERROR: GitHub CLI is not authenticated."
  echo "  Run: gh auth login"
  exit 1
fi

# Verify required project files exist
REQUIRED_FILES=("index.html" "js/data/screeningStore.js" "js/components/screeningModule.js" "js/data/workspaceStore.js" "js/data/jiraIssues.js" "README.md")
MISSING=()
for f in "${REQUIRED_FILES[@]}"; do
  if [ ! -f "$f" ]; then
    MISSING+=("$f")
  fi
done

if [ ${#MISSING[@]} -gt 0 ]; then
  echo "ERROR: Missing required files:"
  for m in "${MISSING[@]}"; do
    echo "  - $m"
  done
  echo "  Make sure you are running this from the Trade Sentry project root."
  exit 1
fi

echo "Preflight checks passed."
echo ""

# ==================== GIT INIT ====================

if [ ! -d ".git" ]; then
  echo "Initializing git repository..."
  git init
  git checkout -b "$BRANCH"
else
  echo "Git repository already initialized."
  # Make sure we're on the right branch
  CURRENT_BRANCH=$(git branch --show-current 2>/dev/null || echo "")
  if [ "$CURRENT_BRANCH" != "$BRANCH" ]; then
    echo "  Switching to branch '$BRANCH'..."
    git checkout -B "$BRANCH"
  fi
fi

# ==================== NETLIFY CONFIG ====================

if [ ! -f "netlify.toml" ]; then
  echo "Creating netlify.toml..."
  cat > netlify.toml << 'NETLIFY_EOF'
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
NETLIFY_EOF
else
  echo "netlify.toml already exists, skipping."
fi

# ==================== STAGE AND COMMIT ====================

echo "Staging files..."
git add \
  index.html \
  js/data/screeningStore.js \
  js/data/workspaceStore.js \
  js/data/jiraIssues.js \
  js/components/screeningModule.js \
  README.md \
  .gitignore \
  netlify.toml \
  2>/dev/null || true

# Also stage any other tracked/modified files
git add -u 2>/dev/null || true

# Only commit if there are staged changes
if git diff --cached --quiet 2>/dev/null; then
  echo "No new changes to commit."
else
  echo "Committing changes..."
  git commit -m "feat: Add RPS Screening Module with Kreller/Dow Jones integration

- Party Registry (27 entities, 9 countries, risk scoring)
- Dual-provider screening (Kreller CSL + Dow Jones EDD)
- Compliance Decision Engine (CLEARED/HOLD/BLOCKED/REVIEW_REQUIRED)
- Bidirectional Return Flow (Jira, Teamcenter, Oracle SCM)
- Dashboard Quick Access integration
- Sidebar navigation with 4 new views

DEMO DATA ONLY — Not connected to live screening providers."
fi

# ==================== GITHUB REMOTE ====================

echo ""
echo "Checking GitHub remote..."

# Check if remote 'origin' exists
if git remote get-url origin &>/dev/null 2>&1; then
  EXISTING_REMOTE=$(git remote get-url origin)
  echo "  Remote 'origin' already set to: $EXISTING_REMOTE"
  echo "  Using existing remote."
else
  # Check if the repo already exists on GitHub
  if gh repo view "$REPO_NAME" &>/dev/null 2>&1; then
    echo "  Repository '$REPO_NAME' already exists on GitHub."
    GH_USER=$(gh api user -q .login)
    git remote add origin "https://github.com/${GH_USER}/${REPO_NAME}.git"
  else
    echo "  Creating repository '$REPO_NAME' on GitHub..."
    gh repo create "$REPO_NAME" --private --source=. --remote=origin
  fi
fi

# ==================== PUSH ====================

echo "Pushing to GitHub..."
git push -u origin "$BRANCH" 2>&1 || {
  echo ""
  echo "Push failed. If this is a new repo with existing content, try:"
  echo "  git push -u origin $BRANCH --force"
  echo ""
  echo "If the remote has diverged, pull first:"
  echo "  git pull origin $BRANCH --rebase"
  exit 1
}

echo ""
echo "=== Deployment Complete ==="
echo ""
REPO_URL=$(git remote get-url origin 2>/dev/null || echo "unknown")
echo "Repository: $REPO_URL"
echo ""
echo "Next steps for Netlify:"
echo "  1. Go to https://app.netlify.com"
echo "  2. Click 'Add new site' → 'Import an existing project'"
echo "  3. Connect to GitHub and select '$REPO_NAME'"
echo "  4. Build settings: leave blank (static site)"
echo "  5. Publish directory: ."
echo "  6. Click 'Deploy site'"
echo ""
echo "Done!"
