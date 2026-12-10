import { useState } from "react";
import { Flame, Send, CheckCircle2 } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-reng-black">
      {/* watermark */}
      <div className="pointer-events-none select-none text-center">
        <span className="text-stroke-white font-display block text-[24vw] leading-[0.85] opacity-[0.07] md:text-[18vw]">
          RENG
        </span>
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-12 md:px-8">
        <div className="grid gap-12 border-t border-white/10 pt-14 md:grid-cols-[1.3fr_1fr_1fr_1.4fr]">
          {/* brand */}
          <div>
            <a href="#" className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-lg bg-gradient-to-br from-reng-red to-reng-red-deep">
                <Flame className="size-5 text-reng-yellow" strokeWidth={2.5} />
              </span>
              <span className="font-display text-2xl tracking-wide">
                RENG<span className="text-fire ml-1.5">IPTV</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-white/45">
              Kırmızının enerjisi, sarının ışığı, siyahın gücü. Yeni nesil
              televizyon deneyimi burada.
            </p>
          </div>

          {/* links */}
          <div>
            <h4 className="mb-4 font-display text-sm uppercase tracking-[0.2em] text-reng-yellow">
              Platform
            </h4>
            <ul className="flex flex-col gap-2.5 text-[13px] text-white/55">
              {[
                ["Canlı TV", "#canli"],
                ["TV Rehberi", "#rehber"],
                ["Film & Dizi", "#arsiv"],
                ["Paketler", "#paketler"],
              ].map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="transition hover:text-reng-yellow">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-display text-sm uppercase tracking-[0.2em] text-reng-yellow">
              Destek
            </h4>
            <ul className="flex flex-col gap-2.5 text-[13px] text-white/55">
              {["Kurulum Rehberi", "SSS", "Cihaz Uyumluluğu", "İletişim"].map((label) => (
                <li key={label}>
                  <a href="#" className="transition hover:text-reng-yellow">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* newsletter */}
          <div>
            <h4 className="mb-4 font-display text-sm uppercase tracking-[0.2em] text-reng-yellow">
              Fırsatlardan Haberdar Ol
            </h4>
            <p className="mb-4 text-[13px] text-white/45">
              Yeni kanallar ve indirimler ilk sana gelsin.
            </p>
            {sent ? (
              <div className="flex items-center gap-2 rounded-xl border border-reng-yellow/40 bg-reng-yellow/10 px-4 py-3 text-[13px] font-semibold text-reng-yellow">
                <CheckCircle2 className="size-4" /> Teşekkürler! Listeye eklendin.
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.trim()) setSent(true);
                }}
                className="flex overflow-hidden rounded-xl border border-white/15 bg-reng-panel focus-within:border-reng-yellow/70"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e-posta adresin"
                  className="w-full bg-transparent px-4 py-3 text-[13px] outline-none placeholder:text-white/30"
                />
                <button
                  type="submit"
                  className="grid w-14 shrink-0 place-items-center bg-reng-red text-white transition hover:bg-reng-yellow hover:text-reng-black"
                  aria-label="Abone ol"
                >
                  <Send className="size-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-[11px] uppercase tracking-widest text-white/30 md:flex-row">
          <span>© 2026 Reng IPTV — Tüm hakları saklıdır.</span>
          <span>
            Tasarım <span className="text-reng-red">●</span> Kırmızı{" "}
            <span className="text-reng-yellow">●</span> Sarı <span className="text-white/60">●</span>{" "}
            Siyah
          </span>
        </div>
      </div>
    </footer>
  );
}
