<?php
/**
 * Served for /sitemap.xml (see .htaccess): this market's public pages plus its
 * published news articles (in the market's language, from the public news API).
 */
require __DIR__ . '/site_seo.php';

header('Content-Type: application/xml; charset=UTF-8');
header('Cache-Control: public, max-age=3600');

$urls = [];   // [loc, lastmod|null]
foreach (array_merge(['/'], array_map(fn ($slug) => '/' . $slug, $syPages)) as $path) {
    $urls[] = [$syOrigin . ($path === '/' ? '/' : '/' . rawurlencode(ltrim($path, '/'))), null];
}

// News articles in this market's language (language ids as used by the site)
$syNewsLangId = [
    'co.uk' => 1, 'org' => 1, 'al' => 1, 'ch' => 2, 'de' => 2, 'at' => 2, 'it' => 3,
    'fr' => 4, 'be' => 4, 'es' => 5, 'pt' => 6, 'dk' => 7, 'se' => 8,
][$syEnding] ?? 1;

foreach (syNewsArticles($syNewsLangId) as $article) {
    $lastmod = !empty($article['updated_at']) ? substr($article['updated_at'], 0, 10) : null;
    $urls[] = [$syOrigin . '/news/' . rawurlencode($article['slug']), $lastmod];
}

echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
foreach ($urls as [$loc, $lastmod]) {
    echo '  <url><loc>' . htmlspecialchars($loc, ENT_XML1) . '</loc>'
        . ($lastmod && preg_match('/^\d{4}-\d{2}-\d{2}$/', $lastmod) ? '<lastmod>' . $lastmod . '</lastmod>' : '')
        . "</url>\n";
}
echo "</urlset>\n";

/**
 * Published news for one language, from the same public API the news page uses.
 * Cached for an hour outside the web folder; on an API error the last good copy is
 * used, and with none the sitemap simply lists the pages without news.
 */
function syNewsArticles(int $langId): array
{
    $cache = sys_get_temp_dir() . '/socceryou-sitemap-news-' . md5(__DIR__) . '-' . $langId . '.json';
    if (is_file($cache) && filemtime($cache) > time() - 3600) {
        $cached = json_decode((string) file_get_contents($cache), true);
        if (is_array($cached)) {
            return $cached;
        }
    }

    $ctx = stream_context_create(['http' => ['timeout' => 5, 'ignore_errors' => true]]);
    $raw = @file_get_contents('https://api.socceryou.ch/frontend/get-news-page/' . $langId . '?page_type=news', false, $ctx);
    $data = $raw ? json_decode($raw, true) : null;

    if (!is_array($data) || empty($data['status']) || !isset($data['data'])) {
        $stale = is_file($cache) ? json_decode((string) file_get_contents($cache), true) : null;
        return is_array($stale) ? $stale : [];
    }

    $articles = [];
    foreach (['newsSliderData', 'latestNewsData'] as $list) {
        foreach ((array) ($data['data'][$list] ?? []) as $item) {
            if (empty($item['slug']) || (isset($item['is_active']) && (string) $item['is_active'] !== '1')) {
                continue;
            }
            $articles[$item['slug']] = ['slug' => (string) $item['slug'], 'updated_at' => (string) ($item['updated_at'] ?? '')];
        }
    }
    $articles = array_values($articles);
    @file_put_contents($cache, json_encode($articles));
    return $articles;
}
