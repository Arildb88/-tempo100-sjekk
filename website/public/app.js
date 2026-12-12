const statusContainer = document.querySelector('.service-status');
const statusLabel = document.querySelector('.status-label');
const languageButton = document.querySelector('.language-toggle');
const currentYear = document.querySelector('#year');

currentYear.textContent = new Date().getFullYear();

async function updateServiceStatus() {
  const lang = document.documentElement.lang === 'en' ? 'en' : 'nb';
  try {
    const response = await fetch('/api/status', { cache: 'no-store' });
    if (!response.ok) throw new Error('Service unavailable');
    const status = await response.json();
    statusContainer.classList.remove('is-offline');
    statusContainer.classList.add('is-online');
    statusLabel.textContent = lang === 'en' ? 'The lookup service is responding' : 'Oppslagstjenesten svarer';
    statusContainer.setAttribute('aria-label', status.mode === 'live'
      ? (lang === 'en' ? 'Live service is responding' : 'Live-tjenesten svarer')
      : (lang === 'en' ? 'Service is responding' : 'Tjenesten svarer'));
  } catch {
    statusContainer.classList.remove('is-online');
    statusContainer.classList.add('is-offline');
    statusLabel.textContent = lang === 'en' ? 'The lookup service is temporarily unavailable' : 'Oppslagstjenesten er midlertidig utilgjengelig';
    statusContainer.setAttribute('aria-label', statusLabel.textContent);
  }
}

function setLanguage(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-no][data-en]').forEach((element) => {
    element.textContent = element.dataset[lang];
  });
  languageButton.textContent = lang === 'nb' ? 'EN' : 'NO';
  languageButton.setAttribute('aria-label', lang === 'nb' ? 'Switch language to English' : 'Bytt språk til norsk');
  updateServiceStatus();
}

languageButton.addEventListener('click', () => {
  setLanguage(document.documentElement.lang === 'nb' ? 'en' : 'nb');
});

updateServiceStatus();
window.setInterval(updateServiceStatus, 60000);
