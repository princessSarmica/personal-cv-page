import { ui, defaultLang } from "./ui";

export type Lang = keyof typeof ui;
export type UIKey = keyof (typeof ui)[typeof defaultLang];

export function useTranslations(lang: string | undefined) {
  const activeLang: Lang = lang && lang in ui ? (lang as Lang) : defaultLang;

  return function t(key: UIKey): string {
    // Anything not translated yet shows in English.
    return ui[activeLang][key] ?? ui[defaultLang][key];
  };
}
