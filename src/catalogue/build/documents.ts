import { parse as parseYaml, YAMLParseError } from "yaml";

/** One content file's fields, and its Markdown body for a `.md` file. */
export interface ContentDocument {
  readonly data: unknown;
  readonly body: string | null;
}

const FRONT_MATTER = /^---\n([\s\S]*?)\n---(?:\n([\s\S]*))?$/;

/**
 * Reads a `.yaml` file, or a `.md` file with YAML front matter between `---`
 * lines. Throws `DocumentError` when the file can't be read.
 */
export function readDocument(path: string, text: string): ContentDocument {
  const normalised = text.replace(/\r\n/g, "\n");
  if (path.endsWith(".yaml")) {
    return { data: yaml(normalised), body: null };
  }
  const match = FRONT_MATTER.exec(normalised);
  if (match === null) {
    throw new DocumentError(
      "must start with YAML front matter between two --- lines"
    );
  }
  return { data: yaml(match[1] ?? ""), body: (match[2] ?? "").trim() };
}

function yaml(text: string): unknown {
  try {
    const data: unknown = parseYaml(text);
    return data;
  } catch (error) {
    if (error instanceof YAMLParseError) {
      throw new DocumentError(`isn't valid YAML: ${error.message}`);
    }
    throw error;
  }
}

/** A content file that can't be read as YAML or front-mattered Markdown. */
export class DocumentError extends Error {}
