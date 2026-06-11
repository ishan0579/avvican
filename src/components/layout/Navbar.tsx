"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { useI18n } from "@/lib/content";
import { brand } from "@/lib/data";
import { cn } from "@/lib/utils";
import MagneticButton from "@/components/ui/MagneticButton";
import LanguageToggle from "./LanguageToggle";

export default function Navbar() {
  const { t } = useI18n();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 320 && !openMenu);
    setScrolled(y > 40);
  });

  return (
    <>
      <motion.header
        initial={{ y: -120 }}
        animate={{ y: hidden ? -120 : 0 }}
        transition={{ duration: 0.6, ease: [0.65, 0.05, 0, 1] }}
        className="fixed inset-x-0 top-0 z-50"
        onMouseLeave={() => setOpenMenu(null)}
      >
        <div
          className={cn(
            "mx-auto flex max-w-[1600px] items-center justify-between px-6 transition-all duration-700 md:px-12",
            scrolled ? "py-4" : "py-7",
          )}
        >
          {/* Logo */}
          <a
            href="#top"
            data-cursor="hover"
            className="font-display text-2xl tracking-[0.25em] text-ivory"
          >
            {brand.name}
          </a>

          {/* Center nav */}
          <nav className="pointer-events-auto hidden items-center gap-1 rounded-full glass px-2 py-2 lg:flex">
            {t.nav.map((link) => {
              const hasMenu = !!t.mega[link.key];
              return (
                <div
                  key={link.key}
                  onMouseEnter={() => setOpenMenu(hasMenu ? link.key : null)}
                >
                  <a
                    href={link.href}
                    data-cursor="hover"
                    className={cn(
                      "relative block rounded-full px-5 py-2 text-xs uppercase tracking-[0.18em] transition-colors duration-300",
                      openMenu === link.key
                        ? "text-champagne-light"
                        : "text-ivory/75 hover:text-champagne-light",
                    )}
                  >
                    {link.label}
                  </a>
                </div>
              );
            })}
          </nav>

          {/* Right */}
          <div className="flex items-center gap-4">
            <LanguageToggle className="hidden md:flex" />
            <MagneticButton
              href="#reservar"
              variant="outline"
              className="hidden px-6 py-3 sm:inline-flex"
            >
              {t.s.reserve}
            </MagneticButton>
            <button
              aria-label="Menu"
              data-cursor="hover"
              onClick={() => setMobileOpen(true)}
              className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-full glass lg:hidden"
            >
              <span className="h-px w-5 bg-ivory" />
              <span className="h-px w-5 bg-ivory" />
            </button>
          </div>
        </div>

        {/* Mega menu */}
        <AnimatePresence>
          {openMenu && t.mega[openMenu] && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto hidden max-w-[1600px] px-12 lg:block"
            >
              <div className="ml-auto mr-0 w-[520px] rounded-3xl glass-dark p-3">
                <div className="grid grid-cols-1 gap-1">
                  {t.mega[openMenu].map((item, i) => (
                    <motion.a
                      key={item.title}
                      href={item.href}
                      data-cursor="hover"
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * i, duration: 0.4 }}
                      className="group flex items-center justify-between rounded-2xl px-5 py-4 transition-colors hover:bg-white/5"
                    >
                      <div>
                        <p className="font-display text-xl text-ivory transition-colors group-hover:text-champagne-light">
                          {item.title}
                        </p>
                        <p className="text-xs text-mist">{item.desc}</p>
                      </div>
                      <span className="translate-x-0 text-champagne opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                        →
                      </span>
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex flex-col bg-obsidian/95 backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between px-6 py-7">
              <span className="font-display text-2xl tracking-[0.25em]">
                {brand.name}
              </span>
              <button
                aria-label="Close"
                onClick={() => setMobileOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full glass text-xl"
              >
                ✕
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-2 px-8">
              {t.nav.map((link, i) => (
                <motion.a
                  key={link.key}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i + 0.1, duration: 0.6 }}
                  className="font-display text-5xl text-ivory/90"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <div className="flex flex-col gap-6 px-8 pb-12">
              <LanguageToggle className="justify-center text-sm" />
              <MagneticButton href="#reservar" className="w-full" onClick={() => setMobileOpen(false)}>
                {t.s.reserveStay}
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
