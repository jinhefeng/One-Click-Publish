import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = new URL("..", import.meta.url);
const outputDir = new URL("../dist/target-worker/", import.meta.url);
await mkdir(outputDir, { recursive: true });

const entry = "server/worker/index.ts";
const outfile = "dist/target-worker/index.js";
const esbuildBinary = process.env.PUBLISH_NOTE_ESBUILD_BIN;
if (esbuildBinary && esbuildBinary !== "npx") {
  const exitCode = await new Promise((resolve, reject) => {
    const child = spawn(esbuildBinary, [entry, "--bundle", "--format=esm", "--platform=neutral", `--outfile=${outfile}`], { cwd: root, stdio: "inherit" });
    child.on("error", reject);
    child.on("exit", resolve);
  });
  if (exitCode !== 0) process.exit(exitCode || 1);
} else {
  await build({
    absWorkingDir: fileURLToPath(root),
    entryPoints: [entry],
    bundle: true,
    format: "esm",
    platform: "neutral",
    outfile,
    logLevel: "info",
  });
}
const migrationDirectory = new URL("../server/storage/migrations/", import.meta.url);
const migrationNames = (await readdir(migrationDirectory)).filter((name) => name.endsWith(".sql")).sort();
const migrationSql = await Promise.all(migrationNames.map(async (name) => `-- ${name}\n${await readFile(new URL(name, migrationDirectory), "utf8")}`));
await writeFile(new URL("0001_initial.sql", outputDir), migrationSql.join("\n\n"));
