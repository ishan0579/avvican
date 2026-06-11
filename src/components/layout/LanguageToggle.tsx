"use client";

import { useEffect } from "react";
import { useI18n } from "@/lib/content";
import { LANGS } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const langs = LANGS;

/** ES | EN switch. Also keeps <html lang> in sync with the chosen language. */
export default function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang } = useI18n();

  // Sync the document language (covers the case restored from localStorage).
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div
      className={cn(
        "flex items-center gap-1 text-[0.7rem] uppercase tracking-[0.2em]",
        className,
      )}
    >
      {langs.map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 && <span className="mx-1.5 text-mist/40">/</span>}
          <button
            data-cursor="hover"
            aria-label={`Switch language to ${l.toUpperCase()}`}
            aria-pressed={lang === l}
            onClick={() => setLang(l)}
            className={cn(
              "transition-colors duration-300",
              lang === l ? "text-champagne" : "text-mist hover:text-ivory",
            )}
          >
            {l}
          </button>
        </span>
      ))}
    </div>
  );
}
