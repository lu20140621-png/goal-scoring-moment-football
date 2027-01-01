(() => {
  const edition = document.querySelector('link[rel="alternate"]');
  if (edition && document.documentElement.lang === 'en' && /^zh(?:-|$)/i.test(new URLSearchParams(location.search).get('lang') || '')) {
    location.replace(edition.href + location.hash);
    return;
  }
  function revealHash() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target = document.getElementById(id);
    if (!target) return;
    let node = target;
    while (node) {
      if (node.tagName === 'DETAILS') node.open = true;
      node = node.parentElement;
    }
    if (target.matches('.chapter')) target.querySelector('details').open = true;
    target.scrollIntoView({block:'start'});
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link && link.hash === location.hash) revealHash();
  });
  addEventListener('hashchange', revealHash);
  if (location.hash) requestAnimationFrame(revealHash);
  const input = document.getElementById('search');
  if (!input) return;
  const refs = [...document.querySelectorAll('.tile .card-ref')];
  const status = document.getElementById('searchInfo');
  const results = document.getElementById('searchResults');
  refs.forEach((ref, index) => { ref.id = 'reference-card-' + (index + 1); });
  function search() {
    const term = input.value.trim().toLowerCase();
    results.replaceChildren();
    if (!term) { status.textContent = ''; return; }
    let count = 0;
    for (const ref of refs) {
      const words = ref.textContent + ' ' + (ref.closest('.tile').dataset.search || '');
      if (!words.toLowerCase().includes(term)) continue;
      const link = document.createElement('a');
      link.href = '#' + ref.id;
      link.textContent = ref.querySelector('summary').textContent;
      results.append(link);
      count++;
    }
    status.textContent = count === 1 ? '1 matching card' : count + ' matching cards';
  }
  input.addEventListener('input', search);
})();
