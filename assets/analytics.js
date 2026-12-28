/* Google Analytics for hiteshdua.com: property G-CNLBRH0G70, through the Google tag GTM-TVDPSXGT.
   Same rules as travelmapstudio.com: visitors in the EEA, the UK and Switzerland get no analytics
   cookies, and nothing collected here is used for ads. Every page loads this file, so change it here only. */
(() => {
  if (location.hostname !== 'hiteshdua.com') return; // previews and local copies don't count as visits

  window.dataLayer = window.dataLayer || [];
  const gtag = window.gtag = function () { window.dataLayer.push(arguments); };

  const noAds = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
  gtag('consent', 'default', { ...noAds, analytics_storage: 'denied', region: [
    'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT',
    'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH'] });
  gtag('consent', 'default', { ...noAds, analytics_storage: 'granted' });

  // The short links (/p/1, /p/2 …) redirect here and leave a note of where the visitor came from.
  // Without it, everyone who taps one in an Instagram DM would be counted as a direct visit.
  try {
    const from = sessionStorage.getItem('hd-from');
    sessionStorage.removeItem('hd-from');
    if (from) gtag('set', { page_referrer: from });
  } catch {}

  gtag('js', new Date());
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-TVDPSXGT';
  document.head.appendChild(tag);
})();
