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
// The result is committed to source control. A build must never invent dates,
// so anything short of a full clone falls back to the committed artifact.
//
// Shallow clones (2026-09-14):
// Checking only whether git errors is not enough. In a `--depth 1` clone -
// which is what Cloudflare Workers Builds does - `git log -1 -- <path>`
// succeeds for every path and returns HEAD's committer date, because HEAD is
// the only commit there is. That silently stamped all 21 modules with the
// build commit's date, which is exactly the failure the note above warns
// about. So ask git whether the repository is shallow first, and if it is,
// do not ask it anything else.

import { execFile } from "node:child_process";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { basename, dirname, join, relative, resolve } from "node:path";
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

/** Git access, injectable so the fallback behaviour can be tested. */
export type GitRunner = {
  /** True when git cannot be trusted for per-path history. */
  isShallow(): Promise<boolean>;
  lastCommitDate(relativePath: string): Promise<string | null>;
};

export const gitRunner: GitRunner = {
  async isShallow() {
    try {
      const { stdout } = await execFileAsync(
        "git",
        ["rev-parse", "--is-shallow-repository"],
        { cwd: repoRoot },
      );
      return stdout.trim() !== "false";
    } catch {
      // No git, no worktree, no usable history - same conclusion.
      return true;
    }
  },

  async lastCommitDate(relativePath: string) {
    try {
      const { stdout } = await execFileAsync(
        "git",
        ["log", "-1", "--format=%cI", "--", relativePath],
        { cwd: repoRoot },
      );
      const value = stdout.trim();
      return value.length > 0 ? value : null;
    } catch {
      return null;
    }
  },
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

async function readExistingArtifact(): Promise<ContentLastmodArtifact> {
  try {
    const raw = await readFile(contentLastmodArtifactPath, "utf8");
    const parsed = JSON.parse(raw) as ContentLastmodArtifact;
    return { modules: parsed.modules ?? {} };
  } catch {
    return { modules: {} };
  }
}

export type GenerateOptions = {
  git?: GitRunner;
  /** Set false to compute the artifact without touching the file. */
  write?: boolean;
};

export async function generateContentLastmod(
  options: GenerateOptions = {},
): Promise<ContentLastmodArtifact> {
  const git = options.git ?? gitRunner;
  const existing = await readExistingArtifact();
  const files = await listContentModules(contentPagesDir);
  const shallow = await git.isShallow();
  const modules: Record<string, string> = {};

  for (const file of files.sort()) {
    const key = relative(contentPagesDir, file).replace(/\\/g, "/").replace(/\.ts$/, "");
    const committed = shallow ? null : await git.lastCommitDate(relative(repoRoot, file));
    const resolved = committed ?? existing.modules[key];

    if (resolved) {
      modules[key] = resolved;
    }
  }

  const artifact: ContentLastmodArtifact = { modules };

  if (options.write !== false) {
    await mkdir(dirname(contentLastmodArtifactPath), { recursive: true });
    await writeFile(contentLastmodArtifactPath, `${JSON.stringify(artifact, null, 2)}\n`, "utf8");
  }

  return artifact;
}

// An exact match, so importing this module from
// generate-content-lastmod.test.ts does not run the CLI and rewrite the
// artifact as a side effect of the test suite.
const isDirectRun = basename(process.argv[1] ?? "") === "generate-content-lastmod.ts";

if (isDirectRun) {
  generateContentLastmod()
    .then(async (artifact) => {
      const count = Object.keys(artifact.modules).length;
      const target = relative(repoRoot, contentLastmodArtifactPath);

      if (await gitRunner.isShallow()) {
        console.warn(
          `content-lastmod: shallow clone or no git metadata - keeping the ${count} committed dates in ${target}`,
        );
        return;
      }

      console.log(`content-lastmod: ${count} modules written to ${target}`);
    })
    .catch((error: unknown) => {
      console.error("content-lastmod generation failed:", error);
      process.exitCode = 1;
    });
}
