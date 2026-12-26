(() => {
  // Set this to the GA4 Web data stream's measurement ID to enable analytics.
  const measurementId = 'G-5MT91JT05X';
  if (!measurementId) return;

  window.dataLayer = window.dataLayer || [];

  function gtag() {
    window.dataLayer.push(arguments);
  }

  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', measurementId);

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(tag);

  function trackPlayClick(event) {
    if (event.type === 'auxclick' && event.button !== 1) return;

    const link = event.target.closest?.('a[data-play-location]');
    if (!link) return;

    const appPackage = new URL(link.href).searchParams.get('id');
    gtag('event', 'click_play_store', {
      button_location: link.dataset.playLocation,
      app_package: appPackage,
    });
  }

  document.addEventListener('click', trackPlayClick);
  document.addEventListener('auxclick', trackPlayClick);
})();
