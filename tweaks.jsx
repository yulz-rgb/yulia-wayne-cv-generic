// tweaks.jsx — Settings panel for the application
// Wires up: gdrive URLs for both QR codes (Yulia + Wayne), plus generates QR live.

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "yuliaUrl": "https://drive.google.com/yulia-bates-dossier",
  "wayneUrl": "https://drive.google.com/wayne-richter-dossier",
  "accent": "#b68a4e",
  "showCorner": true
}/*EDITMODE-END*/;

// ── render QR codes given a URL ───────────────────────────────────────────
function renderQR(target, url) {
  document.querySelectorAll(`canvas.qr[data-qr="${target}"]`).forEach((cv) => {
    try {
      new QRious({
        element: cv,
        value: url || "https://drive.google.com",
        size: 320,
        background: "#f5efe4",
        foreground: "#0e2330",
        level: "M",
        padding: 6,
      });
    } catch (e) {
      console.error("QR render failed", e);
    }
  });
  // update visible URL text
  document.querySelectorAll(`[data-qr-url-display="${target}"]`).forEach((el) => {
    // strip protocol for the printed line
    el.textContent = (url || "").replace(/^https?:\/\//, "");
  });
}

function applyAccent(hex) {
  document.documentElement.style.setProperty("--brass", hex);
}

// ── Tweaks app ────────────────────────────────────────────────────────────
function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  React.useEffect(() => { renderQR("yulia", t.yuliaUrl); }, [t.yuliaUrl]);
  React.useEffect(() => { renderQR("wayne", t.wayneUrl); }, [t.wayneUrl]);
  React.useEffect(() => { applyAccent(t.accent); }, [t.accent]);

  // listen for "Settings" button on viewer chrome
  React.useEffect(() => {
    const root = document.getElementById("tweaks-root");
    if (!root) return;
    const open = () => window.postMessage({ type: "__activate_edit_mode" }, "*");
    root.addEventListener("open", open);
    return () => root.removeEventListener("open", open);
  }, []);

  return (
    <TweaksPanel title="Application Settings">
      <TweakSection label="Google Drive — QR Codes" />
      <TweakText
        label="Yulia · dossier URL"
        value={t.yuliaUrl}
        placeholder="https://drive.google.com/…"
        onChange={(v) => setTweak('yuliaUrl', v)}
      />
      <TweakText
        label="Wayne · dossier URL"
        value={t.wayneUrl}
        placeholder="https://drive.google.com/…"
        onChange={(v) => setTweak('wayneUrl', v)}
      />

      <TweakSection label="Brand" />
      <TweakColor
        label="Accent"
        value={t.accent}
        options={["#b68a4e", "#8a6432", "#3f6a7a", "#1d3140", "#a83a2a"]}
        onChange={(v) => setTweak('accent', v)}
      />

      <TweakSection label="Export" />
      <TweakButton label="Print / Save PDF" onClick={() => window.print()} />

      <div style={{
        fontSize: 10, lineHeight: 1.4, color: 'rgba(41,38,27,.6)',
        padding: '8px 0 4px', borderTop: '1px solid rgba(0,0,0,.08)', marginTop: 4
      }}>
        Drop your portraits directly onto the photo slots on each page —
        they'll persist locally and appear in print.
      </div>
    </TweaksPanel>
  );
}

// initial render (do this even before activation so QR codes render with defaults)
(function bootstrap(){
  // initial QR render with defaults (TweaksPanel won't activate until host says so)
  renderQR("yulia", TWEAK_DEFAULTS.yuliaUrl);
  renderQR("wayne", TWEAK_DEFAULTS.wayneUrl);
  applyAccent(TWEAK_DEFAULTS.accent);

  const root = document.getElementById("tweaks-root");
  if (root) ReactDOM.createRoot(root).render(<App />);
})();
