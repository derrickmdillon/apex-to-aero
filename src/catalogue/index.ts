/**
 * The Content Catalogue: the one way the UI reads domain content.
 *
 * ```ts
 * import { catalogue } from "./catalogue/index.ts";
 * catalogue.list("location", "f1"); // Locations in Journey order
 * ```
 */
import content from "virtual:content-set";
import { createCatalogue, type Catalogue } from "./catalogue.ts";

/** All content in the app, checked at build time. */
export const catalogue: Catalogue = createCatalogue(content);

export { UnknownContentError } from "./catalogue.ts";
export type { Catalogue, ListKind } from "./catalogue.ts";
export type * from "./model.ts";
