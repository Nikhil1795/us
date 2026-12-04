import localeConfig from '../locale-config.js';

export const SITES = [
  { host: 'main--us--nikhil1795.aem.page', label: 'English (US)' },
  { host: 'main--behrcanada--nikhil1795.aem.page', label: 'English (Canada)' },
  { host: 'main--behrcanadafrench--nikhil1795.aem.page', label: 'Français (Canada)' },
  { host: 'main--behrmexico--nikhil1795.aem.page', label: 'Español (México)' },
];

export function applyLocale() {
  document.documentElement.lang = localeConfig.lang;
}
