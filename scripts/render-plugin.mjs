import { createHash } from "node:crypto";

export function renderPluginRuntime(source, { worker, migration, version, oauthClientId }) {
  const publicClientId = oauthClientId
    || source.match(/^const CLOUDFLARE_OAUTH_CLIENT_ID = "([^"]+)";$/m)?.[1]
    || "REPLACE_WITH_CLOUDFLARE_OAUTH_CLIENT_ID";
  const artifactHash = createHash("sha256").update(worker).update("\0").update(migration).digest("hex").slice(0, 16);
  const values = {
    CLOUDFLARE_OAUTH_CLIENT_ID: publicClientId,
    EMBEDDED_TARGET_ARTIFACT_HASH: artifactHash,
    EMBEDDED_TARGET_PLUGIN_VERSION: version,
    EMBEDDED_TARGET_WORKER_MODULE: worker,
    EMBEDDED_TARGET_MIGRATION_SQL: migration,
  };

  let main = source;
  for (const [name, value] of Object.entries(values)) {
    const declaration = new RegExp(`^const ${name} = .*;$`, "m");
    if (!declaration.test(main)) throw new Error(`Plugin source is missing the ${name} declaration`);
    // Function replacements preserve dollar signs inside bundled Worker code.
    main = main.replace(declaration, () => `const ${name} = ${JSON.stringify(value)};`);
  }
  return { main, artifactHash, publicClientId };
}
