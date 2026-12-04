// 301-redirect extensionless page URLs to their .html canonical URLs.
// Only the site's real pages are listed, so assets, /, sitemap.xml, robots.txt
// and any .html URL pass straight through. Targets always end in .html,
// which never matches again, so this cannot loop.
const PAGES = new Set([
  "about",
  "contact",
  "privacy",
  "seven-novembers-costa-rica",
  "building-people-not-just-projects",
  "early-jobs-lasting-lessons",
]);

export default async (request) => {
  const url = new URL(request.url);
  const match = url.pathname.match(/^\/([a-z0-9-]+)\/?$/);
  if (match && PAGES.has(match[1])) {
    url.pathname = `/${match[1]}.html`;
    return Response.redirect(url.toString(), 301);
  }
  return; // continue to the static file
};
