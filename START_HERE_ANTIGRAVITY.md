# Start here — Ameena Travels Antigravity migration

This ZIP is the **project intelligence and migration overlay**, NOT a runnable Lovable source export. It includes the original project materials, reference images, prototype, latest state, rules, stage prompts and read-only checker. It does not contain Lovable production code or original source image bytes. You need the actual draft export as a separate ZIP.

1. Open the existing Lovable draft: https://lovable.dev/projects/ba50115e-812b-48a6-bcec-22c33c4ccefc?thread=thr_y907r12x3dm0 . Look for Code > Download codebase. UI/export capability can differ by plan/version; draft-specific export is not confirmed. Do not accept, merge or publish to obtain it. A main-branch export is NOT the B2 draft. If only main ZIP exists, keep it private and ask ChatGPT to help transfer exact draft changes; it may contain original rates. Avoid third-party download extensions.
2. Windows: create `C:\WebProjects\AmeenaTravels` (or any private folder). Save original ZIPs in a separate private backup folder outside the agent workspace. Extract source ZIP to working directory. Open the folder containing package.json and src (not its parent or a nested ZIP). Copy the contents of THIS handoff folder into that same root: `.agents`, `project-brief`, `migration-tools`, `START_HERE_ANTIGRAVITY.md`. Do not overwrite original AGENTS.md or DESIGN.md. If `.agents/rules/ameena-project.md` exists, inspect and reconcile instead of replacing silently. Keep docs/reference pictures outside public/src. Disable automatic Git push and any Lovable-linked remote; never push original rate-bearing history to public repository. Do not include `.env`, private prices, credentials or customer data in agent workspace.
3. Install Google Antigravity from https://antigravity.google/ and sign in. Open/Add Project > local folder (or IDE File > Open Folder). Pick the root with package.json. Use local development, not a connected production repo. Settings > Permissions: Request Review; sandbox on where supported, outside workspace ask/deny, plan review Always Ask if available; browser localhost only, no Turbo/auto deploy/credit overages. Choose a strong available Gemini model for planning/code, not a hard-coded model name; quotas vary. Verify the workspace rule is loaded under Customizations/Rules or explicitly ask agent to read it. No extra skills/repositories. Do not change global rules; identify conflicts and scope safely.
4. Install supported Node.js LTS and Git if absent; install Bun from https://bun.sh/ if required by bun.lock (verify official installation steps). Open terminal in project root; run `node --version`, `bun --version`, `git --version`, `node migration-tools/check-export.mjs`. If wrong version, do not proceed. The checker compares 9 actual files against B2; it cannot prove security or all source integrity. Optional local-only `git init` if no existing .git; inspect .gitignore and stage only sanitized files. Never create a commit containing original rates. No remote/push. If a cloned folder has a Lovable-connected remote, use an isolated copy with no remote, not that branch.
5. Open project-brief/PROMPTS.md and send Prompt 0. Let agent install dependencies using existing lockfile (`bun install --frozen-lockfile` if appropriate), test, run `bun run dev`, use actual terminal URL. Do not assume port. Asset descriptors and Lovable Vite helper are migration risks; agent must resolve before redesign. Browser preview only on localhost until price checks pass. No real messages.
6. Review A0 output. If baseline works, send Prompt 1, then 2, 3, 4 separately after each acceptance. Each stage captures evidence, updates DEVELOPMENT_LOG.md and makes changes reviewable in Git. If context runs out, open fresh conversation and use Resume prompt. No need to upload every file into each chat; workspace paths are read directly. No publish at end of QA; explicit owner release approval required.

## Folder after copying
```
AmeenaTravels/  (actual project root)
  package.json, bun.lock, vite.config.ts, tsconfig.json
  AGENTS.md, DESIGN.md                 # existing source, preserve
  src/                                 # existing source
  public/                              # existing production assets
  .agents/rules/ameena-project.md      # new project-specific rule
  project-brief/                       # new design/docs/reference evidence
    CURRENT_STATE.md
    DESIGN.md, IMPLEMENTATION.md, WEBSITE_COPY.md
    EXECUTION_SEQUENCE.md, PROMPTS.md, DEVELOPMENT_LOG.md
    ASSET_MANIFEST.csv, FLEET_PRESERVATION.csv
    references/, visuals/
  migration-tools/check-export.mjs
  START_HERE_ANTIGRAVITY.md
```

## Official references
- Antigravity rules: https://antigravity.google/docs/rules/
- Guardrails: https://antigravity.google/docs/learn/verification-and-guardrails/
- Settings: https://antigravity.google/docs/settings/
- Getting started: https://antigravity.google/docs/get-started

Local code, asset availability, browser tests and deploy behavior remain unverified until actual source export is opened. No claim of award-winning or guaranteed conversion. See CURRENT_STATE for exact migration checkpoint.
