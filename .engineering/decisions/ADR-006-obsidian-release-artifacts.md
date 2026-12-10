# ADR-006: Obsidian release artifact synchronization

- Status: accepted
- Date: 2026-09-19
- Context: Obsidian Community reads `manifest.json` from the repository root, while the project keeps the self-contained plugin runtime under `plugin/` alongside the Cloudflare service and development sources. Manual copies caused the remote repository to expose an older manifest than the local plugin.
- Decision: Build the plugin from `plugin/src/runtime.js` and `plugin/src/manifest-source.json`. `npm run build` generates the installation files in `plugin/`, their root mirrors, and the Release assets. `npm run update:plugin` also checks parity and syncs the Vault. The GitHub workflow uses the locked toolchain, rebuilds without existing installation files, and attests the exact staged assets.
- Revision (2026-12-11): The 0.4.6 build read and rewrote `plugin/main.js`. Obsidian's verification directory lacked that file, so the build failed after bundling the Worker. The 0.4.7 build reads distinct source files and regenerates both installation files.
- Alternatives: Move all plugin files to the repository root; rejected because it would mix source/runtime artifacts with the service monorepo and disrupt the existing Vault sync boundary. Upload the whole repository or `plugin/` directory as a Release asset; rejected because Obsidian installs individual `main.js`/`manifest.json` assets.
- Consequences: The installation files in `plugin/` and their root copies are generated tracked mirrors. The build regenerates the ignored `dist/obsidian-release/` directory. GitHub uploads the individual installation assets.
- Affected packages/components: CMP-017, WP-005, T5.2, T5.3.
- Verification: a clean `npm run build` before tagging, byte parity with the staged assets, and the release workflow tests and attestation.
