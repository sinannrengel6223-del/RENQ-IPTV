import { motion } from "framer-motion";
import { Play, Radio, MonitorPlay, Zap, ChevronDown } from "lucide-react";
import { HERO_VIDEO } from "../data/content";
import Ticker from "./Ticker";

const stats = [
  { icon: Radio, value: "12.000+", label: "Canlı Kanal" },
  { icon: MonitorPlay, value: "40.000+", label: "Film & Dizi" },
  { icon: Zap, value: "4K HDR", label: "Sıfır Donma" },
];

export default function Hero({ onWatch }: { onWatch: () => void }) {
  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden">
      {/* bg video */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={HERO_VIDEO}
        autoPlay
        muted
        loop
        playsInline
      />
      {/* overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-reng-black/80 via-reng-black/55 to-reng-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(5,5,5,0.75)_80%)]" />
      <div className="pointer-events-none absolute -left-32 top-1/4 size-[480px] rounded-full bg-reng-red/20 blur-[140px]" />
      <div className="pointer-events-none absolute -right-32 bottom-1/4 size-[420px] rounded-full bg-reng-yellow/10 blur-[140px]" />
      {/* scanline */}
      <div className="pointer-events-none absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-reng-red/40 to-transparent [animation:scanline_7s_linear_infinite]" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-5 pt-32 pb-20 text-center md:px-8">
        {/* badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-7 flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-5 py-2 backdrop-blur-md"
        >
          <span className="live-dot size-2 rounded-full bg-reng-red" />
          <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-white/80">
            Türkiye'nin yeni nesil yayın platformu
          </span>
        </motion.div>

        {/* headline */}
        <h1 className="font-display leading-[0.92]">
          <motion.span
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="text-fire animate-flicker block text-[clamp(4.5rem,14vw,11rem)] drop-shadow-[0_10px_50px_rgba(225,10,10,0.45)]"
          >
            RENG
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="text-stroke-yellow block text-[clamp(4.5rem,14vw,11rem)]"
          >
            IPTV
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-7 max-w-xl text-balance text-base leading-relaxed text-white/70 md:text-lg"
        >
          Televizyonu yeniden keşfet: canlı spor, sinema, belgesel ve müzik…
          Hepsi tek platformda, kırmızının ve siyahın gücüyle.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <button
            onClick={onWatch}
            className="group relative flex items-center gap-3 overflow-hidden rounded-full bg-reng-red px-9 py-4 text-sm font-bold uppercase tracking-[0.15em] text-white shadow-[0_0_35px_rgba(225,10,10,0.55)] transition-transform hover:scale-105 active:scale-95"
          >
            <span className="absolute inset-0 translate-y-full bg-reng-yellow transition-transform duration-300 ease-out group-hover:translate-y-0" />
            <Play className="relative z-10 size-4 fill-current transition group-hover:text-reng-black" />
            <span className="relative z-10 transition group-hover:text-reng-black">
              Hemen İzle
            </span>
          </button>
          <a
            href="#canli"
            className="rounded-full border border-white/25 px-9 py-4 text-sm font-bold uppercase tracking-[0.15em] text-white transition hover:border-reng-yellow hover:text-reng-yellow"
          >
            Kanalları Keşfet
          </a>
        </motion.div>

        {/* stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 grid w-full max-w-2xl grid-cols-3 divide-x divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md"
        >
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-1.5 px-4 py-5">
              <s.icon className="size-5 text-reng-yellow" />
              <span className="font-display text-xl text-white md:text-2xl">{s.value}</span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
                {s.label}
              </span>
            </div>
          ))}
        </motion.div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="mt-14 text-white/40"
        >
          <ChevronDown className="size-6" />
        </motion.div>
      </div>

      {/* ticker */}
      <div className="relative z-10">
        <Ticker />
      </div>
    </section>
  );
}
