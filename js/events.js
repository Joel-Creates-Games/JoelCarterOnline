(() => {
  const startTime = Date.now();
  let leaveSent = false;

  // 1. Track when a visitor leaves the page (and how long they stayed)
  function trackLeave() {
    if (leaveSent || typeof window.umami === 'undefined') return;
    leaveSent = true;

    const seconds = Math.round((Date.now() - startTime) / 1000);
    window.umami.track('page-leave', {
      page: window.location.pathname,
      seconds: seconds
    });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      trackLeave();
    }
  });

  window.addEventListener('pagehide', trackLeave);

  // 2. Auto-tag outbound links (Steam, LinkedIn, GitHub, itch.io, etc.)
  function tagOutboundLinks() {
    document.querySelectorAll('a').forEach((a) => {
      const isWebLink = a.protocol === 'http:' || a.protocol === 'https:';
      if (isWebLink && a.host !== window.location.host && !a.getAttribute('data-umami-event')) {
        a.setAttribute('data-umami-event', 'outbound-link-click');
        a.setAttribute('data-umami-event-url', a.href);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', tagOutboundLinks);
  } else {
    tagOutboundLinks();
  }
})();