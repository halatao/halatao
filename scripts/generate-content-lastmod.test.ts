import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import {
  contentLastmodArtifactPath,
  generateContentLastmod,
  type ContentLastmodArtifact,
  type GitRunner,
} from "./generate-content-lastmod";

// The build stamped every module with the build commit's date for a month
// because a shallow clone answers `git log -1 -- <path>` without erroring.
// These lock the fallback in place.

const buildDate = "2026-09-14T22:19:18+02:00";

async function committedModules(): Promise<Record<string, string>> {
  const raw = await readFile(contentLastmodArtifactPath, "utf8");
  return (JSON.parse(raw) as ContentLastmodArtifact).modules;
}

function fakeGit(overrides: Partial<GitRunner> = {}): GitRunner {
  return {
    isShallow: async () => false,
    lastCommitDate: async () => null,
    ...overrides,
  };
}

test("a shallow clone keeps the committed dates", async () => {
  const committed = await committedModules();
  let perPathLookups = 0;

  const artifact = await generateContentLastmod({
    write: false,
    git: fakeGit({
      isShallow: async () => true,
      lastCommitDate: async () => {
        perPathLookups += 1;
        return buildDate;
      },
    }),
  });

  assert.equal(perPathLookups, 0, "shallow git must not be asked for per-path history");
  assert.deepEqual(artifact.modules, committed);
  assert.ok(
    new Set(Object.values(artifact.modules)).size > 1,
    "dates must not collapse onto a single build date",
  );
});

test("a full clone takes its dates from git", async () => {
  const artifact = await generateContentLastmod({
    write: false,
    git: fakeGit({ lastCommitDate: async () => buildDate }),
  });

  assert.deepEqual([...new Set(Object.values(artifact.modules))], [buildDate]);
});

test("a module with no git history falls back to its committed date", async () => {
  const committed = await committedModules();

  const artifact = await generateContentLastmod({
    write: false,
    git: fakeGit({ lastCommitDate: async () => null }),
  });

  assert.deepEqual(artifact.modules, committed);
});

test("generating with write disabled leaves the artifact untouched", async () => {
  const before = await readFile(contentLastmodArtifactPath, "utf8");
  await generateContentLastmod({ write: false, git: fakeGit() });
  assert.equal(await readFile(contentLastmodArtifactPath, "utf8"), before);
});
