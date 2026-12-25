// Voyc-composition layer for Atlas Studio (local preview).
// Layout proportions, type scale and component shapes follow the Voyc
// live study (2026-12-22); every word, asset and line of code is Atlas's own;
// light grey/peach/violet fields follow Mohamed's clone direction,
// Archivo / Fraunces italic / IBM Plex Mono / Noto Sans Arabic.
export const VOYC_CSS = `
body:has(.vx){background:#050b1e}
.dk.vx{
  --navy:#050b1e;--navy2:#08122e;--cyan:#18d8f2;--gold:#d9a441;
  --ink:#f4f6fb;--muted:rgba(226,234,248,.72);--faint:rgba(226,234,248,.5);
  --line:rgba(190,215,255,.16);--line2:rgba(190,215,255,.32);
  --gutter:28px;margin-top:-56px;background:var(--navy);color:var(--ink);
  font-size:16px;line-height:1.5;font-weight:500;overflow-x:clip;
}
.dk.vx h1,.dk.vx h2,.dk.vx h3{text-transform:none;font-weight:700;letter-spacing:-.03em;line-height:1.15}
.dk.vx[dir=rtl] h1,.dk.vx[dir=rtl] h2,.dk.vx[dir=rtl] h3{font-family:var(--font-arabic-body),sans-serif;letter-spacing:0;line-height:1.35}
.dk.vx[dir=rtl]{font-family:var(--font-arabic-body),sans-serif}
.vx em{font-family:var(--font-serif),Georgia,serif;font-style:italic;font-weight:400;letter-spacing:-.01em}
.vx[dir=rtl] em{font-family:var(--font-arabic),serif;font-style:normal}
.vx section{scroll-margin-top:74px}
.vx-wrap{padding-inline:var(--gutter)}
/* mono dot pill label */
.vx-label{display:inline-flex;align-items:center;gap:8px;padding:6px 14px 6px 11px;border:1px solid var(--line2);border-radius:99px;
  font-family:var(--font-mono),monospace;font-size:11px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--ink);
  background:rgba(255,255,255,.04);backdrop-filter:blur(6px)}
.vx[dir=rtl] .vx-label{font-family:var(--font-arabic-body),sans-serif;letter-spacing:.02em}
.vx-label i{width:7px;height:7px;border-radius:50%;background:var(--cyan);flex:none}
.vx-label.gold i{background:var(--gold)}
/* pill buttons */
.vx-pill{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:12px 26px;border-radius:99px;
  font-size:15px;font-weight:600;line-height:1;border:1px solid transparent;transition:transform .3s cubic-bezier(.34,1.56,.64,1),background .3s,border-color .3s,color .3s;white-space:nowrap}
.vx-pill:hover{transform:translateY(-1px)}
.vx-pill-gold{background:var(--gold);color:#1a1206;box-shadow:0 10px 30px rgba(217,164,65,.28)}
.vx-pill-gold:hover{background:#e7b657}
.vx-pill-ghost{background:rgba(255,255,255,.05);border-color:var(--line2);color:var(--ink)}
.vx-pill-ghost:hover{border-color:var(--cyan);color:var(--cyan)}
.vx-pill-dark{background:#0a0f22;color:#fff}
/* reveal */
.vx .vx-reveal{opacity:0;transform:translateY(26px);transition:opacity .9s cubic-bezier(.22,1,.36,1),transform .9s cubic-bezier(.22,1,.36,1)}
.vx .vx-reveal.in{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.vx .vx-reveal{opacity:1;transform:none;transition:none}.vx *{animation:none!important}}

/* ---------- fixed transparent header, 74px ---------- */
.vx-head{position:fixed;inset:0 0 auto 0;height:74px;z-index:200;display:flex;align-items:center;justify-content:space-between;
  padding:0 var(--gutter);transition:background .4s,border-color .4s,backdrop-filter .4s;border-bottom:1px solid transparent}
.vx-head.scrolled{background:rgba(5,11,30,.72);backdrop-filter:blur(16px) saturate(1.3);border-bottom-color:var(--line)}
.vx-brand{display:flex;align-items:center;gap:10px}
.vx-brand img{height:34px;width:auto;filter:brightness(0) invert(1)}
.vx-nav{display:flex;align-items:center;gap:6px}
.vx-nav>a{font-size:15px;font-weight:500;padding:10px 14px;border-radius:99px;color:var(--ink);transition:color .25s,background .25s}
.vx-nav>a:hover{color:var(--cyan)}
.vx-lang{position:relative}
.vx-lang-btn{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:10px 20px;border-radius:99px;border:1px solid var(--line2);
  background:rgba(255,255,255,.05);color:var(--ink);font-size:14px;font-weight:600;transition:border-color .25s,color .25s}
.vx-lang-btn:hover{border-color:var(--cyan);color:var(--cyan)}
.vx-lang-menu{position:absolute;top:calc(100% + 8px);inset-inline-end:0;min-width:170px;padding:6px;border-radius:16px;
  background:rgba(8,18,46,.96);border:1px solid var(--line2);box-shadow:0 24px 60px rgba(0,0,0,.5);z-index:210}
.vx-lang-menu button{display:flex;justify-content:space-between;width:100%;padding:11px 14px;border-radius:11px;background:none;border:0;color:var(--ink);font-size:15px;text-align:start}
.vx-lang-menu button:hover{background:rgba(24,216,242,.12)}
.vx-lang-menu button.on{color:var(--cyan)}
.vx-burger{display:none;width:44px;height:44px;border-radius:50%;border:1px solid var(--line2);background:rgba(255,255,255,.05);color:var(--ink);font-size:17px}
.vx-mmenu{position:fixed;inset:74px 0 auto 0;z-index:199;padding:14px var(--gutter) 26px;background:rgba(5,11,30,.97);backdrop-filter:blur(18px);
  display:flex;flex-direction:column;border-bottom:1px solid var(--line)}
.vx-mmenu a{font-size:22px;font-weight:600;padding:13px 4px;border-bottom:1px solid var(--line)}
.vx-mmenu a:last-child{border-bottom:0}

/* ---------- hero: 100vh centred, side dot figures ---------- */
.vx-hero{position:relative;min-height:100svh;display:flex;flex-direction:column;overflow:hidden;
  background:
    radial-gradient(900px 620px at 12% 62%,rgba(24,216,242,.20),transparent 62%),
    radial-gradient(900px 620px at 88% 62%,rgba(217,164,65,.20),transparent 62%),
    radial-gradient(760px 520px at 50% 30%,rgba(24,216,242,.10),transparent 65%),
    linear-gradient(180deg,#050b1e 0%,#071331 55%,#050b1e 100%)}
.vx-hero-canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.vx-hero-mid{position:relative;z-index:2;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:120px 20px 30px}
.vx-hero h1{font-size:clamp(32px,3.2vw,46px);font-weight:700;letter-spacing:-.03em;line-height:1.15;max-width:640px}
.vx-hero h1 .vx-word{display:inline-block;white-space:nowrap}
.vx-hero h1 .vx-ch{display:inline-block;opacity:0;transform:translateY(.45em);animation:vx-ch .8s cubic-bezier(.22,1,.36,1) forwards}
@keyframes vx-ch{to{opacity:1;transform:none}}
.vx-hero-sub{margin-top:22px;font-size:16.5px;line-height:1.45;color:var(--muted);max-width:430px;font-weight:500}
.vx-hero-cta{margin-top:34px}
.vx-proof{position:relative;background:linear-gradient(180deg,transparent,rgba(5,11,30,.82) 38%);z-index:2;display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap;
  padding:26px var(--gutter) 34px;border-top:1px solid rgba(190,215,255,.08)}
.vx-proof a,.vx-proof span{font-size:15px;font-weight:700;letter-spacing:.02em;color:rgba(226,234,248,.55);transition:color .25s;white-space:nowrap}
.vx-proof a:hover{color:var(--cyan)}
.vx-proof .vx-proof-cat{display:block;font-family:var(--font-mono),monospace;font-size:9.5px;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:rgba(226,234,248,.38);margin-top:3px;text-align:center}

/* ---------- chapter fields ---------- */
.vx section.vx-chapter{position:relative;min-height:900px;display:flex;flex-direction:column;justify-content:center;padding:84px var(--gutter);overflow:hidden}
.vx-chapter h2{font-size:clamp(26px,2.4vw,34.5px);max-width:760px;margin-top:26px}
.vx-chapter .vx-lede{margin-top:18px;font-size:16.5px;color:var(--muted);max-width:480px;line-height:1.5}
.vx-field-grey{background:radial-gradient(1000px 640px at 82% 8%,rgba(24,216,242,.13),transparent 60%),linear-gradient(180deg,#050b1e,#08122e 60%,#050b1e)}
.vx-field-gold{background:radial-gradient(1100px 700px at 12% 0%,rgba(217,164,65,.30),transparent 58%),radial-gradient(900px 620px at 96% 90%,rgba(24,216,242,.16),transparent 60%),linear-gradient(180deg,#0a1430,#050b1e)}
.vx-field-ice{background:radial-gradient(1000px 640px at 88% 4%,rgba(24,216,242,.20),transparent 58%),linear-gradient(180deg,#08122e,#050b1e 70%)}
.vx-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:54px;max-width:1180px}
.vx-stat{border:1px solid var(--line);border-radius:16px;padding:30px 28px;background:rgba(255,255,255,.03)}
.vx-stat b{display:block;font-size:46px;font-weight:700;letter-spacing:-.03em;line-height:1}
.vx-stat b em{color:var(--cyan)}
.vx-stat span{display:block;margin-top:12px;color:var(--muted);font-size:15px;line-height:1.45}
.vx-chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:44px}
.vx-chip{padding:9px 18px;border-radius:99px;border:1px solid var(--line2);background:rgba(255,255,255,.04);font-size:14px;font-weight:500;color:var(--muted)}
.vx-chip b{color:var(--ink);font-weight:600}

/* showcase (video chapter) */
.vx section.vx-show{min-height:925px;justify-content:flex-start;padding-top:84px}
.vx-show-head{display:flex;align-items:flex-end;justify-content:space-between;gap:28px;flex-wrap:wrap}
.vx-screen{position:relative;margin-top:40px;border-radius:20px;overflow:hidden;border:1px solid var(--line2);
  background:#0a1430;box-shadow:0 50px 120px rgba(0,0,0,.55);aspect-ratio:16/7.4;max-height:498px;width:100%}
.vx-screen iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#fff}
.vx-screen-bar{position:absolute;inset:auto 18px 18px 18px;z-index:3;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;
  padding:14px 18px;border-radius:16px;background:rgba(5,11,30,.78);backdrop-filter:blur(14px);border:1px solid var(--line)}
.vx-screen-bar h3{font-size:19px}
.vx-screen-bar p{color:var(--muted);font-size:14px;margin-top:2px}
.vx-proj-pills{display:flex;flex-wrap:wrap;gap:9px;margin-top:26px}
.vx-proj-pills button{min-height:44px;padding:10px 20px;border-radius:99px;border:1px solid var(--line2);background:rgba(255,255,255,.04);
  color:var(--muted);font-size:14.5px;font-weight:600;transition:all .25s}
.vx-proj-pills button:hover{color:var(--ink);border-color:var(--cyan)}
.vx-proj-pills button.on{background:var(--cyan);border-color:var(--cyan);color:#04222b}

/* services chapter rows */
.vx-svc-rows{margin-top:44px;border-top:1px solid var(--line);max-width:1180px}
.vx-svc-row{display:grid;grid-template-columns:70px 1fr 1.4fr;gap:26px;align-items:baseline;padding:25px 6px;border-bottom:1px solid var(--line);transition:background .3s,padding .3s}
.vx-svc-row:hover{background:rgba(24,216,242,.05)}
.vx-svc-row .vx-num{font-family:var(--font-mono),monospace;font-size:12px;letter-spacing:.14em;color:var(--cyan)}
.vx-svc-row h3{font-size:24px}
.vx-svc-row p{color:var(--muted);font-size:15.5px;line-height:1.55;max-width:520px}

/* ---------- 3 white/glass cards (pricing) ---------- */
.vx section.vx-cards-sec{min-height:1031px;justify-content:center}
.vx-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:44px}
.vx-card{background:linear-gradient(180deg,#ffffff,#eef3fa);color:#0a1226;border:1px solid rgba(10,18,38,.1);border-radius:14px;
  padding:26px 26px 30px;box-shadow:0 30px 70px rgba(0,0,0,.45);display:flex;flex-direction:column;transition:transform .4s cubic-bezier(.22,1,.36,1),box-shadow .4s}
.vx-card:hover{transform:translateY(-6px);box-shadow:0 44px 90px rgba(0,0,0,.55)}
.vx-card .vx-label{border-color:rgba(10,18,38,.22);color:#0a1226;background:rgba(10,18,38,.04);align-self:flex-start}
.vx-diagram{margin:22px 0;border-radius:10px;border:1px solid rgba(10,18,38,.1);background:linear-gradient(160deg,#f4f8fd,#e6eef8);height:158px;position:relative;overflow:hidden}
.vx-card h3{font-size:22px;color:#0a1226}
.vx-price{margin-top:10px;font-size:38px;font-weight:700;letter-spacing:-.03em;color:#0a1226}
.vx-price small{font-size:15px;font-weight:600;color:rgba(10,18,38,.55);letter-spacing:0}
.vx-card ul{margin:18px 0 26px;display:flex;flex-direction:column;gap:10px}
.vx-card li{font-size:15px;color:rgba(10,18,38,.78);padding-inline-start:24px;position:relative;line-height:1.4}
.vx-card li::before{content:"";position:absolute;inset-inline-start:2px;top:7px;width:8px;height:8px;border-radius:50%;background:var(--cyan)}
.vx-card.pop li::before{background:var(--gold)}
.vx-card .vx-pill{margin-top:auto;align-self:flex-start}
.vx-pop-tag{position:absolute;top:18px;inset-inline-end:18px;padding:6px 13px;border-radius:99px;background:var(--gold);color:#1a1206;
  font-family:var(--font-mono),monospace;font-size:10.5px;font-weight:500;letter-spacing:.12em;text-transform:uppercase}

/* ---------- pinned diagram chapter ~3600 ---------- */
.vx-pin-wrap{position:relative;height:3600px}
.vx-pin{position:sticky;top:0;height:100svh;overflow:hidden;display:flex;align-items:center;padding:100px var(--gutter) 60px;
  transition:background 1s ease}
.vx-pin[data-scene="0"]{background:radial-gradient(1000px 700px at 70% 45%,rgba(24,216,242,.22),transparent 62%),linear-gradient(180deg,#050b1e,#08122e)}
.vx-pin[data-scene="1"]{background:radial-gradient(1000px 700px at 70% 45%,rgba(217,164,65,.24),transparent 62%),linear-gradient(180deg,#08122e,#050b1e)}
.vx-pin[data-scene="2"]{background:radial-gradient(1000px 700px at 70% 45%,rgba(24,216,242,.16),transparent 60%),radial-gradient(700px 500px at 15% 90%,rgba(217,164,65,.16),transparent 60%),linear-gradient(180deg,#050b1e,#071331)}
.vx-pin[data-scene="3"]{background:radial-gradient(1100px 760px at 70% 45%,rgba(217,164,65,.18),transparent 60%),radial-gradient(800px 560px at 20% 10%,rgba(24,216,242,.18),transparent 60%),linear-gradient(180deg,#071331,#050b1e)}
.vx-pin-copy{position:relative;z-index:3;max-width:380px}
.vx-pin-copy h2{font-size:clamp(26px,2.4vw,34.5px);margin-top:24px;min-height:2.3em}
.vx-pin-copy p{margin-top:16px;color:var(--muted);font-size:16px;line-height:1.55;min-height:4.6em}
.vx-rail{display:flex;gap:10px;margin-top:38px}
.vx-rail button{width:52px;height:52px;border-radius:50%;border:1px solid var(--line2);background:rgba(255,255,255,.04);color:var(--muted);
  font-family:var(--font-mono),monospace;font-size:13px;transition:all .35s}
.vx-rail button.on{background:var(--cyan);border-color:var(--cyan);color:#04222b;font-weight:700}
.vx-rail button:hover{border-color:var(--cyan);color:var(--ink)}
.vx-rail button.on:hover{color:#04222b}
.vx-progress{margin-top:26px;height:2px;background:rgba(190,215,255,.18);border-radius:2px;overflow:hidden;max-width:238px}
.vx-progress i{display:block;height:100%;background:linear-gradient(90deg,var(--cyan),var(--gold));transition:width .2s linear}
.vx-diagram-stage{position:absolute;inset-inline-end:2vw;top:50%;transform:translateY(-50%);width:min(58vw,780px);aspect-ratio:1;z-index:1}
.vx-node-core{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:36%;aspect-ratio:1;border-radius:50%;
  background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.16),rgba(24,216,242,.10) 55%,rgba(5,11,30,.2));
  border:1px solid var(--line2);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;text-align:center;padding:18px;
  backdrop-filter:blur(4px);transition:all .8s cubic-bezier(.22,1,.36,1)}
.vx-node-core img{height:34px;width:auto;filter:brightness(0) invert(1)}
.vx-node-core span{font-family:var(--font-mono),monospace;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.vx-node{position:absolute;transform:translate(-50%,-50%);width:118px;height:118px;border-radius:50%;border:1px solid var(--line2);
  background:rgba(255,255,255,.06);backdrop-filter:blur(8px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;
  text-align:center;padding:12px;transition:left .9s cubic-bezier(.22,1,.36,1),top .9s cubic-bezier(.22,1,.36,1),opacity .6s,background .4s,border-color .4s;color:var(--ink)}
.vx-node:hover{border-color:var(--cyan);background:rgba(24,216,242,.14)}
.vx-node b{font-size:13.5px;font-weight:700;line-height:1.2}
.vx-node span{font-family:var(--font-mono),monospace;font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:var(--faint)}
.vx-node .vx-plus{position:absolute;bottom:-11px;left:50%;transform:translateX(-50%);width:22px;height:22px;border-radius:50%;
  background:var(--navy2);border:1px solid var(--line2);font-size:14px;line-height:20px;color:var(--cyan)}
.vx-orbits{position:absolute;inset:0;width:100%;height:100%}
.vx-orbits circle{fill:none;stroke:rgba(190,215,255,.22);stroke-width:.16}
.vx-orbits line{stroke:rgba(190,215,255,.3);stroke-width:.16;stroke-dasharray:.6 1}

/* ---------- FAQ / calculator + contact (existing components, restyled) ---------- */
.vx .dk-faqcalc{min-height:815px;display:flex;flex-direction:column;justify-content:center;padding:110px var(--gutter);
  background:radial-gradient(900px 600px at 8% 0%,rgba(24,216,242,.12),transparent 58%),linear-gradient(180deg,#050b1e,#08122e)}
.vx .dk-sec-head h2{font-size:clamp(26px,2.4vw,34.5px)!important;text-transform:none!important;background:none!important;-webkit-text-fill-color:var(--ink);color:var(--ink)}
.vx .dk-eyebrow{font-family:var(--font-mono),monospace;font-size:11px;letter-spacing:.14em;padding:6px 14px 6px 11px;border:1px solid var(--line2);border-radius:99px;color:var(--ink);background:rgba(255,255,255,.04)}
.vx .dk-eyebrow-dot{background:var(--cyan);box-shadow:none;animation:none;width:7px;height:7px}
.vx .dk-sec-sub{color:var(--muted);font-size:16px;margin-top:16px}
.vx .dk-calc,.vx .dk-faq{max-width:1180px}
.vx .dk-contact{padding:0;background:radial-gradient(1100px 640px at 10% 20%,rgba(217,164,65,.34),transparent 56%),radial-gradient(900px 620px at 96% 60%,rgba(24,216,242,.26),transparent 58%),linear-gradient(180deg,#0a1430,#050b1e)}
.vx .dk-banner-arc,.vx .dk-banner-arc2,.vx .dk-banner-glow{display:none}
.vx .dk-banner{min-height:591px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:30px;
  padding:120px var(--gutter) 80px;background:none;border:0;border-radius:0;margin:0;box-shadow:none}
.vx .dk-banner h2{font-size:clamp(30px,3.4vw,48px)!important;text-transform:none!important;max-width:820px;line-height:1.15!important}
.vx .dk-banner p{color:var(--muted);font-size:16.5px;margin-top:18px;max-width:520px}
.vx .dk-form-wrap{margin:0 var(--gutter) 110px;padding:44px;border-radius:20px;background:rgba(255,255,255,.96);color:#0a1226;box-shadow:0 50px 120px rgba(0,0,0,.5)}
.vx .dk-form-wrap h2{font-size:clamp(24px,2.2vw,32px)!important;text-transform:none!important;color:#0a1226;background:none!important;-webkit-text-fill-color:#0a1226}
.vx .dk-form-wrap .dk-sec-sub{color:rgba(10,18,38,.65)}
.vx .dk-form-wrap .dk-eyebrow{color:#0a1226;border-color:rgba(10,18,38,.25);background:rgba(10,18,38,.04)}
.vx .dk-form label{color:#0a1226}
.vx .dk-form input,.vx .dk-form select,.vx .dk-form textarea{background:#fff;border:1px solid rgba(10,18,38,.2);color:#0a1226;border-radius:12px}
.vx .dk-form-note{color:rgba(10,18,38,.55)}
.vx .dk-btn{border-radius:99px;text-transform:none;letter-spacing:0;font-size:15px;font-weight:600;padding:14px 28px;min-height:48px}
.vx .dk-btn-gold{background:var(--gold);color:#1a1206;box-shadow:0 10px 30px rgba(217,164,65,.3)}
.vx .dk-banner .dk-btn-gold{background:#0a0f22;color:#fff;box-shadow:0 14px 36px rgba(0,0,0,.4)}
.vx .dk-ok{color:#0a1226}
.vx .dk-form-wrap{display:block}
.vx .dk-form{margin-top:34px;background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important}

.vx .dk-faq-item{border-radius:14px}
.vx .dk-faq-item button{font-size:17px!important;text-transform:none!important;letter-spacing:-.01em!important;padding:20px 24px!important;font-weight:600!important;line-height:1.3!important}
.vx .dk-faq-title{font-size:clamp(24px,2.2vw,32px)!important;text-transform:none!important}
.vx .dk-calc{padding:34px!important;border-radius:18px!important}
.vx .dk-faq{margin-top:56px!important}
/* ---------- footer: 540, giant wordmark ---------- */
.vx-footer{position:relative;min-height:540px;overflow:hidden;background:linear-gradient(180deg,#04081a,#02040f);padding:56px var(--gutter) 34px;display:flex;flex-direction:column}
.vx-footer-dots{position:absolute;inset:0;opacity:.5;pointer-events:none;
  background-image:radial-gradient(rgba(24,216,242,.35) 1.1px,transparent 1.6px),radial-gradient(rgba(217,164,65,.3) 1.1px,transparent 1.6px);
  background-size:14px 14px,18px 18px;background-position:0 0,7px 9px;
  -webkit-mask-image:radial-gradient(560px 460px at 6% 78%,#000,transparent 70%),radial-gradient(560px 460px at 96% 78%,#000,transparent 70%);
  mask-image:radial-gradient(560px 460px at 6% 78%,#000,transparent 70%),radial-gradient(560px 460px at 96% 78%,#000,transparent 70%)}
.vx-footer-top{position:relative;display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:36px;flex:1}
.vx-footer-brand img{height:52px;width:auto;filter:brightness(0) invert(1)}
.vx-footer-brand p{margin-top:20px;color:var(--muted);font-size:15px;max-width:300px;line-height:1.55}
.vx-footer h4{font-size:13px;font-weight:500;color:var(--faint);margin:0 0 20px}
.vx-footer-col a{display:block;font-size:16.5px;font-weight:500;padding:7px 0;color:var(--ink);transition:color .25s}
.vx-footer-col a:hover{color:var(--cyan)}
.vx-wordmark{position:relative;font-size:clamp(76px,13.5vw,188px);font-weight:800;letter-spacing:-.045em;line-height:.92;text-align:center;
  color:transparent;-webkit-text-stroke:1px rgba(190,215,255,.28);user-select:none;margin-top:26px}
.vx-footer-base{position:relative;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-top:30px;
  font-family:var(--font-mono),monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--faint)}
.vx[dir=rtl] .vx-footer-base{font-family:var(--font-arabic-body),sans-serif;letter-spacing:0;text-transform:none}

/* ---------- responsive ---------- */
@media (max-width:1080px){
  .vx-nav>a{display:none}
  .vx-burger{display:inline-flex;align-items:center;justify-content:center}
  .vx-diagram-stage{width:min(72vw,620px);opacity:.9}
  .vx-pin-copy{max-width:330px}
}
@media (max-width:760px){
  .dk.vx{--gutter:20px}
  .vx-head{height:66px}
  .vx-brand img{height:29px}
  .vx-nav .vx-pill{display:none}
  .vx-hero h1{font-size:32.5px;max-width:340px}
  .vx-hero-mid{padding-top:104px}
  .vx-proof{justify-content:center;text-align:center}
  .vx-proof a:nth-child(n+5){display:none}
  .vx-chapter{min-height:0;padding:92px var(--gutter)}
  .vx-show{min-height:0}
  .vx-stats{grid-template-columns:1fr;margin-top:48px}
  .vx-screen{aspect-ratio:4/4.6;max-height:none}
  .vx-svc-row{grid-template-columns:44px 1fr;gap:16px}
  .vx-svc-row p{grid-column:2}
  .vx-cards{grid-template-columns:1fr}
  .vx-cards-sec{min-height:0}
  .vx-pin-wrap{height:3200px}
  .vx-pin{align-items:flex-start;padding-top:96px}
  .vx-pin-copy{max-width:100%}
  .vx-pin-copy h2{min-height:0}
  .vx-pin-copy p{min-height:0}
  .vx-diagram-stage{width:118vw;inset-inline-end:-32vw;top:auto;bottom:-6vh;transform:none;opacity:.85}
  .vx-node{width:92px;height:92px}
  .vx-node b{font-size:11.5px}
  .vx .dk-faqcalc{min-height:0;padding:92px var(--gutter)}
  .vx .dk-banner{min-height:0;padding:96px var(--gutter) 60px}
  .vx .dk-form-wrap{margin:0 16px 80px;padding:28px 20px}
  .vx-footer{min-height:0;padding-top:48px}
  .vx-footer-top{grid-template-columns:1fr 1fr}
  .vx-footer-brand{grid-column:1/-1}
}

/* ---------- exact-check corrections 2026-12-23 ---------- */
.vx-head.scrolled{background:linear-gradient(180deg,rgba(5,11,30,.42),rgba(5,11,30,0));backdrop-filter:none;border-bottom-color:transparent}
.vx-head{text-shadow:0 1px 14px rgba(3,7,20,.55)}
.vx-brand img{height:42px}
.vx-nav>a{padding:10px 13px}
.vx-pill{min-height:44px;padding:11px 22px;font-size:15px}
.vx-pill-gold{box-shadow:none}
.vx-hero{background:radial-gradient(900px 620px at 10% 62%,rgba(24,216,242,.26),transparent 62%),radial-gradient(900px 620px at 90% 62%,rgba(217,164,65,.28),transparent 62%),radial-gradient(820px 560px at 50% 34%,rgba(120,150,255,.20),transparent 65%),linear-gradient(180deg,#0a1738 0%,#10204a 55%,#08122e 100%)}
.vx-hero-mid{padding:104px 20px 8px;justify-content:center}
.vx-hero h1{max-width:780px}
.vx-hero-sub{margin-top:20px;max-width:380px;font-size:16px;line-height:1.45}
.vx-hero-cta{margin-top:30px}
.vx-proof{flex-wrap:nowrap;padding:18px var(--gutter) 30px;border-top:0;background:linear-gradient(180deg,transparent,rgba(5,11,30,.55) 55%)}
.vx-proof .vx-proof-cat{display:none}
.vx-proof a{color:rgba(226,234,248,.48);font-size:14.5px}
.vx-field-grey{background:radial-gradient(1000px 640px at 82% 8%,rgba(24,216,242,.18),transparent 60%),linear-gradient(180deg,#0a1738,#0d1c42 60%,#08122e)}
.vx-field-gold{background:radial-gradient(1100px 700px at 12% 0%,rgba(217,164,65,.36),transparent 58%),radial-gradient(900px 620px at 96% 90%,rgba(24,216,242,.20),transparent 60%),linear-gradient(180deg,#14234d,#0a1738)}
.vx-field-ice{background:radial-gradient(1000px 640px at 88% 4%,rgba(24,216,242,.26),transparent 58%),linear-gradient(180deg,#0d1c42,#08122e 70%)}
.vx-pin{align-items:flex-start;padding-top:104px}
.vx-pin-copy{margin-top:6px}
.vx-rail button{width:44px;height:44px}
.vx-node{background:rgba(235,242,255,.88);color:#0a1226}
.vx-node span{color:rgba(10,18,38,.55)}
.vx-node b{color:#0a1226}
.vx-node-core{background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.28),rgba(24,216,242,.16) 55%,rgba(5,11,30,.12))}
.vx-footer-top{grid-template-columns:1.55fr .75fr .75fr .75fr}
.vx-footer-brand img{height:56px}
.vx-wordmark{display:none}
.vx-footer{min-height:540px}
.vx-mmenu-langs{display:flex;gap:10px;padding-top:18px}
.vx-mmenu-langs button{padding:10px 18px;border-radius:99px;border:1px solid var(--line2);background:transparent;color:var(--ink);font-size:15px}
.vx-mmenu-langs button.on{background:var(--cyan);color:#04222b;border-color:var(--cyan)}
@media (min-width:761px) and (max-width:1080px){.vx-hero h1{font-size:38px}}
@media (max-width:760px){
  .vx-head{height:66px;padding:0 18px}
  .vx-brand img{height:34px}
  .vx-lang{display:none}
  .vx-nav .vx-pill{display:inline-flex;min-height:42px;padding:10px 18px;font-size:14px}
  .vx-burger{width:42px;height:42px;background:rgba(255,255,255,.08)}
  .vx-hero-mid{padding:96px 18px 4px}
  .vx-hero h1{font-size:32.5px;max-width:360px}
  .vx-hero-sub{max-width:320px}
  .vx-proof{justify-content:space-between;padding:14px 20px 26px;gap:10px}
  .vx-proof a:nth-child(n+4){display:none}
  .vx-proof a{font-size:13.5px}
  .vx-footer-brand img{height:56px}
}

/* ---------- high-fidelity pass 2026-12-23 ---------- */
.vx :focus-visible{outline:2px solid var(--cyan);outline-offset:3px;border-radius:6px}
.vx-hero-canvas{width:100%;height:100%}
.vx-proof{animation:vx-fade-up 1s cubic-bezier(.22,1,.36,1) .55s both}
.vx-hero-sub{animation:vx-fade-up .9s cubic-bezier(.22,1,.36,1) .45s both}
.vx-hero-cta{animation:vx-fade-up .9s cubic-bezier(.22,1,.36,1) .6s both}
@keyframes vx-fade-up{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.vx-proof,.vx-hero-sub,.vx-hero-cta{animation:none}}

/* scale diagram split (reference features chapter) */
.vx-scale-split{display:grid;grid-template-columns:1.55fr 1fr;gap:56px;margin-top:52px;align-items:start}
.vx-diagram-panel{position:relative;border-radius:14px;background:linear-gradient(165deg,#fbfcfe,#e9eff7);color:#0a1226;
  border:1px solid rgba(255,255,255,.35);box-shadow:0 44px 100px rgba(0,0,0,.5);padding:22px 26px 26px;min-height:470px;overflow:hidden}
.vx-panel-bar{display:flex;align-items:center;gap:7px;padding-bottom:16px;border-bottom:1px solid rgba(10,18,38,.1)}
.vx-panel-bar i{width:10px;height:10px;border-radius:50%;background:rgba(10,18,38,.16)}
.vx-panel-bar i:first-child{background:var(--gold)}
.vx-panel-bar span{margin-inline-start:12px;font-family:var(--font-mono),monospace;font-size:11px;letter-spacing:.12em;color:rgba(10,18,38,.5)}
.vx-panel-title{margin-top:26px;font-size:22px;font-weight:700;letter-spacing:-.02em;max-width:340px;line-height:1.25}
.vx-signal-card{position:absolute;inset-inline-start:34%;top:31%;width:min(300px,52%);background:#fff;border:1px solid rgba(217,164,65,.45);
  border-radius:12px;box-shadow:0 24px 54px rgba(217,164,65,.28);padding:16px 18px;display:flex;flex-direction:column;gap:10px;z-index:2}
.vx-signal-card .vx-label{align-self:flex-start;border-color:rgba(10,18,38,.2);color:#0a1226;background:rgba(10,18,38,.04)}
.vx-signal-card b{font-size:14.5px;line-height:1.45;font-weight:600}
.vx-signal-cta{align-self:flex-end;background:#0a0f22;color:#fff;border-radius:99px;padding:7px 16px;font-size:12.5px;font-weight:600}
.vx-float-chip{position:absolute;padding:7px 14px;border-radius:99px;background:#fff;border:1px solid rgba(10,18,38,.1);
  box-shadow:0 12px 30px rgba(10,18,38,.14);font-size:12px;font-weight:600;color:rgba(10,18,38,.78);white-space:nowrap}
.vx-float-chip.fc0{inset-inline-start:6%;top:36%}
.vx-float-chip.fc1{inset-inline-start:16%;top:52%}
.vx-float-chip.fc2{inset-inline-end:5%;top:40%}
.vx-float-chip.fc3{inset-inline-end:10%;top:58%}
.vx-bars{position:absolute;inset:auto 26px 24px 26px;height:86px;display:flex;align-items:flex-end;gap:5px}
.vx-bars i{flex:1;background:rgba(10,18,38,.20);border-radius:2px 2px 0 0;min-height:8px}
.vx-bars i.hot{background:linear-gradient(180deg,var(--gold),#c47f2a)}
.vx-scale-list{border-top:1px solid var(--line)}
.vx-scale-item{display:grid;grid-template-columns:44px 92px 1fr;gap:16px;align-items:baseline;padding:24px 2px;border-bottom:1px solid var(--line)}
.vx-scale-item .vx-num{font-family:var(--font-mono),monospace;font-size:12px;letter-spacing:.14em;color:var(--cyan)}
.vx-scale-item b{font-size:38px;font-weight:700;letter-spacing:-.03em;line-height:1}
.vx-scale-item p{color:var(--muted);font-size:15px;line-height:1.5}
.vx-scale-list .vx-chips{margin-top:26px}

/* showcase tools + device frame */
.vx-show-tools{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-top:38px;flex-wrap:wrap}
.vx-device-toggle{display:inline-flex;padding:4px;border-radius:99px;border:1px solid var(--line2);background:rgba(255,255,255,.05)}
.vx-device-toggle button{min-height:38px;padding:8px 20px;border-radius:99px;border:0;background:transparent;color:var(--muted);font-size:14px;font-weight:600;transition:all .25s}
.vx-device-toggle button.on{background:var(--cyan);color:#04222b}
.vx-counter{font-family:var(--font-mono),monospace;font-size:13px;letter-spacing:.18em;color:var(--muted)}
.vx-arrows{display:flex;gap:9px}
.vx-arrows button{width:46px;height:46px;border-radius:50%;border:1px solid var(--line2);background:rgba(255,255,255,.05);color:var(--ink);font-size:18px;transition:all .25s}
.vx-arrows button:hover{border-color:var(--cyan);color:var(--cyan)}
.vx-screen{margin-top:20px;transition:max-width .6s cubic-bezier(.22,1,.36,1),aspect-ratio .6s}
.vx-screen.mobile{max-width:400px;margin-inline:auto;aspect-ratio:9/16.5;max-height:640px;border-radius:34px;border-width:2px}
.vx-screen-loading{position:absolute;inset:0;z-index:2;display:flex;align-items:center;justify-content:center;background:linear-gradient(120deg,#0a1738,#14234d,#0a1738);background-size:220% 100%;animation:vx-shimmer 1.6s linear infinite}
.vx-screen-loading i{width:44px;height:44px;border-radius:50%;border:2px solid rgba(24,216,242,.25);border-top-color:var(--cyan);animation:vx-spin .8s linear infinite}
@keyframes vx-shimmer{to{background-position:-220% 0}}
@keyframes vx-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.vx-screen-loading,.vx-screen-loading i{animation:none}}

/* pricing floating mini chip */
.vx-mini-chip{position:absolute;top:14px;inset-inline-start:14px;z-index:2;padding:6px 13px;border-radius:99px;background:#fff;
  border:1px solid rgba(10,18,38,.12);box-shadow:0 10px 24px rgba(10,18,38,.16);font-size:11.5px;font-weight:600;color:#0a1226}
.vx-card:hover .vx-diagram svg{transform:scale(1.04)}
.vx-diagram svg{transition:transform .6s cubic-bezier(.22,1,.36,1)}

/* pinned: vertical rail right edge + scene crossfade */
.vx-rail{position:fixed;inset-inline-end:26px;top:50%;transform:translateY(-50%);flex-direction:column;gap:0;margin-top:0;z-index:5}
.vx-pin .vx-rail{position:absolute}
.vx-rail button{width:auto;height:auto;border:0;background:none;border-radius:0;padding:10px 14px 10px 0;position:relative;color:var(--faint);text-align:end}
.vx[dir=rtl] .vx-rail button{padding:10px 0 10px 14px;text-align:start}
.vx-rail button::after{content:"";position:absolute;inset-inline-end:0;top:8px;bottom:8px;width:2px;background:rgba(190,215,255,.28);transition:background .3s}
.vx-rail button.on{background:none;color:var(--ink);font-weight:700}
.vx-rail button.on::after{background:var(--gold)}
.vx-rail button:hover{color:var(--cyan)}
.vx-progress{display:none}
.vx-scene-in{animation:vx-scene-in .65s cubic-bezier(.22,1,.36,1) both}
@keyframes vx-scene-in{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.vx-scene-in{animation:none}}
.vx-node{transition:opacity .6s,background .4s,border-color .4s,box-shadow .4s}
.vx-node:hover{box-shadow:0 18px 44px rgba(24,216,242,.30)}

/* services row title shift */
.vx-svc-row h3{transition:transform .35s cubic-bezier(.22,1,.36,1),color .35s}
.vx-svc-row:hover h3{transform:translateX(8px);color:var(--cyan)}
.vx[dir=rtl] .vx-svc-row:hover h3{transform:translateX(-8px)}

/* footer brand scale */
.vx-footer-brand img{height:72px}
.vx-footer{padding-top:44px}

@media (max-width:1080px){
  .vx-scale-split{grid-template-columns:1fr;gap:36px}
}
@media (max-width:760px){
  .vx-diagram-panel{min-height:430px;padding:18px}
  .vx-signal-card{inset-inline-start:12%;width:76%;top:30%}
  .vx-float-chip.fc0{top:60%}.vx-float-chip.fc1{display:none}
  .vx-float-chip.fc2{top:24%}.vx-float-chip.fc3{display:none}
  .vx-scale-item{grid-template-columns:36px 72px 1fr;gap:12px}
  .vx-scale-item b{font-size:30px}
  .vx-screen.mobile{max-width:340px}
  .vx-rail{inset-inline-end:10px}
  .vx-footer-brand img{height:56px}
}

/* iteration fixes after screenshot review */
.vx-pin-copy{position:static}
.vx-pin-copy h2,.vx-pin-copy p,.vx-pin-copy .vx-label{position:relative;z-index:3}
.vx-pin[data-scene="0"]{background:radial-gradient(1050px 720px at 68% 45%,rgba(24,216,242,.34),transparent 62%),linear-gradient(180deg,#0a1738,#0d1c42)}
.vx-pin[data-scene="1"]{background:radial-gradient(1050px 720px at 68% 45%,rgba(217,164,65,.36),transparent 62%),linear-gradient(180deg,#0d1c42,#0a1738)}
.vx-pin[data-scene="2"]{background:radial-gradient(1050px 720px at 68% 45%,rgba(24,216,242,.26),transparent 60%),radial-gradient(720px 520px at 14% 92%,rgba(217,164,65,.24),transparent 60%),linear-gradient(180deg,#0a1738,#10204a)}
.vx-pin[data-scene="3"]{background:radial-gradient(1100px 760px at 68% 45%,rgba(217,164,65,.28),transparent 60%),radial-gradient(820px 560px at 18% 8%,rgba(24,216,242,.28),transparent 60%),linear-gradient(180deg,#10204a,#0a1738)}
.vx-footer-brand img{height:54px}
@media (max-width:760px){.vx-footer-brand img{height:48px}}

.vx-proof a{text-shadow:0 1px 12px rgba(3,7,20,.9);color:rgba(226,234,248,.62)}
.vx-float-chip.fc1{inset-inline-start:5%;top:56%}

/* ---------- downloaded-source geometry layer 2026-12-23 ----------
   Measurements translated from the uploaded rendered HTML/CSS:
   container max 1600, 2vw desktop / 24 tablet / 16 mobile gutters,
   breakpoints 980/740, fluid type formulas, 20px labels, 6px cards,
   58.333% feature media, 450px quote panel rhythm, pinned rail fill.
   Colours/copy/code/assets remain Atlas originals. */
.dk.vx{--gutter:2vw}
.vx section.vx-chapter,.vx .dk-faqcalc{padding-inline:max(var(--gutter),calc(50vw - 800px + var(--gutter)))}
.vx-head{padding-inline:max(var(--gutter),calc(50vw - 800px + var(--gutter)));transition:transform .6s cubic-bezier(.215,.61,.355,1),opacity .6s cubic-bezier(.215,.61,.355,1)}
.vx-head.hidden{transform:translateY(-100%);opacity:0;pointer-events:none}
.vx-head.scrolled{background:linear-gradient(180deg,rgba(5,11,30,.58),rgba(5,11,30,0));backdrop-filter:blur(4px);-webkit-mask-image:linear-gradient(#000 55%,transparent);mask-image:linear-gradient(#000 55%,transparent)}
.vx-brand img{height:30px}
.vx-nav{gap:.5rem}
.vx-nav>a{font-size:14px;padding:.25rem .75rem;transition:background-color .3s cubic-bezier(.215,.61,.355,1),color .3s}
.vx-nav>a:hover{background:rgba(255,255,255,.5);color:#050b1e;text-shadow:none}
.vx-lang-btn{min-height:42px;padding:.75rem 1rem;font-size:14px;background:rgba(233,233,233,.92);color:#050b1e;border-color:rgba(39,39,39,.3)}
.vx-pill{min-height:42px;padding:.75rem 1rem;font-size:14px;font-weight:500;box-shadow:0 3px 5px rgba(0,0,0,.1);transition:transform .6s cubic-bezier(.215,.61,.355,1),background-color .3s cubic-bezier(.215,.61,.355,1),color .3s}
.dk.vx .vx-hero h1{font-size:clamp(32px,calc(1.30612vw + 27.102px),48px);font-weight:800}
.vx-chapter h2,.vx-pin-copy h2{font-size:clamp(24px,calc(.979592vw + 20.3265px),36px);font-weight:800}
.vx-chapter h2{margin-top:.25em;margin-bottom:.25em}
.vx-label{height:1.25rem;padding:0 .75em 0 .55em;gap:.3rem;font-size:12px;font-weight:400;letter-spacing:.07em;margin-bottom:1.5rem}
.vx-label i{width:.5rem;height:.5rem}
.vx .vx-reveal{transform:translateY(120px);transition:opacity .7s cubic-bezier(.645,.045,.355,1),transform .7s cubic-bezier(.215,.61,.355,1)}
.vx .vx-reveal.in{transform:none}
.vx-hero-mid{transform:none;gap:0;padding-top:74px}
.vx-hero-sub{margin-top:0}
.vx-hero-cta{margin-top:2rem}
.vx-hero-canvas{-webkit-mask-image:none;mask-image:none}
.vx-proof{padding-bottom:2vw;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 12% 88%,transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 12% 88%,transparent 100%)}
.vx-proof a{font-size:15px}
.vx section.vx-chapter{padding-top:6rem;padding-bottom:6rem}
.vx-scale-split{grid-template-columns:58.3333% 1fr;gap:4rem;margin-top:0}
.vx-diagram-panel{border-radius:6px;border:.5px solid rgba(39,39,39,.2);box-shadow:0 3px 5px rgba(0,0,0,.1);aspect-ratio:16/10;min-height:0}
.vx-scale-list{border-top:0;display:flex;flex-direction:column}
button.vx-scale-item{appearance:none;width:100%;text-align:start;background:none;border:0;border-bottom:.5px solid var(--line);color:inherit;font:inherit;cursor:pointer;position:relative;opacity:.62;transition:opacity .4s cubic-bezier(.455,.03,.515,.955),flex-grow .4s cubic-bezier(.215,.61,.355,1)}
button.vx-scale-item.active{opacity:1;flex-grow:1}
button.vx-scale-item p{max-height:0;overflow:hidden;opacity:0;transform:translateY(-1rem);transition:max-height .4s cubic-bezier(.645,.045,.355,1),opacity .4s cubic-bezier(.455,.03,.515,.955),transform .4s cubic-bezier(.455,.03,.515,.955)}
button.vx-scale-item.active p{max-height:8rem;opacity:1;transform:none}
.vx-feature-timeline{position:absolute;inset-inline-start:-1rem;top:0;width:2px;height:100%;background:rgba(190,215,255,.12);border-radius:99px;overflow:hidden}
.vx-feature-timeline i{display:block;width:100%;height:100%;background:var(--gold);transform-origin:top;animation:vx-feature-time 8s linear forwards}
@keyframes vx-feature-time{from{transform:scaleY(0)}to{transform:scaleY(1)}}
.vx-screen{border-radius:6px;border:.5px solid rgba(39,39,39,.3);box-shadow:0 3px 5px rgba(0,0,0,.1)}
.vx-quote-controls{display:flex;justify-content:center;margin-top:2rem}
.vx-quote-dots{display:flex;align-items:center;gap:.25rem;height:3rem;padding:0 1rem;border-radius:99px;background:rgba(255,255,255,.5);border:.5px solid rgba(39,39,39,.5)}
.vx-quote-dots button{width:1.5rem;height:1.5rem;border:0;background:none;display:grid;place-items:center;cursor:pointer}
.vx-quote-dots button::before{content:"";width:8px;height:8px;border-radius:10px;background:#272727;opacity:.2;transition:opacity .3s cubic-bezier(.215,.61,.355,1)}
.vx-quote-dots button.on::before{opacity:1}
.vx-statement{isolation:isolate}
.vx-statement-dots{position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(circle,rgba(190,215,255,.2) 1px,transparent 2px);background-size:44px 44px;z-index:0}
.vx-statement-circles{position:absolute;width:120vw;height:100vh;left:50%;top:50%;transform:translate(-50%,-50%);pointer-events:none;z-index:0}
.vx-statement-circles i{position:absolute;left:50%;top:50%;border:1px solid rgba(24,216,242,.16);border-radius:50%;transform:translate(-50%,-50%);animation:vx-swell 4s ease-in-out infinite}
.vx-statement-circles i:nth-child(1){width:34vw;height:34vw;animation-delay:.9s}
.vx-statement-circles i:nth-child(2){width:54vw;height:54vw;animation-delay:.6s;border-color:rgba(217,164,65,.14)}
.vx-statement-circles i:nth-child(3){width:76vw;height:76vw;animation-delay:.3s}
.vx-statement-circles i:nth-child(4){width:100vw;height:100vw}
@keyframes vx-swell{0%,45%,100%{opacity:1;scale:1}22.5%{opacity:.6;scale:1.08}}
.vx-statement>*:not(.vx-statement-dots):not(.vx-statement-circles){position:relative;z-index:1}
.vx-cards{gap:1.5rem}
.vx-card{border-radius:6px;border:.5px solid rgba(39,39,39,.3);box-shadow:0 3px 5px rgba(0,0,0,.1);padding:1rem;transition:transform .3s cubic-bezier(.215,.61,.355,1),box-shadow .3s}
.vx-card:hover{transform:translateY(-.5rem)}
.vx-diagram{border-radius:6px;margin-bottom:2rem}
.vx-pin{padding-inline:max(var(--gutter),calc(50vw - 600px + var(--gutter)));padding-top:5rem;padding-bottom:4rem}
.vx-pin-copy h2,.vx-pin-copy p{transition:opacity .4s cubic-bezier(.215,.61,.355,1),filter .4s cubic-bezier(.215,.61,.355,1)}
.vx-rail{inset-inline-end:calc(max(0px,50% - 800px) + 2vw);bottom:2vw;top:auto;transform:none;gap:.5rem}
.vx-rail button{width:auto;padding:.25rem .75rem 1.5rem 0;text-align:end;font-family:var(--font-mono),monospace;font-size:12px;letter-spacing:.07em}
.vx[dir=rtl] .vx-rail button{padding:.25rem 0 1.5rem .75rem}
.vx-rail button::after{display:none}
.vx-rail button>i{position:absolute;inset-inline-end:0;top:0;width:2px;height:100%;background:var(--gold);transform-origin:top}
.vx .dk-faq-item{border-radius:6px;border:.5px solid rgba(39,39,39,.3);box-shadow:0 3px 5px rgba(0,0,0,.1)}
.vx .dk-contact{background:radial-gradient(circle at -20% 80%,rgba(217,164,65,.85),rgba(24,216,242,.34) 28%,rgba(20,35,77,.96) 70%,#050b1e)}
.vx-footer{min-height:min(60dvh,540px);padding:2vw}
.vx-footer-brand img{height:64px}
.vx-footer-col{width:14rem}
.vx-footer-col a{font-size:16px;position:relative;width:fit-content}
.vx-footer-col a::after{content:"";position:absolute;left:0;bottom:-2px;width:100%;height:1.5px;background:#fff;border-radius:99px;transform:scaleX(0);transform-origin:0;transition:transform .3s cubic-bezier(.215,.61,.355,1)}
.vx-footer-col a:hover::after{transform:none}
@media (max-width:980px){
 .dk.vx{--gutter:1.5rem}
 .vx-nav>a,.vx-lang{display:none}
 .vx-burger{display:inline-flex;align-items:center;justify-content:center;width:43px;height:43px}
 .vx-scale-split{grid-template-columns:1fr;gap:2rem}
 .vx-diagram-panel{aspect-ratio:5/4}
 .vx-pin{padding-top:calc(68px + 1rem);padding-bottom:7rem}
 .vx-rail{flex-direction:row;inset-inline-end:auto;left:50%;bottom:1rem;transform:translateX(-50%)}
 .vx[dir=rtl] .vx-rail{left:auto;right:50%;transform:translateX(50%)}
 .vx-rail button{padding:0 .25rem .5rem;text-align:center}
 .vx-rail button>i{inset-inline-end:auto;left:0;top:auto;bottom:0;width:100%;height:2px;transform-origin:left}
}
@media (max-width:740px){
 .dk.vx{--gutter:1rem}
 .vx-head{height:68px}
 .vx-brand img{height:28px}
 .vx section.vx-chapter{padding-top:5rem;padding-bottom:5rem}
 .vx-hero-mid{transform:translateY(6%)}
 .vx-proof{padding-bottom:1rem}
 .vx-quote-dots{height:2.5rem}
 .vx-footer{padding:1rem;min-height:50dvh}
 .vx-footer-brand img{height:36px}
 .vx-footer-col{width:auto}
}
@media (prefers-reduced-motion:reduce){.vx-feature-timeline i,.vx-statement-circles i{animation:none}.vx-head{transition:none}}

.vx section.vx-show{padding-top:6rem;padding-bottom:4rem;min-height:925px}
.vx-show-tools{margin-top:24px}
.vx-screen{aspect-ratio:16/6.1;max-height:390px;margin-top:16px}
.vx-proj-pills{margin-top:18px}
.vx-quote-controls{margin-top:18px}
@media (max-width:740px){.vx-hero-mid{transform:none;padding-top:68px}.vx section.vx-show{min-height:0}.vx-screen{aspect-ratio:4/4.6;max-height:none}}

/* ---------- light visual clone layer 2026-12-23 ----------
   Mohamed asked clone everything: match reference light fields,
   black ink, peach/violet chapters, white panels/cards, charcoal
   footer. Atlas brand/copy/projects/prices/routes remain. */
body:has(.vx){background:#e9e9e9}
.dk.vx{--ink:#111;--muted:rgba(17,17,17,.68);--faint:rgba(17,17,17,.46);--line:rgba(39,39,39,.16);--line2:rgba(39,39,39,.32);--cyan:#8b7ff0;--gold:#ff8f6b;background:#e9e9e9;color:#111}
.vx :focus-visible{outline-color:#111}
.vx-label{border-color:rgba(39,39,39,.34);color:#111;background:rgba(255,255,255,.28);backdrop-filter:none}
.vx-label i,.vx-label.gold i{background:#9b8fee}
.vx-pill-gold,.vx-pill-dark{background:#000;color:#fff;box-shadow:0 3px 5px rgba(0,0,0,.12)}
.vx-pill-gold:hover{background:#272727}
.vx-pill-ghost{background:rgba(255,255,255,.72);border-color:rgba(39,39,39,.34);color:#111}
.vx-pill-ghost:hover{border-color:#111;color:#111}
.vx-head{color:#111;text-shadow:none}
.vx-head.scrolled{background:linear-gradient(180deg,rgba(233,233,233,.72),rgba(233,233,233,0));backdrop-filter:blur(5px)}
.vx-brand img{filter:none;height:34px}
.vx-nav>a{color:#111}
.vx-nav>a:hover{background:rgba(255,255,255,.62);color:#000}
.vx-lang-btn{background:rgba(255,255,255,.78);border-color:rgba(39,39,39,.34);color:#111}
.vx-lang-btn:hover{border-color:#111;color:#111}
.vx-lang-menu{background:rgba(255,255,255,.97);border-color:rgba(39,39,39,.2);box-shadow:0 24px 60px rgba(39,39,39,.18)}
.vx-lang-menu button{color:#111}.vx-lang-menu button:hover{background:#f1eefc}.vx-lang-menu button.on{color:#6f5fe8}
.vx-burger{background:rgba(255,255,255,.82);border-color:rgba(39,39,39,.34);color:#111}
.vx-mmenu{background:rgba(247,246,244,.98);border-bottom-color:rgba(39,39,39,.16);color:#111}
.vx-mmenu a{border-bottom-color:rgba(39,39,39,.14);color:#111}
.vx-mmenu-langs button{border-color:rgba(39,39,39,.3);color:#111}.vx-mmenu-langs button.on{background:#000;color:#fff;border-color:#000}
.vx-hero{background:#e9e9e9;color:#000}
.vx-hero h1{color:#000}.vx-hero-sub{color:#222}
.vx-proof{background:linear-gradient(180deg,transparent,rgba(233,233,233,.72) 48%)}
.vx-proof a{color:rgba(17,17,17,.58);text-shadow:none;font-weight:700}
.vx-proof a:hover{color:#000}
.vx-field-grey{background:#e9e9e9}
.vx-field-gold{background:linear-gradient(180deg,#f7cabe 0%,#f8d8cc 48%,#f7ece7 100%)}
.vx-field-ice{background:radial-gradient(760px 760px at 50% 50%,rgba(255,255,255,.88) 0 28%,rgba(196,188,246,.72) 29% 48%,rgba(226,222,248,.55) 49% 68%,rgba(255,255,255,.92) 69%),#fff}
.vx-chapter h2,.vx-pin-copy h2{color:#000}.vx-chapter .vx-lede,.vx-pin-copy p{color:rgba(17,17,17,.78)}
.vx-diagram-panel{background:linear-gradient(165deg,#fff,#fbfaf9);border-color:rgba(39,39,39,.18);box-shadow:0 3px 5px rgba(0,0,0,.08);color:#111}
.vx-signal-card{border-color:rgba(255,143,107,.5);box-shadow:0 18px 44px rgba(255,143,107,.22)}
.vx-signal-cta{background:#000}
.vx-bars i{background:rgba(39,39,39,.22)}.vx-bars i.hot{background:linear-gradient(180deg,#ff9d7a,#ff7d5c)}
.vx-scale-item .vx-num{color:#8b7ff0}.vx-scale-item b{color:#111}.vx-scale-item p{color:rgba(17,17,17,.72)}
button.vx-scale-item{border-bottom-color:rgba(39,39,39,.2)}
.vx-feature-timeline{background:rgba(39,39,39,.14)}.vx-feature-timeline i{background:#ff8f6b}
.vx-chip{border-color:rgba(39,39,39,.24);background:rgba(255,255,255,.52);color:rgba(17,17,17,.68)}.vx-chip b{color:#111}
.vx-device-toggle{border-color:rgba(39,39,39,.3);background:rgba(255,255,255,.5)}
.vx-device-toggle button{color:rgba(17,17,17,.62)}.vx-device-toggle button.on{background:#000;color:#fff}
.vx-counter{color:rgba(17,17,17,.58)}
.vx-arrows button{border-color:rgba(39,39,39,.3);background:rgba(255,255,255,.62);color:#111}.vx-arrows button:hover{border-color:#111;color:#111}
.vx-screen{width:min(1040px,100%);margin-inline:auto;background:rgba(255,255,255,.72);border-color:rgba(39,39,39,.2);box-shadow:0 3px 5px rgba(0,0,0,.08)}
.vx-screen-bar{background:rgba(255,255,255,.88);border-color:rgba(39,39,39,.16);color:#111;backdrop-filter:blur(12px)}
.vx-screen-bar p{color:rgba(17,17,17,.62)}
.vx-screen-loading{background:linear-gradient(120deg,#f7cabe,#e9e4fb,#f7cabe);background-size:220% 100%}
.vx-screen-loading i{border-color:rgba(17,17,17,.18);border-top-color:#111}
.vx-proj-pills{justify-content:center}
.vx-proj-pills button{border-color:rgba(39,39,39,.3);background:rgba(255,255,255,.5);color:rgba(17,17,17,.66)}
.vx-proj-pills button:hover{color:#111;border-color:#111}.vx-proj-pills button.on{background:#000;border-color:#000;color:#fff}
.vx-quote-dots{background:rgba(255,255,255,.58);border-color:rgba(39,39,39,.34)}
.vx-statement{text-align:center;align-items:center}
.vx-statement>.vx-reveal{max-width:920px;margin-inline:auto}
.vx-statement h2{font-size:clamp(30px,3.4vw,48px);max-width:920px;margin-inline:auto}
.vx-statement .vx-lede{margin-inline:auto;max-width:620px}
.vx-statement-dots{background-image:radial-gradient(circle,rgba(39,39,39,.18) 1px,transparent 2px)}
.vx-statement-circles i{border-color:rgba(139,127,240,.24)}
.vx-svc-rows{width:min(1120px,100%);margin-inline:auto;text-align:start}
.vx-svc-row{border-bottom-color:rgba(39,39,39,.16);background:rgba(255,255,255,.28)}
.vx-svc-row:hover{background:rgba(255,255,255,.62)}.vx-svc-row .vx-num{color:#8b7ff0}.vx-svc-row h3{color:#111}.vx-svc-row:hover h3{color:#000}.vx-svc-row p{color:rgba(17,17,17,.68)}
.vx-cards-sec{background:#e9e9e9}
.vx-card{background:#fff;color:#111;border-color:rgba(39,39,39,.22);box-shadow:0 3px 5px rgba(0,0,0,.08)}
.vx-card:hover{box-shadow:0 18px 44px rgba(39,39,39,.14)}
.vx-card .vx-label{border-color:rgba(39,39,39,.3);color:#111;background:#f3f3f3}
.vx-diagram{height:300px;background:linear-gradient(160deg,#fbfaf9,#f1eefc);border-color:rgba(39,39,39,.14)}
.vx-card h3,.vx-price{color:#111}.vx-card li{color:rgba(17,17,17,.74)}.vx-card li::before{background:#9b8fee}.vx-card.pop li::before{background:#ff8f6b}
.vx-pop-tag{background:#000;color:#fff}
.vx-pin{color:#111}
.vx-pin[data-scene="0"]{background:radial-gradient(900px 700px at 58% 48%,rgba(196,188,246,.88),transparent 64%),linear-gradient(90deg,#f3e9e7,#e7e1fb 55%,#ddd4f8)}
.vx-pin[data-scene="1"]{background:radial-gradient(900px 700px at 58% 48%,rgba(247,202,190,.9),transparent 64%),linear-gradient(90deg,#eee7fb,#f7d9ce 58%,#f3e5d8)}
.vx-pin[data-scene="2"]{background:linear-gradient(90deg,#dfe6fb 0%,#b9c4f5 42%,#e8ddf2 68%,#f5dfbd 100%)}
.vx-pin[data-scene="3"]{background:radial-gradient(900px 700px at 58% 48%,rgba(255,255,255,.72),transparent 62%),linear-gradient(90deg,#f7cabe,#efe7f7 55%,#d9d0f7)}
.vx-diagram-stage{inset-inline-end:auto;left:54%;transform:translate(-50%,-50%);width:min(54vw,720px)}
.vx[dir=rtl] .vx-diagram-stage{left:auto;right:54%;transform:translate(50%,-50%)}
.vx-node{background:rgba(255,255,255,.72);border-color:rgba(39,39,39,.24);color:#111;backdrop-filter:blur(8px)}
.vx-node:hover{background:#fff;border-color:#111;box-shadow:0 18px 44px rgba(39,39,39,.16)}
.vx-node b{color:#111}.vx-node span{color:rgba(17,17,17,.54)}
.vx-node .vx-plus{background:#fff;border-color:rgba(39,39,39,.28);color:#111}
.vx-node-core{background:rgba(255,255,255,.62);border-color:rgba(39,39,39,.24);color:#111}
.vx-node-core img{filter:none}.vx-node-core span{color:rgba(17,17,17,.58)}
.vx-orbits circle{stroke:rgba(39,39,39,.28)}.vx-orbits line{stroke:rgba(39,39,39,.36)}
.vx-rail button{color:rgba(17,17,17,.42)}.vx-rail button.on{color:#111}.vx-rail button:hover{color:#000}.vx-rail button>i{background:#111}
.vx .dk-faqcalc{background:linear-gradient(180deg,#e9e9e9 0%,#e9e9e9 68%,#f4d8cf 88%,#ddd5f8 100%);color:#111}
.vx .dk-sec-head{text-align:center}.vx .dk-sec-head h2{color:#111!important;-webkit-text-fill-color:#111}
.vx .dk-eyebrow{border-color:rgba(39,39,39,.32);color:#111;background:rgba(255,255,255,.42)}
.vx .dk-eyebrow-dot{background:#9b8fee}.vx .dk-sec-sub{color:rgba(17,17,17,.68);margin-inline:auto}
.vx .dk-calc{max-width:1120px;margin-inline:auto}
.vx .dk-calc-opts{background:#fff;border:.5px solid rgba(39,39,39,.24);border-radius:6px;box-shadow:0 3px 5px rgba(0,0,0,.08);color:#111}
.vx .dk-calc-opts h3{color:#111}
.vx .dk-calc-row button{background:#f7f6f4;border-color:rgba(39,39,39,.24);border-radius:6px;color:#111}
.vx .dk-calc-row button span{color:rgba(17,17,17,.58)}
.vx .dk-calc-row button:hover{border-color:#111}
.vx .dk-calc-row button.on{background:#efeafd;border-color:#8b7ff0;box-shadow:inset 0 0 0 1px #8b7ff0}
.vx .dk-calc-feats{border-top-color:rgba(39,39,39,.16)}
.vx .dk-calc-feats button{border-bottom-color:rgba(39,39,39,.16);color:#222}
.vx .dk-calc-feats button span:last-child{color:#111;border-color:rgba(39,39,39,.34)}
.vx .dk-calc-feats button:hover{background:#f7f6f4;color:#000}
.vx .dk-calc-feats button.on{background:#fff0ea;color:#000}
.vx .dk-calc-feats button.on span:last-child{background:#000;border-color:#000;color:#fff}
.vx .dk-calc-result{background:linear-gradient(150deg,#f7cabe,#e5defb);border:.5px solid rgba(39,39,39,.22);border-radius:6px;color:#111;box-shadow:0 3px 5px rgba(0,0,0,.08)}
.vx .dk-calc-result .dk-eyebrow{color:#111;background:rgba(255,255,255,.42)}
.vx .dk-calc-deposit,.vx .dk-calc-plan{color:rgba(17,17,17,.68)}
.vx .dk-calc-result .dk-btn-gold{background:#000;color:#fff;box-shadow:none}
.vx .dk-calc-result .dk-btn-ghost{border-color:rgba(39,39,39,.4);color:#111;background:rgba(255,255,255,.42)}
.vx .dk-faq{max-width:760px;margin-inline:auto;text-align:center}
.vx .dk-faq-title{color:#111;text-align:center}
.vx .dk-faq-item{background:#fff;border:.5px solid rgba(39,39,39,.28);border-radius:6px;padding-inline-start:0;text-align:start;box-shadow:0 3px 5px rgba(0,0,0,.07)}
.vx .dk-faq-item::before{display:none}
.vx .dk-faq-item>button{color:#111;padding:20px 24px!important}
.vx .dk-faq-item>button span:last-child{background:#e9e9e9;border-color:rgba(39,39,39,.24);color:#111;width:32px;height:32px}
.vx .dk-faq-item.open{background:#fff;border-color:rgba(39,39,39,.4)}
.vx .dk-faq-item.open>button span:last-child{background:#000;color:#fff}
.vx .dk-faq-item p{color:rgba(17,17,17,.68);padding:0 24px 24px}
.vx[dir=rtl] .dk-faq-item p{padding:0 24px 24px}
.vx .dk-contact{background:linear-gradient(90deg,#f7a98f 0%,#f7cabe 30%,#f3e8ef 58%,#cfc4f5 100%);color:#111}
.vx .dk-banner{min-height:591px;align-items:flex-start;justify-content:center;padding-top:96px}
.vx .dk-banner h2{color:#000;font-size:clamp(34px,3.6vw,52px)!important;max-width:900px}
.vx .dk-banner p{color:rgba(17,17,17,.72)}
.vx .dk-banner .dk-btn-gold{background:#000;color:#fff;box-shadow:0 3px 5px rgba(0,0,0,.12)}
.vx .dk-form-wrap{background:rgba(255,255,255,.94);color:#111;border:.5px solid rgba(39,39,39,.22);border-radius:6px;box-shadow:0 3px 5px rgba(0,0,0,.08)}
.vx .dk-form-wrap h2{color:#111;-webkit-text-fill-color:#111}
.vx .dk-btn-gold{background:#000;color:#fff;box-shadow:none}
.vx .dk-btn-ghost{border-color:rgba(39,39,39,.4);color:#111;background:rgba(255,255,255,.42)}
.vx-footer{background:#272727;color:#fff;min-height:540px}
.vx-footer-dots{opacity:.34;background-image:radial-gradient(rgba(255,255,255,.5) 1px,transparent 1.5px),radial-gradient(rgba(255,255,255,.32) 1px,transparent 1.5px)}
.vx-footer-brand img{filter:brightness(0) invert(1);height:64px}
.vx-footer-brand p{color:rgba(255,255,255,.68)}.vx-footer h4{color:rgba(255,255,255,.5)}
.vx-footer-col a{color:#fff}.vx-footer-col a:hover{color:#f7cabe}
.vx-footer-base{color:rgba(255,255,255,.58)}
@media (max-width:980px){.vx-diagram-stage{width:min(82vw,620px);left:50%}.vx[dir=rtl] .vx-diagram-stage{right:50%}}
@media (max-width:740px){
 .vx-brand img{height:30px}.vx-nav .vx-pill{background:#000;color:#fff}
 .vx-proof{display:none}.vx-hero-mid{padding-bottom:72px}
 .vx-screen{width:100%}.vx-diagram{height:240px}
 .vx-statement{text-align:start;align-items:stretch}.vx-statement h2{font-size:32px}.vx-statement .vx-lede{margin-inline:0}
 .vx .dk-banner{min-height:482px}.vx-footer{min-height:483px}.vx-footer-brand img{height:40px}
}


/* screenshot iteration + ZIP gradient measurements */
.dk.vx .vx-pill-gold,.dk.vx .vx-pill-dark{color:#fff!important}
.dk.vx .vx-pill-ghost{color:#111!important}
.vx-brand{color:#111}.vx-brand img{display:none}.vx-brand-word{font-size:25px;font-weight:800;letter-spacing:-.04em;color:#111;white-space:nowrap}
.vx-brand-word::before{content:"✳ ";font-weight:500}
.vx-field-gold{background:linear-gradient(#f7cabe,#fff)}
.vx .dk-contact{background:radial-gradient(circle at -20% 80%,#ff724a,#f7cabe 28%,#eeeaf8 70%,#c6bae8)}
.vx-pin[data-scene="0"]{background:radial-gradient(50.4% 82% at 67.4% 32.9%,rgba(191,191,255,.78),transparent 72%),radial-gradient(40% 88% at 33.3% 71%,rgba(227,213,244,.9),transparent 72%),linear-gradient(90deg,#faf0f3,#f1e9f1)}
.vx-pin[data-scene="1"]{background:radial-gradient(54.9% 101.1% at 66.1% 26%,rgba(255,236,219,.95),transparent 72%),radial-gradient(45.7% 112.6% at 22.1% 94.3%,rgba(196,207,245,.44),transparent 72%),linear-gradient(90deg,#ebddf1,#ecefe7)}
.vx-pin[data-scene="2"]{background:radial-gradient(58% 120.7% at 43.7% 38.3%,rgba(174,179,251,.78),transparent 74%),radial-gradient(48.6% 82.4% at 73.4% 36.2%,rgba(253,221,160,.84),transparent 72%),linear-gradient(90deg,#ecf1ff,#f2edef)}
.vx-pin[data-scene="3"]{background:radial-gradient(50.7% 70.2% at 44.8% 23%,rgba(198,206,252,.95),transparent 72%),radial-gradient(52.5% 97.9% at 49.2% 71.7%,rgba(196,204,254,.77),transparent 74%),linear-gradient(90deg,#f4ebf4,#fbf0f3)}
button.vx-scale-item{grid-template-columns:38px 1fr;align-items:start;padding:20px 2px}
.vx-feature-copy strong{display:block;font-size:27px;line-height:1.18;letter-spacing:-.03em;color:#111}
.vx-feature-copy p{margin-top:10px;font-size:16px}
button.vx-scale-item .vx-feature-copy p{max-height:0}
button.vx-scale-item.active .vx-feature-copy p{max-height:8rem}
.vx-screen{aspect-ratio:16/6.7;max-height:430px}
.vx-screen-bar{inset:auto 14px 14px 14px;padding:11px 16px}
.vx-svc-rows{display:grid;grid-template-columns:1fr 1fr;gap:14px;border-top:0;margin-top:52px}
.vx-svc-row{display:block;padding:24px;border:.5px solid rgba(39,39,39,.2);border-radius:6px;background:rgba(255,255,255,.58);box-shadow:0 3px 5px rgba(0,0,0,.06)}
.vx-svc-row h3{margin:12px 0 8px}.vx-svc-row p{grid-column:auto}
.vx-diagram{height:248px}.vx-card{padding:16px}.vx-card ul{gap:7px;margin:14px 0 20px}.vx-price{font-size:34px}
.vx-core-word{font-size:34px;font-weight:800;letter-spacing:-.04em;color:#111}
.vx-node{width:126px;height:126px}.vx-node b{font-size:15px}
.vx .dk-sec-head{max-width:760px;margin-inline:auto}.vx .dk-sec-head h2{text-align:center}
.vx .dk-banner{justify-content:flex-end;padding-bottom:88px}
.vx-footer-brand img{display:none}.vx-footer-word{display:block;font-size:58px;font-weight:800;letter-spacing:-.045em;line-height:1;color:#fff}
.vx-footer-word::before{content:"✳ ";font-weight:500}
@media (max-width:740px){.vx-brand-word{font-size:20px}.vx-svc-rows{grid-template-columns:1fr}.vx-footer-word{font-size:38px}.vx-node{width:96px;height:96px}.vx-core-word{font-size:24px}}


.vx .vx-reveal{transform:translateY(44px)}
.vx section.vx-show{padding-bottom:2.5rem}.vx-screen{max-height:392px}
.vx-show-tools{margin-top:18px}.vx-proj-pills{margin-top:14px}.vx-quote-controls{margin-top:12px}


.vx .vx-reveal{transition:opacity .38s cubic-bezier(.215,.61,.355,1),transform .38s cubic-bezier(.215,.61,.355,1)}
/* Sitepeel ZIP measured pass 2026-12-23: original Atlas implementation */
.dk.vx .vx-hero h1{max-width:640px}.vx-hero-mid{padding-top:86px}
.vx-svc-rows{margin-top:34px;gap:10px}.vx-svc-row{padding:18px 20px}.vx-svc-row h3{font-size:21px;margin:8px 0 6px}.vx-svc-row p{font-size:14.5px;line-height:1.45}
.vx-diagram-stage{left:50%;width:min(46vw,640px)}.vx[dir=rtl] .vx-diagram-stage{right:50%}
.vx-wordmark{display:block;font-size:clamp(90px,12vw,172px);line-height:.78;text-align:center;color:rgba(255,255,255,.14);margin-top:18px;margin-bottom:-.18em}
@media(max-width:740px){
 .vx-hero-mid{padding-top:118px}.dk.vx .vx-hero h1{max-width:340px}
 .vx section.vx-chapter{padding-top:64px;padding-bottom:64px}
 .vx-chapter h2{font-size:27px}.vx-chapter .vx-lede{font-size:15px}
 .vx-scale-split{margin-top:28px}.vx-diagram-panel{min-height:300px}
 .vx-screen{aspect-ratio:4/3.2}.vx-proj-pills{gap:6px}.vx-proj-pills button{padding:8px 12px;font-size:13px}
 .vx-svc-rows{gap:8px;margin-top:26px}.vx-svc-row{padding:16px}
 .vx-cards{gap:14px;margin-top:28px}.vx-diagram{height:180px}
 .vx-pin-wrap{height:3376px}.vx-diagram-stage{width:96vw;left:50%;bottom:4vh}
 .vx-footer{min-height:483px}.vx-wordmark{display:none}
}

/* Pasted asset inventory pass: original grain/poster equivalents.
   Reference evidence showed a 500x500 grain tile, noisy gradients,
   desktop/mobile video+poster pairs and a 113 KB human GLB. Atlas
   recreates the texture/poster behaviour with original CSS only;
   no Voyc logos, fonts, videos, images, model or code are used. */
.vx-hero::after,.vx section.vx-chapter::after,.vx-pin::after,.vx .dk-faqcalc::after,.vx .dk-contact::after{
  content:"";position:absolute;inset:0;pointer-events:none;z-index:1;opacity:.16;mix-blend-mode:multiply;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='500'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='500' height='500' filter='url(%23n)' opacity='.34'/%3E%3C/svg%3E");
  background-size:500px 500px;
}
.vx section.vx-chapter>*{position:relative;z-index:2}
.vx-hero-mid,.vx-proof{z-index:3}
.vx-pin-copy,.vx-diagram-stage,.vx-rail{z-index:3}
.vx-screen-poster{flex-direction:column;gap:10px;text-align:center;color:#111;padding:32px}
.vx-screen-poster span{font-family:var(--font-mono),monospace;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:rgba(17,17,17,.58)}
.vx-screen-poster strong{font-size:clamp(30px,4vw,54px);line-height:1;letter-spacing:-.04em}
.vx-screen-poster small{font-size:14px;color:rgba(17,17,17,.62)}
.vx-screen-poster i{margin-top:10px}
.vx-screen.mobile .vx-screen-poster strong{font-size:34px}
@media(max-width:740px){.vx-hero::after,.vx section.vx-chapter::after,.vx-pin::after{opacity:.12;background-size:360px 360px}}
@media(prefers-reduced-motion:reduce){.vx-screen-loading{animation:none}}

/* Original generated busts/hands (2026-12-23): layered mouse/scroll
   parallax. Artwork generated for Atlas; no reference model or asset. */
.vx-hero{--mx:0;--my:0;--hero-scroll:0}
.vx-hero-figures{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0;
  transform:translateY(calc(var(--hero-scroll)*.10px));opacity:calc(1 - var(--hero-scroll)*.00045)}
.vx-hero-field{position:absolute;inset:0;
  background:radial-gradient(760px 560px at 12% 48%,rgba(196,188,246,.30),transparent 66%),
  radial-gradient(760px 560px at 88% 48%,rgba(196,188,246,.30),transparent 66%),
  radial-gradient(680px 520px at 50% 58%,rgba(247,202,190,.30),transparent 68%),
  linear-gradient(180deg,#ececec,#e9e9e9 55%,#efedeb);
  transform:translate(calc(var(--mx)*-9px),calc(var(--my)*-6px)) scale(1.04)}
.vx .vx-fig{display:none;position:absolute;top:3vh;width:min(38vw,560px);max-width:none!important;height:auto;
  user-select:none;-webkit-user-drag:none;will-change:transform;filter:saturate(.97) brightness(1.02)}
.vx .vx-fig-base{position:absolute;left:50%;top:50%;width:max(112vw,178vh);max-width:none!important;height:auto;user-select:none;filter:saturate(.9) brightness(1.02);transform:translate(calc(-50% + var(--mx)*-9px),calc(-50% + var(--my)*-6px)) scale(1.035)}
.vx-fig-left{left:-5vw;transform:translate(calc(var(--mx)*15px),calc(var(--my)*9px))}
.vx-fig-right{right:-5vw;transform:translate(calc(var(--mx)*-15px),calc(var(--my)*9px))}
.vx-hero-orbits{position:absolute;left:50%;top:52%;width:min(88vw,1180px);aspect-ratio:1.55;opacity:.42;
  border:1px solid rgba(255,255,255,.58);border-radius:50%;
  box-shadow:0 0 0 64px rgba(255,255,255,.045),0 0 0 132px rgba(255,255,255,.03);
  transform:translate(calc(-50% + var(--mx)*-18px),calc(-50% + var(--my)*-12px)) rotate(-14deg)}
.vx-hero-glow{position:absolute;inset:0;
  background:radial-gradient(520px 380px at calc(50% + var(--mx)*24%) calc(46% + var(--my)*18%),rgba(255,145,105,.16),transparent 68%)}
.vx-hero-dots{position:absolute;inset:0;opacity:.13;mix-blend-mode:multiply;
  background-image:radial-gradient(circle,rgba(80,70,130,.55) .7px,transparent 1.25px);background-size:5px 5px;
  -webkit-mask-image:linear-gradient(90deg,#000,transparent 34%,transparent 66%,#000);
  mask-image:linear-gradient(90deg,#000,transparent 34%,transparent 66%,#000)}
.vx-hero-mid{transform:translate(calc(var(--mx)*6px),calc(var(--my)*4px - var(--hero-scroll)*.035px))}
.vx-proof{transform:translateY(calc(var(--hero-scroll)*-.02px))}
.vx-hero-cta{animation-fill-mode:backwards}
.vx-pill{transition:transform .28s cubic-bezier(.22,1,.36,1),background .25s,color .25s,border-color .25s,box-shadow .25s}
.vx-pill:hover{transform:translateY(-2px) scale(1.025);box-shadow:0 10px 26px rgba(39,39,39,.18)}
.vx-pill:active{transform:translateY(0) scale(.985)}
.vx-nav>a{position:relative;transition:background .25s,color .25s,transform .25s}
.vx-nav>a::after{content:"";position:absolute;left:14px;right:14px;bottom:6px;height:1px;background:#111;
  transform:scaleX(0);transform-origin:50% 50%;transition:transform .3s cubic-bezier(.22,1,.36,1)}
.vx-nav>a:hover{transform:translateY(-1px)}
.vx-nav>a:hover::after{transform:scaleX(1)}
.vx-proof a{transition:color .25s,transform .3s cubic-bezier(.22,1,.36,1)}
.vx-proof a:hover{transform:translateY(-3px)}
.vx-card,.vx-svc-row,.vx-proj-pills button,.vx-arrows button,.vx-device-toggle button{
  transition:transform .35s cubic-bezier(.22,1,.36,1),box-shadow .35s,background .25s,border-color .25s,color .25s}
.vx-node{transition:left .9s cubic-bezier(.22,1,.36,1),top .9s cubic-bezier(.22,1,.36,1),transform .35s cubic-bezier(.22,1,.36,1),opacity .6s,background .4s,border-color .4s,box-shadow .4s}
.vx-card:hover{transform:translateY(-6px)}
.vx-svc-row:hover{transform:translateY(-3px)}
.vx-node:hover{transform:translate(-50%,-50%) scale(1.06)}
.vx-proj-pills button:hover,.vx-arrows button:hover{transform:translateY(-2px)}
.vx a:focus-visible,.vx button:focus-visible{outline:2px solid #6f5fe8;outline-offset:3px}
@media(max-width:1080px){
  .vx .vx-fig{display:block;width:72vw;top:12vh}.vx .vx-fig-base{opacity:.42}
  .vx-fig-left{left:-30vw}.vx-fig-right{right:-30vw}
  .vx-hero-orbits{width:150vw}
}
@media(max-width:740px){
  .vx .vx-fig{width:112vw;top:16vh;opacity:.94}
  .vx-fig-left{left:-64vw}.vx-fig-right{right:-64vw}
  .vx-hero-orbits{width:210vw;top:48%}
  .vx-hero-dots{opacity:.09}
  .vx-hero-mid{transform:none}
}
@media(prefers-reduced-motion:reduce){
  .vx-hero-figures,.vx-hero-mid,.vx-proof{transform:none!important;opacity:1!important}
  .vx-fig{transform:none!important}.vx-hero-orbits{transform:translate(-50%,-50%) rotate(-14deg)!important}
  .vx-pill,.vx-nav>a,.vx-proof a,.vx-card,.vx-svc-row,.vx-node{transition:none!important}
}

/* Voyc-exact refinement 2026-12-24 (approved master prompt):
   fresh side-by-side compare found hero headline wrapping to 3 lines,
   figures over-saturated vs reference grey field, proof strip masked/
   clipped at edges, oversized brand word, crowded mobile header.
   Layout/colour only; Atlas words/content/assets unchanged. */
.vx-brand-word{font-size:21px}
.dk.vx .vx-hero h1{max-width:780px}
.vx .vx-fig-base{width:max(104vw,166vh);filter:saturate(.80) brightness(1.05)}
.vx .vx-fig{filter:saturate(.82) brightness(1.05)}
.vx-hero-field{background:radial-gradient(760px 560px at 12% 48%,rgba(196,188,246,.20),transparent 66%),radial-gradient(760px 560px at 88% 48%,rgba(196,188,246,.20),transparent 66%),radial-gradient(680px 520px at 50% 58%,rgba(247,202,190,.20),transparent 68%),linear-gradient(180deg,#ececec,#e9e9e9 55%,#efedeb)}
.vx-proof{-webkit-mask-image:none;mask-image:none;padding-inline:max(2vw,28px)}
.vx-proof a{color:rgba(17,17,17,.52)}
@media(max-width:740px){
  .vx-brand-word{font-size:17px}
  .vx-nav .vx-pill{padding:10px 14px;font-size:13.5px}
  .dk.vx .vx-hero h1{max-width:360px}
  .vx .vx-fig{opacity:.88}
}

/* Balanced sizes + visible hover motion 2026-12-24 (approved):
   desktop figure layers were display:none and only the base moved
   9px, so bodies looked frozen; nav/body type read small against
   the huge figures. Figures now move on separate planes with the
   mouse; type/buttons/spacing balanced up. Content unchanged. */
.vx{font-size:16.5px}
.vx-nav>a{font-size:15.5px;padding:.45rem .95rem}
.vx-lang-btn{min-height:46px;padding:.8rem 1.1rem;font-size:15px}
.vx-pill{min-height:48px;padding:.85rem 1.45rem;font-size:15.5px}
.vx-hero-sub{font-size:17.5px;line-height:1.5;max-width:470px}
.vx-chapter h2,.vx-pin-copy h2{font-size:clamp(27px,calc(1.05vw + 22px),40px);line-height:1.12}
.vx .vx-lede{font-size:17px;line-height:1.55}
.vx-proof a{font-size:15.5px}
.vx-card p,.vx-svc-row p{font-size:15.5px;line-height:1.55}
.vx-svc-row h3{font-size:22px}
.vx-feature-copy p{font-size:16.5px;line-height:1.55}
.vx-footer-col a{font-size:16.5px}
.vx .vx-fig{display:block;width:min(35vw,530px);top:5vh;mix-blend-mode:multiply;opacity:1}
.vx .vx-fig-base{opacity:.16}
.vx-fig-left{left:-4.5vw;transform:translate(calc(var(--mx)*34px),calc(var(--my)*20px)) rotate(calc(var(--mx)*1.1deg))}
.vx-fig-right{right:-4.5vw;transform:translate(calc(var(--mx)*-34px),calc(var(--my)*20px)) rotate(calc(var(--mx)*-1.1deg))}
.vx-hero-field{transform:translate(calc(var(--mx)*-14px),calc(var(--my)*-9px)) scale(1.05)}
.vx-hero-orbits{transform:translate(calc(-50% + var(--mx)*-26px),calc(-50% + var(--my)*-16px)) rotate(-14deg)}
.vx-hero-mid{transform:translate(calc(var(--mx)*10px),calc(var(--my)*6px - var(--hero-scroll)*.035px))}
@media(max-width:1080px){
  .vx .vx-fig{width:68vw;top:11vh}
  .vx-fig-left{left:-29vw}.vx-fig-right{right:-29vw}
}
@media(max-width:740px){
  .vx{font-size:16px}
  .vx-hero-sub{font-size:16.5px;max-width:340px}
  .vx .vx-fig{width:104vw;top:17vh;opacity:.9}
  .vx-fig-left{left:-60vw}.vx-fig-right{right:-60vw}
  .vx-hero-mid{transform:none}
  .vx-nav .vx-pill{min-height:44px;padding:10px 16px;font-size:14px}
}
@media(prefers-reduced-motion:reduce){
  .vx .vx-fig{transform:none!important}
}

/* Smooth scroll + rotating demos, no demo scrollbar (approved
   2026-12-24): Lenis owns wheel smoothing, so native smooth
   anchor behaviour is off; demo frame never shows a scrollbar
   and never traps page scroll; demos crossfade as they rotate. */
html:has(.vx){scroll-behavior:auto}
html.lenis,html.lenis body{height:auto}
.lenis.lenis-smooth{scroll-behavior:auto!important}
.vx-screen iframe.vx-demo-frame{pointer-events:none;scrollbar-width:none;animation:vx-demo-in .7s cubic-bezier(.22,1,.36,1)}
.vx-screen iframe.vx-demo-frame::-webkit-scrollbar{display:none;width:0;height:0}
@keyframes vx-demo-in{from{opacity:0;transform:scale(1.015)}to{opacity:1;transform:none}}
.vx-rotate-bar{position:absolute;inset:auto 0 0 0;height:3px;z-index:4;background:rgba(17,17,17,.08);overflow:hidden}
.vx-rotate-bar i{display:block;height:100%;width:100%;background:#111;transform-origin:left;animation:vx-rotate-fill 5.5s linear forwards}
.vx[dir=rtl] .vx-rotate-bar i{transform-origin:right}
@keyframes vx-rotate-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@media(prefers-reduced-motion:reduce){
  .vx-screen iframe.vx-demo-frame{animation:none}
  .vx-rotate-bar{display:none}
}

/* Full-site scroll storytelling wraps (2026-12-24): sticky chapter
   stays pinned while GSAP scrubs its content; releases after --story. */
@media(min-width:768px){
  .vx-story-wrap{position:relative;height:calc(100svh + var(--story,60svh))}
  .vx .vx-story-wrap>section.vx-chapter,.vx .vx-story-wrap>section.vx-hero{position:sticky;top:0;height:100svh;min-height:0}
}
@media(prefers-reduced-motion:reduce){
  .vx-story-wrap{height:auto}
  .vx .vx-story-wrap>section.vx-chapter,.vx .vx-story-wrap>section.vx-hero{position:static;height:auto}
}

/* Original BLACK triangle logo restored 2026-12-25 (Mohamed):
   original LOGO_IMG asset rendered black exactly as earliest Atlas
   versions did (.dk-brand-img{filter:brightness(0)} in backups). */
.vx-brand img{display:block;height:34px;width:auto;filter:brightness(0)}
.vx-brand-word{display:none}
.vx-footer-brand img{display:block;height:40px;width:auto;filter:brightness(0) invert(1)}
.vx-footer-word{display:none}
@media(max-width:740px){.vx-brand img{height:28px}}
`;
