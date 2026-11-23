<?php
/** SY-03: served for /sitemap.xml (see .htaccess). Lists this market's public pages. */
require __DIR__ . '/site_seo.php';

header('Content-Type: application/xml; charset=UTF-8');
header('Cache-Control: public, max-age=3600');

$urls = array_merge(['/'], array_map(fn ($slug) => '/' . $slug, $syPages));

echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
foreach ($urls as $path) {
    $loc = $syOrigin . ($path === '/' ? '/' : '/' . rawurlencode(ltrim($path, '/')));
    echo "  <url><loc>" . htmlspecialchars($loc, ENT_XML1) . "</loc></url>\n";
}
echo "</urlset>\n";
