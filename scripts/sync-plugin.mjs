import { copyFile, mkdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sourceDirectory = join(projectRoot, "plugin");
const vaultPaths = new Set([join(projectRoot, "Vault")]);
if (process.env.OBSIDIAN_VAULT_PATH) vaultPaths.add(resolve(process.env.OBSIDIAN_VAULT_PATH));
const runtimeFiles = ["manifest.json", "main.js"];
const manifest = JSON.parse(await readFile(join(sourceDirectory, "manifest.json"), "utf8"));

for (const vaultPath of vaultPaths) {
  const targetDirectory = join(vaultPath, ".obsidian", "plugins", "one-click-publish");
  await mkdir(targetDirectory, { recursive: true });
  for (const fileName of runtimeFiles) {
    await copyFile(join(sourceDirectory, fileName), join(targetDirectory, fileName));
  }
  console.log(`Synced ${manifest.name} ${manifest.version} to ${targetDirectory}`);
}
