import type { Plugin } from "vite";
import { readContentFiles } from "./files.ts";
import { parseContent, type ContentProblem } from "./parse.ts";

/** The module the app imports the checked content from. */
const MODULE_ID = "virtual:content-set";
const RESOLVED_ID = `\0${MODULE_ID}`;

/** Formats problems for the terminal, one per line, grouped by file. */
export function formatProblems(problems: readonly ContentProblem[]): string {
  const lines = problems.map((p) => `  content/${p.file}: ${p.message}`);
  return `The content has ${problems.length} problem(s):\n${lines.join("\n")}`;
}

/**
 * Loads, checks and bundles the content files in `dir` at build time, as the
 * `virtual:content-set` module. Content problems fail the build (and show
 * in the dev server's error overlay); editing content reloads the page.
 */
export function contentCatalogue(dir: string): Plugin {
  return {
    name: "apex-to-aero:content-catalogue",
    resolveId(id) {
      return id === MODULE_ID ? RESOLVED_ID : undefined;
    },
    load(id) {
      if (id !== RESOLVED_ID) return undefined;
      const result = parseContent(readContentFiles(dir));
      if (!result.ok) return this.error(formatProblems(result.problems));
      // A JSON string parses faster than the same data as an object
      // literal, which matters for the ~900 kB of content on a phone.
      const json = JSON.stringify(JSON.stringify(result.content));
      return `export default JSON.parse(${json});`;
    },
    configureServer(server) {
      server.watcher.add(dir);
      server.watcher.on("all", (_event, file) => {
        if (!file.startsWith(dir)) return;
        const module = server.moduleGraph.getModuleById(RESOLVED_ID);
        if (module !== undefined) server.moduleGraph.invalidateModule(module);
        server.ws.send({ type: "full-reload" });
      });
    },
  };
}
