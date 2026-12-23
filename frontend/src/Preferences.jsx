import React, { createContext, useContext, useLayoutEffect, useState } from 'react';
import { Globe2, Moon, Sun, ChevronDown } from 'lucide-react';
import words from './messages.json';

const languages = { en: 'English', ar: 'العربية', zh: '简体中文' };
const Preferences = createContext(null);
export const usePreferences = () => useContext(Preferences);

export function PreferencesProvider({children}) {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('moneta_language');
    return Object.hasOwn(languages, saved) ? saved : 'en';
  });
  const [dark, setDark] = useState(() => localStorage.getItem('moneta_theme') === 'dark');
  const tr = key => words[lang]?.[key] ?? key;
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = lang === 'zh' ? 'zh-Hans' : lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    root.dataset.theme = dark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#17162f' : '#fcf8ed');
    document.title = tr('Moneta — Money, made meaningful.');
    localStorage.setItem('moneta_language',lang);
    localStorage.setItem('moneta_theme',root.dataset.theme);
  },[lang,dark]);
  return <Preferences.Provider value={{lang,setLang,dark,setDark,tr}}>{children}</Preferences.Provider>;
}

export function LanguagePicker() {
  const {lang,setLang,tr} = usePreferences();
  return <label className="locale-switch">
    <Globe2 size={18} aria-hidden="true"/>
    <span aria-hidden="true">{lang==='zh'?'中文':lang==='ar'?'عربي':'EN'}</span>
    <ChevronDown size={13} aria-hidden="true"/>
    <select aria-label={tr('Language')} value={lang} onChange={e=>setLang(e.target.value)}>
      {Object.entries(languages).map(([key,name])=><option key={key} lang={key} value={key}>{name}</option>)}
    </select>
  </label>;
}

export function DisplayControls() {
  const {dark,setDark,tr}=usePreferences();
  const label=tr(dark?'Light mode':'Dark mode');
  return <div className="display-controls"><LanguagePicker/>
    <button type="button" className="theme-switch" aria-label={label} title={label} onClick={()=>setDark(!dark)}>
      {dark?<Sun size={20}/>:<Moon size={20}/>}
    </button>
  </div>;
}
