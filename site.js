(function () {
  const savedLanguage = window.localStorage.getItem('bhftLegalLanguage');
  const browserLanguage = (navigator.language || 'en').toLowerCase();
  const initialLanguage = savedLanguage || (browserLanguage.startsWith('ar') ? 'ar' : 'en');

  function setLanguage(language) {
    const safeLanguage = language === 'ar' ? 'ar' : 'en';
    document.documentElement.lang = safeLanguage;
    document.body.dir = safeLanguage === 'ar' ? 'rtl' : 'ltr';
    window.localStorage.setItem('bhftLegalLanguage', safeLanguage);

    document.querySelectorAll('[data-set-language]').forEach((button) => {
      const isActive = button.getAttribute('data-set-language') === safeLanguage;
      button.setAttribute('aria-pressed', String(isActive));
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    setLanguage(initialLanguage);
    document.querySelectorAll('[data-set-language]').forEach((button) => {
      button.addEventListener('click', function () {
        setLanguage(button.getAttribute('data-set-language'));
      });
    });
  });
})();
