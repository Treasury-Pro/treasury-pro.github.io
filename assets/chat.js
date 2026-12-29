// The support chat: Chatwoot's website widget, served by support.treasury.pro. It uses the same TreasuryPro website
// inbox as app.treasury.pro (see the app's docs/support-chat.md), so www.treasury.pro must be one of that inbox's website
// domains in Chatwoot. Visitors here are not signed in, so they chat anonymously; the custom attribute `site` tells the
// support team the conversation started on the public site rather than in the app.
(() => {
  'use strict';
  if (window.tpSupportChat) return;
  window.tpSupportChat = true;

  const baseUrl = 'https://support.treasury.pro';
  const websiteToken = '7feHtTTJzgkXAqgecu5ryj1X'; // public: every visitor's browser receives it

  window.chatwootSettings = { position: 'right', type: 'standard', darkMode: 'light' };

  window.addEventListener('chatwoot:ready', () => {
    if (window.$chatwoot) window.$chatwoot.setCustomAttributes({ site: location.hostname });
  });

  function load() {
    const script = document.createElement('script');
    script.src = baseUrl + '/packs/js/sdk.js';
    script.async = true;
    script.onload = () => window.chatwootSDK && window.chatwootSDK.run({ websiteToken, baseUrl });
    document.head.appendChild(script);
  }

  // Loaded after the page itself, so the chat never delays the page's content.
  if (document.readyState === 'complete') load();
  else window.addEventListener('load', load, { once: true });
})();
