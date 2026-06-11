"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/lib/content";
import { brand } from "@/lib/data";
import MagneticButton from "@/components/ui/MagneticButton";

const socials = [
  { label: "Ig", href: brand.instagram },
  { label: "Fb", href: brand.facebook },
];

export default function Footer() {
  const { t } = useI18n();
  const f = t.s.footer;

  const columns = [
    { title: f.colDiscover, links: f.discoverLinks },
    { title: f.colBrand, links: f.brandLinks },
    {
      title: f.colContact,
      links: [
        { label: brand.phone, href: brand.phoneHref },
        { label: brand.email, href: brand.emailHref },
        { label: brand.location, href: "#" },
        { label: f.langs, href: "#" },
      ],
    },
  ];

  return (
    <footer id="inmobiliaria" className="relative overflow-hidden bg-obsidian pt-28">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12">
        {/* CTA band */}
        <div className="flex flex-col items-start justify-between gap-10 border-b border-white/10 pb-20 md:flex-row md:items-end">
          <h2 className="max-w-2xl font-display text-5xl font-light leading-[1.04] text-ivory md:text-7xl">
            {f.ctaA} <br />
            <span className="text-gold">{f.ctaB}</span>
          </h2>
          <div className="flex flex-col gap-4">
            <p className="max-w-xs text-sm text-mist">{f.newsletter}</p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center gap-2 rounded-full glass p-2 pl-6"
            >
              <input
                type="email"
                placeholder={f.emailPh}
                className="w-44 bg-transparent text-sm text-ivory outline-none placeholder:text-mist/50 sm:w-56"
              />
              <MagneticButton onClick={() => {}} className="px-6 py-3">
                {f.join}
              </MagneticButton>
            </form>
          </div>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-2 gap-10 py-16 md:grid-cols-4">
          <div>
            <a href="#top" className="font-display text-3xl tracking-[0.2em] text-ivory">
              {brand.name}
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist">
              {f.tagline}.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="hover"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-xs text-mist transition-colors hover:border-champagne hover:text-champagne"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <p className="mb-5 text-[0.62rem] uppercase tracking-luxury text-champagne">
                {col.title}
              </p>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      data-cursor="hover"
                      className="text-sm text-mist transition-colors hover:text-ivory"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Giant wordmark */}
      <div className="relative select-none overflow-hidden">
        <motion.p
          initial={{ y: 60, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="whitespace-nowrap text-center font-display text-[24vw] font-light leading-none text-white/[0.04]"
        >
          {brand.name}
        </motion.p>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1500px] flex-col items-center justify-between gap-4 px-6 py-7 text-xs text-mist md:flex-row md:px-12">
          <p>
            © {new Date().getFullYear()} {brand.name} · {f.rights}
          </p>
          <div className="flex gap-6">
            {t.nav.map((l) => (
              <a key={l.key} href={l.href} className="hover:text-ivory" data-cursor="hover">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
