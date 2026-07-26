#!/usr/bin/env node
// Sync the version from package.json into .claude-plugin/plugin.json.
//
// Claude Code uses the plugin version to notify users of updates, so the plugin
// manifest must track the package version. This runs as part of the `version`
// script, right after `changeset version` bumps package.json.

import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pkgPath = join(root, "package.json");
const pluginPath = join(root, ".claude-plugin", "plugin.json");

const pkg = JSON.parse(await readFile(pkgPath, "utf8"));
const raw = await readFile(pluginPath, "utf8");
const plugin = JSON.parse(raw);

if (plugin.version === pkg.version) {
  console.log(`plugin.json already at ${pkg.version}, nothing to do.`);
  process.exit(0);
}

const previous = plugin.version;
plugin.version = pkg.version;

// Preserve two-space indentation and a trailing newline to match the repo style.
const trailingNewline = raw.endsWith("\n") ? "\n" : "";
await writeFile(pluginPath, `${JSON.stringify(plugin, null, 2)}${trailingNewline}`);

console.log(`Synced plugin.json version: ${previous} -> ${pkg.version}`);
