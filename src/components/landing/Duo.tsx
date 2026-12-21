import type { ReactNode } from 'react';

/**
 * Admin copy convention (it used to drive a split solid/outline "duo" word
 * treatment): emphasized word(s) are wrapped in double asterisks, e.g.
 *   "La luz de **otoño** no espera."
 * Renders as plain text if no `**...**` markers are present, so existing
 * copy never breaks. Used for any bilingual DB heading (`headline_*`,
 * `gallery_heading_*`, `closer_heading_*`) as well as the fixed chrome
 * heading strings in the messages files, which follow the same convention.
 */
export function renderDuo(text: string): ReactNode {
  if (!text) return null;
  // Hi Dopa Studio: headings are solid all the way through. The `**...**`
  // markers are still accepted (existing copy uses them) but no longer
  // switch the marked word to the half-solid, half-outline style.
  return text.replace(/\*\*([^*]+)\*\*/g, '$1');
}
