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
// Live domains are normalised to https://www.<domain>; staging/testing keep their own host
$syOrigin = !$syIsOurSite ? 'https://www.socceryou.ch'
    : (preg_match('/^socceryou\./', $syBareHost) ? 'https://www.' . $syBareHost : 'https://' . $syBareHost);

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
// One address per page: no trailing slash (the .htaccess also redirects /agb/ -> /agb)
if ($syPath !== '/') {
    $syPath = rtrim($syPath, '/') ?: '/';
}
$syIsHome = ($syPath === '/');
$syEncodePath = fn ($p) => implode('/', array_map('rawurlencode', explode('/', $p)));
$syCanonical = $syOrigin . ($syIsHome ? '/' : $syEncodePath($syPath));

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
$syPageKeys = ['talent', 'clubs', 'about', 'pricing', 'faq', 'imprint', 'privacy', 'terms', 'contact'];
$syLocalSlugs = $sySlugs[$syEnding] ?? $sySlugs['co.uk'];

// Which page is this? ('home', 'news', one of $syPageKeys, or null for other pages)
$syPageKey = null;
$syRedirect = null;
$sySegments = $syIsHome ? [] : explode('/', ltrim($syPath, '/'));
if ($syIsHome) {
    $syPageKey = 'home';
} elseif (count($sySegments) === 1 && strtolower($sySegments[0]) === 'news') {
    $syPageKey = 'news';
} elseif (count($sySegments) === 1) {
    $seg = $sySegments[0];
    $localIndex = array_search($seg, $syLocalSlugs, true);
    if ($localIndex !== false) {
        $syPageKey = $syPageKeys[$localIndex];
    } else {
        // Another market's page name on this domain (e.g. /talanger on .ch):
        // send it to this market's own page so each page has one address.
        foreach ($sySlugs as $slugs) {
            $i = array_search($seg, $slugs, true);
            if ($i !== false) {
                $query = parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_QUERY);
                $syRedirect = $syOrigin . '/' . rawurlencode($syLocalSlugs[$i]) . ($query ? '?' . $query : '');
                break;
            }
        }
    }
}

// hreflang: the same page on every market, so Google treats e.g. .ch/kontakt (de-CH)
// and .at/kontakt (de-AT) as regional versions instead of duplicates.
$syHreflangCodes = [
    'co.uk' => 'en-GB', 'de' => 'de-DE', 'ch' => 'de-CH', 'fr' => 'fr-FR', 'es' => 'es-ES',
    'pt' => 'pt-PT', 'se' => 'sv-SE', 'dk' => 'da-DK', 'it' => 'it-IT', 'be' => 'fr-BE',
    'at' => 'de-AT', 'org' => 'en', 'al' => 'en-AL',
];
$syHreflangHtml = '';
$syIsProduction = $syIsOurSite && !preg_match('/^(staging|testing|testing-live)\./', $syBareHost);
if ($syPageKey !== null && $syIsProduction) {
    $urlFor = function ($ending) use ($syPageKey, $sySlugs, $syPageKeys) {
        $base = 'https://www.socceryou.' . $ending;
        if ($syPageKey === 'home') {
            return $base . '/';
        }
        if ($syPageKey === 'news') {
            return $base . '/news';
        }
        $slugs = $sySlugs[$ending] ?? $sySlugs['co.uk'];
        return $base . '/' . rawurlencode($slugs[array_search($syPageKey, $syPageKeys, true)]);
    };
    foreach ($syHreflangCodes as $ending => $code) {
        $syHreflangHtml .= '<link rel="alternate" hreflang="' . $code . '" href="' . htmlspecialchars($urlFor($ending)) . '">';
    }
    $syHreflangHtml .= '<link rel="alternate" hreflang="x-default" href="' . htmlspecialchars($urlFor('co.uk')) . '">';
}

// <title> per page and market, e.g. "Kontakt – SoccerYou Schweiz" / "Kontakt – SoccerYou Österreich"
$syLangOf = [
    'ch' => 'de', 'de' => 'de', 'at' => 'de', 'fr' => 'fr', 'be' => 'fr', 'it' => 'it', 'es' => 'es',
    'pt' => 'pt', 'dk' => 'da', 'se' => 'sv', 'co.uk' => 'en', 'org' => 'en', 'al' => 'en',
];
$syCountry = [
    'ch' => 'Schweiz', 'de' => 'Deutschland', 'at' => 'Österreich', 'fr' => 'France', 'be' => 'Belgique',
    'it' => 'Italia', 'es' => 'España', 'pt' => 'Portugal', 'dk' => 'Danmark', 'se' => 'Sverige',
    'co.uk' => 'UK', 'org' => 'Kosovo', 'al' => 'Albania',
];
$syPageNames = [
    'de' => ['talent' => 'Talente', 'clubs' => 'Clubs & Scouts', 'about' => 'Über uns', 'pricing' => 'Preise', 'faq' => 'FAQ', 'imprint' => 'Impressum', 'privacy' => 'Datenschutz', 'terms' => 'AGB', 'contact' => 'Kontakt', 'news' => 'News', 'home' => 'Fussball-Talentplattform'],
    'en' => ['talent' => 'Talents', 'clubs' => 'Clubs & Scouts', 'about' => 'About us', 'pricing' => 'Pricing', 'faq' => 'FAQ', 'imprint' => 'Imprint', 'privacy' => 'Privacy policy', 'terms' => 'Terms & conditions', 'contact' => 'Contact', 'news' => 'News', 'home' => 'Football talent platform'],
    'fr' => ['talent' => 'Talents', 'clubs' => 'Clubs & scouts', 'about' => 'À propos', 'pricing' => 'Tarifs', 'faq' => 'FAQ', 'imprint' => 'Mentions légales', 'privacy' => 'Politique de confidentialité', 'terms' => 'Conditions générales', 'contact' => 'Contact', 'news' => 'Actualités', 'home' => 'Plateforme de talents du football'],
    'it' => ['talent' => 'Talenti', 'clubs' => 'Club & scout', 'about' => 'Chi siamo', 'pricing' => 'Prezzi', 'faq' => 'FAQ', 'imprint' => 'Note legali', 'privacy' => 'Informativa sulla privacy', 'terms' => 'Termini e condizioni', 'contact' => 'Contatto', 'news' => 'Notizie', 'home' => 'Piattaforma di talenti calcistici'],
    'es' => ['talent' => 'Talentos', 'clubs' => 'Clubes y ojeadores', 'about' => 'Sobre nosotros', 'pricing' => 'Precios', 'faq' => 'Preguntas frecuentes', 'imprint' => 'Aviso legal', 'privacy' => 'Política de privacidad', 'terms' => 'Términos y condiciones', 'contact' => 'Contacto', 'news' => 'Noticias', 'home' => 'Plataforma de talentos de fútbol'],
    'pt' => ['talent' => 'Talentos', 'clubs' => 'Clubes e olheiros', 'about' => 'Sobre nós', 'pricing' => 'Preços', 'faq' => 'Perguntas frequentes', 'imprint' => 'Ficha técnica', 'privacy' => 'Política de privacidade', 'terms' => 'Termos e condições', 'contact' => 'Contacto', 'news' => 'Notícias', 'home' => 'Plataforma de talentos de futebol'],
    'da' => ['talent' => 'Talenter', 'clubs' => 'Klubber & spejdere', 'about' => 'Om os', 'pricing' => 'Priser', 'faq' => 'FAQ', 'imprint' => 'Impressum', 'privacy' => 'Privatlivspolitik', 'terms' => 'Vilkår og betingelser', 'contact' => 'Kontakt', 'news' => 'Nyheder', 'home' => 'Fodboldtalentplatform'],
    'sv' => ['talent' => 'Talanger', 'clubs' => 'Klubbar & scouter', 'about' => 'Om oss', 'pricing' => 'Priser', 'faq' => 'Vanliga frågor', 'imprint' => 'Impressum', 'privacy' => 'Integritetspolicy', 'terms' => 'Allmänna villkor', 'contact' => 'Kontakt', 'news' => 'Nyheter', 'home' => 'Plattform för fotbollstalanger'],
];
$syNames = $syPageNames[$syLangOf[$syEnding] ?? 'en'];
if (in_array($syEnding, ['de', 'at'], true)) {
    $syNames['home'] = 'Fußball-Talentplattform';
}
$syBrand = 'SoccerYou ' . ($syCountry[$syEnding] ?? '');
if ($syPageKey === 'home') {
    $syTitle = $syBrand . ' | ' . $syNames['home'];
} elseif ($syPageKey !== null) {
    $syTitle = $syNames[$syPageKey] . ' – ' . $syBrand;
} else {
    $syTitle = $syBrand;   // other pages: the app sets the real title (e.g. a news headline)
}
