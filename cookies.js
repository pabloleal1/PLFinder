(() => {
  'use strict';
  const measurementId = 'G-72HEK7VD5T';
  const storageKey = 'plfinder-cookie-consent-v1';
  const maxAge = 180 * 24 * 60 * 60 * 1000;
  const texts = {
    es: ['Cookies en esta web', 'Solo activamos Google Analytics si lo aceptas. Puedes rechazar las cookies de analítica y seguir navegando.', 'Aceptar', 'Rechazar', 'Configurar', 'Guardar preferencias', 'Cookies de analítica (Google Analytics)', 'Utilizamos Google Analytics para medir las visitas y el uso de la web. Puede guardar cookies _ga y _ga_* durante un máximo de 2 años. Guardamos tu elección en este navegador durante 180 días mediante almacenamiento local. Puedes cambiarla desde «Configurar cookies» en el pie de página.', 'Cerrar'],
    en: ['Cookies on this website', 'We only activate Google Analytics if you accept. You can reject analytics cookies and continue browsing.', 'Accept', 'Reject', 'Settings', 'Save preferences', 'Analytics cookies (Google Analytics)', 'We use Google Analytics to measure visits and website usage. It may store _ga and _ga_* cookies for up to 2 years. We save your choice in this browser for 180 days using local storage. You can change it through “Cookie settings” in the footer.', 'Close'],
    fr: ['Cookies sur ce site', 'Nous activons Google Analytics uniquement avec votre accord. Vous pouvez refuser les cookies de mesure et continuer à naviguer.', 'Accepter', 'Refuser', 'Configurer', 'Enregistrer les préférences', 'Cookies de mesure (Google Analytics)', 'Nous utilisons Google Analytics pour mesurer les visites et l’utilisation du site. Il peut conserver les cookies _ga et _ga_* pendant 2 ans au maximum. Votre choix est enregistré dans ce navigateur pendant 180 jours via le stockage local. Vous pouvez le modifier depuis « Paramètres des cookies » en pied de page.', 'Fermer'],
    pt: ['Cookies neste site', 'Só ativamos o Google Analytics se aceitar. Pode rejeitar os cookies de análise e continuar a navegar.', 'Aceitar', 'Rejeitar', 'Configurar', 'Guardar preferências', 'Cookies de análise (Google Analytics)', 'Utilizamos o Google Analytics para medir as visitas e a utilização do site. Pode guardar cookies _ga e _ga_* durante um máximo de 2 anos. Guardamos a sua escolha neste navegador durante 180 dias através do armazenamento local. Pode alterá-la em «Configurar cookies» no rodapé.', 'Fechar']
  };
  const copy = texts[document.documentElement.lang] || texts.es;
  const detailTexts = {
    es: ['PRIVACIDAD · PLFINDER', 'Preferencias de cookies', 'Preferencias esenciales', 'Recuerdan tu elección de cookies en este navegador.', 'Siempre activas', 'Nos ayudan a entender cómo se utiliza la web.', 'Puedes cambiar tu elección en cualquier momento desde el pie de página.'],
    en: ['PRIVACY · PLFINDER', 'Cookie preferences', 'Essential preferences', 'Remember your cookie choice in this browser.', 'Always active', 'Help us understand how the website is used.', 'You can change your choice at any time in the footer.'],
    fr: ['CONFIDENTIALITÉ · PLFINDER', 'Préférences des cookies', 'Préférences essentielles', 'Mémorisent votre choix de cookies dans ce navigateur.', 'Toujours actives', 'Nous aident à comprendre l’utilisation du site.', 'Vous pouvez modifier votre choix à tout moment en pied de page.'],
    pt: ['PRIVACIDADE · PLFINDER', 'Preferências de cookies', 'Preferências essenciais', 'Recordam a sua escolha de cookies neste navegador.', 'Sempre ativas', 'Ajudam-nos a compreender como o site é utilizado.', 'Pode alterar a sua escolha a qualquer momento no rodapé.']
  };
  const detailCopy = detailTexts[document.documentElement.lang] || detailTexts.es;
  const informationLabel = { es: 'Información sobre las cookies', en: 'Cookie information', fr: 'Informations sur les cookies', pt: 'Informações sobre cookies' }[document.documentElement.lang] || 'Información sobre las cookies';
  let consent = readConsent();
  let loaded = false;
  let returnFocus;
  window[`ga-disable-${measurementId}`] = true;

  function readConsent() {
    try {
      const value = JSON.parse(localStorage.getItem(storageKey));
      const age = Date.now() - value?.updatedAt;
      return value && typeof value.analytics === 'boolean' && Number.isFinite(age) && age >= 0 && age < maxAge ? value : null;
    } catch { return null; }
  }

  function clearAnalyticsCookies() {
    const hostParts = location.hostname.split('.');
    const domains = ['', ...hostParts.map((_, i) => hostParts.slice(i).join('.'))];
    const paths = ['/', ...location.pathname.split('/').slice(1, -1).map((_, i, parts) => '/' + parts.slice(0, i + 1).join('/'))];
    document.cookie.split(';').forEach((cookie) => {
      const name = cookie.split('=')[0].trim();
      if (!/^_ga(?:_|$)/.test(name)) return;
      domains.forEach((domain) => paths.forEach((path) => {
        document.cookie = `${name}=; Max-Age=0; path=${path}${domain ? `; domain=${domain}` : ''}`;
      }));
    });
  }

  function activateAnalytics() {
    window[`ga-disable-${measurementId}`] = false;
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_expires: 63072000
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.append(script);
  }

  const banner = document.createElement('dialog');
  banner.className = 'cookie-banner';
  banner.setAttribute('aria-labelledby', 'cookie-title');
  banner.hidden = true;
  banner.innerHTML = `
    <div class="cookie-heading">
      <h2 id="cookie-title" tabindex="-1">${copy[0]}</h2>
      <button type="button" class="cookie-close" data-close hidden aria-label="${copy[8]}"><span aria-hidden="true">×</span></button>
    </div>
    <div class="cookie-content">
      <p class="cookie-intro">${copy[1]}</p>
      <p class="cookie-information">${copy[7]}</p>
      <div id="cookie-details" hidden>
        <p class="cookie-preferences-heading">${detailCopy[1]}</p>
        <div class="cookie-category">
          <div><h3>${detailCopy[2]}</h3><p>${detailCopy[3]}</p></div>
          <span class="cookie-status">${detailCopy[4]}</span>
        </div>
        <label class="cookie-category cookie-option" for="cookie-analytics">
          <span><span class="cookie-category-title">${copy[6]}</span><span class="cookie-category-description">${detailCopy[5]}</span></span>
          <input type="checkbox" id="cookie-analytics" role="switch">
        </label>
        <details class="cookie-explanation"><summary>${informationLabel}</summary><p>${copy[7]}</p></details>
        <button type="button" class="cookie-button cookie-save" data-save>${copy[5]}</button>
      </div>
    </div>
    <div class="cookie-lower">
    <div class="cookie-actions">
      <button type="button" class="cookie-button" data-accept>${copy[2]}</button>
      <button type="button" class="cookie-button" data-reject>${copy[3]}</button>
      <button type="button" class="cookie-button cookie-button-secondary" aria-expanded="false" aria-controls="cookie-details" data-configure>${copy[4]}<svg aria-hidden="true" viewBox="0 0 16 16" fill="none"><path d="m6 4 4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    </div>
    <p class="cookie-footnote">${detailCopy[6]}</p>
    <svg class="cookie-illustration" viewBox="0 0 170 145" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <mask id="cookie-bite-mask"><rect width="170" height="145" fill="white"/><circle cx="146" cy="42" r="16" fill="black"/><circle cx="157" cy="65" r="15" fill="black"/><circle cx="128" cy="30" r="12" fill="black"/></mask>
      </defs>
      <g transform="rotate(-18 58 67)">
        <circle cx="58" cy="67" r="43" fill="#d5b68b" stroke="#856345" stroke-width="2"/>
        <circle cx="58" cy="67" r="35" stroke="#b59167" stroke-width="1.5" stroke-dasharray="2 7" stroke-linecap="round"/>
        <path d="m39 46 7-2 3 7-8 3Zm29 0 7 3-2 7-7-2ZM34 71l7-3 4 7-8 4Zm25-9 7 2-1 8-8-2Zm12 23 7-3 4 6-7 4Zm-25 3 5-2 3 5-5 3Z" fill="#6f4e37"/>
      </g>
      <g mask="url(#cookie-bite-mask)">
        <circle cx="109" cy="87" r="45" fill="#e4c69d" stroke="#856345" stroke-width="2"/>
        <circle cx="109" cy="87" r="37" stroke="#bd9b70" stroke-width="1.5" stroke-dasharray="2 7" stroke-linecap="round"/>
        <path d="m88 62 8-2 2 8-7 2Zm18 17 8-3 3 8-8 3Zm-26 20 7-3 4 7-8 3Zm43 6 6-4 5 6-7 4Zm-23 13 5-2 3 6-6 2Zm29-36 6 1-1 6-6-1Z" fill="#6f4e37"/>
      </g>
      <path d="m150 97 5-2 3 5-5 3Zm-6 19 4 1-1 4-4-1Zm13-5 3-1 1 3-3 1Z" fill="#b58b5e"/>
    </svg>
    </div>`;
  document.body.append(banner);
  const details = banner.querySelector('#cookie-details');
  const checkbox = banner.querySelector('#cookie-analytics');
  const configure = banner.querySelector('[data-configure]');
  const close = banner.querySelector('[data-close]');

  function showPreferences(expanded) {
    returnFocus = document.activeElement;
    checkbox.checked = consent?.analytics === true;
    details.hidden = !expanded;
    configure.setAttribute('aria-expanded', String(expanded));
    close.hidden = false;
    banner.hidden = false;
    if (!banner.open) banner.showModal();
    if (expanded) checkbox.focus();
    else banner.querySelector("#cookie-title").focus();
  }

  function dismiss() {
    banner.close();
    banner.hidden = true;
    returnFocus?.focus();
  }

  function save(analytics) {
    consent = { analytics, updatedAt: Date.now() };
    try { localStorage.setItem(storageKey, JSON.stringify(consent)); } catch { /* Keep this choice for the current page if storage is unavailable. */ }
    window[`ga-disable-${measurementId}`] = !analytics;
    dismiss();
    if (analytics) activateAnalytics();
    else {
      clearAnalyticsCookies();
      // Unload the tag and its automatic event listeners after withdrawing consent.
      if (loaded) location.reload();
    }
  }

  banner.querySelector('[data-accept]').addEventListener('click', () => save(true));
  banner.querySelector('[data-reject]').addEventListener('click', () => save(false));
  banner.querySelector('[data-save]').addEventListener('click', () => save(checkbox.checked));
  configure.addEventListener('click', () => {
    details.hidden = !details.hidden;
    configure.setAttribute('aria-expanded', String(!details.hidden));
  });
  close.addEventListener('click', () => consent ? dismiss() : save(false));
  banner.addEventListener('cancel', (event) => {
    event.preventDefault();
    if (consent) dismiss();
    else save(false);
  });
  document.querySelectorAll('[data-cookie-settings]').forEach((button) => {
    button.addEventListener('click', () => showPreferences(true));
  });
  window.addEventListener('storage', (event) => {
    if (event.key === storageKey || event.key === null) location.reload();
  });
  if (consent?.analytics) activateAnalytics();
  else clearAnalyticsCookies();
  if (!consent) showPreferences(false);
})();
