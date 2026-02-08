import { atomWithLocalStorage } from './utils';

const defaultLang = () => {
  return 'ru-RU';
};

const lang = atomWithLocalStorage('lang', defaultLang());

export default { lang };
