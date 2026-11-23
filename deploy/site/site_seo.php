<?php
/**
 * SY-02: per-domain SEO values for the raw HTML (what crawlers see before JavaScript).
 *
 * All 13 SoccerYou domains serve the same prerendered index.php, so the language,
 * canonical URL and the page list for robots/sitemap are worked out here from the
 * requested host. Included at the very top of index.php, robots.php and sitemap.php.
 * Contains no secrets.
 */

$syHost = strtolower(preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? 'www.socceryou.ch'));
$syBareHost = preg_replace('/^www\./', '', $syHost);

// Domain ending: "co.uk" or the last label ("ch", "es", ...)
$syEnding = substr($syBareHost, -6) === '.co.uk' ? 'co.uk' : substr(strrchr($syBareHost, '.') ?: '.ch', 1);

// Only real SoccerYou domains get the normalised https://www. origin
$syIsOurSite = (bool) preg_match('/^((staging|testing|testing-live)\.)?socceryou\.(ch|de|it|fr|co\.uk|es|pt|be|dk|se|al|at|org)$/', $syBareHost);
$syOrigin = $syIsOurSite ? 'https://www.' . $syBareHost : 'https://www.socceryou.ch';

// Default language per market (matches GlobalSettingsService default languages)
$syMarketLang = [
    'ch' => 'de-CH', 'de' => 'de-DE', 'at' => 'de-AT', 'it' => 'it-IT', 'fr' => 'fr-FR',
    'be' => 'fr-BE', 'es' => 'es-ES', 'pt' => 'pt-PT', 'dk' => 'da-DK', 'se' => 'sv-SE',
    'co.uk' => 'en-GB', 'org' => 'en', 'al' => 'en',
];
$syHtmlLang = $syMarketLang[$syEnding] ?? 'en';

// Current path (no query string), used for the canonical URL
$syPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$syPath = '/' . ltrim(rawurldecode($syPath), '/');
if (in_array(strtolower($syPath), ['/index.php', '/index', '/home'], true)) {
    $syPath = '/';
}
$syIsHome = ($syPath === '/');
$syCanonical = $syOrigin . ($syIsHome ? '/' : implode('/', array_map('rawurlencode', explode('/', $syPath))));

// Public page slugs per market (same as DomainSlugService; .org/.al use the English ones)
$sySlugs = [
    'co.uk' => ['talents', 'clubs-scouts', 'about-us', 'pricing', 'faq', 'imprint', 'privacy', 'terms-conditions', 'contact'],
    'ch'    => ['talente', 'clubs-scouts', 'ueber-uns', 'preise', 'faq', 'impressum', 'datenschutz', 'agb', 'kontakt'],
    'de'    => ['talente', 'clubs-scouts', 'ueber-uns', 'preise', 'faq', 'impressum', 'datenschutz', 'agb', 'kontakt'],
    'at'    => ['talente', 'clubs-scouts', 'ueber-uns', 'preise', 'faq', 'impressum', 'datenschutz', 'agb', 'kontakt'],
    'fr'    => ['talents', 'clubs-scouts', 'a-propos', 'tarifs', 'faq', 'mentions-legales', 'politique-de-confidentialite', 'conditions-generales', 'contact'],
    'be'    => ['talents', 'clubs-scouts', 'a-propos', 'tarifs', 'faq', 'mentions-legales', 'politique-de-confidentialite', 'conditions-generales', 'contact'],
    'es'    => ['talentos', 'clubes-scouts', 'acerca-de', 'precios', 'faq', 'aviso-legal', 'politica-de-privacidad', 'terminos-condiciones', 'contacto'],
    'pt'    => ['talentos', 'clubes-olheiros', 'sobre', 'preceos', 'faq', 'impressum', 'política-de-privacidade', 'termos-e-condicoees', 'contato'],
    'it'    => ['talenti', 'clubs-scouts', 'informazioni-su', 'prezzi', 'faq', 'impronta', 'politica-sulla-privacy', 'termini-condizioni', 'contatto'],
    'se'    => ['talanger', 'klubbar-scouter', 'om', 'prissaettning', 'faq', 'impressum', 'integritetspolicy', 'allmaenna-villkor', 'kontakt'],
    'dk'    => ['talenter', 'clubber-spejdere', 'om', 'priser', 'faq', 'impressum', 'privatlivspolitik', 'vilkaer-og-betingelser', 'kontakt'],
];
$syPages = array_merge($sySlugs[$syEnding] ?? $sySlugs['co.uk'], ['news']);
