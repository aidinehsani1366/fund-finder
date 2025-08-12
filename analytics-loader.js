
/**
 * Consent-aware analytics loader
 * Configure via window.__analytics = { plausibleDomain: 'YOURDOMAIN.com', ga4Id: 'G-XXXX' };
 * Loads only after consent KEY ('ff_cc_v1') is set to '1' (localStorage or cookie).
 */
(function(){
  var CONSENT_KEY='ff_cc_v1';
  function hasConsent(){
    try { if (localStorage.getItem(CONSENT_KEY)==='1') return true; } catch(e){}
    return document.cookie.indexOf(CONSENT_KEY+'=1')>-1;
  }
  function loadScript(src, attrs){
    var s=document.createElement('script'); s.src=src; s.defer=true;
    if (attrs) Object.keys(attrs).forEach(function(k){ s.setAttribute(k, attrs[k]); });
    document.head.appendChild(s);
  }
  function load(){
    var cfg = window.__analytics || {};
    if (cfg.plausibleDomain){
      // Plausible self-host or cloud; use data-domain
      loadScript('https://plausible.io/js/script.js', {'data-domain': cfg.plausibleDomain});
    }
    if (cfg.ga4Id){
      // GA4
      loadScript('https://www.googletagmanager.com/gtag/js?id='+cfg.ga4Id);
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      window.gtag = gtag;
      gtag('js', new Date());
      gtag('config', cfg.ga4Id, {'anonymize_ip': true});
    }
  }
  // If consent already given, load immediately; else wait until user clicks the cookie bar "Accept"
  if (hasConsent()) { load(); }
  else {
    document.addEventListener('ff:consent', load, { once: true });
  }
})();
