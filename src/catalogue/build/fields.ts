import type { BoardPoint, Citation, Prose } from "../model.ts";
import { parseProse } from "./prose.ts";

/** Reports one problem with the file being read. */
export type Report = (message: string) => void;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function pointOf(value: unknown): BoardPoint | null {
  if (!Array.isArray(value) || value.length !== 3) return null;
  const numbers = value.filter((n: unknown) => typeof n === "number");
  const [x, y, z] = numbers;
  return x !== undefined && y !== undefined && z !== undefined
    ? [x, y, z]
    : null;
}

/**
 * Reads the fields of one content object, narrowing each from `unknown`.
 * A missing or malformed field is reported and read as an empty value, so
 * one pass collects every problem in a file. `finish` reports unknown fields.
 */
export class Fields {
  readonly #data: Record<string, unknown>;
  readonly #where: string;
  readonly #report: Report;
  readonly #onTerm: (ref: string) => string;
  readonly #read = new Set<string>();

  constructor(
    data: unknown,
    where: string,
    report: Report,
    onTerm: (ref: string) => string
  ) {
    this.#where = where;
    this.#report = report;
    this.#onTerm = onTerm;
    if (isRecord(data)) {
      this.#data = data;
    } else {
      this.#data = {};
      this.fail("must be a set of fields");
    }
  }

  /** Reports a problem with this object. */
  fail(message: string) {
    this.#report(this.#where ? `${this.#where}: ${message}` : message);
  }

  #take(name: string): unknown {
    this.#read.add(name);
    return this.#data[name];
  }

  /** Whether the field is present at all. */
  has(name: string): boolean {
    return this.#data[name] !== undefined;
  }

  /** A required, non-empty string. */
  string(name: string): string {
    const value = this.#take(name);
    if (typeof value === "string" && value.trim() !== "") return value.trim();
    this.fail(`"${name}" must be a non-empty string`);
    return "";
  }

  /** A required string that must be one of `options`. */
  oneOf<T extends string>(name: string, options: readonly T[]): T {
    const value = this.#take(name);
    const match = options.find((option) => option === value);
    if (match !== undefined) return match;
    this.fail(`"${name}" must be one of: ${options.join(", ")}`);
    return options[0] ?? this.#never();
  }

  #never(): never {
    throw new Error("oneOf needs at least one option");
  }

  /** A required whole number. */
  integer(name: string): number {
    const value = this.#take(name);
    if (typeof value === "number" && Number.isInteger(value)) return value;
    this.fail(`"${name}" must be a whole number`);
    return 0;
  }

  /** A required true or false. */
  boolean(name: string): boolean {
    const value = this.#take(name);
    if (typeof value === "boolean") return value;
    this.fail(`"${name}" must be true or false`);
    return false;
  }

  /** A required list of non-empty strings (which may be empty). */
  strings(name: string): string[] {
    const value = this.#take(name);
    if (
      Array.isArray(value) &&
      value.every((item) => typeof item === "string" && item.trim() !== "")
    ) {
      return value.map((item: string) => item.trim());
    }
    this.fail(`"${name}" must be a list of names`);
    return [];
  }

  /** A required set of named points, each written `[x, y, z]`. */
  points(name: string): Map<string, BoardPoint> {
    const value = this.#take(name);
    const points = new Map<string, BoardPoint>();
    if (!isRecord(value)) {
      this.fail(
        `"${name}" must be a set of names, each with a point [x, y, z]`
      );
      return points;
    }
    for (const [key, raw] of Object.entries(value)) {
      const point = pointOf(raw);
      if (point === null)
        this.fail(`"${name}.${key}" must be a point [x, y, z]`);
      else points.set(key, point);
    }
    return points;
  }

  /** A required list of objects, each read by `read`. */
  list<T>(name: string, read: (fields: Fields) => T): T[] {
    const value = this.#take(name);
    if (!Array.isArray(value)) {
      this.fail(`"${name}" must be a list`);
      return [];
    }
    return value.map((item: unknown, index) =>
      this.nested(item, `${name}[${index}]`, read)
    );
  }

  /** An optional object, read by `read`; `null` when absent. */
  optional<T>(name: string, read: (fields: Fields) => T): T | null {
    const value = this.#take(name);
    return value === undefined ? null : this.nested(value, name, read);
  }

  /** Reads a nested object, reporting problems with its path. */
  nested<T>(value: unknown, path: string, read: (fields: Fields) => T): T {
    const where = this.#where ? `${this.#where}.${path}` : path;
    const fields = new Fields(value, where, this.#report, this.#onTerm);
    const result = read(fields);
    fields.finish();
    return result;
  }

  /** Required Markdown prose. */
  prose(name: string): Prose {
    const text = this.string(name);
    return text === "" ? [] : this.parseProse(text, name);
  }

  /** Parses Markdown found in this object, reporting what can't be shown. */
  parseProse(text: string, name: string): Prose {
    return parseProse(text, {
      unsupported: (what) =>
        this.fail(`"${name}" uses Markdown the app can't show: ${what}`),
      term: this.#onTerm,
    });
  }

  /** Required `sources`: at least one public source. */
  sources(): Citation[] {
    const sources = this.list("sources", readCitation);
    if (this.has("sources") && sources.length === 0) {
      this.fail(`"sources" must cite at least one public source`);
    }
    return sources;
  }

  /** The `sources` and `verified` fields every entity has. */
  sourced(): { sources: Citation[]; verified: boolean } {
    return { sources: this.sources(), verified: this.boolean("verified") };
  }

  /** Reports any field that no reader asked for, such as a misspelt one. */
  finish() {
    for (const name of Object.keys(this.#data)) {
      if (!this.#read.has(name)) this.fail(`unknown field "${name}"`);
    }
  }
}

function readCitation(fields: Fields): Citation {
  const title = fields.string("title");
  const publisher = fields.string("publisher");
  const url = fields.string("url");
  return { title, publisher, url: checkUrl(url, fields) };
}

function checkUrl(url: string, fields: Fields): string {
  if (url === "" || /^https?:\/\/\S+$/.test(url)) return url;
  fields.fail(`"url" must be a web address starting with https://`);
  return url;
}
