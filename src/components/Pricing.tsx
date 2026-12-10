import { motion } from "framer-motion";
import {
  Check,
  Crown,
  MonitorSmartphone,
  ShieldCheck,
  BadgeCheck,
  CloudDownload,
  Headset,
  Rocket,
} from "lucide-react";
import { plans } from "../data/content";

const features = [
  {
    icon: Rocket,
    title: "Anti-Freeze Teknolojisi",
    desc: "Anlık açılan kanallar, %99.9 çalışma garantisi.",
  },
  {
    icon: MonitorSmartphone,
    title: "Her Cihazda",
    desc: "Smart TV, telefon, tablet ve tarayıcıda kesintisiz.",
  },
  {
    icon: CloudDownload,
    title: "Kaydet & Geri Sar",
    desc: "Kaçırdığın yayını 7 gün içinde tekrar izle.",
  },
  {
    icon: Headset,
    title: "7/24 Türkçe Destek",
    desc: "Kurulumdan kulanıma her adımda yanındayız.",
  },
];

export default function Pricing() {
  return (
    <section id="paketler" className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-reng-yellow/50 to-transparent" />
      <div className="pointer-events-none absolute -right-40 bottom-0 size-[460px] rounded-full bg-reng-red/10 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* features */}
        <div className="mb-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group rounded-2xl border border-white/10 bg-reng-panel p-6 transition hover:border-reng-yellow/40"
            >
              <span className="mb-4 grid size-11 place-items-center rounded-xl bg-gradient-to-br from-reng-red to-reng-red-deep shadow-[0_0_20px_rgba(225,10,10,0.35)] transition group-hover:from-reng-yellow group-hover:to-amber-500">
                <f.icon className="size-5 text-white transition group-hover:text-reng-black" />
              </span>
              <h3 className="font-display text-lg uppercase tracking-wide">{f.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-white/50">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* heading */}
        <div className="mb-14 text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-reng-yellow" />
            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-reng-yellow">
              Sana uygun paket
            </span>
            <span className="h-px w-10 bg-reng-yellow" />
          </div>
          <h2 className="font-display text-5xl uppercase leading-none md:text-6xl">
            Üyelik <span className="text-fire">Paketleri</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-white/50">
            24 saat ücretsiz deneme. Kredi kartı gerekmez, istediğin zaman iptal et.
          </p>
        </div>

        {/* plans */}
        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className={`relative flex flex-col rounded-3xl border p-8 transition-transform duration-500 hover:-translate-y-2 ${
                p.highlight
                  ? "border-reng-yellow/70 bg-gradient-to-b from-reng-red/[0.18] to-reng-panel shadow-[0_30px_80px_-25px_rgba(225,10,10,0.55)] lg:scale-[1.04]"
                  : "border-white/10 bg-reng-panel"
              }`}
            >
              {p.highlight && (
                <span className="absolute -top-3.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-reng-yellow px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-reng-black shadow-[0_0_25px_rgba(255,196,0,0.5)]">
                  <Crown className="size-3.5" /> En Popüler
                </span>
              )}

              <div className="mb-6">
                <h3 className="font-display text-2xl uppercase tracking-wide">{p.name}</h3>
                <p className="mt-1 text-[13px] text-white/45">{p.desc}</p>
              </div>

              <div className="mb-7 flex items-baseline gap-1">
                <span
                  className={`font-display text-6xl leading-none ${
                    p.highlight ? "text-fire" : "text-white"
                  }`}
                >
                  {p.price}
                </span>
                <span className="text-sm font-semibold text-white/45">{p.period}</span>
              </div>

              <ul className="mb-8 flex flex-1 flex-col gap-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-[13.5px] text-white/75">
                    <span
                      className={`grid size-5 shrink-0 place-items-center rounded-full ${
                        p.highlight ? "bg-reng-yellow text-reng-black" : "bg-reng-red/20 text-reng-red"
                      }`}
                    >
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <button
                className={`rounded-full py-3.5 text-sm font-bold uppercase tracking-[0.15em] transition ${
                  p.highlight
                    ? "bg-reng-yellow text-reng-black shadow-[0_0_30px_rgba(255,196,0,0.4)] hover:brightness-110"
                    : "border border-reng-red/60 text-white hover:bg-reng-red"
                }`}
              >
                {p.highlight ? "Hemen Başla" : "Paketi Seç"}
              </button>

              <div className="mt-4 flex items-center justify-center gap-1.5 text-[10.5px] uppercase tracking-widest text-white/35">
                <ShieldCheck className="size-3.5 text-reng-yellow/70" /> Güvenli ödeme
                <BadgeCheck className="ml-2 size-3.5 text-reng-yellow/70" /> Anında aktivasyon
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
