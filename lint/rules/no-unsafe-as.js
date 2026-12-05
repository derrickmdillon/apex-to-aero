/**
 * Fails `as` and angle-bracket assertions outside a generic function, except
 * `as const`. Copied from mattpocock/course-video-manager.
 * @type {import("./rule.ts").Rule}
 */
const rule = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Disallow `as` and angle-bracket assertions outside a generic function, except `as const`.",
    },
    schema: [],
    messages: {
      assertion:
        "Narrow the type instead of asserting it. Assertions are allowed only inside a generic function.",
    },
  },
  create(context) {
    return {
      "TSAsExpression, TSTypeAssertion"(node) {
        if (node.type !== "TSAsExpression" && node.type !== "TSTypeAssertion") {
          return;
        }
        if (context.sourceCode.getText(node.typeAnnotation) === "const") return;
        for (let ancestor = node.parent; ancestor; ancestor = ancestor.parent) {
          if (
            (ancestor.type === "FunctionDeclaration" ||
              ancestor.type === "FunctionExpression" ||
              ancestor.type === "ArrowFunctionExpression") &&
            ancestor.typeParameters &&
            ancestor.typeParameters.params.length > 0
          ) {
            return;
          }
        }
        context.report({ node, messageId: "assertion" });
      },
    };
  },
};

export default rule;
