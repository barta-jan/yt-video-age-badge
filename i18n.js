// Video Age Badge for YouTube – UI strings (English is the default language)
// Shared by content.js and options.js.
(() => {
  'use strict';

  const STRINGS = {
    en: {
      badge: 'ARCHIVE',
      dateLocale: 'en-GB',
      ageUnderYear: 'less than a year ago',
      ageOneYear: 'a year ago',
      ageYears: (n) => `${n} years ago`,
      publishedOn: (d) => `Video published on ${d}`,
      fetchFailed: 'Could not determine the video date:',

      settingsTitle: 'Video Age Badge – settings',
      language: 'Language',
      thresholdYears: 'Show on videos older than (years)',
      position: 'Badge position',
      posTopLeft: 'Top left',
      posTopRight: 'Top right',
      posBottomLeft: 'Bottom left',
      posBottomRight: 'Bottom right',
      opacity: 'Visibility:',
      showDetail: 'Show year and age of the video',
      saved: 'Saved ✓',
      disclaimer: 'Experimental, unofficial add-on. Use at your own risk. Not affiliated with YouTube or Google.'
    },
    cs: {
      badge: 'ARCHIV',
      dateLocale: 'cs-CZ',
      ageUnderYear: 'méně než rok',
      ageOneYear: 'před rokem',
      ageYears: (n) => `před ${n} lety`,
      publishedOn: (d) => `Video zveřejněno ${d}`,
      fetchFailed: 'Nepodařilo se zjistit datum videa:',

      settingsTitle: 'Video Age Badge – nastavení',
      language: 'Jazyk',
      thresholdYears: 'Zobrazit u videí starších než (roky)',
      position: 'Umístění loga',
      posTopLeft: 'Vlevo nahoře',
      posTopRight: 'Vpravo nahoře',
      posBottomLeft: 'Vlevo dole',
      posBottomRight: 'Vpravo dole',
      opacity: 'Viditelnost:',
      showDetail: 'Zobrazit rok a stáří videa',
      saved: 'Uloženo ✓',
      disclaimer: 'Experimentální, neoficiální doplněk. Používáš na vlastní nebezpečí. Nemá nic společného s YouTube ani Googlem.'
    }
  };

  globalThis.YTA_I18N = {
    DEFAULT_LANGUAGE: 'en',
    LANGUAGES: { en: 'English', cs: 'Čeština' },
    t(lang) {
      return STRINGS[lang] || STRINGS.en;
    }
  };
})();
