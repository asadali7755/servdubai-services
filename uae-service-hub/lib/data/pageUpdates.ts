/**
 * Date each page's content last really changed, by path. The sitemap uses it as
 * that page's <lastmod>, so Google sees which pages changed and recrawls them.
 *
 * The page routine (docs/automation/page-routine.md) adds or updates one line
 * here every time it changes a page. Pages not listed keep the sitemap's
 * default date. Use the date the change went live, as 'YYYY-MM-DD'.
 */
export const PAGE_UPDATES: Record<string, string> = {
  '/dubai/umm-suqeim/floor-cleaning': '2026-11-28',
  '/dubai/mirdif/floor-cleaning': '2026-11-29',
  '/dubai/umm-suqeim': '2026-12-01',
  '/dubai/mirdif': '2026-12-03',
  '/dubai/palm-jumeirah/sofa-cleaning': '2026-12-07',
  '/about': '2026-11-28',
  '/websites': '2026-11-28',
  '/services/mattress-cleaning': '2026-11-28',
  '/services/car-interior-detailing': '2026-11-28',
  '/services/office-cleaning': '2026-11-28',
}
