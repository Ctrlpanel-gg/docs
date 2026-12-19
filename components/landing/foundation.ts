/**
 * Landing foundations used by the hero.
 *
 * The section visuals now live in their own CSS modules; keep only the shared
 * layout and type primitives still used by the live page.
 */

/** Default page container. Matches the docs wide content measure. */
export const containerClass = 'mx-auto w-full max-w-[1120px] px-4 sm:px-6';

/** A row of actions (buttons/links). */
export const actionRowClass = 'flex flex-wrap items-center gap-3';

/** Hero headline. The one very large thing on the page. */
export const displayClass = 'text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl';

/** Supporting line directly under a title. */
export const ledeClass = 'max-w-[52ch] text-lg leading-relaxed text-pretty text-fd-muted-foreground md:text-xl';