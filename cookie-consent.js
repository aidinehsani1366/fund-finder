
(function(){
  var KEY='ff_cc_v1';
  function accepted(){try{return localStorage.getItem(KEY)==='1'}catch(e){return document.cookie.indexOf(KEY+'=1')>-1}}
  function setAccepted(){try{localStorage.setItem(KEY,'1')}catch(e){document.cookie=KEY+'=1;path=/;max-age='+(60*60*24*365)}}
  if(accepted()) return;

  var bar=document.createElement('div');
  bar.setAttribute('role','dialog');
  bar.setAttribute('aria-label','Cookie consent');
  bar.style.cssText='position:fixed;inset:auto 0 0 0;background:#0b1020;color:#fff;padding:14px 16px;display:flex;gap:12px;align-items:center;justify-content:space-between;z-index:9999;box-shadow:0 -6px 24px rgba(2,6,23,.3)';
  bar.innerHTML='<div style="max-width:800px">We use cookies to analyze traffic and improve your experience. By using our site, you agree to our <a href="/privacy" style="color:#93c5fd;text-decoration:underline">Privacy Policy</a>.</div>';
  var btn=document.createElement('button');
  btn.textContent='Accept';
  btn.style.cssText='background:#3b82f6;color:#fff;border:0;border-radius:10px;padding:10px 14px;font-weight:600;cursor:pointer';
  btn.addEventListener('click',function(){ setAccepted(); document.body.removeChild(bar); try{document.dispatchEvent(new Event('ff:consent'));}catch(e){/*no-op*/} });
  bar.appendChild(btn);
  document.addEventListener('DOMContentLoaded',function(){ document.body.appendChild(bar); });
})();
