# Typography System

> This document defines the brand's typography system. When generating UI, code, or design suggestions, you MUST strictly adhere to these
> font families, sizes, weights, and line heights to maintain visual hierarchy and brand consistency.

## 1. System Overview

- **Brand Name:** [Insert Brand Name]
- **Design Philosophy:** [e.g., Modern, Professional, Friendly, Bold]
- **Primary Goal:** [e.g., Enhance readability, establish clear visual hierarchy, convey brand personality]

---

## 2. Font Family Definitions

| Category            | Font Family              | Fallback Fonts             | Usage Intent                  | AI Logic/Rules                                                    |
| ------------------- | ------------------------ | -------------------------- | ----------------------------- | ----------------------------------------------------------------- |
| **Primary Display** | `"Inter", sans-serif`    | `Arial, Helvetica`         | Headings, prominent text      | Use for `h1` to `h3`, brand statements. Emphasize visual impact.  |
| **Primary Body**    | `"Roboto", sans-serif`   | `Arial, Helvetica`         | Body text, paragraphs         | Use for `p`, `span`, `li`. Prioritize readability and legibility. |
| **Monospace**       | `"Fira Code", monospace` | `"Courier New", monospace` | Code snippets, technical data | Use for `code`, `pre`. Maintain fixed-width alignment.            |

---

## 3. Typographic Scale (Sizes, Weights, Line Heights)

AI should apply these properties based on the semantic role of the text:

| Element          | Font Size (px) | Font Weight       | Line Height (unitless) | Letter Spacing (em) | Usage Context                      | AI Logic/Rules                                |
| ---------------- | -------------- | ----------------- | ---------------------- | ------------------- | ---------------------------------- | --------------------------------------------- |
| **H1**           | `48px`         | `700` (Bold)      | `1.1`                  | `-0.02em`           | Main page titles                   | Highest visual prominence. Only one per page. |
| **H2**           | `36px`         | `600` (Semi-Bold) | `1.2`                  | `-0.01em`           | Section titles                     | Clear separation of content sections.         |
| **H3**           | `24px`         | `500` (Medium)    | `1.3`                  | `0em`               | Sub-section titles                 | Introduce sub-topics.                         |
| **Body Large**   | `18px`         | `400` (Regular)   | `1.6`                  | `0em`               | Lead paragraphs, large text blocks | For emphasis or longer reads.                 |
| **Body Regular** | `16px`         | `400` (Regular)   | `1.5`                  | `0em`               | Standard paragraph text            | Default for most content.                     |
| **Body Small**   | `14px`         | `400` (Regular)   | `1.4`                  | `0em`               | Captions, footnotes, metadata      | Less prominent information.                   |
| **Button Text**  | `16px`         | `500` (Medium)    | `1`                    | `0.02em`            | Call-to-action buttons             | Clear, legible, and actionable.               |

---

## 4. AI Application Rules (The "How-To")

### A. Visual Hierarchy

- **Rule:** AI MUST use font sizes and weights to establish a clear visual hierarchy, guiding the user's eye through the content.
- **Constraint:** Never use `H1` for anything other than the main page title.

### B. Readability & Legibility

- **Rule:** For body text, AI MUST prioritize `Body Regular` and `Body Large` with appropriate line heights to ensure optimal readability.
- **Constraint:** Avoid using `Body Small` for extensive paragraphs.

### C. Responsive Typography

- **Rule:** AI should consider scaling down font sizes for smaller viewports (e.g., mobile devices) while maintaining relative proportions.
- **Example:** On mobile, `H1` might be `32px` instead of `48px`.

### D. Emphasis & Styling

- **Rule:** Use `font-weight: 700` (Bold) sparingly for emphasis within body text, not for entire paragraphs.
- **Rule:** Italic text should be used for quotes or specific terminology, not for general content.

---

## 5. Technical Implementation (For Developers)

### CSS Variables

```css
:root {
    --font-family-display: "Inter", sans-serif;
    --font-family-body: "Roboto", sans-serif;

    --font-size-h1: 48px;
    --font-weight-bold: 700;
    --line-height-h1: 1.1;
}
```

### Tailwind Config Snippet

```javascript
module.exports = {
    theme: {
        extend: {
            fontFamily: {
                display: ["Inter", "sans-serif"],
                body: ["Roboto", "sans-serif"],
            },
            fontSize: {
                h1: ["48px", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
                body: ["16px", { lineHeight: "1.5" }],
            },
            fontWeight: {
                bold: "700",
            },
        },
    },
};
```

---

## 6. Usage Examples for AI

- **Scenario:** User wants a main title for a blog post.
- **AI Decision:** Apply `H1` styles using `font-family-display`, `font-size-h1`, `font-weight-bold`, and `line-height-h1`.
- **Scenario:** User wants a standard paragraph of text.
- **AI Decision:** Apply `Body Regular` styles using `font-family-body`, `font-size-body`, `font-weight-regular`, and `line-height-body`.
