import { readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

/** The content folder at the repo root. */
export const CONTENT_DIR = join(import.meta.dirname, "../../../content");

/**
 * Reads every file under `dir`, keyed by its path relative to `dir` with
 * forward slashes, such as `f1/series.yaml`.
 */
export function readContentFiles(dir: string): Record<string, string> {
  const files: Record<string, string> = {};
  for (const entry of readdirSync(dir, {
    recursive: true,
    withFileTypes: true,
  })) {
    if (!entry.isFile()) continue;
    const path = join(entry.parentPath, entry.name);
    files[relative(dir, path).split(sep).join("/")] = readFileSync(
      path,
      "utf8"
    );
  }
  return files;
}
