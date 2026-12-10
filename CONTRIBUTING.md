# Contributing to One-Click Publish

**Language / 语言:** English | [中文](CONTRIBUTING.zh-CN.md)

This document is for maintainers and contributors. For the user-facing plugin guide, see [README.md](README.md).

## Project boundaries

- `plugin/src/manifest-source.json` is the canonical manifest. `plugin/src/runtime.js` is the runtime source.
- `plugin/manifest.json` and the self-contained `plugin/main.js` are generated installation files.
- `plugin/compiler.js` is a development/reference compiler and is not loaded by the runtime or shipped as a plugin asset.
- `src/`, `server/`, and `tests/` support development and publishing infrastructure; they are not Obsidian installation files.
- The plugin ID is permanently `one-click-publish`; the development Vault runtime directory is `.obsidian/plugins/one-click-publish/`.

## Prerequisites

CI uses Node.js 22.23.5, the runtime used by Obsidian build verification. Install the locked dependencies with `npm ci` before building.

## Local development

Start and manage the local in-memory publishing service with:

```bash
npm run dev:server
npm run status
npm run restart
npm run stop
npm run logs
```

The local service is for contract and plugin testing only. It is not production hosting.

## Validation

Run the required checks after plugin or publishing changes:

```bash
npm run check:plugin
node --check plugin/main.js
npm test
git diff --check
```

The test suite starts local HTTP listeners. A sandbox that blocks loopback binding may require the test to run with local-network permission.

## Plugin packaging

After changing the plugin sources, use the maintainer synchronization command.

```bash
npm run update:plugin
```

`npm run build` generates the embedded Worker and installation files, populates the root mirrors, and stages the Release assets under `dist/obsidian-release/`. It works when previous installation files are absent. The install uses the esbuild version pinned in `package-lock.json`.

`npm run update:plugin` runs the production build, checks the generated files, and syncs the repository's `Vault/`. Set `OBSIDIAN_VAULT_PATH` to also sync a separate test vault.

The exact release staging directory contains only:

```text
manifest.json
main.js
styles.css (only when plugin/styles.css exists)
```

Do not upload `src/`, `server/`, `tests/`, `plugin/`, or `plugin/compiler.js` as plugin release assets.

## GitHub Release

Every release uses the exact version in `plugin/src/manifest-source.json` as its `x.y.z` tag.

The workflow in `.github/workflows/plugin-release.yml` installs from `package-lock.json`, validates the repository, creates a GitHub artifact attestation for the exact staged release assets, and creates a GitHub Release with the generated `manifest.json`, `main.js`, and optional `styles.css` assets when an exact SemVer tag is pushed.

Before pushing a release:

1. Bump `plugin/src/manifest-source.json` and `package.json` together, then refresh `package-lock.json`.
2. Run `npm run update:plugin`.
3. Run the required validation commands.
4. Run `npm ci` and `npm run build` in a clean copy without generated plugin files. Confirm its root `main.js` matches the staged Release asset byte for byte.
5. Push `main` and confirm its clean-build workflow passes.
6. Push the matching tag, for example `0.3.0`.
7. Confirm the GitHub Release contains `manifest.json` and `main.js`, and that the workflow exposes the corresponding artifact attestation.

Never change the plugin ID after a public release. An ID change creates a different Obsidian plugin and breaks the normal update path.

## Repository structure

```text
plugin/src/             runtime and manifest sources
plugin/                 generated installation files and user-facing plugin README
src/                    compiler and shared application source
server/                 local service and Cloudflare Worker source
tests/                  automated tests
scripts/                build, package, check, and sync utilities
dist/obsidian-release/  generated GitHub Release staging files
.engineering/           architecture and delivery records
```

Keep user-facing behavior and documentation changes synchronized in the English and Chinese README pairs. Keep detailed engineering decisions in `.engineering/` and the project task index in `Task Constitution.md`.
