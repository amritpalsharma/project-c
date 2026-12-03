"""Turn the prerendered dist/project-c/browser/index.html into the index.php we upload.

Per-domain values come from site_seo.php (worked out from the requested host and path):
  * site_seo.php is included first; another market's page name (e.g. /talanger on .ch)
    is 301-redirected to this market's page before any output
  * <html lang="en">            -> market language, e.g. de-CH on .ch, es-ES on .es
  * <title>                      -> page + market, e.g. "Kontakt – SoccerYou Schweiz"
  * <link rel="canonical" ...>   -> this page on this domain
  * prerendered hreflang list    -> replaced by the hreflang list for THIS page (every page)
  * meta_tags.php include after the viewport meta (unchanged behaviour)

Usage: python -I deploy/make_index_php.py <index.html> <index.php>
"""
import re
import sys

src, dst = sys.argv[1:3]
html = open(src, encoding="utf-8").read()

assert 'ng-server-context="ssg"' in html, "expected the prerendered index.html"

# 1) site_seo.php first, before any output (+ redirect for other markets' page names)
html = ("<?php require __DIR__ . '/site_seo.php';"
        " if ($syRedirect) { header('Location: ' . $syRedirect, true, 301); exit; } ?>") + html

# 2) <html lang>
html, n = re.subn(r'<html lang="[^"]*"', '<html lang="<?php echo htmlspecialchars($syHtmlLang); ?>"', html, count=1)
assert n == 1, "html lang not found"

# 3) <title>
html, n = re.subn(r'<title>[^<]*</title>', '<title><?php echo htmlspecialchars($syTitle); ?></title>', html, count=1)
assert n == 1, "title not found"

# 4) canonical (prerendered with the .ch build value)
html, n = re.subn(r'<link rel="canonical" href="[^"]*">',
                  '<link rel="canonical" href="<?php echo htmlspecialchars($syCanonical); ?>">', html, count=1)
assert n == 1, "canonical not found"

# 5) hreflang: drop the prerendered (home page) list, output the list for this page instead
alts = list(re.finditer(r'<link rel="alternate" hreflang="[^"]*" href="[^"]*">', html))
assert alts, "hreflang links not found"
start, end = alts[0].start(), alts[-1].end()
between = re.sub(r'<link rel="alternate" hreflang="[^"]*" href="[^"]*">', '', html[start:end]).strip()
assert between == "", "unexpected content between hreflang links"
html = html[:start] + "<?php echo $syHreflangHtml; ?>" + html[end:]

# 6) meta_tags.php include (as before)
html, n = re.subn(r'(<meta name="viewport"[^>]*>)', r"\1\n   <?php include 'meta_tags.php'; ?>", html, count=1)
assert n == 1, "viewport meta not found"

open(dst, "w", encoding="utf-8", newline="").write(html)
print(f"{dst}: written ({len(alts)} prerendered hreflang links replaced)")
