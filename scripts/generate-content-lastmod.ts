// Generates the per-module content modification dates used for sitemap <lastmod>.
//
// Background (SEO audit, 2026-09-09):
// The sitemap previously emitted <changefreq> and <priority>, both of which
// Google ignores, and no <lastmod>, which Google does use to schedule
// recrawls. This script derives a real date per content module from git, so
// <lastmod> reflects when the content actually changed rather than when the
// site was last deployed - a build-date lastmod on every URL is worth no more
// than having none at all.
//
// The result is committed to source control. On CI (shallow clones, missing
// git metadata) the script keeps whatever date is already committed instead of
// inventing a new one, so a deploy can never silently reset every date.

import { execFile } from "node:child_process";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

const repoRoot = process.cwd();
const contentPagesDir = resolve(repoRoot, "src/content/pages");

export const contentLastmodArtifactPath = resolve(
  repoRoot,
  "src/content/generated/content-lastmod.json",
);

export type ContentLastmodArtifact = {
  /** Module path relative to src/content/pages, without extension. */
  modules: Record<string, string>;
};

async function listContentModules(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await listContentModules(full)));
    } else if (entry.isFile() && entry.name.endsWith(".ts")) {
      files.push(full);
    }
  }

  return files;
}

async function lastCommitDate(file: string): Promise<string | null> {
  try {
    const { stdout } = await execFileAsync(
      "git",
      ["log", "-1", "--format=%cI", "--", relative(repoRoot, file)],
      { cwd: repoRoot },
    );
    const value = stdout.trim();
    return value.length > 0 ? value : null;
  } catch {
    return null;
  }
}

async function readExistingArtifact(): Promise<ContentLastmodArtifact> {
  try {
    const raw = await readFile(contentLastmodArtifactPath, "utf8");
    const parsed = JSON.parse(raw) as ContentLastmodArtifact;
    return { modules: parsed.modules ?? {} };
  } catch {
    return { modules: {} };
  }
}

export async function generateContentLastmod(): Promise<ContentLastmodArtifact> {
  const existing = await readExistingArtifact();
  const files = await listContentModules(contentPagesDir);
  const modules: Record<string, string> = {};

  for (const file of files.sort()) {
    const key = relative(contentPagesDir, file).replace(/\\/g, "/").replace(/\.ts$/, "");
    const committed = await lastCommitDate(file);
    const resolved = committed ?? existing.modules[key];

    if (resolved) {
      modules[key] = resolved;
    }
  }

  const artifact: ContentLastmodArtifact = { modules };

  await mkdir(dirname(contentLastmodArtifactPath), { recursive: true });
  await writeFile(contentLastmodArtifactPath, `${JSON.stringify(artifact, null, 2)}\n`, "utf8");

  return artifact;
}

const isDirectRun = process.argv[1]?.includes("generate-content-lastmod");

if (isDirectRun) {
  generateContentLastmod()
    .then((artifact) => {
      const count = Object.keys(artifact.modules).length;
      console.log(`content-lastmod: ${count} modules written to ${relative(repoRoot, contentLastmodArtifactPath)}`);
    })
    .catch((error: unknown) => {
      console.error("content-lastmod generation failed:", error);
      process.exitCode = 1;
    });
}
