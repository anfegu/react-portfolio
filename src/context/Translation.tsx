import { FiGlobe, FiCheck } from "react-icons/fi";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { createContext, ReactNode, useContext, useEffect, useRef, useState } from "react";

const languages = {
  en: "English", es: "Español", fr: "Français", de: "Deutsch", it: "Italiano",
  pt: "Português", ru: "Русский", zh: "中文", ja: "日本語", ko: "한국어",
};
const Language = createContext({ lang: "en", change: (code: string) => {} });
const cache = new Map<string, Promise<string>>();

const spanish: Record<string, string> = {
  Portfolio: "Portafolio", Home: "Inicio", About: "Sobre mí", Work: "Proyectos",
  Contact: "Contacto", "About Me": "Sobre mí", "Contact To Work": "Trabajemos juntos",
  "Get in Touch": "Contáctame", "Send A Message": "Envíame un mensaje",
  Financial: "Finanzas", Blockchain: "Blockchain", Backend: "Backend", Frontend: "Frontend",
};

function translate(text: string, lang: string) {
  if (lang === "es" && Object.hasOwnProperty.call(spanish, text)) return Promise.resolve(spanish[text]);
  const params = new URLSearchParams({client: "gtx", sl: "en", tl: lang, dt: "t", q: text});
  const url = "https://translate.googleapis.com/translate_a/single?" + params;
  const saved = cache.get(url);
  if (saved) return saved;
  const request = fetch(url).then(response => {
    if (!response.ok) throw new Error(response.statusText);
    return response.json();
  }).then(data => data[0].map((part: string[]) => part[0]).join("") || text)
    .catch(() => {
      cache.delete(url);
      return text;
    });
  cache.set(url, request);
  return request;
}

export function TranslationProvider({ children }: { children: ReactNode }) {
  const [lang, change] = useState(() => {
    let code = navigator.language.split("-")[0];
    try { code = localStorage.getItem("preferredLanguage") || code; } catch {}
    return Object.keys(languages).includes(code) ? code : "en";
  });
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return <Language.Provider value={{lang, change}}>{children}</Language.Provider>;
}

export function LanguageSelector() {
  const {lang, change} = useContext(Language);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  function close() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  function select(code: string) {
    change(code);
    try { localStorage.setItem("preferredLanguage", code); } catch {}
    close();
  }

  return (
    <div className="language-selector" ref={root}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (open && event.key === "Escape") close();
      }}>
      <button type="button" className="language-trigger" ref={trigger}
        aria-label={useText("Language") + ": " + lang.toUpperCase()}
        aria-expanded={open} onClick={() => setOpen(!open)}>
        <FiGlobe size={19} aria-hidden="true" />
        {lang.toUpperCase()}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div className="language-options"
            initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }} transition={{ duration: reduced ? 0 : 0.16 }}>
            {Object.entries(languages).map(([code, name]) => (
              <button key={code} type="button" lang={code} aria-pressed={lang === code}
                onClick={() => select(code)}>
                {name}
                {lang === code && <FiCheck aria-hidden="true" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function useText(text: string, es?: string) {
  const {lang} = useContext(Language);
  const localText = lang === "es" ? es : undefined;
  const [result, setResult] = useState({lang: "", text: "", value: ""});
  useEffect(() => {
    if (localText || !text || lang === "en") return;
    let active = true;
    translate(text, lang).then(value => {
      if (active) setResult({lang, text, value});
    });
    return () => { active = false; };
  }, [text, lang, localText]);
  if (localText) return localText;
  return result.lang === lang && result.text === text ? result.value : text;
}

export function T({children, es}: {children: string; es?: string}) {
  return <>{useText(children, es)}</>;
}
