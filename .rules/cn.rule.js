/**
 * Custom ESLint Rule: prefer-cn
 *
 * Enforces the use of cn() utility instead of template literals for className.
 *
 * ❌ className={`${styles.foo}`}
 * ✅ className={cn(styles.foo)}
 *
 * ❌ className={`${styles.foo} ${styles.bar}`}
 * ✅ className={cn(styles.foo, styles.bar)}
 *
 * ❌ className={`some-class ${styles.foo}`}
 * ✅ className={cn("some-class", styles.foo)}
 */

const meta = {
    type: "suggestion",
    fixable: "code",
    schema: [
        {
            type: "object",
            properties: {
                // Optionally customize the function name instead of "cn"
                fnName: { type: "string", default: "cn" },
            },
            additionalProperties: false,
        },
    ],
    messages: {
        // Suggest using cn() instead of a template literal in className
        preferCn: "Use `{{ fn }}()` instead of template literal in className.",
    },
    docs: {
        description: "Enforce cn() instead of template literals in className prop.",
    },
};

function create(context) {
    const fnName = context.options[0]?.fnName ?? "cn";

    return {
        JSXAttribute(node) {
            // Only check if the attribute is "className"
            if (node.name.name !== "className") return;

            const value = node.value;

            // Match className={`...`}
            if (value?.type === "JSXExpressionContainer" && value.expression?.type === "TemplateLiteral") {
                const tmpl = value.expression;
                reportAndFix(context, node, tmpl, fnName);
            }
        },
    };
}

function reportAndFix(context, node, tmpl, fnName) {
    context.report({
        node: tmpl,
        messageId: "preferCn",
        data: { fn: fnName },
        fix(fixer) {
            const sourceCode = context.sourceCode ?? context.getSourceCode();
            const args = buildArgs(tmpl, sourceCode);
            return fixer.replaceText(node.value, `{${fnName}(${args})}`);
        },
    });
}

/**
 * Convert a TemplateLiteral to a list of arguments suitable for cn().
 *
 * `${foo} ${bar}`        → cn(foo, bar)
 * `base ${foo}`          → cn("base", foo)
 * `${foo} extra`         → cn(foo, "extra")
 * `base ${foo} ${bar}`   → cn("base", foo, bar)
 */
function buildArgs(tmpl, sourceCode) {
    const { quasis, expressions } = tmpl;
    const args = [];

    quasis.forEach((quasi, i) => {
        // Handle static (cooked) text value, trimmed
        const raw = quasi.value.cooked ?? quasi.value.raw;
        const text = raw.trim();

        if (text) {
            args.push(`"${text}"`);
        }

        // Add the following expression if present
        if (i < expressions.length) {
            args.push(sourceCode.getText(expressions[i]));
        }
    });

    return args.join(", ");
}

export default { meta, create };
