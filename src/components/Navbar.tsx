import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Menu, X, ListPlus } from "lucide-react";

const links = [
  { label: "Canlı TV", href: "#canli" },
  { label: "TV Rehberi", href: "#rehber" },
  { label: "Film & Dizi", href: "#arsiv" },
  { label: "Paketler", href: "#paketler" },
];

export default function Navbar({ onImport }: { onImport: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass border-b border-reng-red/20 shadow-[0_10px_40px_-15px_rgba(225,10,10,0.35)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between px-5 md:px-8">
        {/* logo */}
        <a href="#" className="group flex items-center gap-2.5">
          <span className="relative grid size-9 place-items-center rounded-lg bg-gradient-to-br from-reng-red to-reng-red-deep shadow-[0_0_24px_rgba(225,10,10,0.5)]">
            <Flame className="size-5 text-reng-yellow" strokeWidth={2.5} />
          </span>
          <span className="font-display text-2xl tracking-wide">
            RENG<span className="text-fire ml-1.5">IPTV</span>
          </span>
        </a>

        {/* desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative text-[13px] font-semibold uppercase tracking-[0.18em] text-white/70 transition hover:text-white"
            >
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-gradient-to-r from-reng-yellow to-reng-red transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={onImport}
            className="hidden items-center gap-2 rounded-full border border-reng-yellow/40 px-4 py-2 text-[12px] font-bold uppercase tracking-wider text-reng-yellow transition hover:bg-reng-yellow hover:text-reng-black md:flex"
          >
            <ListPlus className="size-4" />
            Liste Yükle
          </button>
          <a
            href="#paketler"
            className="hidden rounded-full bg-reng-red px-5 py-2 text-[12px] font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(225,10,10,0.45)] transition hover:bg-reng-yellow hover:text-reng-black md:block"
          >
            Üye Ol
          </a>

          {/* mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="grid size-10 place-items-center rounded-lg border border-white/10 text-white lg:hidden"
            aria-label="Menü"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
            className="overflow-hidden border-t border-white/10 glass lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 font-display text-lg tracking-wide text-white/80 transition hover:bg-reng-red/10 hover:text-reng-yellow"
                >
                  {l.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setOpen(false);
                  onImport();
                }}
                className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-reng-yellow px-4 py-3 font-bold text-reng-black"
              >
                <ListPlus className="size-4" />
                M3U Liste Yükle
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
