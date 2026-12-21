/* Solo Vibing GA4. No Google tag or cookies before opt-in. */
const id = 'G-0LT07RZXK6';
if (/^G-[A-Z0-9]+$/.test(id)) {
  const key = 'solo_analytics_preference_v1';
  const known = new Set(['project_click','ride_select','ride_start','ride_complete','ride_load_error']);
  const direction = new Set(['east','west']);
  const params = new URLSearchParams(window.location.search);
  const cleanUrl = new URL(window.location.origin + window.location.pathname);
  for (const k of ['utm_source','utm_medium','utm_campaign','utm_content']) {
    const v = params.get(k);
    if (v && /^[a-z0-9][a-z0-9_-]{0,63}$/i.test(v)) cleanUrl.searchParams.set(k,v);
  }
  let ref = '';
  try { if (document.referrer) ref = new URL(document.referrer).origin; } catch {}
  const common = {page_location:cleanUrl.href, page_referrer:ref, page_title:document.title};
  let choice = 'unset', configured = false;
  try { choice = localStorage.getItem(key) || 'unset'; } catch {}
  if (navigator.globalPrivacyControl === true) choice = 'off';
  const queue = () => { window.dataLayer ??= []; return function(){window.dataLayer.push(arguments);}; };
  let gtag;
  function activate() {
    if (configured || choice !== 'on') return;
    configured = true;
    gtag = queue();
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js',new Date());
    gtag('config',id,{...common, send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:2592000});
    gtag('event','page_view',{...common,send_to:id});
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(tag);
  }
  window.soloMetrics = (name, dir) => {
    if(!configured || choice !== 'on' || !known.has(name)) return;
    const attr = {project:'hktram',send_to:id};
    if(direction.has(dir))attr.direction = dir;
    gtag('event',name,attr);
  };
  document.querySelector('a[data-project-route="hktram"]')?.addEventListener('click',()=>window.soloMetrics('project_click'));
  document.querySelectorAll('[data-solo-analytics]').forEach(p => {
    p.hidden = false; const button = p.querySelector('button');
    if (!button) return;
    function state() {
      button.textContent = navigator.globalPrivacyControl === true ? 'Analytics off (browser privacy signal)' : choice === 'on' ? 'Turn analytics off' : 'Allow optional analytics';
      button.disabled = navigator.globalPrivacyControl === true;
      button.setAttribute('aria-pressed', String(choice === 'on'));
    }
    button.addEventListener('click', () => {
      if (navigator.globalPrivacyControl === true) return;
      if (choice !== 'on' && !window.confirm('Allow optional Google Analytics for page views and gameplay counts? This is not required to play.')) return;
      choice = choice === 'on' ? 'off' : 'on';
      try { localStorage.setItem(key,choice); } catch {}
      if (choice === 'off') {
        window['ga-disable-' + id] = true;
        gtag?.('consent','update',{analytics_storage:'denied'});
        const cookieNames = ['_ga','_ga_' + id.slice(2)];
        for (const name of cookieNames) {
          document.cookie = name + '=; Max-Age=0; Path=/; SameSite=Lax; Secure';
          document.cookie = name + '=; Max-Age=0; Path=/; Domain=solovibing.com; SameSite=Lax; Secure';
        }
      } else {
        window['ga-disable-' + id] = false;
        if (configured) gtag?.('consent','update',{analytics_storage:'granted'});
        else activate();
      }
      state();
    });
    state();
  });
  activate();
}
