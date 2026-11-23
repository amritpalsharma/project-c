"""Turn the prerendered dist/project-c/browser/index.html into the index.php we upload.

Replaces the manual step used before (adding the meta_tags.php include) and adds the
SY-02 per-domain values for crawlers:
  * site_seo.php is included first (works out language, canonical, home/inner page)
  * <html lang="en">           -> market language, e.g. de-CH on .ch, es-ES on .es
  * <link rel="canonical" ...> -> this page on this domain
  * prerendered hreflang list   -> only output on the home page it belongs to
  * meta_tags.php include after the viewport meta (unchanged behaviour)

Usage: python -I deploy/make_index_php.py <index.html> <index.php>
"""
import re
import sys

src, dst = sys.argv[1:3]
html = open(src, encoding="utf-8").read()

assert 'ng-server-context="ssg"' in html, "expected the prerendered index.html"

# 1) site_seo.php first, before any output
html = "<?php require __DIR__ . '/site_seo.php'; ?>" + html

# 2) <html lang>
html, n = re.subn(r'<html lang="[^"]*"', '<html lang="<?php echo htmlspecialchars($syHtmlLang); ?>"', html, count=1)
assert n == 1, "html lang not found"

# 3) canonical (prerendered with the .ch build value)
html, n = re.subn(r'<link rel="canonical" href="[^"]*">',
                  '<link rel="canonical" href="<?php echo htmlspecialchars($syCanonical); ?>">', html, count=1)
assert n == 1, "canonical not found"

# 4) hreflang block: only valid for the home page
alts = list(re.finditer(r'<link rel="alternate" hreflang="[^"]*" href="[^"]*">', html))
assert alts, "hreflang links not found"
start, end = alts[0].start(), alts[-1].end()
html = html[:start] + "<?php if ($syIsHome): ?>" + html[start:end] + "<?php endif; ?>" + html[end:]

# 5) meta_tags.php include (as before)
html, n = re.subn(r'(<meta name="viewport"[^>]*>)', r"\1\n   <?php include 'meta_tags.php'; ?>", html, count=1)
assert n == 1, "viewport meta not found"

open(dst, "w", encoding="utf-8", newline="").write(html)
print(f"{dst}: written ({len(alts)} hreflang links wrapped)")
