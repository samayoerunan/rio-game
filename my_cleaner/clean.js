chrome.storage.local.get({ domains: ["freem.ne.jp", "matome-plus.com"] }, (data) => {
  const currentHost = location.hostname;
  const isTarget = data.domains.some(d => currentHost === d || currentHost.endsWith('.' + d));
  if (!isTarget) return;

  const cleanPage = () => {
    document.querySelectorAll('a[href^="http"]').forEach(link => {
      try {
        const linkHost = new URL(link.href).hostname;
        if (linkHost !== currentHost && !linkHost.endsWith('.' + currentHost)) {
          if (!link.closest('main, #contents, .description') || link.querySelector('img')) {
            const wrapper = link.closest('li, .ad, .banner, .pr') || link;
            wrapper.style.display = 'none';
          }
        }
      } catch (e) {}
    });

    document.querySelectorAll('.adsbygoogle, iframe[src*="google"], iframe[src*="doubleclick"], div[style*="position: fixed"], div[style*="position:fixed"]').forEach(el => {
      if (!el.closest('header, nav')) {
        el.style.display = 'none';
      }
    });
  };

  cleanPage();
  new MutationObserver(cleanPage).observe(document.body, { childList: true, subtree: true });
});
