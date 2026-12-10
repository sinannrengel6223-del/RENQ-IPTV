import { useState, type FormEvent } from "react";
import { Activity, Eye, EyeOff, Link2, LockKeyhole, Play, Server, Tv, UserRound } from "lucide-react";
import { fetchM3U } from "../lib/m3u";
import type { PlaylistChannel } from "../data/content";

type LoginMode = "m3u" | "xtream";

interface Props {
  onConnected: (channels: PlaylistChannel[]) => void;
}

export default function LoginScreen({ onConnected }: Props) {
  const [mode, setMode] = useState<LoginMode>("xtream");
  const [m3uUrl, setM3uUrl] = useState("");
  const [server, setServer] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const connect = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setStatus("");
    let url = m3uUrl.trim();
    if (mode === "xtream") {
      const base = server.trim().replace(/\/+$/, "");
      if (!/^https?:\/\//i.test(base) || !username.trim() || !password) {
        setError("Sunucu adresi http:// veya https:// ile başlamalı. Kullanıcı adı ve şifreyi kontrol et.");
        return;
      }
      url = `${base}/get.php?username=${encodeURIComponent(username.trim())}&password=${encodeURIComponent(password)}&type=m3u_plus&output=m3u8`;
    } else if (!url) {
      setError("Lütfen M3U bağlantını gir.");
      return;
    }

    setLoading(true);
    try {
      const channels = await fetchM3U(url, setStatus);
      if (!channels.length) throw new Error("Bu hesapta kanal bulunamadı.");
      onConnected(channels);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Bağlantı kurulamadı. Bilgileri kontrol edip tekrar dene.");
    } finally {
      setLoading(false);
      setStatus("");
    }
  };

  return (
    <main className="login-shell">
      <div className="login-glow login-glow-one" />
      <div className="login-glow login-glow-two" />
      <section className="login-card">
        <div className="brand-lockup">
          <div className="brand-mark"><Tv size={27} strokeWidth={2.2} /><span /></div>
          <div><div className="brand-name">Rengı<span>ptv</span></div><div className="brand-caption">PREMIUM STREAMING PLAYER</div></div>
        </div>

        <div className="login-intro">
          <div className="eyebrow"><span className="status-pulse" /> YAYIN DÜNYANA HOŞ GELDİN</div>
          <h1>İzlemeye<br /><span>başla.</span></h1>
          <p>IPTV hesabını bağla, tüm kanallarına tek yerden ulaş.</p>
        </div>

        <div className="login-tabs" role="tablist" aria-label="Bağlantı türü">
          <button type="button" role="tab" aria-selected={mode === "xtream"} className={mode === "xtream" ? "active" : ""} onClick={() => { setMode("xtream"); setError(""); }}><Server size={17} /> Xtream Codes</button>
          <button type="button" role="tab" aria-selected={mode === "m3u"} className={mode === "m3u" ? "active" : ""} onClick={() => { setMode("m3u"); setError(""); }}><Link2 size={17} /> M3U bağlantısı</button>
        </div>

        <form className="login-form" onSubmit={connect}>
          {mode === "xtream" ? <>
            <label>Sunucu adresi</label>
            <div className="field-wrap"><Server size={18} /><input value={server} onChange={e => setServer(e.target.value)} placeholder="http://sunucu-adresi:port" autoCapitalize="none" /></div>
            <label>Kullanıcı adı</label>
            <div className="field-wrap"><UserRound size={18} /><input value={username} onChange={e => setUsername(e.target.value)} placeholder="Kullanıcı adın" autoCapitalize="none" /></div>
            <label>Şifre</label>
            <div className="field-wrap"><LockKeyhole size={18} /><input type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} placeholder="Şifren" /><button className="reveal-btn" type="button" onClick={() => setShowPassword(v => !v)} aria-label={showPassword ? "Şifreyi gizle" : "Şifreyi göster"}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>
          </> : <>
            <label>M3U / M3U8 URL</label>
            <div className="field-wrap"><Link2 size={18} /><input value={m3uUrl} onChange={e => setM3uUrl(e.target.value)} placeholder="https://.../playlist.m3u" autoCapitalize="none" /></div>
            <div className="form-hint">Sağlayıcının verdiği tam M3U veya M3U8 bağlantısını yapıştır.</div>
          </>}

          {error && <div className="login-error" role="alert">{error}</div>}
          {status && <div className="login-status"><Activity size={15} className="spin" /> {status}</div>}
          <button className="connect-btn" type="submit" disabled={loading}>{loading ? <><span className="button-spinner" /> Bağlanıyor…</> : <>Güvenli şekilde bağlan <Play size={17} fill="currentColor" /></>}</button>
        </form>
        <div className="login-foot"><LockKeyhole size={13} /> Bilgilerin yalnızca bu cihazda saklanır.</div>
      </section>
      <footer className="login-footer">RENGIPTV <span>•</span> HER EKRANDA, HER AN</footer>
    </main>
  );
}
