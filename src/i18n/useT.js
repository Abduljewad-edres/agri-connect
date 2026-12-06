import { useApp } from '../context/AppContext';
import translations from './translations';

export function useT() {
  const { language } = useApp();
  const dict = translations[language] || translations.en;
  return (key) => dict[key] || translations.en[key] || key;
}
