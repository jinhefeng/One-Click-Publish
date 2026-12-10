# One-Click Publish — Agent Instructions

This file records the durable project requirements that apply to future development work. Read it before changing the plugin, its settings UI, documentation, or repository metadata.

## Product identity

- Product name: `One-Click Publish`.
- Author: `Jin Hefeng`.
- Obsidian plugin ID: `one-click-publish`.
- Keep the plugin ID and the Vault folder name `.obsidian/plugins/one-click-publish/` stable for compatibility with current installations. Existing Cloudflare resources and the legacy `share-publisher` installation are not deleted automatically.
- The source of truth for the plugin version is `plugin/src/manifest-source.json`. Bump it for every user-visible plugin change, including settings UI, diagnostics, behavior, and packaging changes.
- Versioning feedback is mandatory: announce the new plugin version in the working-session commentary when starting a plugin update and repeat it in the final response. Never report a plugin update as complete without stating the version.
- GitHub repository: [jinhefeng/One-Click-Publish](https://github.com/jinhefeng/One-Click-Publish).
- Git remote: `origin` must point to `https://github.com/jinhefeng/One-Click-Publish.git`.

## User-facing interaction requirements

- The note context-menu item must be named exactly `One-Click Publish`.
- Name the command palette's publish action `One-Click Publish`. Use the plugin's left ribbon icon to open **Published notes**.
- Do not reintroduce a `Publish current note` or `Last published link` block into the settings page.
- Put the exact heading `One-Click Publish Setting` at the top of the settings page in both languages.
- Immediately after the heading, explain how One-Click Publish publishes the active Markdown note after a one-time Cloudflare setup, includes linked notes when requested, uploads referenced local assets, and copies a stable share link.
- Group the introduction and the **Published notes** button below it in a panel aligned with the settings sections. The ribbon icon, button, and command palette entry open the same management dialog.
- Present the Cloudflare connection, preferences, and diagnostics in separate sections after the introduction and management button. Keep deployment and Worker version status next to the corresponding action.
- Keep the project repository link at the bottom of the settings page.
- The settings page must contain a language selector with English as the default and Chinese as the alternative. Display one language at a time; do not concatenate Chinese and English into the same setting label or description.
- Keep settings focused on deploying to the user's Cloudflare, plus language, linked-note depth, Obsidian renderer behavior, and optional Debug mode. The official Cloudflare connection remains planned and must not appear as an active settings action. Do not expose service URL or Publish Token fields in the normal settings page.

## Documentation and language policy

- `README.md` is English by default.
- `README.zh-CN.md` contains the Chinese documentation.
- Each README must have a small language switch at the top linking to the other file. Do not write the full Chinese and English documents inline in the same README body.
- Apply the same structure to `plugin/README.md` and `plugin/README.zh-CN.md`.
- Root and `plugin/` README files are user-facing plugin documentation. Keep project development, testing, packaging, and release procedures in `CONTRIBUTING.md` and `CONTRIBUTING.zh-CN.md` instead of making the README read like an engineering project overview.
- Keep the repository and author links consistent across `plugin/src/manifest-source.json`, `package.json`, both README pairs, and the settings page.
- When user-facing copy changes, update the relevant English and Chinese source separately and preserve the language-switch links.

## Implementation constraints

- `plugin/main.js` is the self-contained runtime entry point loaded by Obsidian. Do not make it depend on `plugin/compiler.js` at runtime.
- Keep the CommonJS compatibility exports at the end of `plugin/src/runtime.js`.
- Store the settings language as `language: "en"` or `language: "zh"`; normalize unknown or missing values to English.
- Use the language-specific copy map for settings labels, descriptions, and notices. Keep the context-menu command exactly `One-Click Publish` as required above.
- Preserve the existing publishing behavior: the active note is the share root, linked-note depth controls traversal, referenced local assets are uploaded, and successful publishing stores `share_site_id`, `share_link`, and `share_updated` frontmatter.
- The local publishing service is an in-memory development service. Do not describe it as production hosting. The official hosted path may use Cloudflare Worker/R2/D1 and uses the official One-Click Publish control plane. Personal deployment runs directly from Obsidian desktop through Cloudflare OAuth/API and uses only Worker/D1 BLOB storage: it must not request, create, or require R2. Deploy Button, Wrangler, and manual `/setup` remain advanced fallbacks.
- Use `start.sh` (or the `npm run dev:server`, `start`, `stop`, `restart`, `status`, and `logs` wrappers) for local service lifecycle management; every `start` must force-stop processes listening on the configured port and launch a fresh project service.
- Do not change stable URL semantics without updating the compiler, publish service, tests, README files, and `Task Constitution.md` together.

## Version and release synchronization

- Edit the runtime template at `plugin/src/runtime.js` and the manifest source at `plugin/src/manifest-source.json`. Use the build and sync commands to update generated files.
- Every plugin version update must synchronize these artifacts from the plugin sources.
  - `plugin/manifest.json` and `plugin/main.js` as the generated installation files;
  - root `manifest.json` for the Obsidian Community directory;
  - root `main.js` as the repository and manual-install mirror;
  - `dist/obsidian-release/manifest.json` and `dist/obsidian-release/main.js` as the exact GitHub Release staging files;
  - `Vault/.obsidian/plugins/one-click-publish/manifest.json` and `Vault/.obsidian/plugins/one-click-publish/main.js` for local smoke testing.
- After `npm ci`, `npm run build` must regenerate `main.js` and `manifest.json` from source when previous installation files are absent. GitHub Actions must run this clean build and verify the tracked mirrors and Release staging.
- `plugin/compiler.js` is a development/reference file only. It is not a runtime dependency and must not be included in the root runtime mirror, the Obsidian installation directory, or GitHub Release assets.
- Use `npm run update:plugin` to build, check generated artifacts, and then sync the Vault. Run it after changes to the plugin sources and before validation.
- Maintain `npm run check:plugin` parity checks for generated plugin files, root mirrors, and Release staging. A clean rebuild followed by Vault synchronization must leave the tracked artifacts identical.
- Keep `package.json`'s version synchronized with `plugin/src/manifest-source.json`, unless a documented project decision explicitly states otherwise.
- For user-facing copy changes, update `README.md`, `README.zh-CN.md`, `plugin/README.md`, and `plugin/README.zh-CN.md` separately; preserve each language switch and do not overwrite the more focused plugin README with the repository README.
- For changes to stable URLs, publish contracts, storage, authentication, settings behavior, or release boundaries, update the relevant source, tests, README files, `.engineering/` documents, and `Task Constitution.md` in the same change.
- GitHub Releases must use the exact `x.y.z` version from `plugin/src/manifest-source.json` as the tag. Upload the generated `main.js` and `manifest.json` assets, plus `styles.css` if present.
- Before announcing a release as complete, verify the generated artifact parity, run the required validation commands, inspect `git status`, commit and push the root manifest/runtime mirrors, and perform the required Obsidian smoke test.

## Git workflow

- Work on the `main` branch unless the user explicitly requests another branch.
- Before committing, inspect `git status` and keep unrelated user changes intact.
- Use focused commit messages that describe the change.
- Push completed project changes to `origin/main` when the user has asked for repository delivery.
- Do not use destructive commands such as `git reset --hard` or broad deletion commands without explicit user authorization.

## Required validation

Run the following checks after plugin or publishing changes:

```bash
npm run check:plugin
node --check plugin/main.js
npm test
git diff --check
```

`npm test` starts local HTTP listeners for two cases. If the sandbox rejects `127.0.0.1` port binding, rerun the same test with the required local-network permission; a sandbox `EPERM` is not a product failure.

After changing the plugin sources, run the synchronization command before validation.

```bash
npm run update:plugin
```

Every user-visible plugin update must bump `plugin/src/manifest-source.json` before running this command. This is a maintainer command.

Then reload `One-Click Publish` in Obsidian and perform a real plugin smoke test when the task requires runtime verification.

## Project memory

- `Task Constitution.md` is the project task index and must remain consistent with the current implementation and delivery state.
- Preserve existing task IDs and historical evidence when updating it.
- Keep active requirements and blockers concise; do not turn it into a raw conversation transcript.
- `.engineering/` contains the architecture baseline, delivery plan, component catalog, and integration checklist.
