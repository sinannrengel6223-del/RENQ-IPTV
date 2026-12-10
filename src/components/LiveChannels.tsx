import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, Play, Tv, ListPlus, Trash2 } from "lucide-react";
import {
  channels,
  categoryLabels,
  type Category,
  type Channel,
  type PlaylistChannel,
} from "../data/content";

type Filter = Category | "all" | "listem";

interface Props {
  playlist: PlaylistChannel[];
  onPlayChannel: (ch: Channel) => void;
  onPlayStream: (ch: PlaylistChannel) => void;
  onImport: () => void;
  onClearPlaylist: () => void;
}

export default function LiveChannels({
  playlist,
  onPlayChannel,
  onPlayStream,
  onImport,
  onClearPlaylist,
}: Props) {
  const [filter, setFilter] = useState<Filter>("all");

  const filters: { key: Filter; label: string }[] = useMemo(
    () => [
      { key: "all", label: "Tümü" },
      ...(Object.entries(categoryLabels) as [Category, string][]).map(
        ([key, label]) => ({ key, label })
      ),
      { key: "listem", label: `Benim Listem (${playlist.length})` },
    ],
    [playlist.length]
  );

  const visible =
    filter === "all" ? channels : channels.filter((c) => c.category === filter);

  return (
    <section id="canli" className="relative mx-auto max-w-7xl px-5 py-24 md:px-8">
      {/* section head */}
      <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-10 bg-reng-yellow" />
            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-reng-yellow">
              Şu an yayında
            </span>
          </div>
          <h2 className="font-display text-5xl uppercase leading-none md:text-6xl">
            Canlı <span className="text-fire">Kanallar</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-white/50">
          Spordan belgesele 12.000'den fazla kanal. Kartına tıkla, yayını anında
          player'da izlemeye başla.
        </p>
      </div>

      {/* filters */}
      <div className="mb-10 flex flex-wrap items-center gap-2.5">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`rounded-full px-5 py-2.5 text-[12px] font-bold uppercase tracking-wider transition-all duration-300 ${
              filter === f.key
                ? "bg-reng-red text-white shadow-[0_0_24px_rgba(225,10,10,0.5)]"
                : "border border-white/12 text-white/60 hover:border-reng-yellow/60 hover:text-reng-yellow"
            }`}
          >
            {f.label}
          </button>
        ))}
        {filter === "listem" && (
          <>
            <button
              onClick={onImport}
              className="ml-auto flex items-center gap-2 rounded-full bg-reng-yellow px-5 py-2.5 text-[12px] font-bold uppercase tracking-wider text-reng-black transition hover:brightness-110"
            >
              <ListPlus className="size-4" /> Liste Ekle
            </button>
            {playlist.length > 0 && (
              <button
                onClick={onClearPlaylist}
                className="flex items-center gap-2 rounded-full border border-reng-red/60 px-5 py-2.5 text-[12px] font-bold uppercase tracking-wider text-reng-red transition hover:bg-reng-red hover:text-white"
              >
                <Trash2 className="size-4" /> Temizle
              </button>
            )}
          </>
        )}
      </div>

      {/* grid */}
      <AnimatePresence mode="wait">
        {filter !== "listem" ? (
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4 }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {visible.map((ch, i) => (
              <ChannelCard key={ch.id} ch={ch} index={i} onClick={() => onPlayChannel(ch)} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="listem"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4 }}
          >
            {playlist.length === 0 ? (
              <div className="flex flex-col items-center gap-5 rounded-2xl border border-dashed border-white/15 py-20 text-center">
                <Tv className="size-12 text-reng-red" />
                <p className="max-w-sm text-sm text-white/50">
                  Henüz kendi listen yok. M3U bağlantını yapıştır ya da örnek
                  listeyi yükle — kanalların anında burada olsun.
                </p>
                <button
                  onClick={onImport}
                  className="flex items-center gap-2 rounded-full bg-reng-red px-7 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-reng-yellow hover:text-reng-black"
                >
                  <ListPlus className="size-4" /> M3U Liste Yükle
                </button>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {playlist.map((ch, i) => (
                  <PlaylistCard key={ch.id} ch={ch} index={i} onClick={() => onPlayStream(ch)} />
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ChannelCard({
  ch,
  index,
  onClick,
}: {
  ch: Channel;
  index: number;
  onClick: () => void;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.07 }}
      onClick={onClick}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-reng-panel text-left transition-all duration-500 hover:-translate-y-1.5 hover:border-reng-red/70 hover:shadow-[0_20px_50px_-15px_rgba(225,10,10,0.45)]"
    >
      {/* thumb */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={ch.image}
          alt={ch.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-reng-panel via-reng-panel/20 to-transparent" />

        {/* play overlay */}
        <div className="absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="grid size-14 place-items-center rounded-full bg-reng-red/90 text-white shadow-[0_0_30px_rgba(225,10,10,0.8)] backdrop-blur-sm">
            <Play className="ml-0.5 size-6 fill-current" />
          </span>
        </div>

        {/* badges */}
        <span className="absolute left-3 top-3 rounded-md bg-reng-black/70 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-reng-yellow backdrop-blur-sm">
          {categoryLabels[ch.category]}
        </span>
        <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-md bg-reng-red px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
          <span className="live-dot size-1.5 rounded-full bg-white" />
          Canlı
        </span>
      </div>

      {/* body */}
      <div className="p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="font-display text-lg uppercase tracking-wide text-white">
            {ch.name}
          </h3>
          <span
            className={`rounded px-1.5 py-0.5 font-display text-[11px] ${
              ch.quality === "4K"
                ? "bg-reng-yellow text-reng-black"
                : "border border-white/25 text-white/70"
            }`}
          >
            {ch.quality}
          </span>
        </div>

        <p className="truncate text-[13px] font-medium text-white/85">{ch.now}</p>
        <p className="mt-0.5 truncate text-[12px] text-white/40">Sırada: {ch.next}</p>

        {/* progress */}
        <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
          <div
            className="epg-progress h-full rounded-full bg-gradient-to-r from-reng-red to-reng-yellow"
            style={{ width: `${ch.progress}%` }}
          />
        </div>

        <div className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-white/45">
          <Eye className="size-3.5 text-reng-red" />
          {ch.viewers} izleyici
        </div>
      </div>
    </motion.button>
  );
}

function PlaylistCard({
  ch,
  index,
  onClick,
}: {
  ch: PlaylistChannel;
  index: number;
  onClick: () => void;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index, 12) * 0.03 }}
      onClick={onClick}
      className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-white/10 bg-reng-panel p-4 text-left transition-all duration-500 hover:-translate-y-1 hover:border-reng-yellow/60 hover:shadow-[0_16px_40px_-14px_rgba(255,196,0,0.35)]"
    >
      {/* logo */}
      <span className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-reng-red-deep to-reng-black">
        {ch.logo ? (
          <img src={ch.logo} alt="" className="h-full w-full object-contain p-2" />
        ) : (
          <span className="font-display text-2xl text-reng-yellow">
            {ch.name.slice(0, 2).toUpperCase()}
          </span>
        )}
      </span>

      <div className="min-w-0 flex-1">
        <h3 className="truncate font-display text-base uppercase tracking-wide text-white">
          {ch.name}
        </h3>
        <p className="mt-1 truncate text-[11px] font-semibold uppercase tracking-widest text-reng-yellow/80">
          {ch.group}
        </p>
        <p className="mt-0.5 truncate font-mono text-[10px] text-white/30">{ch.url}</p>
      </div>

      <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/15 text-white/60 transition group-hover:border-reng-red group-hover:bg-reng-red group-hover:text-white">
        <Play className="ml-0.5 size-4 fill-current" />
      </span>
    </motion.button>
  );
}
