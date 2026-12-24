// Search for the help: on the first search it reads every help page (listed in /help/pages.json) and splits each
// into its headings, so the index always matches the pages and nobody has to keep one up to date.
(function () {
  const input = document.getElementById('help-search');
  const results = document.getElementById('help-results');
  if (!input || !results) return;

  let index = null;

  async function load() {
    if (index) return index;
    const urls = await (await fetch('/help/pages.json')).json();
    const pages = await Promise.all(urls.map(async (url) => {
      try {
        const html = await (await fetch(url)).text();
        return { url, doc: new DOMParser().parseFromString(html, 'text/html') };
      } catch { return null; }
    }));
    index = [];
    for (const page of pages.filter(Boolean)) {
      const main = page.doc.querySelector('.help-content');
      if (!main) continue;
      const pageTitle = (main.querySelector('h1') || {}).textContent || page.url;
      let entry = { title: pageTitle, area: '', url: page.url, text: '' };
      index.push(entry);
      for (const node of main.children) {
        if ((node.tagName === 'H2' || node.tagName === 'H3') && node.id) {
          entry = { title: node.textContent, area: pageTitle, url: page.url + '#' + node.id, text: '' };
          index.push(entry);
        } else {
          entry.text += ' ' + node.textContent;
        }
      }
    }
    return index;
  }

  function score(entry, words) {
    const title = entry.title.toLowerCase();
    const text = (entry.text + ' ' + entry.area).toLowerCase();
    let total = 0;
    for (const w of words) {
      if (title.includes(w)) total += 10;
      else if (text.includes(w)) total += 1;
      else return 0;
    }
    return total;
  }

  function render(matches, query) {
    results.hidden = false;
    results.replaceChildren();
    if (matches.length === 0) {
      const p = document.createElement('p');
      p.textContent = 'No topics match "' + query + '".';
      results.append(p);
      return;
    }
    const list = document.createElement('ol');
    for (const m of matches) {
      const a = document.createElement('a');
      a.href = m.url;
      a.textContent = m.title;
      if (m.area) {
        const area = document.createElement('span');
        area.className = 'help-result-area';
        area.textContent = m.area;
        a.append(area);
      }
      const li = document.createElement('li');
      li.append(a);
      list.append(li);
    }
    results.append(list);
  }

  let timer;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    const query = input.value.trim();
    if (query.length < 2) { results.hidden = true; return; }
    timer = setTimeout(async () => {
      const words = query.toLowerCase().split(/\s+/);
      const entries = await load();
      const matches = entries
        .map((e) => ({ e, s: score(e, words) }))
        .filter((x) => x.s > 0)
        .sort((a, b) => b.s - a.s)
        .slice(0, 12)
        .map((x) => x.e);
      if (input.value.trim() === query) render(matches, query);
    }, 150);
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { input.value = ''; results.hidden = true; }
  });
})();
