(() => {
  'use strict';
  const measurementId = 'G-72HEK7VD5T';
  const storageKey = 'plfinder-cookie-consent-v1';
  const maxAge = 180 * 24 * 60 * 60 * 1000;
  const texts = {
    es: ['Tu privacidad, tu elección', 'Solo activamos Google Analytics si lo aceptas. Puedes rechazar las cookies de analítica y seguir navegando.', 'Aceptar', 'Rechazar', 'Configurar', 'Guardar preferencias', 'Cookies de analítica (Google Analytics)', 'Utilizamos Google Analytics para medir las visitas y el uso de la web. Puede guardar cookies _ga y _ga_* durante un máximo de 2 años. Guardamos tu elección en este navegador durante 180 días mediante almacenamiento local. Puedes cambiarla desde «Configurar cookies» en el pie de página.', 'Cerrar'],
    en: ['Your privacy, your choice', 'We only activate Google Analytics if you accept. You can reject analytics cookies and continue browsing.', 'Accept', 'Reject', 'Settings', 'Save preferences', 'Analytics cookies (Google Analytics)', 'We use Google Analytics to measure visits and website usage. It may store _ga and _ga_* cookies for up to 2 years. We save your choice in this browser for 180 days using local storage. You can change it through “Cookie settings” in the footer.', 'Close'],
    fr: ['Votre vie privée, votre choix', 'Nous activons Google Analytics uniquement avec votre accord. Vous pouvez refuser les cookies de mesure et continuer à naviguer.', 'Accepter', 'Refuser', 'Configurer', 'Enregistrer les préférences', 'Cookies de mesure (Google Analytics)', 'Nous utilisons Google Analytics pour mesurer les visites et l’utilisation du site. Il peut conserver les cookies _ga et _ga_* pendant 2 ans au maximum. Votre choix est enregistré dans ce navigateur pendant 180 jours via le stockage local. Vous pouvez le modifier depuis « Paramètres des cookies » en pied de page.', 'Fermer'],
    pt: ['A sua privacidade, a sua escolha', 'Só ativamos o Google Analytics se aceitar. Pode rejeitar os cookies de análise e continuar a navegar.', 'Aceitar', 'Rejeitar', 'Configurar', 'Guardar preferências', 'Cookies de análise (Google Analytics)', 'Utilizamos o Google Analytics para medir as visitas e a utilização do site. Pode guardar cookies _ga e _ga_* durante um máximo de 2 anos. Guardamos a sua escolha neste navegador durante 180 dias através do armazenamento local. Pode alterá-la em «Configurar cookies» no rodapé.', 'Fechar']
  };
  const copy = texts[document.documentElement.lang] || texts.es;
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

  const banner = document.createElement('section');
  banner.className = 'cookie-banner';
  banner.setAttribute('aria-labelledby', 'cookie-title');
  banner.hidden = true;
  banner.innerHTML = `
    <div class="cookie-content">
      <h2 id="cookie-title">${copy[0]}</h2>
      <p>${copy[1]}</p>
      <div id="cookie-details" hidden>
        <p>${copy[7]}</p>
        <label class="cookie-option"><input type="checkbox" id="cookie-analytics"> ${copy[6]}</label>
        <button type="button" class="cookie-button" data-save>${copy[5]}</button>
      </div>
    </div>
    <div class="cookie-actions">
      <button type="button" class="cookie-button" data-accept>${copy[2]}</button>
      <button type="button" class="cookie-button" data-reject>${copy[3]}</button>
      <button type="button" class="cookie-button cookie-button-secondary" aria-expanded="false" aria-controls="cookie-details" data-configure>${copy[4]}</button>
      <button type="button" class="cookie-button cookie-button-secondary" data-close hidden>${copy[8]}</button>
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
    close.hidden = !consent;
    banner.hidden = false;
    if (expanded) checkbox.focus();
  }

  function dismiss() {
    banner.hidden = true;
    if (banner.contains(document.activeElement)) returnFocus?.focus();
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
  close.addEventListener('click', dismiss);
  banner.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && consent) dismiss();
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
