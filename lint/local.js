/**
 * The repo's own Oxlint plugin, `local`. One rule per file in `rules/`, each
 * with a RuleTester suite beside it. Adapted from mattpocock/course-video-manager.
 */
import noUnsafeAs from "./rules/no-unsafe-as.js";

export default {
  meta: { name: "local" },
  rules: {
    "no-unsafe-as": noUnsafeAs,
  },
};
