import { Zap } from "lucide-react";
import { tickerItems } from "../data/content";

export default function Ticker() {
  const row = [...tickerItems, ...tickerItems];
  return (
    <div className="relative overflow-hidden border-y border-reng-red/25 bg-reng-black/90 py-3 backdrop-blur-sm">
      <div className="animate-marquee flex w-max items-center gap-10">
        {row.map((item, i) => (
          <div key={i} className="flex items-center gap-10">
            <span className="flex items-center gap-2.5 whitespace-nowrap text-[12px] font-bold uppercase tracking-[0.2em] text-white/75">
              <span className="rounded bg-reng-red px-2 py-0.5 text-[10px] text-white">
                Canlı
              </span>
              {item}
            </span>
            <Zap className="size-4 shrink-0 fill-reng-yellow text-reng-yellow" />
          </div>
        ))}
      </div>
    </div>
  );
}
