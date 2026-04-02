# Design System Document: The Aquatic Editorial

## 1. Overview & Creative North Star
The North Star for this design system is **"The Submerged Gallery."** 

We are moving away from the "utility-first" look of standard maintenance apps and toward a high-end, editorial experience. The interface should feel like looking through the polished glass of a premium aquarium—clear, deep, and tranquil. We achieve this by breaking the traditional rigid grid in favor of intentional asymmetry, generous whitespace (the "oxygen" of the UI), and sophisticated tonal layering. 

The goal is to transform "maintenance tasks" into a serene, curated ritual. We use overlapping elements and varying typographic scales to create a sense of professional authority and effortless organization.

---

## 2. Colors & Surface Philosophy
The palette is built on a foundation of aquatic depths and crystalline clarity.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders to define sections. Layout boundaries must be established through background color shifts or subtle tonal transitions. For example, a `surface-container-low` component should sit directly on a `surface` background to define its shape.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers—like stacked sheets of frosted glass.
*   **Base Layer:** `surface` (#f6fafa)
*   **Secondary Content Areas:** `surface-container-low` (#f0f4f4)
*   **Interactive Cards:** `surface-container-lowest` (#ffffff) for maximum "lift."
*   **Depth Principle:** Instead of a flat grid, use `surface-container` tiers (Lowest to Highest) to create "nested" importance. An inner container should always be one tier higher or lower than its parent to maintain a sophisticated, borderless definition.

### The "Glass & Gradient" Rule
To elevate the UI beyond "standard app" territory:
*   **Glassmorphism:** Use semi-transparent `surface` colors with a `backdrop-blur` (16px–32px) for floating navigation bars or modal headers.
*   **Signature Gradients:** For primary CTAs and hero headers, utilize a subtle linear gradient from `primary` (#006067) to `primary-container` (#007b83). This provides a "soul" and liquid depth that flat colors lack.

---

## 3. Typography
We utilize a pairing of **Manrope** for high-impact editorial moments and **Inter** for functional clarity.

*   **Display & Headlines (Manrope):** Use `display-lg` through `headline-sm` for screens that require a "magazine" feel. The wider apertures of Manrope evoke a modern, premium aesthetic.
*   **Body & Labels (Inter):** Use `body-lg` through `label-sm` for all data-heavy sections. Inter’s tall x-height ensures readability even in "underwater" environments or low-light maintenance scenarios.
*   **Editorial Intent:** Use high contrast in sizing. A `display-md` title paired with a `body-sm` description creates a professional, "designed" look that distinguishes the app from a generic list-maker.

---

## 4. Elevation & Depth
In this system, depth is a function of light and tone, not structural lines.

*   **Tonal Layering:** Objects do not "pop" with heavy shadows; they emerge through tonal shifts. Place a `surface-container-lowest` card on a `surface-dim` background for a soft, natural lift.
*   **Ambient Shadows:** If a shadow is required for a floating action button (FAB) or a high-priority modal, use a diffused shadow: `blur: 24px`, `opacity: 6%`, using a tinted version of `on-surface` (#181c1d) to mimic natural light.
*   **The "Ghost Border" Fallback:** If accessibility requires a container boundary, use the `outline-variant` (#bdc9ca) at **20% opacity**. Never use 100% opaque borders.
*   **Fluidity:** Incorporate `xl` (1.5rem) roundedness for major containers to mimic the softened edges of water-worn pebbles.

---

## 5. Components

### Cards & Lists
*   **Constraint:** Forbid the use of divider lines.
*   **Execution:** Separate list items using vertical white space (use `spacing-4` or `spacing-6`) or by alternating between `surface` and `surface-container-low` backgrounds.
*   **Aquarium Specific:** Use high-resolution, rounded imagery with an `outline-variant` 10% ghost border to house "Tank Previews."

### Buttons
*   **Primary:** Gradient-filled (Primary to Primary-Container) with `full` roundedness. No shadow.
*   **Secondary:** `surface-container-highest` background with `on-surface` text.
*   **Tertiary:** Ghost style using `primary` text, no background, with a subtle `primary-fixed-dim` hover state.

### Status Indicators (Chips)
*   **Healthy:** `tertiary-container` background with `on-tertiary-container` text.
*   **Due Soon:** Use a custom Amber (Warning) tone—use `secondary-container` as a base but shift toward a warmer hue.
*   **Overdue:** `error-container` with `on-error-container` text.
*   **Styling:** Chips should be `sm` roundedness to contrast with the `xl` roundedness of cards.

### Input Fields
*   **Style:** Minimalist. No bottom line or box. Use a `surface-container-high` background with a `sm` corner radius. The label should use `label-md` and sit above the field, never inside as a placeholder.

### Specific App Components
*   **Water Parameter Graphs:** Use `secondary` and `tertiary` tokens for data lines. Background grid lines must be `outline-variant` at 10% opacity.
*   **Maintenance Timelines:** Use vertical `spacing-8` to separate events, utilizing tonal shifts to indicate "Completed" vs. "Pending."

---

## 6. Do's and Don'ts

### Do
*   **DO** use asymmetry. Shift a header to the left and a status chip to the far right to create an editorial layout.
*   **DO** use the `spacing-12` and `spacing-16` tokens for top-level page padding to let the design breathe.
*   **DO** use `surface-tint` for subtle atmospheric overlays on imagery.

### Don't
*   **DON'T** use black (#000000) for text. Always use `on-surface` (#181c1d) to maintain the soft, aquatic feel.
*   **DON'T** use standard 1px dividers. If you feel the need for a divider, use a `2.5rem` (spacing-10) gap instead.
*   **DON'T** use sharp corners. Everything in the aquatic world is smoothed by the current; ensure your UI reflects this with `md` to `xl` radii.