// Atlas Studio — monochrome replacement visual system (preview).
// Near-black canvas, white Archivo display type at weight 500 with
// tight tracking, hairline rules, sharp panels, pill actions only.
// Parenthetical grey labels are the recurring grammar. Original Atlas
// content and artwork throughout; no reference code, text, imagery
// or fonts. EN/FR/AR are three complete experiences.
export const CSS = `
body:has(.dk){background:#0a0a0a}
.dk{
  --bg:#0a0a0a;--panel:#141414;--panel2:#1a1a1a;--line:#262626;--line2:#333;
  --ink:#fff;--muted:#9a9a9a;--faint:#8a8a8a;--gutter:20px;
  margin-top:-56px;background:var(--bg);color:var(--ink);
  font-family:var(--font-body),system-ui,sans-serif;font-size:16px;line-height:1.55;
  overflow-x:clip;-webkit-font-smoothing:antialiased;
}
.dk *, .dk *::before, .dk *::after{box-sizing:border-box}
.dk section{padding:0;border:0;scroll-margin-top:72px}
.dk :where(h1,h2,h3,p,ul,ol){margin:0}
.dk :where(ul,ol){padding:0;list-style:none}
.dk h1,.dk h2,.dk h3{font-family:var(--font-body),system-ui,sans-serif;font-weight:500;text-transform:uppercase;letter-spacing:-.05em;line-height:.95}
.dk a{color:inherit;text-decoration:none}
.dk button{font-family:inherit;cursor:pointer}
.dk img{max-width:100%}
.dk ::selection{background:#fff;color:#0a0a0a}
.dk :focus-visible{outline:2px solid #fff;outline-offset:3px}
.dk-grain,.dk-cursor,.dk-flagship,.dk-eyebrow-dot,.dk-manifesto-rings,.dk-float-card,
.dk-svc-art,.dk-orbit,.dk-orbit-caption,.dk-proc-rail,.dk-process-deep,
.dk-banner-arc,.dk-banner-arc2,.dk-banner-glow,.dk-footer-chrome,.dk-footer-dust,
.dk-chapter-ghost,.dk-chapter-callout,.dk-pre-spokes,.dk-pre-ellipse,.dk-pre-glow{display:none!important}

/* ---------- labels, buttons, reveal ---------- */
.dk-eyebrow{font-size:14px;font-weight:500;letter-spacing:-.02em;text-transform:uppercase;color:var(--muted);line-height:1.3}
.dk-eyebrow::before{content:"("}
.dk-eyebrow::after{content:")"}
.dk-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:14px 28px;border:1px solid #3a3a3a;border-radius:999px;background:transparent;color:#fff;font-size:14px;font-weight:500;letter-spacing:-.01em;text-transform:uppercase;line-height:1;transition:background .35s,color .35s,border-color .35s}
.dk-btn-gold{background:#fff;border-color:#fff;color:#0a0a0a}
.dk-btn-gold:hover{background:transparent;color:#fff}
.dk-btn-ghost:hover{background:#fff;border-color:#fff;color:#0a0a0a}
.dk a.dk-btn-gold{color:#0a0a0a}
.dk a.dk-btn-gold:hover{color:#fff}
.dk .dk-calc-result a.dk-btn-gold{color:#fff}
.dk .dk-calc-result a.dk-btn-gold:hover{color:#0a0a0a}
.dk .reveal{opacity:0;transform:translateY(30px);filter:blur(9px);transition:opacity .95s cubic-bezier(.22,1,.36,1),transform .95s cubic-bezier(.22,1,.36,1),filter .95s cubic-bezier(.22,1,.36,1)}
.dk .reveal.in{opacity:1;transform:none;filter:blur(0)}
section.dk-sec{padding:160px var(--gutter) 150px}
.dk-sec-head h2,.dk-work-head h2,.dk-story-head h2{font-size:clamp(44px,6.7vw,96px);max-width:1150px;margin-top:26px;padding-bottom:.07em}
.dk-sec-sub{color:var(--muted);font-size:17px;line-height:1.6;max-width:560px;margin-top:28px}
.dk-work-head h2::after{content:" (06)";color:var(--faint);font-size:.48em;letter-spacing:-.04em}
.dk-services .dk-sec-head h2::after{content:" (04)";color:var(--faint);font-size:.48em;letter-spacing:-.04em}
.dk-process .dk-sec-head h2::after{content:" (04)";color:var(--faint);font-size:.48em;letter-spacing:-.04em}
.dk-pricing .dk-sec-head h2::after{content:" (03)";color:var(--faint);font-size:.48em;letter-spacing:-.04em}

/* ---------- preloader ---------- */
.dk-preloader{position:fixed;inset:0;z-index:300;background:#0a0a0a;display:flex;align-items:center;justify-content:center;transition:opacity .6s}
.dk-preloader.done{opacity:0;pointer-events:none}
.dk-pre-pct{font-size:clamp(72px,10vw,140px);font-weight:500;letter-spacing:-.05em;line-height:1}
.dk-pre-word{position:absolute;left:20px;bottom:26px;font-size:14px;font-weight:500;letter-spacing:-.02em;color:var(--muted);text-transform:uppercase}

/* ---------- nav ---------- */
.dk-nav{position:fixed;top:0;left:0;right:0;z-index:120;height:64px;padding:0 var(--gutter);display:flex;align-items:center;justify-content:space-between;transition:background .4s,border-color .4s,transform .45s cubic-bezier(.22,1,.36,1);border-bottom:1px solid transparent}
.dk-nav-stuck{background:rgba(10,10,10,.86);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border-bottom-color:var(--line)}
.dk-nav-hidden{transform:translateY(-110%)}
.dk-brand{display:flex;align-items:center;flex:none}
.dk-brand-img{height:30px;width:auto;filter:brightness(0) invert(1)}
.dk-nav-right{display:flex;align-items:center;gap:14px}
.dk-links{position:absolute;left:50%;transform:translateX(-50%);display:flex;gap:34px}
.dk-links a{font-size:14px;font-weight:500;letter-spacing:-.02em;text-transform:uppercase;color:var(--muted);transition:color .3s;padding:6px 0}
.dk-links a:hover{color:#fff}
.dk-lang-drop{position:relative}
.dk-lang-btn{display:inline-flex;align-items:center;gap:6px;padding:10px 18px;border:1px solid #3a3a3a;border-radius:999px;background:transparent;color:#fff;font-size:14px;font-weight:500;letter-spacing:-.02em;line-height:1;transition:background .3s,color .3s}
.dk-lang-btn:hover{background:#fff;color:#0a0a0a}
.dk-lang-chev{font-size:10px}
.dk-lang-menu{position:absolute;top:calc(100% + 10px);inset-inline-end:0;min-width:190px;background:var(--panel);border:1px solid var(--line);padding:6px;z-index:130}
.dk-lang-menu button{display:flex;align-items:center;justify-content:space-between;gap:20px;width:100%;padding:12px 14px;border:0;background:transparent;color:var(--muted);font-size:15px;text-align:start;transition:background .25s,color .25s}
.dk-lang-menu button:hover,.dk-lang-menu button.on{background:var(--panel2);color:#fff}
.dk-talk{display:inline-flex;align-items:center;gap:8px;padding:12px 22px;border:1px solid #4a4a4a;border-radius:999px;font-size:14px;font-weight:500;letter-spacing:-.02em;text-transform:uppercase;line-height:1;transition:background .35s,color .35s,border-color .35s}
.dk-talk:hover{background:#fff;border-color:#fff;color:#0a0a0a}
.dk-burger{display:none;padding:11px 20px;border:1px solid #4a4a4a;border-radius:999px;background:transparent;color:#fff;font-size:14px;font-weight:500;letter-spacing:-.02em;text-transform:uppercase;line-height:1}
.dk-mmenu{position:fixed;inset:0;z-index:110;background:#0a0a0a;padding:120px var(--gutter) 40px;display:flex;flex-direction:column;gap:6px}
.dk-mmenu a{font-size:clamp(40px,11vw,64px);font-weight:500;letter-spacing:-.05em;line-height:1.05;text-transform:uppercase;padding:10px 0;border-bottom:1px solid var(--line)}

/* ---------- hero ---------- */
.dk-hero{position:relative;height:100svh;min-height:620px;display:flex;flex-direction:column;overflow:hidden;background:#0a0a0a}
.dk-hero-bust{position:absolute;top:-9%;inset-inline-end:-7%;height:118%;z-index:0;pointer-events:none;
  -webkit-mask-image:linear-gradient(90deg,transparent 0,#000 38%),linear-gradient(0deg,transparent 0,#000 26%);
  -webkit-mask-composite:source-in;
  mask-image:linear-gradient(90deg,transparent 0,#000 38%),linear-gradient(0deg,transparent 0,#000 26%);
  mask-composite:intersect}
.dk[dir=rtl] .dk-hero-bust{
  -webkit-mask-image:linear-gradient(270deg,transparent 0,#000 38%),linear-gradient(0deg,transparent 0,#000 26%);
  mask-image:linear-gradient(270deg,transparent 0,#000 38%),linear-gradient(0deg,transparent 0,#000 26%)}
.dk-hero-bust-drift{height:100%;animation:dk-drift 16s ease-in-out infinite alternate}
@keyframes dk-drift{from{transform:translate3d(0,0,0)}to{transform:translate3d(-20px,16px,0)}}
.dk-hero-bust-img{height:100%;width:auto;max-width:none;object-fit:cover;opacity:.52;filter:grayscale(1) invert(1) contrast(1.12) brightness(.92);transform:translate3d(var(--px,0px),var(--py,0px),0) scaleX(-1)}
.dk[dir=rtl] .dk-hero-bust-img{transform:translate3d(var(--px,0px),var(--py,0px),0)}
.dk-hero-scrim{position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(0deg,rgba(10,10,10,.82) 0,rgba(10,10,10,0) 42%),linear-gradient(90deg,rgba(10,10,10,.55) 0,rgba(10,10,10,0) 55%)}
.dk[dir=rtl] .dk-hero-scrim{background:linear-gradient(0deg,rgba(10,10,10,.82) 0,rgba(10,10,10,0) 42%),linear-gradient(270deg,rgba(10,10,10,.55) 0,rgba(10,10,10,0) 55%)}
.dk-hero-inner{position:relative;z-index:2;flex:1;display:flex;flex-direction:column;justify-content:flex-end;padding:72px var(--gutter) 26px;min-height:0}
.dk-hero-label{align-self:flex-end;margin-bottom:12px;color:#b5b5b5}
.dk-hero h1{display:flex;flex-direction:column;font-size:clamp(52px,10vw,160px);line-height:.92;word-spacing:.04em}
.dk-hline{display:block;white-space:nowrap}
.dk-hline-2{display:flex;align-items:center;gap:.14em;margin-inline-start:4.5vw}
.dk-hline-3{align-self:flex-end}
.dk-hero-pill{flex:none;width:1.35em;height:.72em;border-radius:999px;overflow:hidden;background:#1c1c1c}
.dk-hero-pill img{width:100%;height:100%;object-fit:cover;object-position:center 22%;filter:grayscale(1) invert(1) contrast(1.15) brightness(.95);transform:scale(1.35)}
.dk-hero-line3{align-self:flex-end;margin-top:14px;font-size:clamp(16px,1.7vw,24px);font-weight:500;letter-spacing:-.03em;text-transform:uppercase;color:#d8d8d8}
.dk-hero-bottom{display:grid;grid-template-columns:minmax(0,560px) 1fr auto;align-items:end;gap:40px;margin-top:26px}
.dk-hero-sub{font-size:13px;font-weight:500;letter-spacing:.01em;text-transform:uppercase;line-height:1.55;color:#c9c9c9;max-width:470px}
.dk-hero-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}
.dk-hero-scroll{justify-self:center;font-size:14px;font-weight:500;letter-spacing:-.02em;text-transform:uppercase;color:var(--muted)}
.dk-hero-meta{display:flex;flex-direction:column;align-items:flex-end;gap:8px;font-size:14px;font-weight:500;letter-spacing:-.02em;text-transform:uppercase;color:var(--muted);text-align:end}
.dk-hero-meta span:last-child{color:#c9c9c9}
.dk-hero-proof{position:relative;z-index:2;flex:none;display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid var(--line);padding:16px var(--gutter)}
.dk-hero-proof li{display:flex;align-items:baseline;gap:16px;padding-inline-end:24px;min-width:0}
.dk-hero-proof li+li{border-inline-start:1px solid var(--line);padding-inline-start:24px}
.dk-hero-proof b{font-size:30px;font-weight:500;letter-spacing:-.04em;line-height:1;white-space:nowrap}
.dk-hero-proof li:nth-child(2) b{font-size:21px}
.dk-hero-proof span{font-size:12px;font-weight:500;letter-spacing:.02em;text-transform:uppercase;color:var(--muted);line-height:1.35;max-width:190px}
.dk-marquee{position:relative;z-index:2;height:86px;flex:none;display:flex;align-items:center;overflow:hidden;border-top:1px solid var(--line)}
.dk-marquee-track{display:flex;width:max-content;animation:dk-marquee 30s linear infinite}
.dk-marquee-set{display:flex;flex:none}
.dk-marquee-item{display:flex;align-items:center;gap:44px;padding-inline-end:44px;font-size:clamp(32px,3.6vw,52px);font-weight:500;letter-spacing:-.04em;line-height:1.28;text-transform:uppercase;white-space:nowrap}
.dk-marquee-item i{font-style:normal;color:var(--faint);font-size:.55em}
@keyframes dk-marquee{to{transform:translateX(-50%)}}

/* ---------- work gallery ---------- */
section.dk-work{position:relative;padding:170px var(--gutter) 150px;overflow:hidden}
.dk-master-card{margin-top:72px;background:var(--panel);border:1px solid var(--line)}
.dk-master-main{display:grid;grid-template-columns:minmax(320px,430px) minmax(0,1fr)}
.dk-master-info{display:flex;flex-direction:column;padding:42px 40px;border-inline-end:1px solid var(--line)}
.dk-master-counter{display:flex;align-items:center;gap:18px;font-size:14px;font-weight:500;color:var(--muted)}
.dk-master-counter span{color:#fff}
.dk-master-counter i{flex:1;height:1px;background:var(--line2);position:relative}
.dk-master-counter i b{position:absolute;inset-inline-start:0;top:0;height:1px;background:#fff;transition:width .6s cubic-bezier(.22,1,.36,1)}
.dk-master-cat{margin-top:44px;font-size:14px;font-weight:500;letter-spacing:-.02em;text-transform:uppercase;color:var(--muted)}
.dk-master-cat span{display:none}
.dk-master-cat::before{content:"("}
.dk-master-cat::after{content:")"}
.dk-master-title{font-size:clamp(52px,5.4vw,84px);margin-top:18px}
.dk-master-tag{margin-top:22px;font-size:21px;font-weight:500;letter-spacing:-.03em;line-height:1.25}
.dk-master-blurb{margin-top:14px;color:var(--muted);font-size:16px;line-height:1.6}
.dk-master-services{margin-top:38px}
.dk-master-services>p{font-size:14px;font-weight:500;letter-spacing:-.02em;text-transform:uppercase;color:var(--muted);margin-bottom:8px}
.dk-master-services>p::before{content:"("}
.dk-master-services>p::after{content:")"}
.dk-master-services li{padding:13px 0;border-top:1px solid var(--line);font-size:15px;color:#d8d8d8}
.dk-master-explore{margin-top:auto;padding-top:40px;display:inline-flex;align-items:center;gap:12px;font-size:14px;font-weight:500;letter-spacing:-.02em;text-transform:uppercase}
.dk-master-explore span{border-bottom:1px solid #555;padding-bottom:5px;transition:border-color .3s}
.dk-master-explore:hover span{border-color:#fff}
.dk-master-explore i{font-style:normal;display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border:1px solid #3a3a3a;border-radius:999px;transition:background .3s,color .3s}
.dk-master-explore:hover i{background:#fff;color:#0a0a0a}
.dk-master-browser{display:flex;flex-direction:column;min-width:0}
.dk-master-browser:fullscreen{background:#0a0a0a}
.dk-master-bar{height:50px;flex:none;display:flex;align-items:center;gap:18px;padding:0 18px;border-bottom:1px solid var(--line)}
.dk-master-dots{display:flex;gap:7px}
.dk-master-dots i{width:9px;height:9px;border:1px solid #4a4a4a}
.dk-master-url{display:flex;align-items:center;gap:10px;font-size:13px;color:var(--muted);letter-spacing:.01em}
.dk-master-live-dot{width:7px;height:7px;border-radius:999px;background:#555;flex:none}
.dk-master-live-dot.live{background:#fff}
.dk-master-live-dot.loading{animation:dk-pulse 1.2s ease-in-out infinite}
@keyframes dk-pulse{50%{opacity:.25}}
.dk-master-expand{margin-inline-start:auto;width:38px;height:32px;border:1px solid #3a3a3a;border-radius:999px;background:transparent;color:#fff;font-size:14px;transition:background .3s,color .3s}
.dk-master-expand:hover{background:#fff;color:#0a0a0a}
.dk-master-stage{position:relative;height:clamp(430px,44vw,630px);overflow:hidden;background:#0f0f0f}
.dk-master-browser:fullscreen .dk-master-stage{flex:1;height:auto}
.dk-master-viewport{position:absolute;left:50%;top:50%;transform-origin:center;background:#fff}
.dk-master-viewport iframe{width:100%;height:100%;border:0;display:block;pointer-events:none}
.dk-master-stage.interacting iframe{pointer-events:auto}
.dk-master-poster{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .7s}
.dk-master-stage.tablet .dk-master-poster,.dk-master-stage.mobile .dk-master-poster{object-fit:contain;background:#111}
.dk-master-poster.hidden{opacity:0;pointer-events:none}
.dk-master-interact{position:absolute;z-index:5;left:50%;bottom:18px;transform:translateX(-50%);border:1px solid #3a3a3a;background:rgba(10,10,10,.88);color:#fff;border-radius:999px;padding:12px 22px;font-size:13px;font-weight:500;letter-spacing:-.01em;text-transform:uppercase;white-space:nowrap;transition:background .3s,color .3s}
.dk-master-interact:hover,.dk-master-interact.on{background:#fff;color:#0a0a0a}
.dk-master-frame-note{position:absolute;z-index:4;left:50%;bottom:20px;transform:translateX(-50%);background:rgba(10,10,10,.9);border:1px solid var(--line2);color:#fff;border-radius:999px;padding:11px 22px;font-size:13px;white-space:nowrap;max-width:92%;overflow:hidden;text-overflow:ellipsis}
.dk-master-frame-note a{text-decoration:underline}
.dk-master-controls{display:flex;align-items:center;gap:22px;flex-wrap:wrap;padding:16px 18px;border-top:1px solid var(--line)}
.dk-master-devices,.dk-device{display:flex;gap:8px}
.dk-master-devices button,.dk-device button{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border:1px solid #3a3a3a;border-radius:999px;background:transparent;color:var(--muted);font-size:13px;font-weight:500;letter-spacing:-.01em;text-transform:uppercase;line-height:1;transition:background .3s,color .3s,border-color .3s}
.dk-master-devices button:hover,.dk-device button:hover{color:#fff;border-color:#666}
.dk-master-devices button.on,.dk-device button.on{background:#fff;border-color:#fff;color:#0a0a0a}
.dk-master-size{font-size:13px;color:var(--faint)}
.dk-master-actions{margin-inline-start:auto;display:flex;gap:8px}
.dk-master-actions button,.dk-master-actions a{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border:1px solid #3a3a3a;border-radius:999px;background:transparent;color:#fff;font-size:13px;font-weight:500;letter-spacing:-.01em;text-transform:uppercase;line-height:1;transition:background .3s,color .3s}
.dk-master-actions button:hover,.dk-master-actions a:hover{background:#fff;color:#0a0a0a}
.dk-master-strip{display:flex;align-items:stretch;gap:14px;border-top:1px solid var(--line);padding:18px}
.dk-master-arrow{flex:none;width:48px;border:1px solid #3a3a3a;border-radius:999px;background:transparent;color:#fff;font-size:17px;transition:background .3s,color .3s}
.dk-master-arrow:hover{background:#fff;color:#0a0a0a}
.dk-master-thumbs{flex:1;display:grid;grid-template-columns:repeat(6,1fr);gap:12px;min-width:0}
.dk-master-thumb{border:0;background:transparent;padding:0;text-align:start;color:var(--muted)}
.dk-master-thumb-art{display:block;overflow:hidden;aspect-ratio:16/10;border:1px solid var(--line);background:#0f0f0f}
.dk-master-thumb-art img{width:100%;height:100%;object-fit:cover;filter:grayscale(1);opacity:.55;transition:filter .45s,opacity .45s,transform .6s cubic-bezier(.22,1,.36,1)}
.dk-master-thumb:hover .dk-master-thumb-art img{opacity:.85;transform:scale(1.04)}
.dk-master-thumb.on{color:#fff}
.dk-master-thumb.on .dk-master-thumb-art{border-color:#666}
.dk-master-thumb.on .dk-master-thumb-art img{filter:none;opacity:1}
.dk-master-thumb-label{display:flex;gap:10px;align-items:baseline;padding-top:11px;font-size:13px;font-weight:500;letter-spacing:-.01em;text-transform:uppercase;white-space:nowrap;overflow:hidden}
.dk-master-thumb-label b{color:var(--faint);font-weight:500}
.dk-master-thumb.on .dk-master-thumb-label b{color:#fff}
.dk-master-brands{margin-top:64px;padding-top:34px;border-top:1px solid var(--line);display:flex;align-items:center;gap:44px;flex-wrap:wrap}
.dk-master-brands>p{font-size:14px;font-weight:500;letter-spacing:-.02em;text-transform:uppercase;color:var(--muted)}
.dk-master-brands>p::before{content:"("}
.dk-master-brands>p::after{content:")"}
.dk-master-brand-names{display:flex;gap:30px;flex-wrap:wrap;font-size:15px;font-weight:500;letter-spacing:-.02em;text-transform:uppercase;color:#cfcfcf}
.dk-master-all{margin-inline-start:auto;display:inline-flex;gap:10px;align-items:center;padding:13px 24px;border:1px solid #3a3a3a;border-radius:999px;background:transparent;color:#fff;font-size:14px;font-weight:500;letter-spacing:-.02em;text-transform:uppercase;transition:background .3s,color .3s}
.dk-master-all:hover{background:#fff;color:#0a0a0a}

/* ---------- story ---------- */
section.dk-story{padding:160px var(--gutter) 150px;border-top:1px solid var(--line)}
.dk-story-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:70px;margin-top:80px;align-items:start}
.dk-story-visual{position:sticky;top:96px;overflow:hidden;aspect-ratio:4/3.05;background:var(--panel);border:1px solid var(--line)}
.dk-story-visual img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;filter:grayscale(1);transform:scale(1.045);transition:opacity .9s cubic-bezier(.22,1,.36,1),transform 1.2s cubic-bezier(.22,1,.36,1),filter .9s}
.dk-story-visual img.on{opacity:1;filter:none;transform:scale(1)}
.dk-story-chip{position:absolute;z-index:2;bottom:18px;padding:9px 16px;border-radius:999px;background:rgba(10,10,10,.86);border:1px solid #3a3a3a;font-size:13px;font-weight:500;letter-spacing:-.01em;text-transform:uppercase}
.dk-story-chip-a{inset-inline-start:18px}
.dk-story-chip-b{inset-inline-start:18px;bottom:64px;color:var(--muted)}
.dk-story-count{position:absolute;z-index:2;top:18px;inset-inline-end:18px;padding:9px 16px;border-radius:999px;background:rgba(10,10,10,.86);border:1px solid #3a3a3a;font-size:13px;font-weight:500}
.dk-story-chapters{position:relative}
.dk-story-progress{position:absolute;top:0;bottom:0;inset-inline-start:0;width:1px;background:var(--line)}
.dk-story-progress span{display:block;width:1px;height:100%;background:#fff;transform-origin:top;transform:scaleY(0)}
.dk-chapter{display:grid;grid-template-columns:76px minmax(0,1fr);gap:10px;padding:38px 0 38px 34px;border-top:1px solid var(--line);cursor:pointer}
.dk[dir=rtl] .dk-chapter{padding:38px 34px 38px 0}
.dk-chapter:last-child{border-bottom:1px solid var(--line)}
.dk-chapter-num{font-size:14px;font-weight:500;color:var(--faint);padding-top:12px}
.dk-chapter h3{font-size:clamp(34px,3.6vw,52px);color:#8f8f8f;transition:color .45s}
.dk-chapter.active h3{color:#fff}
.dk-chapter.active .dk-chapter-num{color:#fff}
.dk-chapter-body{max-height:0;opacity:0;overflow:hidden;transition:max-height .65s cubic-bezier(.22,1,.36,1),opacity .5s}
.dk-chapter.active .dk-chapter-body{max-height:340px;opacity:1}
.dk-chapter-body p{color:var(--muted);font-size:16px;line-height:1.65;max-width:520px;margin-top:18px}
.dk-chapter-cta{margin-top:26px}

/* ---------- about ---------- */
section.dk-about{padding:190px var(--gutter) 160px;border-top:1px solid var(--line)}
.dk-manifesto-inner h2{font-size:clamp(46px,6.7vw,96px);max-width:1100px;margin-top:26px}
.dk-about-body{margin-top:64px;font-size:clamp(24px,2.6vw,38px);font-weight:500;letter-spacing:-.035em;line-height:1.28;max-width:1120px}
.dk-about-body span{opacity:.16;transition:opacity .7s}
.dk-manifesto-inner.in .dk-about-body span{opacity:1}
.dk-about-stats{display:grid;grid-template-columns:repeat(3,1fr);margin-top:100px;border-top:1px solid var(--line)}
.dk-about-stats>div{padding:34px 28px 6px 0}
.dk[dir=rtl] .dk-about-stats>div{padding:34px 0 6px 28px}
.dk-about-stats>div+div{border-inline-start:1px solid var(--line);padding-inline-start:28px}
.dk-about-stats strong{display:block;font-size:clamp(56px,6vw,88px);font-weight:500;letter-spacing:-.05em;line-height:1}
.dk-about-stats span{display:block;margin-top:16px;font-size:13px;font-weight:500;letter-spacing:.02em;text-transform:uppercase;color:var(--muted);line-height:1.45;max-width:260px}

/* ---------- services rows ---------- */
.dk-services{border-top:1px solid var(--line)}
.dk-grid4{margin-top:80px;border-top:1px solid var(--line)}
.dk-svc{display:grid;grid-template-columns:90px minmax(0,1fr) minmax(300px,470px);gap:30px;align-items:baseline;padding:42px 0;border-bottom:1px solid var(--line)}
.dk-svc-num{font-size:14px;font-weight:500;color:var(--faint)}
.dk-svc h3{font-size:clamp(38px,4.4vw,60px)}
.dk-svc p{color:var(--muted);font-size:16px;line-height:1.65}

/* ---------- process columns ---------- */
.dk-process{border-top:1px solid var(--line);height:auto}
.dk-process-grid{display:block}
.dk-steps{display:grid;grid-template-columns:repeat(4,1fr);margin-top:84px;border-top:1px solid var(--line)}
.dk-steps li{padding:32px 28px 46px 0;margin-top:-1px;border-top:1px solid transparent;cursor:pointer}
.dk[dir=rtl] .dk-steps li{padding:32px 0 46px 28px}
.dk-steps li+li{border-inline-start:1px solid var(--line);padding-inline-start:28px}
.dk-steps li.on{border-top-color:#fff}
.dk-step-num{display:block;font-size:14px;font-weight:500;color:var(--faint);margin-bottom:64px}
.dk-steps li.on .dk-step-num{color:#fff}
.dk-steps h3{font-size:clamp(26px,2.3vw,34px);line-height:1.02;color:#a8a8a8;transition:color .4s}
.dk-steps li.on h3{color:#fff}
.dk-steps p{margin-top:18px;color:var(--muted);font-size:15px;line-height:1.65}

/* ---------- pricing ---------- */
.dk-pricing{border-top:1px solid var(--line)}
.dk-plans{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:80px}
.dk-plan{display:flex;flex-direction:column;background:var(--panel);border:1px solid var(--line);padding:40px 36px;min-height:540px}
.dk-plan.pop{background:#fff;color:#0a0a0a;border-color:#fff}
.dk-plan.chosen{box-shadow:inset 0 0 0 1px currentColor}
.dk-pop{align-self:flex-start;padding:8px 16px;border:1px solid #0a0a0a;border-radius:999px;font-size:12px;font-weight:500;letter-spacing:.02em;text-transform:uppercase;margin-bottom:28px}
.dk-plan h3{font-size:34px}
.dk-price{margin:38px 0 8px}
.dk-price bdi{font-size:clamp(54px,4.8vw,72px);font-weight:500;letter-spacing:-.05em;line-height:1}
.dk-price span{font-size:16px;letter-spacing:-.02em;color:var(--muted)}
.dk-plan.pop .dk-price span{color:#555}
.dk-plan ul{margin-top:30px}
.dk-plan li{padding:15px 0;border-top:1px solid var(--line);color:var(--muted);font-size:15px;line-height:1.5}
.dk-plan.pop li{border-top-color:#ddd;color:#444}
.dk-plan-btn{margin-top:auto;width:100%}
.dk-plan.pop .dk-plan-btn{background:#0a0a0a;border-color:#0a0a0a;color:#fff}
.dk-plan.pop .dk-plan-btn:hover{background:transparent;color:#0a0a0a}

/* ---------- calculator + FAQ ---------- */
.dk-faqcalc{border-top:1px solid var(--line)}
.dk-calc{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(320px,.8fr);gap:16px;margin-top:80px;align-items:stretch}
.dk-calc-opts{background:var(--panel);border:1px solid var(--line);padding:40px}
.dk-calc-opts h3{font-size:14px;letter-spacing:-.02em;color:var(--muted);margin-bottom:20px}
.dk-calc-opts h3::before{content:"("}
.dk-calc-opts h3::after{content:")"}
.dk-calc-opts h3:not(:first-child){margin-top:44px}
.dk-calc-row{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.dk-calc-row button{padding:18px 14px;border:1px solid #3a3a3a;border-radius:999px;background:transparent;color:#fff;font-size:15px;font-weight:500;letter-spacing:-.02em;line-height:1.25;transition:background .3s,color .3s,border-color .3s}
.dk-calc-row button span{display:block;margin-top:5px;font-size:13px;color:var(--muted)}
.dk-calc-row button:hover{border-color:#777}
.dk-calc-row button.on{background:#fff;border-color:#fff;color:#0a0a0a}
.dk-calc-row button.on span{color:#555}
.dk-calc-feats{border-top:1px solid var(--line)}
.dk-calc-feats button{display:flex;align-items:center;justify-content:space-between;gap:24px;width:100%;padding:20px 6px;border:0;border-bottom:1px solid var(--line);background:transparent;color:#cfcfcf;font-size:17px;font-weight:500;letter-spacing:-.025em;text-align:start;transition:background .3s,color .3s,padding .3s}
.dk-calc-feats button span:last-child{flex:none;font-size:14px;color:var(--muted);border:1px solid #3a3a3a;border-radius:999px;padding:7px 14px}
.dk-calc-feats button:hover{color:#fff}
.dk-calc-feats button.on{background:var(--panel2);color:#fff;padding-inline:18px}
.dk-calc-feats button.on span:last-child{background:#fff;border-color:#fff;color:#0a0a0a}
.dk-calc-result{display:flex;flex-direction:column;background:#fff;color:#0a0a0a;padding:40px}
.dk-calc-result .dk-eyebrow{color:#555}
.dk-calc-total{margin-top:30px;font-size:clamp(52px,4.6vw,70px);font-weight:500;letter-spacing:-.05em;line-height:1}
.dk-calc-deposit{margin-top:18px;color:#555;font-size:16px}
.dk-calc-deposit bdi{color:#0a0a0a;font-weight:600}
.dk-calc-plan{margin-top:10px;color:#555;font-size:16px}
.dk-calc-plan strong{color:#0a0a0a;font-weight:600}
.dk-calc-result .dk-btn{width:100%;margin-top:14px}
.dk-calc-result .dk-btn-gold{margin-top:auto;background:#0a0a0a;border-color:#0a0a0a;color:#fff}
.dk-calc-result .dk-btn-gold:hover{background:transparent;color:#0a0a0a}
.dk-calc-result .dk-btn-ghost{border-color:#bbb;color:#0a0a0a}
.dk-calc-result .dk-btn-ghost:hover{background:#0a0a0a;border-color:#0a0a0a;color:#fff}
.dk-faq{margin-top:150px;counter-reset:faq}
.dk-faq-title{font-size:clamp(40px,5vw,72px);margin:24px 0 56px;padding-bottom:.1em}
.dk-faq-item{position:relative;border-top:1px solid var(--line);padding-inline-start:76px;counter-increment:faq}
.dk-faq-item:last-child{border-bottom:1px solid var(--line)}
.dk-faq-item::before{content:counter(faq,decimal-leading-zero);position:absolute;inset-inline-start:0;top:34px;font-size:14px;font-weight:500;color:var(--faint)}
.dk-faq-item>button{display:flex;align-items:center;justify-content:space-between;gap:30px;width:100%;padding:28px 0;border:0;background:transparent;color:#fff;font-size:clamp(20px,2.2vw,30px);font-weight:500;letter-spacing:-.04em;line-height:1.15;text-transform:uppercase;text-align:start}
.dk-faq-item>button span:last-child{flex:none;display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;border:1px solid #3a3a3a;border-radius:999px;font-size:20px;font-weight:400;transition:background .3s,color .3s}
.dk-faq-item>button:hover span:last-child,.dk-faq-item.open>button span:last-child{background:#fff;color:#0a0a0a}
.dk-faq-item p{color:var(--muted);font-size:16px;line-height:1.7;max-width:780px;padding-bottom:32px}

/* ---------- contact ---------- */
section.dk-contact{padding:160px var(--gutter) 150px;border-top:1px solid var(--line)}
.dk-banner{display:flex;align-items:flex-end;justify-content:space-between;gap:50px;background:var(--panel);border:1px solid var(--line);padding:clamp(38px,5vw,72px);margin-bottom:150px}
.dk-banner h2{font-size:clamp(40px,5.4vw,78px);max-width:860px}
.dk-banner p{margin-top:24px;color:var(--muted);font-size:17px;line-height:1.6;max-width:560px}
.dk-banner .dk-btn{flex:none}
.dk-form-wrap{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:90px;align-items:start}
.dk-form-head h2{font-size:clamp(44px,5.6vw,82px);margin-top:26px}
.dk-form{display:grid;grid-template-columns:1fr 1fr;gap:30px 20px}
.dk-form label{display:flex;flex-direction:column;gap:11px;font-size:13px;font-weight:500;letter-spacing:.03em;text-transform:uppercase;color:var(--muted)}
.dk-form input,.dk-form select,.dk-form textarea{background:var(--panel);border:1px solid var(--line2);border-radius:0;color:#fff;padding:17px 18px;font:400 16px/1.4 var(--font-body),system-ui,sans-serif;text-transform:none;letter-spacing:0;width:100%}
.dk-form textarea{resize:vertical;min-height:110px}
.dk-form input::placeholder{color:#6f6f6f}
.dk-form input:focus,.dk-form select:focus,.dk-form textarea:focus{border-color:#fff;outline:none}
.dk-form select option{background:#141414;color:#fff}
.dk-full{grid-column:1/-1}
.dk-form-note{font-size:13px;line-height:1.6;color:var(--muted)}
.dk-form .dk-btn{width:100%;padding:19px 28px}
.dk-form .dk-btn:disabled{opacity:.45;cursor:wait}
.dk-err{grid-column:1/-1;border:1px solid #555;padding:16px 18px;font-size:15px}
.dk-ok{background:var(--panel);border:1px solid var(--line);padding:44px}
.dk-ok strong{font-size:clamp(28px,3vw,42px);font-weight:500;letter-spacing:-.04em;text-transform:uppercase;line-height:1.05;display:block}
.dk-ok p{color:var(--muted);margin-top:18px;line-height:1.65}
.dk-ok-detail{color:#fff!important;border-top:1px solid var(--line);padding-top:20px}
.dk-direct-contact{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}
.dk-wa-float{position:fixed;z-index:100;bottom:24px;inset-inline-end:24px;width:58px;height:58px;border-radius:999px;background:#fff;color:#0a0a0a;display:flex;align-items:center;justify-content:center}

/* ---------- footer ---------- */
.dk-footer{border-top:1px solid var(--line);padding:110px var(--gutter) 0;overflow:hidden}
.dk-footer-main{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:90px}
.dk-footer-tag{font-size:clamp(26px,2.6vw,38px);font-weight:500;letter-spacing:-.04em;line-height:1.12;text-transform:uppercase;max-width:560px}
.dk-footer-cols{display:grid;grid-template-columns:repeat(3,1fr);gap:40px}
.dk-footer-cols h3{font-size:14px;letter-spacing:-.02em;color:var(--muted);margin-bottom:22px}
.dk-footer-cols h3::before{content:"("}
.dk-footer-cols h3::after{content:")"}
.dk-footer-cols a{display:block;padding:7px 0;color:#cfcfcf;font-size:16px;transition:color .3s}
.dk-footer-cols a:hover{color:#fff}
.dk-footer-word{margin-top:110px;font-family:var(--font-body),system-ui,sans-serif;font-size:14.6vw;font-weight:500;letter-spacing:-.055em;line-height:.88;text-transform:uppercase;white-space:nowrap;text-align:center;color:#1d1d1d;user-select:none}
.dk-footer-bottom{display:flex;align-items:center;justify-content:space-between;gap:30px;flex-wrap:wrap;border-top:1px solid var(--line);padding:24px 0;margin-top:36px}
.dk-rights,.dk-footer-mono{font-size:12px;font-weight:500;letter-spacing:.03em;text-transform:uppercase;color:var(--muted)}

/* ---------- modals ---------- */
.dk-modal{position:fixed;inset:0;z-index:220;background:rgba(5,5,5,.9);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);overflow:auto;padding:3svh 3vw}
.dk-modal-box{background:var(--panel);border:1px solid var(--line2);width:min(1260px,100%);margin:0 auto;max-height:94svh;display:flex;flex-direction:column;animation:dk-fade .4s cubic-bezier(.22,1,.36,1)}
@keyframes dk-fade{from{opacity:0;transform:translateY(18px)}}
.dk-modal-head{display:flex;align-items:center;gap:24px;flex-wrap:wrap;padding:20px 22px;border-bottom:1px solid var(--line)}
.dk-modal-head strong{display:block;font-size:22px;font-weight:500;letter-spacing:-.04em;text-transform:uppercase;line-height:1.05}
.dk-modal-head>div>span{display:block;margin-top:6px;color:var(--muted);font-size:13px;text-transform:uppercase;letter-spacing:.02em}
.dk-modal-visit{margin-inline-start:auto}
.dk-modal-x{width:44px;height:44px;flex:none;border:1px solid #3a3a3a;border-radius:999px;background:transparent;color:#fff;font-size:15px;transition:background .3s,color .3s}
.dk-modal-x:hover{background:#fff;color:#0a0a0a}
.dk-modal-frame{flex:1;min-height:62svh;display:flex;justify-content:center;overflow:auto;background:#0a0a0a}
.dk-modal-frame iframe{width:100%;height:100%;min-height:62svh;border:0;background:#fff}
.dk-modal-frame.tablet iframe{width:834px;max-width:100%}
.dk-modal-frame.mobile iframe{width:390px;max-width:100%}
.dk-reel-track{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;padding:22px;overflow:auto}
.dk-reel-frame{border:1px solid var(--line);background:#0f0f0f;padding:0;text-align:start;color:#fff}
.dk-reel-frame img{width:100%;aspect-ratio:16/10;object-fit:cover;filter:grayscale(1);transition:filter .4s}
.dk-reel-frame:hover img{filter:none}
.dk-reel-frame span{display:block;padding:15px 16px;font-size:14px;font-weight:500;letter-spacing:-.02em;text-transform:uppercase}

/* ---------- tablet ---------- */
@media (max-width:1080px){
  .dk-links{display:none}
  .dk-hero h1{font-size:clamp(48px,11vw,98px)}
  .dk-hline-2{margin-inline-start:9vw}
  .dk-master-main{grid-template-columns:1fr}
  .dk-master-info{border-inline-end:0;border-bottom:1px solid var(--line)}
  .dk-master-explore{margin-top:44px;padding-top:0}
  .dk-story-grid{grid-template-columns:1fr;gap:50px}
  .dk-story-visual{position:relative;top:auto}
  .dk-svc{grid-template-columns:64px minmax(0,1fr) minmax(240px,340px)}
  .dk-steps{grid-template-columns:repeat(2,1fr)}
  .dk-steps li{border-bottom:1px solid var(--line);padding-bottom:40px}
  .dk-steps li:nth-child(3){border-inline-start:0;padding-inline-start:0}
  .dk[dir=rtl] .dk-steps li:nth-child(3){padding-inline-start:0}
  .dk-plans{grid-template-columns:1fr}
  .dk-plan{min-height:0}
  .dk-plan-btn{margin-top:44px}
  .dk-calc{grid-template-columns:1fr}
  .dk-calc-result .dk-btn-gold{margin-top:44px}
  .dk-form-wrap{grid-template-columns:1fr;gap:60px}
  .dk-footer-main{grid-template-columns:1fr;gap:60px}
  .dk-master-thumbs{grid-template-columns:repeat(3,1fr)}
  .dk-reel-track{grid-template-columns:repeat(2,1fr)}
}
/* ---------- mobile ---------- */
@media (max-width:700px){
  .dk{--gutter:16px}
  .dk-nav{height:58px}
  .dk-brand-img{height:24px}
  .dk-talk{display:none}
  .dk-burger{display:inline-flex}
  .dk-lang-btn{padding:10px 15px}
  section.dk-sec{padding:110px var(--gutter) 100px}
  .dk-sec-head h2,.dk-work-head h2,.dk-story-head h2,.dk-manifesto-inner h2{font-size:clamp(38px,11vw,50px)}
  .dk-hero{min-height:600px}
  .dk-hero-bust{top:-4%;inset-inline-end:-58%;height:104%}
  .dk-hero-bust-img{opacity:.42}
  .dk-hero-inner{padding:84px var(--gutter) 24px}
  .dk-hero-label{margin-bottom:14px}
  .dk-hero h1{font-size:clamp(38px,11.3vw,52px)}
  .dk-hline-2{margin-inline-start:3vw;gap:.12em}
  .dk-hero-pill{width:1.3em}
  .dk-hero-line3{margin-top:16px;font-size:15px}
  .dk-hero-bottom{display:block;margin-top:26px}
  .dk-hero-scroll{display:none}
  .dk-hero-sub{font-size:12px;max-width:300px}
  .dk-hero-actions{margin-top:18px;gap:9px}
  .dk-hero-actions .dk-btn{padding:12px 20px;font-size:12px}
  .dk-hero-meta{font-size:11px;gap:6px;flex-direction:row;justify-content:flex-end;margin-top:16px}
  .dk-hero-meta span:first-child{display:none}
  .dk-hero-proof{padding:14px var(--gutter)}
  .dk-hero-proof li{flex-direction:column;gap:5px;padding-inline-end:6px;align-items:flex-start}
  .dk-hero-proof li+li{padding-inline-start:8px}
  .dk-hero-proof b{font-size:18px;padding-top:2px}
  .dk-hero-proof li:nth-child(2) b{font-size:11.5px;padding-top:4px}
  .dk-hero-proof span{font-size:9.5px;min-width:0}
  .dk-marquee{height:62px}
  .dk-marquee-item{gap:28px;padding-inline-end:28px}
  section.dk-work{padding:110px var(--gutter) 100px}
  .dk-master-card{margin-top:48px}
  .dk-master-info{padding:32px 24px}
  .dk-master-cat{margin-top:32px}
  .dk-master-stage{height:460px}
  .dk-master-controls{gap:12px;padding:14px}
  .dk-master-devices button span{display:none}
  .dk-master-devices button{padding:10px 14px}
  .dk-master-size{display:none}
  .dk-master-actions button span,.dk-master-actions a span:first-child{display:none}
  .dk-master-actions button,.dk-master-actions a{padding:10px 14px}
  .dk-master-strip{padding:12px;gap:10px}
  .dk-master-arrow{width:40px}
  .dk-master-thumbs{grid-template-columns:repeat(3,1fr);gap:9px}
  .dk-master-thumb-label{font-size:10.5px;gap:6px}
  .dk-master-brands{gap:22px;margin-top:44px}
  .dk-master-all{margin-inline-start:0}
  section.dk-story{padding:110px var(--gutter) 100px}
  .dk-story-grid{margin-top:52px}
  .dk-chapter{grid-template-columns:48px minmax(0,1fr);padding:30px 0 30px 20px}
  .dk[dir=rtl] .dk-chapter{padding:30px 20px 30px 0}
  section.dk-about{padding:120px var(--gutter) 110px}
  .dk-about-body{margin-top:44px}
  .dk-about-stats{grid-template-columns:1fr;margin-top:64px}
  .dk-about-stats>div{padding:26px 0 22px;border-bottom:1px solid var(--line)}
  .dk-about-stats>div+div{border-inline-start:0;padding-inline-start:0}
  .dk-grid4{margin-top:52px}
  .dk-svc{grid-template-columns:48px minmax(0,1fr);gap:14px 18px;padding:34px 0}
  .dk-svc p{grid-column:2}
  .dk-steps{grid-template-columns:1fr;margin-top:56px}
  .dk-steps li{padding:28px 0 36px}
  .dk[dir=rtl] .dk-steps li{padding:28px 0 36px}
  .dk-steps li+li{border-inline-start:0;padding-inline-start:0}
  .dk-step-num{margin-bottom:34px}
  .dk-plans{margin-top:52px}
  .dk-plan{padding:34px 26px}
  .dk-calc{margin-top:52px}
  .dk-calc-opts,.dk-calc-result{padding:30px 24px}
  .dk-calc-row{grid-template-columns:1fr}
  .dk-calc-row button{border-radius:0;display:flex;justify-content:space-between;align-items:center;padding:17px 20px}
  .dk-calc-row button span{margin-top:0}
  .dk-faq{margin-top:100px}
  .dk-faq-item{padding-inline-start:46px}
  .dk-faq-item::before{top:29px}
  section.dk-contact{padding:110px var(--gutter) 100px}
  .dk-banner{flex-direction:column;align-items:flex-start;gap:34px;margin-bottom:100px}
  .dk-form{grid-template-columns:1fr}
  .dk-footer{padding-top:84px}
  .dk-footer-cols{grid-template-columns:repeat(2,1fr);gap:34px 24px}
  .dk-footer-word{margin-top:76px;font-size:15vw}
  .dk-modal{padding:12px}
  .dk-modal-head{gap:14px;padding:16px}
  .dk-modal-visit{margin-inline-start:0}
  .dk-reel-track{grid-template-columns:1fr;padding:14px}
}
/* ---------- Arabic / RTL ---------- */
.dk[dir=rtl]{font-family:var(--font-arabic-body),system-ui,sans-serif}
.dk[dir=rtl] h1,.dk[dir=rtl] h2,.dk[dir=rtl] h3{font-family:var(--font-arabic-body),system-ui,sans-serif;font-weight:600;letter-spacing:0;text-transform:none;line-height:1.22}
.dk[dir=rtl] .dk-eyebrow,.dk[dir=rtl] .dk-btn,.dk[dir=rtl] .dk-links a,.dk[dir=rtl] .dk-talk,
.dk[dir=rtl] .dk-burger,.dk[dir=rtl] .dk-hero-sub,.dk[dir=rtl] .dk-hero-line3,.dk[dir=rtl] .dk-hero-scroll,
.dk[dir=rtl] .dk-hero-meta,.dk[dir=rtl] .dk-master-cat,.dk[dir=rtl] .dk-master-services>p,
.dk[dir=rtl] .dk-master-explore,.dk[dir=rtl] .dk-master-thumb-label,.dk[dir=rtl] .dk-master-brands>p,
.dk[dir=rtl] .dk-master-all,.dk[dir=rtl] .dk-footer-tag,.dk[dir=rtl] .dk-footer-cols h3,
.dk[dir=rtl] .dk-faq-item>button,.dk[dir=rtl] .dk-calc-opts h3,.dk[dir=rtl] .dk-form label,
.dk[dir=rtl] .dk-pop,.dk[dir=rtl] .dk-story-chip{letter-spacing:0;text-transform:none}
.dk[dir=rtl] .dk-hero h1{font-size:clamp(50px,8.7vw,128px);line-height:1.16}
.dk[dir=rtl] .dk-hero-sub{font-size:15px;line-height:1.75;max-width:500px}
.dk[dir=rtl] .dk-sec-head h2,.dk[dir=rtl] .dk-work-head h2,.dk[dir=rtl] .dk-story-head h2,
.dk[dir=rtl] .dk-manifesto-inner h2{font-size:clamp(40px,5.9vw,86px)}
.dk[dir=rtl] .dk-about-body{letter-spacing:0;line-height:1.55}
.dk[dir=rtl] .dk-master-title{line-height:1.15}
.dk[dir=rtl] .dk-svc h3,.dk[dir=rtl] .dk-chapter h3{line-height:1.25}
.dk[dir=rtl] .dk-footer-word{font-family:var(--font-body),system-ui,sans-serif;letter-spacing:-.055em}
.dk[dir=rtl] .dk-marquee-item{font-family:var(--font-body),system-ui,sans-serif}
@media (max-width:700px){
  .dk[dir=rtl] .dk-hero h1{font-size:clamp(40px,12vw,56px)}
  .dk[dir=rtl] .dk-hero-sub{font-size:13.5px}
}
/* ---------- reduced motion ---------- */
@media (prefers-reduced-motion:reduce){
  .dk .reveal{opacity:1;transform:none;filter:none;transition:none}
  .dk-marquee-track,.dk-hero-bust-drift,.dk-master-live-dot.loading{animation:none}
  .dk-about-body span{opacity:1;transition:none}
  .dk *{transition-duration:.01ms!important}
}
`;
