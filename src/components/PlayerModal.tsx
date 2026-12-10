import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Hls from "hls.js";
import {
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  RotateCcw,
  AlertTriangle,
  Radio,
  Waypoints,
} from "lucide-react";
import { createBridgedHls, resetProxyPreference, isMixedContentRisk } from "../lib/proxyHls";

export interface PlayTarget {
  name: string;
  subtitle: string;
  stream: string;
  logo?: string;
  quality?: string;
}

export default function PlayerModal({
  target,
  onClose,
}: {
  target: PlayTarget | null;
  onClose: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [error, setError] = useState(false);
  const [hudVisible, setHudVisible] = useState(true);

  const detach = useCallback(() => {
    hlsRef.current?.destroy();
    hlsRef.current = null;
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.removeAttribute("src");
      video.load();
    }
  }, []);

  const attach = useCallback(() => {
    const video = videoRef.current;
    if (!video || !target) return;
    detach();
    resetProxyPreference();
    setError(false);
    setPlaying(true);

    const src = target.stream;
    const isHls = /\.m3u8($|\?)/i.test(src) || src.includes("output=m3u8");

    if (isHls && Hls.isSupported()) {
      // Köprü destekli yükleyici: http/CORS engelli akışları otomatik aşar
      const hls = createBridgedHls();
      hlsRef.current = hls;
      hls.on(Hls.Events.ERROR, (_e, data) => {
        if (data.fatal) setError(true);
      });
      hls.loadSource(src);
      hls.attachMedia(video);
    } else {
      video.src = src;
      video.loop = !isHls;
    }

    video.muted = true;
    setMuted(true);
    video.play().catch(() => {
      /* otomatik oynatma engellenirse kullanıcı oynatır */
      setPlaying(false);
    });
  }, [target, detach]);

  useEffect(() => {
    if (target) attach();
    return () => detach();
  }, [target, attach, detach]);

  // body scroll kilidi
  useEffect(() => {
    document.body.style.overflow = target ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [target]);

  // esc ile kapat
  useEffect(() => {
    const fn = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [onClose]);

  // HUD otomatik gizle
  useEffect(() => {
    if (!target) return;
    setHudVisible(true);
    const t = setTimeout(() => playing && setHudVisible(false), 3200);
    return () => clearTimeout(t);
  }, [target, playing, hudVisible]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const fullscreen = () => {
    if (shellRef.current?.requestFullscreen) shellRef.current.requestFullscreen();
  };

  return (
    <AnimatePresence>
      {target && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-reng-black/90 p-4 backdrop-blur-xl md:p-8"
          onClick={onClose}
        >
          {/* ambient glow */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 size-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-reng-red/15 blur-[160px]" />

          <motion.div
            ref={shellRef}
            initial={{ opacity: 0, scale: 0.9, y: 36 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 24 }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            onMouseMove={() => setHudVisible(true)}
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/12 bg-black shadow-[0_60px_160px_-30px_rgba(225,10,10,0.5)]"
          >
            {/* video */}
            <div className="relative aspect-video w-full bg-black">
              <video
                ref={videoRef}
                className="h-full w-full cursor-pointer object-contain"
                playsInline
                autoPlay
                muted
                onClick={togglePlay}
                onError={() => setError(true)}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
              />

              {/* error state */}
              {error && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-reng-black/95 text-center">
                  <span className="grid size-16 place-items-center rounded-full border border-reng-red/50 bg-reng-red/15">
                    <AlertTriangle className="size-7 text-reng-red" />
                  </span>
                  <div>
                    <p className="font-display text-xl uppercase tracking-wider text-white">
                      Yayın yüklenemedi
                    </p>
                    <p className="mx-auto mt-1.5 max-w-md text-[13px] leading-relaxed text-white/50">
                      Doğrudan bağlantı ve tüm köprüler denendi ancak sunucu yanıt
                      vermedi.{" "}
                      {target.stream.startsWith("http://") ? (
                        <>
                          Yayın http üzerinde: tarayıcı güvenlik duvarı
                          devrede.{" "}
                          <span className="text-reng-yellow">
                            Xtream kullanıyorsanız linkinizin sonuna
                            “output=m3u8” yazan parametreyi ekleyin
                          </span>{" "}
                          (canlı .ts akışı tarayıcıda oynatılamaz) ve tekrar
                          deneyin.
                        </>
                      ) : (
                        "Yayın geçici olarak kapalı olabilir."
                      )}
                    </p>
                  </div>
                  <button
                    onClick={attach}
                    className="flex items-center gap-2 rounded-full bg-reng-red px-6 py-3 text-[12px] font-bold uppercase tracking-wider text-white transition hover:bg-reng-yellow hover:text-reng-black"
                  >
                    <RotateCcw className="size-4" /> Tekrar Dene
                  </button>
                </div>
              )}

              {/* center play hint */}
              {!playing && !error && (
                <button
                  onClick={togglePlay}
                  className="absolute inset-0 z-[5] grid place-items-center bg-reng-black/40"
                  aria-label="Oynat"
                >
                  <span className="grid size-20 place-items-center rounded-full bg-reng-red text-white shadow-[0_0_50px_rgba(225,10,10,0.9)] transition hover:scale-110">
                    <Play className="ml-1 size-8 fill-current" />
                  </span>
                </button>
              )}

              {/* top HUD */}
              <div
                className={`absolute inset-x-0 top-0 z-[6] flex items-start justify-between bg-gradient-to-b from-reng-black/85 to-transparent px-5 pb-10 pt-4 transition-opacity duration-300 ${
                  hudVisible ? "opacity-100" : "opacity-0"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span className="grid size-12 place-items-center overflow-hidden rounded-xl border border-white/15 bg-gradient-to-br from-reng-red-deep to-reng-black">
                    {target.logo ? (
                      <img src={target.logo} alt="" className="h-full w-full object-contain p-1.5" />
                    ) : (
                      <Radio className="size-5 text-reng-yellow" />
                    )}
                  </span>
                  <div>
                    <h3 className="font-display text-xl uppercase tracking-wide text-white">
                      {target.name}
                    </h3>
                    <p className="text-[12px] text-white/55">{target.subtitle}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  {target.quality && (
                    <span className="rounded bg-reng-yellow px-2 py-0.5 font-display text-[12px] text-reng-black">
                      {target.quality}
                    </span>
                  )}
                  {isMixedContentRisk(target.stream) && (
                    <span className="hidden items-center gap-1.5 rounded-md border border-reng-yellow/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-reng-yellow sm:flex">
                      <Waypoints className="size-3.5" /> Köprü Modu
                    </span>
                  )}
                  <span className="flex items-center gap-1.5 rounded-md bg-reng-red px-2.5 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
                    <span className="live-dot size-1.5 rounded-full bg-white" /> Canlı
                  </span>
                  <button
                    onClick={onClose}
                    className="grid size-9 place-items-center rounded-lg border border-white/15 bg-reng-black/50 text-white/70 backdrop-blur-md transition hover:border-reng-red hover:bg-reng-red hover:text-white"
                    aria-label="Kapat"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              </div>

              {/* bottom HUD */}
              <div
                className={`absolute inset-x-0 bottom-0 z-[6] bg-gradient-to-t from-reng-black/90 to-transparent px-5 pb-4 pt-12 transition-opacity duration-300 ${
                  hudVisible ? "opacity-100" : "opacity-0"
                }`}
              >
                {/* fake live waveform */}
                <div className="mb-3 flex h-8 items-end gap-[3px]">
                  {Array.from({ length: 48 }).map((_, i) => (
                    <span
                      key={i}
                      className="eq-bar w-1 rounded-sm bg-gradient-to-t from-reng-red to-reng-yellow"
                      style={{
                        height: `${20 + ((i * 37) % 80)}%`,
                        animationDelay: `${(i % 12) * 0.08}s`,
                      }}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={togglePlay}
                    className="grid size-10 place-items-center rounded-full bg-reng-red text-white transition hover:bg-reng-yellow hover:text-reng-black"
                    aria-label={playing ? "Duraklat" : "Oynat"}
                  >
                    {playing ? (
                      <Pause className="size-4 fill-current" />
                    ) : (
                      <Play className="ml-0.5 size-4 fill-current" />
                    )}
                  </button>
                  <button
                    onClick={toggleMute}
                    className="grid size-10 place-items-center rounded-full border border-white/20 text-white/80 transition hover:border-reng-yellow hover:text-reng-yellow"
                    aria-label="Ses"
                  >
                    {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
                  </button>

                  {/* live progress strip */}
                  <div className="relative mx-2 hidden h-1.5 flex-1 overflow-hidden rounded-full bg-white/12 md:block">
                    <div className="epg-progress h-full w-full bg-gradient-to-r from-reng-red-deep via-reng-red to-reng-yellow/70" />
                    <span className="absolute right-0 top-1/2 size-3 -translate-y-1/2 translate-x-1/2 rounded-full bg-reng-yellow shadow-[0_0_12px_rgba(255,196,0,0.9)]" />
                  </div>
                  <span className="hidden text-[11px] font-bold uppercase tracking-widest text-reng-yellow md:block">
                    Direkt Yayın
                  </span>

                  <button
                    onClick={fullscreen}
                    className="grid size-10 place-items-center rounded-full border border-white/20 text-white/80 transition hover:border-reng-yellow hover:text-reng-yellow"
                    aria-label="Tam ekran"
                  >
                    <Maximize className="size-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
