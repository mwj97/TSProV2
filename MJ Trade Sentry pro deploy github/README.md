# Trade Sentry — ITAR License Management Dashboard

A demo-ready React 18 single-file application for ITAR license management with a defense-tech UI aesthetic.

**⚠️ DEMO ONLY — MOCK DATA — NOT FOR OPERATIONAL USE**

## Features

- **Dashboard**: Overview of license portfolio, expiring licenses, utilization metrics
- **Workspace** (NEW): Trade Practitioner intake queue with Jira integration
  - Intake Queue: View all incoming ITAR authorization requests from Jira
  - Case Detail: Normalized case view with completeness scoring
  - Draft Builder: Generate DSP-5 or Agreement drafts with field provenance
  - Tasks: Track missing information requests by owner function
  - Audit Trail: Full history of case actions
  - Export: Download JSON and submission manifests
- **License Management**: Track DSP-5, DSP-73, TAA, and MLA licenses
- **Export Tracking**: Monitor physical exports, tech data transfers, and defense services
- **Geography View**: Interactive choropleth world map showing export activity by country
- **Proviso Management**: Track license conditions with risk levels and acknowledgements
- **Part 130 Compliance**: Political contribution and sales agent disclosures
- **Records & Audits**: Audit trail with filtering and export capabilities

## Demo Walkthrough: Workspace Module

1. Click **Workspace** in the sidebar
2. Review the intake queue (10 mock Jira issues)
3. Click any case row to open Case Detail
4. Explore tabs: Overview → Intake → Draft Builder → Tasks → Audit
5. Click **Generate Draft** → choose DSP-5 or Agreement
6. Fill in fields, toggle checklist items
7. Click **Export JSON** or **Export Manifest** to download files
8. Click **Request Missing Info** to create tasks and audit events

## Getting Started

### Option 1: Netlify Deployment (Recommended)
1. Drag and drop this folder onto [app.netlify.com/drop](https://app.netlify.com/drop)
2. Get an instant live URL

### Option 2: Local Development
1. Start a local server in this directory:
   ```bash
   npx serve .
   # or
   python3 -m http.server 8080
   ```
2. Open `http://localhost:8080` in Chrome

### Option 3: Direct Open
Open `index.html` directly in Chrome (some features may be limited due to CORS)

The application loads React 18, Tailwind CSS, and Babel from CDN.

## Theme System

### Light/Dark Mode

The dashboard supports three theme modes:
- **Light**: Clean, bright interface with cool white backgrounds
- **Dark**: Deep charcoal/blue-black for reduced eye strain
- **System**: Automatically follows your OS preference

The theme toggle is located in the top-right corner of the dashboard. Your preference is persisted in localStorage.

### Adjusting Theme Colors

Theme colors are defined as CSS variables in the `<style>` block:

```css
:root {
  /* Light mode variables */
  --background: 248 250 252;
  --foreground: 15 23 42;
  --card: 255 255 255;
  --primary: 30 41 59;
  --accent: 14 165 233;
  /* ... */
}

.dark {
  /* Dark mode variables */
  --background: 21 23 27;
  --foreground: 241 245 249;
  --card: 30 33 39;
  /* ... */
}
```

Colors use RGB triplets (not hex) for compatibility with Tailwind's opacity modifiers.

### Typography

The dashboard uses a Helvetica Now font stack with system fallbacks:

```css
font-family: "Helvetica Now Display", "Helvetica Now Text",
             "Helvetica Neue", Helvetica, Arial,
             system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
```

Type scale:
- **Page titles**: 26px, tight tracking, semi-bold
- **Section headings**: 17px, slight tracking, semi-bold
- **Body text**: 13px, regular weight
- **Table metadata**: 12px, uppercase tracking

### Customizing Colors

To adjust the color palette:

1. **Primary brand color**: Modify `--primary` in both `:root` and `.dark`
2. **Accent/interactive color**: Modify `--accent` (used for links, focus rings, buttons)
3. **Background tones**: Adjust `--background`, `--card`, and `--muted`
4. **Sidebar**: Modify `--sidebar-bg`, `--sidebar-foreground`, `--sidebar-active`

### Adding New Color Variables

Follow the shadcn/ui pattern:

```css
:root {
  --my-color: R G B;  /* Space-separated RGB values */
}

/* Use in Tailwind classes via utilities defined in <style> */
.bg-my-color { background-color: rgb(var(--my-color)); }
.text-my-color { color: rgb(var(--my-color)); }
```

## Technical Details

- **React 18**: Loaded from unpkg CDN
- **Tailwind CSS**: Loaded from CDN with custom config
- **Babel Standalone**: For JSX transpilation in-browser
- **No build step**: Everything runs directly in the browser

## Demo Notice

This is a demo application with mock data. Not for operational use.

---

Built with the defense-tech design philosophy: sharp, clean, serious, and modern.
