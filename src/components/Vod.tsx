import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Clock3, Film } from "lucide-react";
import { movies } from "../data/content";

export default function Vod() {
  const scroller = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    scroller.current?.scrollBy({ left: dir * 640, behavior: "smooth" });
  };

  return (
    <section id="arsiv" className="relative py-24">
      <div className="pointer-events-none absolute -right-40 top-20 size-[460px] rounded-full bg-reng-yellow/[0.06] blur-[140px]" />

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-10 bg-reng-yellow" />
              <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-reng-yellow">
                40.000+ içerik
              </span>
            </div>
            <h2 className="font-display text-5xl uppercase leading-none md:text-6xl">
              Film &amp; Dizi <span className="text-fire">Arşivi</span>
            </h2>
          </div>
          <div className="hidden gap-2 md:flex">
            <button
              onClick={() => scroll(-1)}
              className="grid size-11 place-items-center rounded-full border border-white/15 text-white/70 transition hover:border-reng-red hover:bg-reng-red hover:text-white"
              aria-label="Geri"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              onClick={() => scroll(1)}
              className="grid size-11 place-items-center rounded-full border border-white/15 text-white/70 transition hover:border-reng-red hover:bg-reng-red hover:text-white"
              aria-label="İleri"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>

      {/* scroller */}
      <div
        ref={scroller}
        className="hide-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-6 pt-2 md:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
      >
        {movies.map((m, i) => (
          <motion.article
            key={m.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.5, delay: (i % 5) * 0.06 }}
            className="group relative w-[240px] shrink-0 snap-start md:w-[264px]"
          >
            <div className="flex items-end gap-2">
              {/* rank */}
              <span className="text-stroke-white font-display -mb-3 text-[74px] leading-none transition-colors duration-500 group-hover:[-webkit-text-stroke-color:rgba(255,196,0,0.8)]">
                {i + 1}
              </span>

              {/* poster */}
              <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl border border-white/10 transition-all duration-500 group-hover:border-reng-red/60 group-hover:shadow-[0_18px_50px_-14px_rgba(225,10,10,0.5)]">
                <img
                  src={m.image}
                  alt={m.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-reng-black via-transparent to-reng-black/30" />

                {m.tag && (
                  <span className="absolute left-2.5 top-2.5 rounded bg-reng-yellow px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-reng-black">
                    {m.tag}
                  </span>
                )}
                <span className="absolute right-2.5 top-2.5 flex items-center gap-1 rounded bg-reng-black/70 px-2 py-0.5 text-[11px] font-bold text-reng-yellow backdrop-blur-sm">
                  <Star className="size-3 fill-current" />
                  {m.rating.toFixed(1)}
                </span>

                {/* hover info */}
                <div className="absolute inset-x-0 bottom-0 translate-y-3 p-4 opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="mb-2 grid size-10 place-items-center rounded-full bg-reng-red text-white shadow-[0_0_20px_rgba(225,10,10,0.8)]">
                    <Film className="size-4" />
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-3 pl-1">
              <h3 className="truncate font-display text-lg uppercase tracking-wide text-white transition group-hover:text-reng-yellow">
                {m.title}
              </h3>
              <div className="mt-1 flex items-center gap-2 text-[11px] font-semibold text-white/45">
                <span>{m.year}</span>
                <span className="size-1 rounded-full bg-reng-red" />
                <span className="truncate">{m.genre}</span>
                <span className="size-1 rounded-full bg-reng-red" />
                <span className="flex items-center gap-1">
                  <Clock3 className="size-3" /> {m.duration}
                </span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
