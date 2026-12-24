// Builds the Service: copies the static site into dist/ so the deploy
// serves the build output folder instead of the repository root.
import { cpSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "dist");

// Nothing that the deploy or the build itself wrote belongs in the site.
const SKIP = new Set([
	"dist",
	"node_modules",
	".git",
	".prisma",
	"scripts",
	"package.json",
	"package-lock.json",
]);

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const entry of readdirSync(root)) {
	if (SKIP.has(entry) || entry.startsWith(".env")) continue;
	cpSync(path.join(root, entry), path.join(out, entry), { recursive: true });
}
