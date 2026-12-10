import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Link2,
  FileText,
  Sparkles,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  FileUp,
  Lightbulb,
  ExternalLink,
  Ban,
} from "lucide-react";
import { fetchM3U, parseM3U, samplePlaylist, PlaylistError } from "../lib/m3u";
import type { PlaylistChannel } from "../data/content";

interface Props {
  open: boolean;
  onClose: () => void;
  onLoaded: (channels: PlaylistChannel[]) => void;
}

type Mode = "url" | "file" | "text";

type ErrInfo = { reason: string; message: string };
type ErrState = ErrInfo | null;

const HINTS: Record<string, string[]> = {
  "invalid-url": [
    "Bağlantı https:// veya http:// ile başlamalı.",
    "Xtream kullanıyorsanız şu formatta olmalı: http://sunucu:port/get.php?username=X&password=Y&type=m3u_plus",
  ],
  "mixed-content": [
    "En hızlı çözüm: alttaki “Yeni Sekmede Aç & İndir” butonuna tıklayın — liste .m3u dosyası olarak inecek.",
    "İnen dosyayı “Dosya Yükle” sekmesine sürükleyin. Bu yöntem her zaman çalışır.",
    "Alternatif: liste içeriğini kopyalayıp “Metin Yapıştır” sekmesine bırakın.",
  ],
  http: [
    "Kullanıcı adı / şifre içeriyorsa bilgilerin güncel olduğundan emin olun.",
    "Bağlantının süresi dolmuş olabilir; sağlayıcınızdan yeni M3U linki isteyin.",
  ],
  empty: [
    "Link gerçekten bir M3U listesi mi? Dosya #EXTINF satırları içermeli.",
    "Xtream için type=m3u_plus&output=ts parametrelerini deneyin.",
  ],
  blocked: [
    "Sunucu tarayıcı erişimine izin vermiyor; bazı sağlayıcılar listeyi yalnızca kendi IP'nize açar.",
    "Kesin çözüm: “Yeni Sekmede Aç & İndir” ile dosyayı indirip “Dosya Yükle” sekmesinden seçin.",
    "Xtream linki kullanıyorsanız yayınların tarayıcıda açılabilmesi için output=m3u8 parametresini tercih edin (output=ts yerine).",
  ],
};

export default function ImportModal({ open, onClose, onLoaded }: Props) {
  const [mode, setMode] = useState<Mode>("url");
  const [url, setUrl] = useState("");
  const [text, setText] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<string | null>(null);
  const [err, setErr] = useState<ErrState>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const trimmedUrl = url.trim();
  const isHttp = /^http:\/\//i.test(trimmedUrl);
  const showDownloadShortcut =
    (isHttp && mode === "url") ||
    (err && (err.reason === "mixed-content" || err.reason === "blocked") && trimmedUrl);

  const openInNewTab = () => {
    if (trimmedUrl) window.open(trimmedUrl, "_blank", "noopener,noreferrer");
  };

  const toErr = (e: unknown): ErrInfo =>
    e instanceof PlaylistError
      ? { reason: e.reason, message: e.message }
      : { reason: "blocked", message: "Liste indirilemedi. Lütfen tekrar deneyin." };

  const handle = (list: PlaylistChannel[], source: string) => {
    onLoaded(list);
    setSuccess(`${list.length} kanal yüklendi (${source})`);
    setLoading(false);
    setStep(null);
    setTimeout(() => {
      onClose();
      setSuccess(null);
      setUrl("");
      setText("");
      setFileName(null);
      setErr(null);
    }, 1100);
  };

  const loadUrl = async () => {
    if (!trimmedUrl) return;
    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    setLoading(true);
    setErr(null);
    setStep(null);
    try {
      const list = await fetchM3U(trimmedUrl, setStep, ctrl.signal);
      handle(list, "URL");
    } catch (e) {
      const er = toErr(e);
      if (er.reason !== "cancelled") setErr(er);
      setLoading(false);
      setStep(null);
    }
  };

  const cancelLoad = () => {
    abortRef.current?.abort();
    setLoading(false);
    setStep(null);
  };

  const loadFile = async (file: File) => {
    setErr(null);
    setLoading(true);
    setFileName(file.name);
    setStep("Dosya okunuyor…");
    try {
      const content = await file.text();
      const list = parseM3U(content);
      if (list.length === 0) {
        setErr({
          reason: "empty",
          message:
            "Dosyada #EXTINF ile tanımlanmış kanal bulunamadı. M3U formatını kontrol edin.",
        });
        setLoading(false);
        setStep(null);
        return;
      }
      handle(list, file.name);
    } catch {
      setErr({ reason: "blocked", message: "Dosya okunamadı." });
      setLoading(false);
      setStep(null);
    }
  };

  const loadText = () => {
    if (!text.trim()) return;
    setErr(null);
    const list = parseM3U(text);
    if (list.length === 0) {
      setErr({
        reason: "empty",
        message:
          "Metinde geçerli kanal bulunamadı. #EXTINF satırlarını içerdiğinden emin olun.",
      });
      return;
    }
    handle(list, "metin");
  };

  const loadSample = () => handle(parseM3U(samplePlaylist), "örnek liste");

  const tabs = [
    { key: "url", icon: Link2, label: "URL ile" },
    { key: "file", icon: FileUp, label: "Dosya Yükle" },
    { key: "text", icon: FileText, label: "Metin Yapıştır" },
  ] as const;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] grid place-items-center bg-reng-black/80 p-4 backdrop-blur-md"
          onClick={() => {
            cancelLoad();
            onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 26, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-white/12 bg-reng-panel shadow-[0_40px_120px_-20px_rgba(225,10,10,0.4)]"
          >
            <div className="h-1 w-full bg-gradient-to-r from-reng-yellow via-reng-red to-reng-yellow" />

            <div className="p-7">
              <div className="mb-6 flex items-start justify-between">
                <div>
                  <h3 className="font-display text-2xl uppercase tracking-wide">
                    M3U <span className="text-fire">Liste Yükle</span>
                  </h3>
                  <p className="mt-1.5 text-[13px] text-white/50">
                    Kendi IPTV listeni ekle, kanallarını anında izle.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="grid size-9 place-items-center rounded-lg border border-white/10 text-white/60 transition hover:border-reng-red hover:text-white"
                  aria-label="Kapat"
                >
                  <X className="size-4" />
                </button>
              </div>

              {/* mode tabs */}
              <div className="mb-5 grid grid-cols-3 gap-2 rounded-xl bg-reng-black/60 p-1.5">
                {tabs.map((t) => (
                  <button
                    key={t.key}
                    onClick={() => {
                      setMode(t.key);
                      setErr(null);
                    }}
                    className={`flex flex-col items-center justify-center gap-1.5 rounded-lg px-1 py-3 text-[11px] font-bold uppercase tracking-wider transition sm:flex-row sm:gap-2 sm:py-2.5 ${
                      mode === t.key
                        ? "bg-reng-red text-white"
                        : "text-white/50 hover:text-white"
                    }`}
                  >
                    <t.icon className="size-4" /> {t.label}
                  </button>
                ))}
              </div>

              {/* URL */}
              {mode === "url" && (
                <div>
                  <input
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && loadUrl()}
                    placeholder="https://... veya http://sunucu:8080/get.php?username=..."
                    className="w-full rounded-xl border border-white/12 bg-reng-black/60 px-4 py-3.5 font-mono text-[13px] text-reng-cream placeholder:text-white/25 outline-none transition focus:border-reng-yellow/70"
                  />

                  {/* http uyarısı */}
                  {isHttp && !err && (
                    <div className="mt-3 rounded-xl border border-reng-yellow/35 bg-reng-yellow/[0.07] px-4 py-3 text-[11.5px] leading-relaxed text-white/60">
                      <span className="font-bold text-reng-yellow">http:// linki algılandı.</span>{" "}
                      Site HTTPS olduğu için tarayıcı doğrudan erişimi engelleyebilir;
                      otomatik olarak 5 yedek köprü denenir. Çalışmazsa aşağıdaki
                      “Yeni Sekmede Aç & İndir” yöntemi kesin çalışır.
                    </div>
                  )}

                  <div className="mt-3 flex gap-2.5">
                    <button
                      onClick={loadUrl}
                      disabled={loading || !trimmedUrl}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-reng-red py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-reng-yellow hover:text-reng-black disabled:opacity-40"
                    >
                      {loading && <Loader2 className="size-4 animate-spin" />}
                      {loading ? "Bağlanılıyor…" : "Listeyi Yükle"}
                    </button>
                    {loading && (
                      <button
                        onClick={cancelLoad}
                        className="flex items-center gap-2 rounded-xl border border-white/20 px-4 text-[12px] font-bold uppercase tracking-wider text-white/70 transition hover:border-reng-red hover:text-white"
                      >
                        <Ban className="size-4" /> Vazgeç
                      </button>
                    )}
                  </div>

                  {/* progress steps */}
                  {step && (
                    <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-white/10 bg-reng-black/50 px-4 py-3 text-[12px] text-white/60">
                      <Loader2 className="size-4 shrink-0 animate-spin text-reng-yellow" />
                      {step}
                    </div>
                  )}
                </div>
              )}

              {/* FILE */}
              {mode === "file" && (
                <div>
                  <input
                    ref={fileRef}
                    type="file"
                    accept=".m3u,.m3u8,.txt,text/plain,audio/x-mpegurl,application/x-mpegURL"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) loadFile(f);
                      e.target.value = "";
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragging(true);
                    }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setDragging(false);
                      const f = e.dataTransfer.files?.[0];
                      if (f) loadFile(f);
                    }}
                    className={`flex w-full flex-col items-center gap-3 rounded-xl border-2 border-dashed px-6 py-10 text-center transition ${
                      dragging
                        ? "border-reng-yellow bg-reng-yellow/10"
                        : "border-white/15 bg-reng-black/40 hover:border-reng-red/60 hover:bg-reng-red/5"
                    }`}
                  >
                    <span className="grid size-14 place-items-center rounded-full bg-gradient-to-br from-reng-red to-reng-red-deep text-reng-yellow">
                      <FileUp className="size-6" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white">
                        {fileName
                          ? fileName
                          : ".m3u dosyanı seç veya buraya sürükle"}
                      </p>
                      <p className="mt-1 text-[11px] text-white/40">
                        Dosya cihazından okunur — tarayıcı engeli asla oluşmaz, %100
                        çalışır.
                      </p>
                    </div>
                    {loading && (
                      <span className="flex items-center gap-2 text-[12px] text-reng-yellow">
                        <Loader2 className="size-4 animate-spin" /> {step}
                      </span>
                    )}
                  </button>
                </div>
              )}

              {/* TEXT */}
              {mode === "text" && (
                <div>
                  <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    rows={6}
                    placeholder={
                      '#EXTM3U\n#EXTINF:-1 group-title="Spor",Kanal Adı\nhttp://...'
                    }
                    className="w-full resize-none rounded-xl border border-white/12 bg-reng-black/60 px-4 py-3.5 font-mono text-[12px] text-reng-cream placeholder:text-white/25 outline-none transition focus:border-reng-yellow/70"
                  />
                  <button
                    onClick={loadText}
                    disabled={!text.trim()}
                    className="mt-3 w-full rounded-xl bg-reng-red py-3.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-reng-yellow hover:text-reng-black disabled:opacity-40"
                  >
                    Kanalları Ayrıştır
                  </button>
                </div>
              )}

              {/* error + hints */}
              {err && (
                <div className="mt-4 rounded-xl border border-reng-red/40 bg-reng-red/10 px-4 py-3.5">
                  <div className="flex items-start gap-2.5 text-[12px] font-semibold leading-relaxed text-red-300">
                    <AlertTriangle className="mt-0.5 size-4 shrink-0" />
                    {err.message}
                  </div>

                  {/* quick actions */}
                  {(err.reason === "mixed-content" || err.reason === "blocked") &&
                    trimmedUrl && (
                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        <button
                          onClick={openInNewTab}
                          className="flex items-center justify-center gap-2 rounded-lg bg-reng-yellow px-3 py-2.5 text-[11px] font-bold uppercase tracking-wider text-reng-black transition hover:brightness-110"
                        >
                          <ExternalLink className="size-3.5" /> Yeni Sekmede Aç &amp; İndir
                        </button>
                        <button
                          onClick={() => {
                            setMode("file");
                            setErr(null);
                          }}
                          className="flex items-center justify-center gap-2 rounded-lg border border-white/20 px-3 py-2.5 text-[11px] font-bold uppercase tracking-wider text-white/80 transition hover:border-reng-yellow hover:text-reng-yellow"
                        >
                          <FileUp className="size-4" /> Dosya Sekmesine Git
                        </button>
                      </div>
                    )}

                  {HINTS[err.reason] && (
                    <ul className="mt-3 flex flex-col gap-1.5 border-t border-reng-red/25 pt-3">
                      {HINTS[err.reason].map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-[11.5px] leading-relaxed text-white/55"
                        >
                          <Lightbulb className="mt-0.5 size-3.5 shrink-0 text-reng-yellow" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {/* http shortcut (hata yokken de, link http ise göster) */}
              {showDownloadShortcut && !err && mode === "url" && (
                <button
                  onClick={openInNewTab}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-reng-yellow/50 py-3 text-[12px] font-bold uppercase tracking-wider text-reng-yellow transition hover:bg-reng-yellow hover:text-reng-black"
                >
                  <ExternalLink className="size-4" /> Yeni Sekmede Aç &amp; İndir
                </button>
              )}

              {success && (
                <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-reng-yellow/40 bg-reng-yellow/10 px-4 py-3 text-[12px] font-semibold text-reng-yellow">
                  <CheckCircle2 className="size-4" />
                  {success}
                </div>
              )}

              <div className="mt-5 flex items-center gap-3">
                <span className="h-px flex-1 bg-white/10" />
                <span className="text-[11px] uppercase tracking-widest text-white/30">
                  veya
                </span>
                <span className="h-px flex-1 bg-white/10" />
              </div>

              <button
                onClick={loadSample}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-reng-yellow/50 py-3 text-[12px] font-bold uppercase tracking-wider text-reng-yellow transition hover:bg-reng-yellow hover:text-reng-black"
              >
                <Sparkles className="size-4" /> Örnek Demo Listesini Yükle
              </button>

              <p className="mt-4 text-center text-[10.5px] leading-relaxed text-white/30">
                İpucu: http ile başlayan linklerde en hızlı yol — “Yeni Sekmede Aç &amp;
                İndir” → inen .m3u dosyasını “Dosya Yükle”ye sürükle.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
