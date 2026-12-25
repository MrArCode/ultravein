/**
 * Public address of the website without a final slash, set by "define" in angular.json.
 * Empty in the preview build, which must not present itself as the real website.
 */
declare const SITE_ORIGIN: string;

export const siteOrigin: string = SITE_ORIGIN;

/** Full address of a page. The final slash matches the folders of the prerendered pages. */
export function pageUrl(routerUrl: string): string {
  const path: string = routerUrl.split(/[?#]/)[0].replace(/\/+$/, '');
  return `${siteOrigin}${path}/`;
}

/** Full address of a file from the public folder. */
export function fileUrl(path: string): string {
  return `${siteOrigin}/${path}`;
}
