import { readFile, writeFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { renderPluginRuntime } from "./render-plugin.mjs";

const projectRoot = fileURLToPath(new URL("..", import.meta.url));
const pluginPath = new URL("../plugin/main.js", import.meta.url);
const manifestPath = new URL("../plugin/manifest.json", import.meta.url);
const workerPath = new URL("../dist/target-worker/index.js", import.meta.url);
const migrationPath = new URL("../dist/target-worker/0001_initial.sql", import.meta.url);

const [source, manifestSource] = await Promise.all([
  readFile(new URL("../plugin/src/runtime.js", import.meta.url), "utf8"),
  readFile(new URL("../plugin/src/manifest-source.json", import.meta.url), "utf8"),
]);
const manifest = JSON.parse(manifestSource);
await run(process.execPath, [fileURLToPath(new URL("./build-target-worker.mjs", import.meta.url))]);

const [worker, migration] = await Promise.all([
  readFile(workerPath, "utf8"),
  readFile(migrationPath, "utf8"),
]);
const { main, artifactHash, publicClientId } = renderPluginRuntime(source, {
  worker,
  migration,
  version: manifest.version,
  oauthClientId: process.env.PUBLISH_NOTE_CF_OAUTH_CLIENT_ID,
});
await Promise.all([
  writeFile(pluginPath, main),
  writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`),
]);
console.log(`Generated plugin/main.js and plugin/manifest.json for ${manifest.version} with Worker artifact ${artifactHash} and ${publicClientId.startsWith("REPLACE_WITH_") ? "a placeholder" : "the public OAuth client ID"}`);

function run(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { cwd: projectRoot, stdio: "inherit" });
    child.once("error", reject);
    child.once("exit", (code) => code === 0 ? resolve() : reject(new Error(`${command} exited with ${code}`)));
  });
}
