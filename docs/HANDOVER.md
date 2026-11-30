# Metaspaces website — handover guide

This guide is for the Metaspaces team. It explains how the website works and how to make changes
yourself using Claude.

## What you have

| Item | Where |
|---|---|
| Live website | https://metaspaces.in |
| Preview copy (for checking changes) | https://jishnuevolve-create.github.io/metaspacesnew/ |
| Website code | https://github.com/jishnuevolve-create/metaspacesnew |
| Hosting | Hostinger (hPanel → metaspaces.in) |
| Enquiry & estimator leads | Emailed to **seasun.public@gmail.com**, also saved on the server in `public_html/api/storage/leads.csv` |

## How a change goes live

```
You ask Claude for a change
  → Claude edits the code and pushes it to GitHub
  → GitHub builds the website automatically
  → Hostinger publishes it to metaspaces.in (about 3–5 minutes)
```

You never upload files by hand. If something looks wrong, ask Claude to undo the last change.

## One-time setup

### 1. GitHub access
You need a GitHub account with access to the website code. The current owner can either:
- **add you as a collaborator:** repository → **Settings → Collaborators → Add people** (you accept the
  email invite), or
- **transfer the repository to your account:** **Settings → Danger zone → Transfer**. After a transfer,
  reconnect it in hPanel → **Git** (repository `metaspacesnew`, branch `production`, folder `public_html`).

Never share passwords; use these invites instead.

### 2. Claude
You need a Claude plan that includes **Claude Code** (Pro or Max). Then choose one way to work:

**Option A: in the browser (simplest, nothing to install)**
1. Go to **claude.ai/code** and connect your GitHub account when asked.
2. Choose the **metaspacesnew** repository.
3. Describe the change you want (examples below). Claude makes the change and prepares it on GitHub.
4. Follow Claude's instructions to publish it to `main`. If Claude opens a "pull request", open it on
   GitHub and click **Merge**.

**Option B: on your computer (Claude desktop app or terminal)**
1. Install **Git**, **Node.js 22** and the **Claude** desktop app.
2. In Claude Code, ask: *"Clone https://github.com/jishnuevolve-create/metaspacesnew and set it up."*
3. Ask for changes. Claude can show you the site locally before you publish.

Claude reads the `CLAUDE.md` file in the repository automatically. It explains the whole website,
so you don't need to explain how it's built.

## Things you can ask Claude

- "Change our phone number to +91 … everywhere on the website."
- "Add a new project: 3BHK in Whitefield, modular kitchen and wardrobes. Here are the photos." (attach them)
- "Replace the sample estimator prices with these rates: …"
- "The ₹3.99 Lakh offer has ended — remove it."
- "Add this FAQ: …"
- "Add a new testimonial from … : '…'"
- "Change the lead email address to …"
- "Make the homepage hero headline say …"

Always check the change on the preview link or on metaspaces.in after it publishes.

## Important rules (Claude follows these too)

- **Don't rename page addresses** (like `about.html`). Google rankings depend on them.
- **Only real information.** Don't add reviews, ratings, prices or projects that aren't genuine.
- **Estimator prices are samples** until you give Claude your official rates.
- **Leads:** if you stop receiving emails, check Spam first, then ask Claude to "check the lead email
  setup". The saved copy in `public_html/api/storage/leads.csv` (File Manager) is the backup.

## Still to provide

1. Real names and locations for the 9 portfolio projects.
2. Official estimator rates.
3. Whether the ₹3.99 Lakh offer is still running.
4. A legal check of the privacy policy and terms pages.
