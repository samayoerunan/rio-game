const listEl = document.getElementById('list');
const inputEl = document.getElementById('domainInput');

const render = (domains) => {
  listEl.innerHTML = '';
  domains.forEach(domain => {
    const li = document.createElement('li');
    li.textContent = domain;
    const btn = document.createElement('button');
    btn.textContent = '削除';
    btn.className = 'del';
    btn.onclick = () => {
      const updated = domains.filter(d => d !== domain);
      chrome.storage.local.set({ domains: updated }, () => render(updated));
    };
    li.appendChild(btn);
    listEl.appendChild(li);
  });
};

const addDomain = (raw) => {
  const domain = raw.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0].trim();
  if (!domain) return;
  chrome.storage.local.get({ domains: ["freem.ne.jp", "matome-plus.com"] }, (data) => {
    if (!data.domains.includes(domain)) {
      const updated = [...data.domains, domain];
      chrome.storage.local.set({ domains: updated }, () => {
        render(updated);
        chrome.tabs.reload();
      });
    }
  });
};

chrome.storage.local.get({ domains: ["freem.ne.jp", "matome-plus.com"] }, (data) => render(data.domains));

document.getElementById('addManual').onclick = () => {
  addDomain(inputEl.value);
  inputEl.value = '';
};

document.getElementById('addCurrent').onclick = () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]?.url) addDomain(tabs[0].url);
  });
};
