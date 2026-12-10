import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clock, ChevronRight } from "lucide-react";
import { channels, categoryLabels } from "../data/content";

const guideChannels = channels.slice(0, 6);

function makeTimes(progress: number) {
  const now = new Date();
  const total = 90; // dk
  const elapsed = Math.round((progress / 100) * total);
  const start = new Date(now.getTime() - elapsed * 60000);
  const end = new Date(start.getTime() + total * 60000);
  const fmt = (d: Date) =>
    d.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
  return { start: fmt(start), end: fmt(end), nextEnd: fmt(new Date(end.getTime() + total * 60000)) };
}

export default function TVGuide() {
  const [clock, setClock] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="rehber" className="relative overflow-hidden py-24">
      {/* bg glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-reng-red/60 to-transparent" />
      <div className="pointer-events-none absolute -left-40 bottom-0 size-[420px] rounded-full bg-reng-red/10 blur-[130px]" />

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-10 bg-reng-yellow" />
              <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-reng-yellow">
                Ne var ne yok
              </span>
            </div>
            <h2 className="font-display text-5xl uppercase leading-none md:text-6xl">
              TV <span className="text-fire">Rehberi</span>
            </h2>
          </div>

          {/* live clock */}
          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-reng-panel/80 px-6 py-4">
            <Clock className="size-6 text-reng-red" />
            <div>
              <div className="font-display text-2xl tabular-nums leading-none text-reng-yellow">
                {clock.toLocaleTimeString("tr-TR")}
              </div>
              <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
                {clock.toLocaleDateString("tr-TR", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                })}
              </div>
            </div>
            <span className="ml-2 flex items-center gap-1.5 rounded-md bg-reng-red px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
              <span className="live-dot size-1.5 rounded-full bg-white" /> Canlı
            </span>
          </div>
        </div>

        {/* guide rows */}
        <div className="overflow-hidden rounded-2xl border border-white/10">
          <div className="hidden grid-cols-[220px_1fr_1fr] gap-px bg-reng-black text-[10px] font-bold uppercase tracking-[0.25em] text-white/40 md:grid">
            <div className="border-b border-white/10 bg-reng-panel px-6 py-4">Kanal</div>
            <div className="border-b border-white/10 bg-reng-panel px-6 py-4 text-reng-red">
              Şimdi
            </div>
            <div className="border-b border-white/10 bg-reng-panel px-6 py-4 text-white/55">
              Sırada
            </div>
          </div>

          {guideChannels.map((ch, i) => {
            const t = makeTimes(ch.progress);
            return (
              <motion.div
                key={ch.id}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="group grid grid-cols-1 gap-px border-b border-white/[0.06] last:border-0 md:grid-cols-[220px_1fr_1fr] md:gap-0"
              >
                {/* channel */}
                <div className="flex items-center gap-3 bg-reng-panel px-6 py-4 md:py-5">
                  <img
                    src={ch.image}
                    alt=""
                    className="size-10 rounded-lg object-cover ring-1 ring-white/10"
                  />
                  <div>
                    <div className="font-display text-[15px] uppercase tracking-wide text-white">
                      {ch.name}
                    </div>
                    <div className="text-[10px] font-semibold uppercase tracking-widest text-reng-yellow/70">
                      {categoryLabels[ch.category]}
                    </div>
                  </div>
                </div>

                {/* now */}
                <div className="relative flex flex-col justify-center gap-1.5 bg-gradient-to-r from-reng-red/[0.14] to-reng-red/[0.04] px-6 py-4 md:border-l md:border-white/[0.06]">
                  <div className="flex items-center gap-2 text-[11px] font-bold tabular-nums text-reng-red">
                    {t.start} — {t.end}
                  </div>
                  <div className="truncate text-[13px] font-semibold text-white">{ch.now}</div>
                  <div className="h-1 w-full max-w-[240px] overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${ch.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, delay: 0.3 + i * 0.08, ease: "easeOut" }}
                      className="epg-progress h-full bg-gradient-to-r from-reng-red to-reng-yellow"
                    />
                  </div>
                </div>

                {/* next */}
                <div className="flex items-center justify-between gap-3 bg-reng-panel/60 px-6 py-4 text-white/45 md:border-l md:border-white/[0.06]">
                  <div>
                    <div className="text-[11px] font-bold tabular-nums text-white/35">
                      {t.end} — {t.nextEnd}
                    </div>
                    <div className="mt-1 truncate text-[13px]">{ch.next}</div>
                  </div>
                  <ChevronRight className="size-4 shrink-0 transition group-hover:translate-x-1 group-hover:text-reng-yellow" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
