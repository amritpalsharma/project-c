<?php
/** SY-03: served for /robots.txt (see .htaccess). Per-domain sitemap link. */
require __DIR__ . '/site_seo.php';

header('Content-Type: text/plain; charset=UTF-8');
header('Cache-Control: public, max-age=3600');

echo "User-agent: *\n";
echo "Disallow: /admin\n";
echo "Disallow: /talent/\n";
echo "Disallow: /club/\n";
echo "Disallow: /scout/\n";
echo "Disallow: /view/\n";
echo "Disallow: /server/\n";
echo "Disallow: /*?token=\n";
echo "\n";
echo "Sitemap: {$syOrigin}/sitemap.xml\n";
