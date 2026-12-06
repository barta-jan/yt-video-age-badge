const I18N = globalThis.YTA_I18N;

const DEFAULTS = {
  language: I18N.DEFAULT_LANGUAGE,
  thresholdYears: 1,
  position: 'bottom-left',
  opacity: 0.8,
  showDetail: true
};

const $ = (id) => document.getElementById(id);
let lang = DEFAULTS.language;

function applyLanguage(newLang) {
  lang = newLang;
  const t = I18N.t(lang);
  document.documentElement.lang = lang;
  document.title = t.settingsTitle;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const text = t[el.dataset.i18n];
    if (typeof text === 'string') el.textContent = text;
  });
}

function showOpacity(v) {
  $('opacityVal').textContent = Math.round(v * 100) + ' %';
}

function save() {
  const thresholdYears = Math.max(0.5, parseFloat($('thresholdYears').value) || 1);
  chrome.storage.sync.set({
    language: $('language').value,
    thresholdYears,
    position: $('position').value,
    opacity: parseFloat($('opacity').value),
    showDetail: $('showDetail').checked
  }, () => {
    $('status').textContent = I18N.t(lang).saved;
    setTimeout(() => ($('status').textContent = ''), 1200);
  });
}

for (const [code, name] of Object.entries(I18N.LANGUAGES)) {
  $('language').add(new Option(name, code));
}
applyLanguage(lang);

chrome.storage.sync.get(DEFAULTS, (s) => {
  $('language').value = s.language;
  $('thresholdYears').value = s.thresholdYears;
  $('position').value = s.position;
  $('opacity').value = s.opacity;
  $('showDetail').checked = s.showDetail;
  showOpacity(s.opacity);
  applyLanguage(s.language);
});

$('language').addEventListener('change', (e) => {
  applyLanguage(e.target.value);
  save();
});
$('thresholdYears').addEventListener('change', save);
$('position').addEventListener('change', save);
$('showDetail').addEventListener('change', save);
$('opacity').addEventListener('input', (e) => showOpacity(e.target.value));
$('opacity').addEventListener('change', save);
