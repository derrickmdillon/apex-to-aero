/** The checked content, bundled at build time by `build/vitePlugin.ts`. */
declare module "virtual:content-set" {
  const content: import("./model.ts").ContentSet;
  export default content;
}
