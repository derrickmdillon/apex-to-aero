import { readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { describe, expect, it } from "vitest";
import { CONTENT_DIR, readContentFiles } from "./files.ts";

// The mechanical rules in docs/CONTENT_STANDARDS.md, checked over the raw
// content files so every kind of entry is covered, not only Terms.

const files = readContentFiles(CONTENT_DIR);
const REPO_ROOT = join(CONTENT_DIR, "..");

/** The content files of one Series, keyed by path. */
function filesOf(series: string): [string, string][] {
  return Object.entries(files).filter(([path]) =>
    path.startsWith(`${series}/`)
  );
}

/** Every source URL a file cites. */
function sourceUrls(text: string): string[] {
  return [...text.matchAll(/^\s*(?:-\s+)?url:\s*"?([^"\s]+)"?\s*$/gm)].map(
    (match) => match[1] ?? ""
  );
}

/**
 * A file's text without its `sources:` lists, so a publisher's own article
 * title (which may say "a NASCAR race") isn't read as our prose.
 */
function withoutSources(text: string): string {
  const kept: string[] = [];
  let sourcesIndent: number | null = null;
  for (const line of text.split("\n")) {
    const indent = line.length - line.trimStart().length;
    if (sourcesIndent !== null) {
      const inList =
        line.trim() === "" ||
        indent > sourcesIndent ||
        (indent === sourcesIndent && line.trimStart().startsWith("- "));
      if (inList) continue;
      sourcesIndent = null;
    }
    if (/^\s*sources:\s*(?:&\S+\s*)?$/.test(line)) {
      sourcesIndent = indent;
      continue;
    }
    kept.push(line);
  }
  return kept.join("\n");
}

/**
 * Uses of the NASCAR Cup Series' name that the GLOSSARY rules out: bare
 * "NASCAR" means the Sanctioning Body, so "a NASCAR stop" or "a Cup car"
 * must name the Series in full. "NASCAR sets the rules" stays allowed.
 */
const SERIES_NOUNS =
  "car|cars|team|teams|crew|crews|race|races|racing|driver|drivers|season|weekend|stop|stops|garage|engineer|engineers|organisation|calendar|field|grid|Reference Car|Journey|Term|Deep Dive|cockpit|pit box";
const BARE_SERIES_NAME = new RegExp(
  `\\b(?:NASCAR|Cup) (?:${SERIES_NOUNS})\\b`,
  "g"
);

/** Every place a text uses the Series' name the short way. */
function bareSeriesNames(text: string): string[] {
  return [...text.matchAll(BARE_SERIES_NAME)].map((match) => match[0]);
}

/** Test titles in `it(...)` and `test(...)` calls across the repo's tests. */
function testTitles(): [string, string][] {
  const titles: [string, string][] = [];
  for (const dir of ["src", "e2e"]) {
    for (const entry of readdirSync(join(REPO_ROOT, dir), {
      recursive: true,
      withFileTypes: true,
    })) {
      if (!entry.isFile() || !/\.(spec|test)\.tsx?$/.test(entry.name)) {
        continue;
      }
      const path = join(entry.parentPath, entry.name);
      const text = readFileSync(path, "utf8");
      for (const match of text.matchAll(
        /\b(?:it|test|describe)\(\s*["'`]([^"'`]+)["'`]/g
      )) {
        titles.push([
          relative(REPO_ROOT, path).split(sep).join("/"),
          match[1] ?? "",
        ]);
      }
    }
  }
  return titles;
}

describe("the content standards", () => {
  it("name the NASCAR Cup Series in full in its content, never as a bare NASCAR or Cup noun", () => {
    const misnamed = filesOf("nascar-cup").flatMap(([path, text]) =>
      bareSeriesNames(withoutSources(text)).map((name) => `${path}: ${name}`)
    );

    expect(misnamed).toEqual([]);
  });

  it("name the NASCAR Cup Series in full in test titles", () => {
    const misnamed = testTitles()
      .filter(([path]) => !path.endsWith("contentStandards.test.ts"))
      .flatMap(([path, title]) =>
        bareSeriesNames(title).map((name) => `${path}: ${name}`)
      );

    expect(misnamed).toEqual([]);
  });

  it("cite a source the F1 content also cites in every NASCAR Cup Series file that compares with Formula 1", () => {
    const f1Urls = new Set(
      filesOf("f1").flatMap(([, text]) => sourceUrls(text))
    );
    const uncited = filesOf("nascar-cup")
      .filter(([, text]) => /Formula 1|\bF1\b/.test(withoutSources(text)))
      .filter(([, text]) => !sourceUrls(text).some((url) => f1Urls.has(url)))
      .map(([path]) => path);

    expect(uncited).toEqual([]);
  });

  it("flag a bare NASCAR or Cup noun but allow the Sanctioning Body and the full name", () => {
    expect(
      bareSeriesNames(
        "A NASCAR stop. A Cup car. NASCAR sets the rules. A NASCAR Cup Series team."
      )
    ).toEqual(["NASCAR stop", "Cup car"]);
  });

  it("read prose without the sources list", () => {
    const text = [
      "body: A NASCAR Cup Series team.",
      "sources: &shared",
      "  - title: How a NASCAR team works",
      "    url: https://example.com",
      "verified: false",
    ].join("\n");

    expect(withoutSources(text)).toBe(
      "body: A NASCAR Cup Series team.\nverified: false"
    );
  });
});
