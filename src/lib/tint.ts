/**
 * Indigo-shaded chip/badge. Text stays neutral; the blue lives only in the
 * border and shadows. Kept as a class string (not a CSS component class) so
 * `cn()` / tailwind-merge can override the Badge's default colors.
 */
export const tintChip =
  "border border-indigo-100 bg-secondary text-secondary-foreground shadow-[inset_0_-6px_12px_-8px_rgba(99,102,241,.35)] transition-all duration-200 hover:bg-secondary hover:shadow-[inset_0_-6px_12px_-8px_rgba(99,102,241,.45),0_4px_12px_-4px_rgba(99,102,241,.40)] dark:border-indigo-400/20 dark:shadow-[inset_0_-6px_12px_-8px_rgba(129,140,248,.45)] dark:hover:shadow-[inset_0_-6px_12px_-8px_rgba(129,140,248,.55),0_4px_14px_-4px_rgba(129,140,248,.45)]";
