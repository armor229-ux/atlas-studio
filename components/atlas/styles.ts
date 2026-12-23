// Atlas Studio — immersive visual system (preview).
// Six live business worlds orbit the studio core: a deep indigo-plum
// night field lit by aurora teal, brass gold, coral and violet, with
// cream expressive type and serif italic accents. Every section is
// its own room in the same environment — animated gradient washes,
// geometric lattice, floating orbs, glass panels with coloured edge
// light. Original Atlas content throughout. EN/FR/AR complete.
export const CSS = `
body:has(.dk){background:#070812}
.dk{
  --bg:#070812;--bg2:#0b0d22;--panel:rgba(20,22,48,.62);--panel2:rgba(30,32,66,.72);
  --line:rgba(190,200,255,.16);--line2:rgba(190,200,255,.3);
  --ink:#f6f1e7;--muted:#b9bce0;--faint:#8f93bd;--gutter:28px;
  --teal:#19e3c2;--gold:#f2b544;--coral:#ff6a4d;--violet:#8b6cff;--rose:#ff5f9e;
  margin-top:-56px;position:relative;isolation:isolate;
  background:
    radial-gradient(1100px 640px at 85% -5%,rgba(124,92,255,.34),transparent 62%),
    radial-gradient(900px 560px at -10% 22%,rgba(25,227,194,.17),transparent 60%),
    radial-gradient(1000px 700px at 105% 58%,rgba(255,95,158,.13),transparent 62%),
    radial-gradient(900px 620px at 8% 88%,rgba(242,181,68,.13),transparent 60%),
    linear-gradient(180deg,#070812 0%,#0a0c24 34%,#0c0a26 62%,#070812 100%);
  color:var(--ink);
  font-family:var(--font-body),system-ui,sans-serif;font-size:16px;line-height:1.55;
  overflow-x:clip;-webkit-font-smoothing:antialiased;
}
.dk *, .dk *::before, .dk *::after{box-sizing:border-box}
.dk section{padding:0;border:0;scroll-margin-top:76px;position:relative;z-index:1}
.dk :where(h1,h2,h3,p,ul,ol){margin:0}
.dk :where(ul,ol){padding:0;list-style:none}
.dk h1,.dk h2,.dk h3{font-family:var(--font-body),system-ui,sans-serif;font-weight:800;text-transform:uppercase;letter-spacing:-.035em;line-height:.96}
.dk a{color:inherit;text-decoration:none}
.dk button{font-family:inherit;cursor:pointer}
.dk img{max-width:100%}
.dk ::selection{background:var(--gold);color:#17102e}
.dk :focus-visible{outline:2px solid var(--teal);outline-offset:3px;border-radius:6px}
.dk-flagship{display:none!important}

/* ---------- ambient living layer ---------- */
.dk-ambient{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden}
.dk-thread{position:absolute;top:0;left:0;right:0;height:3px;background:rgba(190,200,255,.1);z-index:5}
.dk-thread span{display:block;height:100%;transform-origin:left;transform:scaleX(0);
  background:linear-gradient(90deg,var(--teal),var(--gold),var(--coral),var(--violet))}
.dk[dir=rtl] .dk-thread span{transform-origin:right}
.dk-aurora{position:absolute;border-radius:50%;filter:blur(70px);opacity:.55;will-change:transform}
.dk-aurora.a1{width:56vw;height:56vw;left:-18vw;top:-22vw;background:radial-gradient(circle,rgba(25,227,194,.5),transparent 65%);animation:dk-drift1 26s ease-in-out infinite alternate}
.dk-aurora.a2{width:48vw;height:48vw;right:-16vw;top:12vh;background:radial-gradient(circle,rgba(139,108,255,.52),transparent 65%);animation:dk-drift2 32s ease-in-out infinite alternate}
.dk-aurora.a3{width:42vw;height:42vw;left:8vw;top:58vh;background:radial-gradient(circle,rgba(255,106,77,.34),transparent 65%);animation:dk-drift1 38s ease-in-out infinite alternate-reverse}
.dk-aurora.a4{width:38vw;height:38vw;right:4vw;bottom:-18vw;background:radial-gradient(circle,rgba(242,181,68,.4),transparent 65%);animation:dk-drift2 30s ease-in-out infinite alternate-reverse}
@keyframes dk-drift1{from{transform:translate3d(0,0,0) scale(1)}to{transform:translate3d(7vw,9vh,0) scale(1.18)}}
@keyframes dk-drift2{from{transform:translate3d(0,0,0) scale(1.12)}to{transform:translate3d(-8vw,7vh,0) scale(.94)}}
.dk-lattice{position:absolute;inset:0;opacity:.16;
  background:
    repeating-linear-gradient(45deg,transparent 0 46px,rgba(160,180,255,.14) 46px 47px),
    repeating-linear-gradient(-45deg,transparent 0 46px,rgba(160,180,255,.1) 46px 47px);
  -webkit-mask-image:radial-gradient(ellipse 90% 60% at 50% 0%,#000 30%,transparent 78%);
  mask-image:radial-gradient(ellipse 90% 60% at 50% 0%,#000 30%,transparent 78%)}
.dk-grain{position:absolute;inset:-40px;opacity:.05;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='.9'/%3E%3C/svg%3E");
  animation:dk-grain 9s steps(6) infinite}
@keyframes dk-grain{0%{transform:translate(0,0)}20%{transform:translate(-14px,9px)}40%{transform:translate(10px,-12px)}60%{transform:translate(-8px,-6px)}80%{transform:translate(12px,10px)}100%{transform:translate(0,0)}}
.dk-halo{position:absolute;top:0;left:0;width:520px;height:520px;border-radius:50%;opacity:.5;
  background:radial-gradient(circle,rgba(242,181,68,.16),rgba(25,227,194,.07) 45%,transparent 68%)}
.dk-cursor-ring{position:absolute;top:0;left:0;width:34px;height:34px;border-radius:50%;
  border:1.5px solid rgba(246,241,231,.8);opacity:0;transition:opacity .3s;mix-blend-mode:screen}
@media (pointer:coarse){.dk-halo,.dk-cursor-ring{display:none}}

/* ---------- labels, buttons, reveal ---------- */
.dk-eyebrow{display:inline-flex;align-items:center;gap:10px;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--teal)}
.dk-eyebrow-dot{width:8px;height:8px;border-radius:50%;background:var(--gold);box-shadow:0 0 14px var(--gold);animation:dk-pulse 2.4s ease-in-out infinite;flex:none}
@keyframes dk-pulse{50%{transform:scale(1.45);opacity:.55}}
.dk-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:16px 30px;border:1px solid var(--line2);border-radius:999px;background:rgba(20,22,48,.5);color:var(--ink);font-size:14px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;line-height:1;overflow:hidden;transition:transform .35s cubic-bezier(.34,1.56,.64,1),box-shadow .35s,border-color .35s}
.dk-btn:hover{transform:translateY(-3px);border-color:rgba(246,241,231,.6);box-shadow:0 16px 38px rgba(0,0,0,.42)}
.dk-btn-gold{background:linear-gradient(120deg,#ffd98a,var(--gold) 45%,#ff8a4d);border-color:transparent;color:#241203;box-shadow:0 12px 34px rgba(242,181,68,.32)}
.dk-btn-gold:hover{box-shadow:0 20px 46px rgba(242,181,68,.45)}
.dk a.dk-btn-gold{color:#241203}
.dk-btn-ghost{backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
.dk-btn-ghost:hover{background:rgba(246,241,231,.1)}
.dk .reveal{opacity:0;transform:translateY(34px) scale(.99);transition:opacity .75s cubic-bezier(.22,1,.36,1),transform .75s cubic-bezier(.22,1,.36,1)}
.dk .reveal.in{opacity:1;transform:none}
section.dk-sec{padding:134px var(--gutter) 128px}
.dk-sec-head h2,.dk-work-head h2,.dk-story-head h2,.dk-worlds-head h2{font-size:clamp(44px,6.6vw,94px);max-width:1150px;margin-top:28px;padding-bottom:.08em;
  background:linear-gradient(100deg,var(--ink) 55%,#cdbcf5 82%,var(--teal));-webkit-background-clip:text;background-clip:text;color:transparent}
.dk-sec-sub{color:var(--muted);font-size:17px;line-height:1.65;max-width:580px;margin-top:28px}

/* ---------- preloader ---------- */
.dk-preloader{position:fixed;inset:0;z-index:300;background:radial-gradient(700px 500px at 50% 42%,#1a1440,#070812 70%);display:flex;align-items:center;justify-content:center;transition:opacity .6s}
.dk-preloader.done{opacity:0;pointer-events:none}
.dk-pre-glow{position:absolute;width:340px;height:340px;border-radius:50%;background:radial-gradient(circle,rgba(242,181,68,.4),transparent 65%);filter:blur(30px);animation:dk-pulse 1.6s ease-in-out infinite}
.dk-pre-ellipse{position:absolute;border:1px solid rgba(25,227,194,.4);border-radius:50%}
.dk-pre-ellipse.e1{width:300px;height:110px;transform:rotate(-18deg)}
.dk-pre-ellipse.e2{width:380px;height:140px;transform:rotate(14deg);border-color:rgba(242,181,68,.45)}
.dk-pre-ellipse.e3{width:460px;height:170px;transform:rotate(-6deg);border-color:rgba(139,108,255,.4)}
.dk-pre-ellipse.e4{width:540px;height:200px;transform:rotate(24deg);border-color:rgba(255,95,158,.3)}
.dk-pre-spokes{display:none}
.dk-pre-pct{position:relative;font-size:clamp(72px,10vw,140px);font-weight:800;letter-spacing:-.05em;line-height:1;color:var(--ink)}
.dk-pre-word{position:absolute;left:28px;bottom:30px;font-size:13px;font-weight:700;letter-spacing:.18em;color:var(--muted);text-transform:uppercase}

/* ---------- nav ---------- */
.dk-nav{position:fixed;top:14px;left:16px;right:16px;z-index:120;height:64px;padding:0 22px;display:flex;align-items:center;justify-content:space-between;border-radius:999px;border:1px solid transparent;transition:background .4s,border-color .4s,transform .45s cubic-bezier(.22,1,.36,1),box-shadow .4s}
.dk-nav-stuck{background:rgba(11,13,34,.72);backdrop-filter:blur(18px) saturate(1.4);-webkit-backdrop-filter:blur(18px) saturate(1.4);border-color:var(--line);box-shadow:0 18px 44px rgba(0,0,0,.4)}
.dk-nav-hidden{transform:translateY(-130%)}
.dk-brand{display:flex;align-items:center;flex:none}
.dk-brand-img{height:30px;width:auto;filter:brightness(0) invert(1) drop-shadow(0 0 10px rgba(242,181,68,.45))}
.dk-nav-right{display:flex;align-items:center;gap:14px}
.dk-links{position:absolute;left:50%;transform:translateX(-50%);display:flex;gap:8px}
.dk-links a{position:relative;font-size:13.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);transition:color .3s,background .3s;padding:10px 16px;border-radius:999px}
.dk-links a:hover{color:var(--ink);background:rgba(246,241,231,.09)}
.dk-lang-drop{position:relative}
.dk-lang-btn{display:inline-flex;align-items:center;gap:6px;padding:11px 18px;border:1px solid var(--line2);border-radius:999px;background:rgba(20,22,48,.45);color:var(--ink);font-size:13.5px;font-weight:700;letter-spacing:.06em;line-height:1;transition:background .3s,transform .3s}
.dk-lang-btn:hover{background:rgba(246,241,231,.13);transform:translateY(-2px)}
.dk-lang-chev{font-size:10px;color:var(--gold)}
.dk-lang-menu{position:absolute;top:calc(100% + 12px);inset-inline-end:0;min-width:200px;background:rgba(16,18,42,.94);backdrop-filter:blur(16px);border:1px solid var(--line2);border-radius:18px;padding:8px;z-index:130;box-shadow:0 26px 60px rgba(0,0,0,.5)}
.dk-lang-menu button{display:flex;align-items:center;justify-content:space-between;gap:20px;width:100%;padding:12px 14px;border:0;border-radius:12px;background:transparent;color:var(--muted);font-size:15px;text-align:start;transition:background .25s,color .25s}
.dk-lang-menu button:hover,.dk-lang-menu button.on{background:rgba(242,181,68,.14);color:var(--ink)}
.dk-lang-check{color:var(--teal)}
.dk-talk{display:inline-flex;align-items:center;gap:8px;padding:13px 24px;border-radius:999px;background:linear-gradient(120deg,#ffd98a,var(--gold),#ff8a4d);color:#241203;font-size:13.5px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;line-height:1;box-shadow:0 10px 28px rgba(242,181,68,.3);transition:transform .35s cubic-bezier(.34,1.56,.64,1),box-shadow .35s}
.dk-talk:hover{transform:translateY(-3px) scale(1.03);box-shadow:0 18px 40px rgba(242,181,68,.45)}
.dk-burger{display:none;padding:12px 20px;border:1px solid var(--line2);border-radius:999px;background:rgba(20,22,48,.5);color:var(--ink);font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;line-height:1}
.dk-mmenu{position:fixed;inset:0;z-index:110;padding:130px var(--gutter) 40px;display:flex;flex-direction:column;gap:6px;background:radial-gradient(700px 520px at 80% 0%,rgba(139,108,255,.4),transparent 65%),radial-gradient(600px 460px at 0% 90%,rgba(25,227,194,.28),transparent 65%),rgba(7,8,18,.96)}
.dk-mmenu a{font-size:clamp(40px,11vw,64px);font-weight:800;letter-spacing:-.04em;line-height:1.05;text-transform:uppercase;padding:12px 0;border-bottom:1px solid var(--line)}

/* ---------- hero ---------- */
.dk-hero{position:relative;min-height:100svh;display:flex;flex-direction:column;overflow:hidden}
.dk-hero-stage{position:absolute;inset:0;z-index:0;pointer-events:none}
.dk-hero-halo{position:absolute;top:2%;inset-inline-end:2%;width:min(62vw,820px);aspect-ratio:1;border-radius:50%;
  background:radial-gradient(circle,rgba(139,108,255,.42) 0%,rgba(25,227,194,.18) 42%,transparent 68%);filter:blur(24px);
  animation:dk-halo-breathe 9s ease-in-out infinite alternate}
@keyframes dk-halo-breathe{from{transform:scale(1);opacity:.8}to{transform:scale(1.14);opacity:1}}
.dk-canvas-wrap{position:absolute;top:-7%;inset-inline-end:-4%;width:min(57vw,780px);height:min(80svh,760px);-webkit-mask-image:radial-gradient(ellipse 66% 66% at 58% 44%,#000 52%,transparent 94%);mask-image:radial-gradient(ellipse 66% 66% at 58% 44%,#000 52%,transparent 94%)}
.dk-canvas-wrap canvas{pointer-events:none!important}
.dk-orb-fallback{position:absolute;top:6%;inset-inline-end:8%;width:min(44vw,520px);aspect-ratio:1}
.dk-orb-core{position:absolute;inset:32%;border-radius:50%;
  background:radial-gradient(circle at 34% 30%,#ffe9b8,var(--gold) 46%,#b96a1e 78%,#6e3c10);
  box-shadow:0 0 90px rgba(242,181,68,.55),inset -24px -30px 60px rgba(60,26,0,.55)}
.dk-orb-ring{position:absolute;inset:6% -8%;border-radius:50%;border:1.5px solid rgba(242,181,68,.75);transform:rotate(-16deg) scaleY(.36)}
.dk-orb-ring.r2{inset:-4% -18%;border-color:rgba(25,227,194,.55);transform:rotate(12deg) scaleY(.32)}
.dk-orb-dot{position:absolute;top:50%;left:50%;width:16px;height:16px;border-radius:50%;
  transform:rotate(var(--a)) translateX(min(23vw,270px)) translate(-50%,-50%);box-shadow:0 0 18px currentColor}
.dk-hero-chip{position:absolute;display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border-radius:999px;
  background:rgba(14,16,40,.58);border:1px solid var(--line2);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);
  font-size:12.5px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--ink);
  box-shadow:0 14px 34px rgba(0,0,0,.4);animation:dk-floaty 7s ease-in-out infinite alternate;white-space:nowrap}
.dk-hero-chip i{width:9px;height:9px;border-radius:50%;box-shadow:0 0 12px currentColor;flex:none}
.dk-hero-chip.c1{top:12.5%;inset-inline-end:30%}
.dk-hero-chip.c2{top:12%;inset-inline-end:7%;animation-delay:-1.4s}
.dk-hero-chip.c3{top:34%;inset-inline-end:1.6%;animation-delay:-2.6s}
.dk-hero-chip.c4{top:63%;inset-inline-end:3.5%;animation-delay:-.8s}
.dk-hero-chip.c5{top:72%;inset-inline-end:34%;animation-delay:-3.4s}
.dk-hero-chip.c6{top:15%;inset-inline-end:50%;animation-delay:-2s}
@keyframes dk-floaty{from{transform:translate3d(0,-7px,0) rotate(-1deg)}to{transform:translate3d(0,9px,0) rotate(1.2deg)}}
.dk-hero-scrim{position:absolute;inset:0;z-index:1;pointer-events:none;
  background:linear-gradient(0deg,rgba(7,8,18,.88) 0,rgba(7,8,18,0) 44%),linear-gradient(90deg,rgba(7,8,18,.62) 0,rgba(7,8,18,0) 58%)}
.dk[dir=rtl] .dk-hero-scrim{background:linear-gradient(0deg,rgba(7,8,18,.88) 0,rgba(7,8,18,0) 44%),linear-gradient(270deg,rgba(7,8,18,.62) 0,rgba(7,8,18,0) 58%)}
.dk-hero-inner{position:relative;z-index:2;flex:1;display:flex;flex-direction:column;justify-content:flex-end;padding:104px var(--gutter) 22px;min-height:0}
.dk-hero-label{align-self:flex-start;margin-bottom:20px;padding:10px 18px;border-radius:999px;background:rgba(14,16,40,.55);border:1px solid var(--line2);backdrop-filter:blur(10px)}
.dk-hero h1{display:flex;flex-direction:column;font-size:clamp(54px,8.9vw,142px);line-height:.94;text-shadow:0 22px 60px rgba(0,0,0,.45)}
.dk-hline{display:block;white-space:nowrap}
.dk-hline-1{color:var(--ink)}
.dk-hline-2{display:flex;align-items:center;gap:.16em;margin-inline-start:5vw;
  background:linear-gradient(94deg,var(--gold) 8%,#ff8a4d 42%,var(--rose) 72%,var(--violet));-webkit-background-clip:text;background-clip:text;color:transparent}
.dk-hline-3{align-self:flex-end;color:var(--ink)}
.dk-hline-3::first-letter{color:var(--teal)}
.dk-hero-pill{flex:none;width:1.4em;height:.7em;border-radius:999px;overflow:hidden;border:2px solid rgba(246,241,231,.75);box-shadow:0 16px 40px rgba(0,0,0,.45),0 0 0 6px rgba(242,181,68,.16)}
.dk-hero-pill img{width:100%;height:100%;object-fit:cover;object-position:center 20%;transform:scale(1.4)}
.dk-hero-line3{align-self:flex-end;margin-top:18px;font-family:var(--font-serif),Georgia,serif;font-style:italic;font-weight:600;font-size:clamp(21px,2.4vw,34px);letter-spacing:0;text-transform:none;color:#ffe3ae}
.dk-hero-bottom{display:grid;grid-template-columns:minmax(0,580px) 1fr auto;align-items:end;gap:40px;margin-top:30px}
.dk-hero-sub{font-size:16.5px;line-height:1.65;color:#d8daf2;max-width:520px}
.dk-hero-actions{display:flex;flex-wrap:wrap;gap:14px;margin-top:26px}
.dk-hero-scroll{justify-self:center;font-size:12.5px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--muted);writing-mode:vertical-rl;animation:dk-scrollhint 2.6s ease-in-out infinite}
@keyframes dk-scrollhint{50%{transform:translateY(9px);color:var(--gold)}}
.dk-hero-meta{display:flex;flex-direction:column;align-items:flex-end;gap:9px;font-size:12.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--muted);text-align:end}
.dk-hero-meta span:last-child{color:var(--gold)}
.dk-hero-proof{position:relative;z-index:2;flex:none;display:grid;grid-template-columns:repeat(3,1fr);gap:14px;padding:18px var(--gutter) 6px}
.dk-hero-proof li{display:flex;align-items:center;gap:18px;padding:14px 22px;border-radius:20px;background:rgba(16,18,44,.55);border:1px solid var(--line);backdrop-filter:blur(12px);min-width:0;transition:transform .4s cubic-bezier(.34,1.56,.64,1),border-color .4s}
.dk-hero-proof li:hover{transform:translateY(-5px);border-color:rgba(242,181,68,.55)}
.dk-hero-proof b{font-size:34px;font-weight:800;letter-spacing:-.04em;line-height:1;white-space:nowrap;color:var(--gold)}
.dk-hero-proof li:nth-child(2) b{font-size:22px;color:var(--teal)}
.dk-hero-proof li:nth-child(3) b{color:var(--rose)}
.dk-hero-proof span{font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);line-height:1.4;max-width:200px}
.dk-marquee{position:relative;z-index:2;height:78px;flex:none;display:flex;align-items:center;overflow:hidden;margin-top:14px;
  border-block:1px solid var(--line);background:linear-gradient(90deg,rgba(25,227,194,.1),rgba(139,108,255,.14),rgba(255,106,77,.1));
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent);mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent)}
.dk-marquee-track{display:flex;width:max-content;animation:dk-marquee 34s linear infinite}
.dk-marquee:hover .dk-marquee-track{animation-play-state:paused}
.dk-marquee-set{display:flex;flex:none}
.dk-marquee-item{display:flex;align-items:center;gap:46px;padding-inline-end:46px;font-size:clamp(32px,3.6vw,54px);font-weight:800;letter-spacing:-.03em;line-height:1.25;text-transform:uppercase;white-space:nowrap;color:transparent;-webkit-text-stroke:1.5px rgba(246,241,231,.72)}
.dk-marquee-item i{font-style:normal;-webkit-text-stroke:0;color:var(--gold);font-size:.5em}
@keyframes dk-marquee{to{transform:translateX(-50%)}}

/* ---------- hero prototype: midnight / cyan / gold only ---------- */
.dk-hero{
  --hero-navy:#04101f;--hero-navy-2:#071a30;--hero-cyan:#18d8f2;--hero-gold:#d9a441;
  background:
    radial-gradient(900px 560px at 78% 34%,rgba(24,216,242,.13),transparent 64%),
    radial-gradient(720px 520px at 88% 72%,rgba(217,164,65,.12),transparent 66%),
    linear-gradient(180deg,#030b17 0%,var(--hero-navy) 48%,#020914 100%);
}
.dk-hero .dk-hero-stage{inset:0;background:var(--hero-navy)}
.dk-hero .dk-midnight-canvas{position:absolute;inset:0;width:100%;height:100%;opacity:1;
  -webkit-mask-image:none;mask-image:none;background:linear-gradient(180deg,#030b17,var(--hero-navy) 55%,#020914)}
.dk-hero .dk-hero-chip{background:rgba(4,18,34,.58);border-color:rgba(24,216,242,.28);
  box-shadow:0 16px 38px rgba(0,0,0,.42),inset 0 1px 0 rgba(234,247,255,.08)}
.dk-hero .dk-hero-scrim{background:
  linear-gradient(0deg,rgba(2,9,20,.92) 0,rgba(2,9,20,0) 46%),
  linear-gradient(90deg,rgba(2,9,20,.72) 0,rgba(2,9,20,.18) 48%,rgba(2,9,20,0) 72%)}
.dk[dir=rtl] .dk-hero .dk-hero-scrim{background:
  linear-gradient(0deg,rgba(2,9,20,.92) 0,rgba(2,9,20,0) 46%),
  linear-gradient(270deg,rgba(2,9,20,.72) 0,rgba(2,9,20,.18) 48%,rgba(2,9,20,0) 72%)}
.dk-hero .dk-hero-label{background:rgba(4,18,34,.62);border-color:rgba(24,216,242,.34);color:var(--hero-cyan)}
.dk-hero h1{text-shadow:0 26px 70px rgba(0,0,0,.58)}
.dk-hero .dk-hline-1,.dk-hero .dk-hline-3{color:#f4f7fb}
.dk-hero .dk-hline-2{background:linear-gradient(94deg,var(--hero-gold) 4%,#f0c46c 38%,var(--hero-cyan) 96%);
  -webkit-background-clip:text;background-clip:text;color:transparent}
.dk-hero .dk-hline-3::first-letter{color:var(--hero-cyan)}
.dk-hero .dk-hero-pill{border-color:rgba(244,247,251,.78);box-shadow:0 18px 44px rgba(0,0,0,.5),0 0 0 6px rgba(217,164,65,.16)}
.dk-hero .dk-hero-pill img{filter:grayscale(.55) sepia(.42) hue-rotate(158deg) saturate(1.15) contrast(1.05)}
.dk-hero .dk-hero-chip.c5{inset-inline-end:27%}
.dk-hero .dk-hero-line3{color:#e8bd6d}
.dk-hero .dk-hero-sub{color:#c7d7e8}
.dk-hero .dk-btn-gold{background:linear-gradient(120deg,#f0c46c,var(--hero-gold) 58%,#b97e25);color:#160f02;
  box-shadow:0 14px 36px rgba(217,164,65,.28)}
.dk-hero .dk-btn-gold:hover{box-shadow:0 20px 48px rgba(217,164,65,.38)}
.dk-hero .dk-btn-ghost{border-color:rgba(24,216,242,.42);background:rgba(4,18,34,.42);color:#f4f7fb}
.dk-hero .dk-btn-ghost:hover{border-color:rgba(24,216,242,.78);background:rgba(24,216,242,.1)}
.dk-hero .dk-hero-scroll,.dk-hero .dk-hero-meta{color:#91a9c2}
.dk-hero .dk-hero-meta span:last-child{color:var(--hero-gold)}
.dk-hero .dk-hero-proof li{background:rgba(5,20,38,.58);border-color:rgba(24,216,242,.2)}
.dk-hero .dk-hero-proof li:hover{border-color:rgba(217,164,65,.58)}
.dk-hero .dk-hero-proof b{color:var(--hero-gold)}
.dk-hero .dk-hero-proof li:nth-child(2) b{color:var(--hero-cyan)}
.dk-hero .dk-hero-proof li:nth-child(3) b{color:var(--hero-gold)}
.dk-hero .dk-hero-proof span{color:#a9bdd2}
.dk-hero .dk-marquee{border-block-color:rgba(24,216,242,.18);
  background:linear-gradient(90deg,rgba(24,216,242,.07),rgba(4,16,31,.72),rgba(217,164,65,.08))}
.dk-hero .dk-marquee-item{-webkit-text-stroke-color:rgba(244,247,251,.68)}
.dk-hero .dk-marquee-item i{color:var(--hero-gold)}
@media (max-width:1080px){
  .dk-hero .dk-midnight-canvas{width:100%;inset-inline-end:0}
}
@media (max-width:700px){
  .dk-hero .dk-midnight-canvas{top:0;inset-inline-end:0;width:100%;height:100%;opacity:.96}
  .dk-hero .dk-hero-scrim{background:linear-gradient(0deg,rgba(2,9,20,.94) 0,rgba(2,9,20,.24) 58%,rgba(2,9,20,.08) 100%)}
  .dk[dir=rtl] .dk-hero .dk-hero-scrim{background:linear-gradient(0deg,rgba(2,9,20,.94) 0,rgba(2,9,20,.24) 58%,rgba(2,9,20,.08) 100%)}
}

/* ---------- work gallery ---------- */
section.dk-work{padding:134px var(--gutter) 128px;overflow:hidden}
.dk-chapter-ghost{position:absolute;top:36px;inset-inline-end:-1%;font-size:clamp(120px,19vw,300px);font-weight:800;letter-spacing:-.05em;line-height:1;color:transparent;-webkit-text-stroke:1px rgba(190,200,255,.14);pointer-events:none;white-space:nowrap;animation:dk-ghostin 1.1s cubic-bezier(.22,1,.36,1)}
@keyframes dk-ghostin{from{opacity:0;transform:translateY(36px)}to{opacity:1;transform:none}}
.dk-chapter-callout{position:absolute;display:none;align-items:center;gap:10px;font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.dk-chapter-callout span{width:44px;height:1px;background:linear-gradient(90deg,var(--gold),transparent)}
.dk-master-card{position:relative;margin-top:76px;border-radius:34px;padding:1px;
  background:linear-gradient(140deg,var(--chapter,#f2b544),rgba(190,200,255,.22) 34%,rgba(25,227,194,.5) 68%,var(--chapter,#f2b544));
  box-shadow:0 50px 110px rgba(0,0,0,.55),0 0 90px -30px var(--chapter,#f2b544);
  transform:perspective(1600px) rotateX(var(--tilt-x,0deg)) rotateY(var(--tilt-y,0deg));transition:transform .5s cubic-bezier(.22,1,.36,1)}
.dk-master-main{display:grid;grid-template-columns:minmax(320px,430px) minmax(0,1fr);border-radius:33px;overflow:hidden;background:linear-gradient(160deg,rgba(22,24,54,.94),rgba(10,11,30,.96))}
.dk-master-info{position:relative;display:flex;flex-direction:column;padding:46px 42px;border-inline-end:1px solid var(--line);overflow:hidden}
.dk-master-info::before{content:"";position:absolute;width:340px;height:340px;border-radius:50%;top:-150px;inset-inline-start:-130px;background:radial-gradient(circle,var(--chapter,#f2b544),transparent 66%);opacity:.34;filter:blur(34px);pointer-events:none}
.dk-master-info>*{position:relative}
.dk-master-counter{display:flex;align-items:center;gap:18px;font-size:14px;font-weight:700;color:var(--muted)}
.dk-master-counter span{color:var(--gold);font-size:19px}
.dk-master-counter i{flex:1;height:3px;border-radius:99px;background:rgba(190,200,255,.16);position:relative;overflow:hidden}
.dk-master-counter i b{position:absolute;inset-inline-start:0;top:0;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--teal),var(--gold));transition:width .7s cubic-bezier(.22,1,.36,1)}
.dk-master-cat{display:inline-flex;align-items:center;gap:9px;margin-top:46px;font-size:12.5px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--teal)}
.dk-master-cat span{width:9px;height:9px;border-radius:50%;background:var(--chapter,#f2b544);box-shadow:0 0 14px var(--chapter,#f2b544)}
.dk-master-title{font-size:clamp(52px,5.4vw,86px);margin-top:20px;color:var(--ink)}
.dk-master-tag{margin-top:24px;font-family:var(--font-serif),Georgia,serif;font-style:italic;font-weight:600;font-size:25px;line-height:1.3;color:#ffe3ae;text-transform:none;letter-spacing:0}
.dk-master-blurb{margin-top:16px;color:var(--muted);font-size:16px;line-height:1.65}
.dk-master-services{margin-top:40px}
.dk-master-services>p{font-size:12px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--faint);margin-bottom:10px}
.dk-master-services li{display:flex;align-items:center;gap:12px;padding:14px 16px;margin-top:9px;border-radius:14px;background:rgba(246,241,231,.05);border:1px solid var(--line);font-size:15px;color:#e6e8fa;transition:transform .35s,background .35s}
.dk-master-services li::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--gold);flex:none}
.dk-master-services li:hover{transform:translateX(6px);background:rgba(246,241,231,.1)}
.dk[dir=rtl] .dk-master-services li:hover{transform:translateX(-6px)}
.dk-master-explore{margin-top:auto;padding-top:44px;display:inline-flex;align-items:center;gap:14px;font-size:14px;font-weight:800;letter-spacing:.07em;text-transform:uppercase}
.dk-master-explore span{border-bottom:2px solid var(--gold);padding-bottom:6px;transition:color .3s}
.dk-master-explore:hover span{color:var(--gold)}
.dk-master-explore i{font-style:normal;display:inline-flex;align-items:center;justify-content:center;width:46px;height:46px;border-radius:50%;background:linear-gradient(130deg,#ffd98a,#ff8a4d);color:#241203;transition:transform .4s cubic-bezier(.34,1.56,.64,1)}
.dk-master-explore:hover i{transform:rotate(-32deg) scale(1.12)}
.dk[dir=rtl] .dk-master-explore:hover i{transform:rotate(32deg) scale(1.12)}
.dk-master-browser{display:flex;flex-direction:column;min-width:0}
.dk-master-browser:fullscreen{background:#0a0c24}
.dk-master-bar{height:54px;flex:none;display:flex;align-items:center;gap:18px;padding:0 20px;border-bottom:1px solid var(--line);background:rgba(246,241,231,.03)}
.dk-master-dots{display:flex;gap:8px}
.dk-master-dots i{width:11px;height:11px;border-radius:50%}
.dk-master-dots i:nth-child(1){background:#ff5f57}.dk-master-dots i:nth-child(2){background:#febc2e}.dk-master-dots i:nth-child(3){background:#28c840}
.dk-master-url{display:flex;align-items:center;gap:10px;font-size:13px;color:var(--muted);padding:8px 16px;border-radius:999px;background:rgba(7,8,18,.5);border:1px solid var(--line)}
.dk-master-live-dot{width:8px;height:8px;border-radius:50%;background:#6b6f96;flex:none}
.dk-master-live-dot.live{background:var(--teal);box-shadow:0 0 12px var(--teal)}
.dk-master-live-dot.loading{animation:dk-pulse 1.2s ease-in-out infinite;background:var(--gold)}
.dk-master-expand{margin-inline-start:auto;width:42px;height:36px;border:1px solid var(--line2);border-radius:999px;background:transparent;color:var(--ink);font-size:15px;transition:background .3s,transform .3s}
.dk-master-expand:hover{background:rgba(246,241,231,.13);transform:scale(1.08)}
.dk-master-stage{position:relative;height:clamp(440px,44vw,640px);overflow:hidden;background:radial-gradient(700px 420px at 50% 0%,rgba(139,108,255,.28),transparent 65%),#0a0c22}
.dk-master-browser:fullscreen .dk-master-stage{flex:1;height:auto}
.dk-master-viewport{position:absolute;left:50%;top:50%;transform-origin:center;background:#fff;border-radius:6px;overflow:hidden;box-shadow:0 34px 80px rgba(0,0,0,.5)}
.dk-master-viewport iframe{width:100%;height:100%;border:0;display:block;pointer-events:none}
.dk-master-stage.interacting iframe{pointer-events:auto}
.dk-master-poster{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .7s}
.dk-master-stage.tablet .dk-master-poster,.dk-master-stage.mobile .dk-master-poster{object-fit:contain;background:#0a0c22}
.dk-master-poster.hidden{opacity:0;pointer-events:none}
.dk-master-interact{position:absolute;z-index:5;left:50%;bottom:20px;transform:translateX(-50%);border:1px solid rgba(246,241,231,.4);background:rgba(10,11,30,.86);backdrop-filter:blur(10px);color:var(--ink);border-radius:999px;padding:14px 26px;font-size:13px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;white-space:nowrap;transition:background .3s,color .3s,transform .3s}
.dk-master-interact:hover,.dk-master-interact.on{background:var(--gold);color:#241203;transform:translateX(-50%) translateY(-3px)}
.dk-master-frame-note{position:absolute;z-index:4;left:50%;bottom:22px;transform:translateX(-50%);background:rgba(10,11,30,.92);border:1px solid var(--line2);color:var(--ink);border-radius:999px;padding:12px 24px;font-size:13px;white-space:nowrap;max-width:92%;overflow:hidden;text-overflow:ellipsis}
.dk-master-frame-note a{text-decoration:underline;color:var(--gold)}
.dk-master-controls{display:flex;align-items:center;gap:20px;flex-wrap:wrap;padding:18px 20px;border-top:1px solid var(--line)}
.dk-master-devices,.dk-device{display:flex;gap:8px}
.dk-master-devices button,.dk-device button{display:inline-flex;align-items:center;gap:8px;padding:11px 19px;border:1px solid var(--line2);border-radius:999px;background:transparent;color:var(--muted);font-size:13px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;line-height:1;transition:all .3s}
.dk-master-devices button:hover,.dk-device button:hover{color:var(--ink);transform:translateY(-2px)}
.dk-master-devices button.on,.dk-device button.on{background:linear-gradient(120deg,var(--teal),#3ec6e0);border-color:transparent;color:#03231d;box-shadow:0 10px 26px rgba(25,227,194,.35)}
.dk-master-size{font-size:13px;color:var(--faint)}
.dk-master-actions{margin-inline-start:auto;display:flex;gap:8px}
.dk-master-actions button,.dk-master-actions a{display:inline-flex;align-items:center;gap:8px;padding:11px 19px;border:1px solid var(--line2);border-radius:999px;background:transparent;color:var(--ink);font-size:13px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;line-height:1;transition:all .3s}
.dk-master-actions button:hover,.dk-master-actions a:hover{background:rgba(246,241,231,.13);transform:translateY(-2px)}
.dk-master-strip{display:flex;align-items:stretch;gap:14px;border-top:1px solid var(--line);padding:20px;background:rgba(10,11,30,.66);border-radius:0 0 33px 33px}
.dk-master-arrow{flex:none;width:52px;border:1px solid var(--line2);border-radius:999px;background:transparent;color:var(--ink);font-size:18px;transition:all .3s}
.dk-master-arrow:hover{background:var(--gold);border-color:var(--gold);color:#241203;transform:scale(1.06)}
.dk-master-thumbs{flex:1;display:grid;grid-template-columns:repeat(6,1fr);gap:13px;min-width:0}
.dk-master-thumb{border:0;background:transparent;padding:0;text-align:start;color:var(--muted)}
.dk-master-thumb-art{display:block;overflow:hidden;aspect-ratio:16/10;border-radius:16px;border:1px solid var(--line);background:#0a0c22;transition:border-color .35s,box-shadow .35s,transform .45s cubic-bezier(.34,1.56,.64,1)}
.dk-master-thumb-art img{width:100%;height:100%;object-fit:cover;filter:saturate(.55) brightness(.72);transition:filter .45s,transform .65s cubic-bezier(.22,1,.36,1)}
.dk-master-thumb:hover .dk-master-thumb-art{transform:translateY(-6px) rotate(-1deg)}
.dk-master-thumb:hover .dk-master-thumb-art img{filter:saturate(1) brightness(1);transform:scale(1.09)}
.dk-master-thumb.on{color:var(--ink)}
.dk-master-thumb.on .dk-master-thumb-art{border-color:var(--gold);box-shadow:0 14px 34px rgba(0,0,0,.45),0 0 0 2px rgba(242,181,68,.4);transform:translateY(-4px)}
.dk-master-thumb.on .dk-master-thumb-art img{filter:none}
.dk-master-thumb-label{display:flex;gap:10px;align-items:baseline;padding-top:12px;font-size:13px;font-weight:700;letter-spacing:.03em;text-transform:uppercase;white-space:nowrap;overflow:hidden}
.dk-master-thumb-label b{color:var(--gold)}
.dk-master-brands{margin-top:70px;display:flex;align-items:center;gap:40px;flex-wrap:wrap;padding:30px 34px;border-radius:26px;background:rgba(16,18,44,.5);border:1px solid var(--line);backdrop-filter:blur(12px)}
.dk-master-brands>p{font-size:12.5px;font-weight:800;letter-spacing:.15em;text-transform:uppercase;color:var(--teal)}
.dk-master-brand-names{display:flex;gap:28px;flex-wrap:wrap;font-size:16px;font-weight:800;letter-spacing:.02em;text-transform:uppercase;color:#e6e8fa}
.dk-master-brand-names span{transition:color .3s,transform .3s}
.dk-master-brand-names span:hover{color:var(--gold);transform:translateY(-3px)}
.dk-master-all{margin-inline-start:auto;display:inline-flex;gap:10px;align-items:center;padding:14px 26px;border:1px solid var(--line2);border-radius:999px;background:transparent;color:var(--ink);font-size:13.5px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;transition:all .3s}
.dk-master-all:hover{background:var(--ink);color:#17102e;transform:translateY(-3px)}

/* ---------- six worlds ---------- */
section.dk-worlds{padding:134px var(--gutter) 138px;overflow:hidden}
.dk-worlds-list{margin-top:90px;display:flex;flex-direction:column;gap:clamp(90px,12vw,170px)}
.dk-world{position:relative;display:grid;grid-template-columns:minmax(0,1.25fr) minmax(300px,.75fr);gap:clamp(36px,6vw,96px);align-items:center}
.dk-world.flip{grid-template-columns:minmax(300px,.75fr) minmax(0,1.25fr)}
.dk-world.flip .dk-world-frame{order:2}
.dk-world.flip .dk-world-copy{order:1}
.dk-world-ghost{position:absolute;top:-.52em;inset-inline-start:-.04em;z-index:0;font-size:clamp(90px,14.5vw,230px);font-weight:800;letter-spacing:-.05em;line-height:1;color:transparent;-webkit-text-stroke:1.5px color-mix(in srgb,var(--hue) 42%,transparent);opacity:.5;pointer-events:none;white-space:nowrap}
.dk-world.flip .dk-world-ghost{inset-inline-start:auto;inset-inline-end:-.04em}
.dk-world-orb{position:absolute;z-index:0;width:clamp(220px,30vw,440px);aspect-ratio:1;border-radius:50%;top:50%;inset-inline-start:32%;transform:translateY(-50%);background:radial-gradient(circle,var(--hue),transparent 66%);opacity:.34;filter:blur(46px);pointer-events:none;animation:dk-halo-breathe 10s ease-in-out infinite alternate}
.dk-world-frame{position:relative;z-index:1;display:block;overflow:hidden;aspect-ratio:16/10.4;background:#0a0c22;
  box-shadow:0 44px 96px rgba(0,0,0,.55),0 0 80px -26px var(--hue);
  transform:perspective(1300px) rotateX(var(--wx,0deg)) rotateY(var(--wy,0deg));transition:transform .55s cubic-bezier(.22,1,.36,1),box-shadow .55s}
.dk-world-frame:hover{box-shadow:0 58px 120px rgba(0,0,0,.62),0 0 110px -18px var(--hue)}
.dk-world-frame img{width:100%;height:100%;object-fit:cover;transform:scale(1.02);transition:transform 1.1s cubic-bezier(.22,1,.36,1),filter .7s}
.dk-world-frame:hover img{transform:scale(1.1) rotate(.6deg);filter:saturate(1.14)}
.dk-world-shine{position:absolute;inset:0;background:radial-gradient(520px circle at var(--gx,50%) var(--gy,50%),rgba(255,255,255,.24),transparent 46%);opacity:0;transition:opacity .45s;pointer-events:none}
.dk-world-frame:hover .dk-world-shine{opacity:1}
.dk-world-live{position:absolute;top:18px;inset-inline-start:18px;display:inline-flex;align-items:center;gap:8px;padding:9px 15px;border-radius:999px;background:rgba(8,9,24,.72);border:1px solid rgba(246,241,231,.3);backdrop-filter:blur(8px);font-size:11.5px;font-weight:800;letter-spacing:.16em;color:var(--ink)}
.dk-world-live i{width:8px;height:8px;border-radius:50%;background:var(--teal);box-shadow:0 0 12px var(--teal);animation:dk-pulse 2s ease-in-out infinite}
.w-arch .dk-world-frame{border-radius:240px 240px 30px 30px}
.w-circle .dk-world-frame{border-radius:50% 50% 34px 34px / 34% 34% 34px 34px;aspect-ratio:16/11}
.w-diagonal .dk-world-frame{border-radius:30px;clip-path:polygon(0 4%,100% 0,100% 96%,0 100%)}
.w-wave .dk-world-frame{border-radius:46% 54% 30px 30px / 14% 16% 30px 30px}
.w-ticket .dk-world-frame{border-radius:28px;-webkit-mask-image:radial-gradient(circle 17px at 0 50%,transparent 16px,#000 17px),radial-gradient(circle 17px at 100% 50%,transparent 16px,#000 17px);-webkit-mask-composite:source-in;mask-image:radial-gradient(circle 17px at 0 50%,transparent 16px,#000 17px),radial-gradient(circle 17px at 100% 50%,transparent 16px,#000 17px);mask-composite:intersect}
.w-blob .dk-world-frame{border-radius:58% 42% 46% 54% / 34% 40% 60% 66%}
.dk-world-copy{position:relative;z-index:1}
.dk-world-index{font-size:15px;font-weight:800;color:var(--hue);letter-spacing:.1em}
.dk-world-index span{color:var(--faint)}
.dk-world-cat{margin-top:16px;display:inline-block;padding:8px 16px;border-radius:999px;border:1px solid color-mix(in srgb,var(--hue) 65%,transparent);background:color-mix(in srgb,var(--hue) 16%,transparent);font-size:12px;font-weight:800;letter-spacing:.15em;text-transform:uppercase;color:var(--ink)}
.dk-world-copy h3{margin-top:24px;font-size:clamp(44px,5.2vw,80px);color:var(--ink)}
.dk-world-tag{margin-top:18px;font-family:var(--font-serif),Georgia,serif;font-style:italic;font-weight:600;font-size:clamp(22px,2.2vw,30px);line-height:1.3;color:color-mix(in srgb,var(--hue) 62%,#ffe9c4)}
.dk-world-blurb{margin-top:16px;color:var(--muted);font-size:16.5px;line-height:1.68;max-width:460px}
.dk-world-open{margin-top:34px;display:inline-flex;align-items:center;gap:14px;font-size:14px;font-weight:800;letter-spacing:.07em;text-transform:uppercase}
.dk-world-open span{border-bottom:2px solid var(--hue);padding-bottom:6px;transition:color .3s}
.dk-world-open:hover span{color:var(--hue)}
.dk-world-open i{font-style:normal;display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:50%;background:var(--hue);color:#fff;box-shadow:0 14px 32px -8px var(--hue);transition:transform .45s cubic-bezier(.34,1.56,.64,1)}
.dk-world-open:hover i{transform:rotate(-32deg) scale(1.14)}
.dk[dir=rtl] .dk-world-open:hover i{transform:rotate(32deg) scale(1.14)}

/* ---------- story ---------- */
section.dk-story{padding:134px var(--gutter) 138px;overflow:hidden}
.dk-story-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:76px;margin-top:86px;align-items:start}
.dk-story-visual{position:sticky;top:110px;overflow:hidden;aspect-ratio:4/3.05;border-radius:36px;background:#0a0c22;border:1px solid var(--line2);box-shadow:0 48px 100px rgba(0,0,0,.55),0 0 90px -34px var(--violet);transform:rotate(-1.4deg)}
.dk-story-visual img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.09) rotate(1deg);transition:opacity .9s cubic-bezier(.22,1,.36,1),transform 1.3s cubic-bezier(.22,1,.36,1)}
.dk-story-visual img.on{opacity:1;transform:scale(1)}
.dk-story-chip{position:absolute;z-index:2;bottom:20px;padding:10px 18px;border-radius:999px;background:rgba(8,9,24,.78);border:1px solid rgba(246,241,231,.32);backdrop-filter:blur(8px);font-size:13px;font-weight:800;letter-spacing:.06em;text-transform:uppercase}
.dk-story-chip-a{inset-inline-start:20px;color:#ffe3ae}
.dk-story-chip-b{inset-inline-start:20px;bottom:68px;color:var(--teal)}
.dk-story-count{position:absolute;z-index:2;top:20px;inset-inline-end:20px;padding:10px 18px;border-radius:999px;background:rgba(8,9,24,.78);border:1px solid rgba(246,241,231,.32);backdrop-filter:blur(8px);font-size:13px;font-weight:800;color:var(--gold)}
.dk-story-chapters{position:relative}
.dk-story-progress{position:absolute;top:0;bottom:0;inset-inline-start:0;width:3px;border-radius:99px;background:rgba(190,200,255,.14)}
.dk-story-progress span{display:block;width:100%;height:100%;border-radius:99px;background:linear-gradient(180deg,var(--teal),var(--gold),var(--coral));transform-origin:top;transform:scaleY(0)}
.dk-chapter{display:grid;grid-template-columns:76px minmax(0,1fr);gap:10px;padding:40px 26px 40px 38px;border-radius:26px;cursor:pointer;transition:background .5s,transform .5s}
.dk[dir=rtl] .dk-chapter{padding:40px 38px 40px 26px}
.dk-chapter.active{background:linear-gradient(130deg,rgba(139,108,255,.17),rgba(25,227,194,.08));box-shadow:inset 0 0 0 1px var(--line)}
.dk-chapter-num{font-size:15px;font-weight:800;color:var(--faint);padding-top:14px;transition:color .4s}
.dk-chapter h3{font-size:clamp(34px,3.6vw,54px);color:#767bb0;transition:color .45s}
.dk-chapter.active h3{color:var(--ink)}
.dk-chapter.active .dk-chapter-num{color:var(--gold)}
.dk-chapter-body{height:224px;opacity:0;overflow:hidden;transform:translateY(12px);transition:opacity .55s,transform .65s cubic-bezier(.22,1,.36,1)}
.dk-chapter.active .dk-chapter-body{opacity:1;transform:none}
.dk-chapter-body p{color:var(--muted);font-size:16px;line-height:1.68;max-width:520px;margin-top:18px}
.dk-chapter-cta{margin-top:28px}

/* ---------- about ---------- */
section.dk-about{padding:152px var(--gutter) 140px;overflow:hidden;text-align:center}
.dk-manifesto-rings{position:absolute;left:50%;top:46%;width:min(92vw,1060px);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;opacity:.5;
  background:repeating-radial-gradient(circle,transparent 0 92px,rgba(190,200,255,.13) 92px 93px);
  -webkit-mask-image:radial-gradient(circle,#000 20%,transparent 72%);mask-image:radial-gradient(circle,#000 20%,transparent 72%)}
.dk-float-card{position:absolute;z-index:2;display:flex;flex-direction:column;gap:3px;padding:18px 22px;border-radius:20px;background:rgba(16,18,44,.66);border:1px solid var(--line2);backdrop-filter:blur(12px);font-weight:800;text-transform:uppercase;letter-spacing:.04em;box-shadow:0 26px 56px rgba(0,0,0,.45);animation:dk-floaty 8s ease-in-out infinite alternate}
.dk-float-card b{color:var(--gold);font-size:13px}
.dk-float-card i{font-style:normal;color:var(--teal);font-size:12px;letter-spacing:.14em}
.dk-float-card u{display:block;height:3px;border-radius:99px;background:linear-gradient(90deg,var(--teal),var(--gold));margin-top:9px;text-decoration:none}
.dk-float-a{top:7%;inset-inline-start:3%;transform:rotate(-4deg)}
.dk-float-b{bottom:8%;inset-inline-end:3%;transform:rotate(3.5deg);animation-delay:-3s}
.dk-manifesto-inner{position:relative;z-index:1;max-width:1120px;margin:0 auto}
.dk-manifesto-inner .dk-eyebrow{justify-content:center}
.dk-manifesto-inner h2{font-size:clamp(46px,6.7vw,98px);margin-top:28px;
  background:linear-gradient(100deg,var(--ink) 40%,#ffd98a 74%,var(--coral));-webkit-background-clip:text;background-clip:text;color:transparent}
.dk-about-body{margin:70px auto 0;font-size:clamp(24px,2.7vw,40px);font-weight:600;letter-spacing:-.025em;line-height:1.34;max-width:1080px}
.dk-about-body span{opacity:.14;transition:opacity .7s}
.dk-manifesto-inner.in .dk-about-body span{opacity:1}
.dk-about-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:104px;text-align:start}
.dk-about-stats>div{padding:36px 32px;border-radius:28px;background:rgba(16,18,44,.58);border:1px solid var(--line);backdrop-filter:blur(12px);transition:transform .45s cubic-bezier(.34,1.56,.64,1),border-color .45s}
.dk-about-stats>div:hover{transform:translateY(-8px) rotate(-.6deg);border-color:rgba(242,181,68,.55)}
.dk-about-stats strong{display:block;font-size:clamp(58px,6vw,92px);font-weight:800;letter-spacing:-.05em;line-height:1}
.dk-about-stats>div:nth-child(1) strong{color:var(--teal)}
.dk-about-stats>div:nth-child(2) strong{color:var(--gold)}
.dk-about-stats>div:nth-child(3) strong{color:var(--rose)}
.dk-about-stats span{display:block;margin-top:18px;font-size:12.5px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);line-height:1.5;max-width:270px}

/* ---------- services ---------- */
.dk-grid4{margin-top:86px;display:grid;grid-template-columns:repeat(2,1fr);gap:18px}
.dk-svc{position:relative;overflow:hidden;padding:48px 44px 52px;border-radius:32px;background:linear-gradient(150deg,rgba(24,26,60,.78),rgba(11,12,34,.82));border:1px solid var(--line);transition:transform .5s cubic-bezier(.34,1.56,.64,1),border-color .5s,box-shadow .5s}
.dk-svc:hover{transform:translateY(-9px);box-shadow:0 40px 84px rgba(0,0,0,.5)}
.dk-svc-1{--svc:var(--violet)}.dk-svc-2{--svc:var(--teal)}.dk-svc-3{--svc:var(--gold)}.dk-svc-4{--svc:var(--rose)}
.dk-svc:hover{border-color:color-mix(in srgb,var(--svc) 62%,transparent)}
.dk-svc-art{position:absolute;top:-70px;inset-inline-end:-70px;width:240px;height:240px;pointer-events:none}
.dk-svc-orb{position:absolute;inset:26%;border-radius:50%;background:radial-gradient(circle at 34% 30%,#fff8,var(--svc) 55%,transparent 78%);opacity:.8;filter:blur(2px);animation:dk-floaty 7s ease-in-out infinite alternate}
.dk-svc-ring{position:absolute;inset:0;border-radius:50%;border:1.5px solid color-mix(in srgb,var(--svc) 55%,transparent);transform:rotate(-18deg) scaleY(.42);transition:transform .8s cubic-bezier(.22,1,.36,1)}
.dk-svc:hover .dk-svc-ring{transform:rotate(24deg) scaleY(.42)}
.dk-svc-num{display:inline-block;font-size:14px;font-weight:800;color:var(--svc);letter-spacing:.14em;padding:9px 16px;border-radius:999px;border:1px solid color-mix(in srgb,var(--svc) 55%,transparent);background:color-mix(in srgb,var(--svc) 13%,transparent)}
.dk-svc h3{position:relative;margin-top:30px;font-size:clamp(38px,4.2vw,60px);color:var(--ink)}
.dk-svc p{position:relative;margin-top:20px;color:var(--muted);font-size:16.5px;line-height:1.68;max-width:480px}

/* ---------- process ---------- */
.dk-process{overflow:hidden}
.dk-process-deep{position:absolute;inset:0;pointer-events:none;opacity:.65;
  background:radial-gradient(760px 480px at 18% 30%,rgba(25,227,194,.16),transparent 64%),radial-gradient(760px 480px at 86% 74%,rgba(255,95,158,.15),transparent 64%)}
.dk-process-grid{position:relative;display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr);gap:clamp(44px,6vw,100px);align-items:start}
.dk-orbit{position:relative;width:min(400px,80vw);aspect-ratio:1;margin-top:64px;margin-inline-start:34px}
.dk-orbit-ring{position:absolute;border-radius:50%;border:1px solid rgba(190,200,255,.24)}
.dk-orbit-ring.r1{inset:0;border-style:dashed;animation:dk-spin 46s linear infinite}
.dk-orbit-ring.r2{inset:15%;border-color:rgba(242,181,68,.4);animation:dk-spin 34s linear infinite reverse}
.dk-orbit-ring.r3{inset:30%;border-color:rgba(25,227,194,.42);animation:dk-spin 24s linear infinite}
@keyframes dk-spin{to{transform:rotate(360deg)}}
.dk-orbit-core{position:absolute;inset:39%;display:flex;align-items:center;justify-content:center;border-radius:50%;font-weight:800;letter-spacing:.14em;font-size:14px;color:#241203;background:radial-gradient(circle at 34% 30%,#ffe9b8,var(--gold) 55%,#c47a22);box-shadow:0 0 64px rgba(242,181,68,.55)}
.dk-orbit-node{position:absolute;width:52px;height:52px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:14px;background:rgba(14,16,40,.9);border:1px solid var(--line2);color:var(--muted);transform:translate(-50%,-50%);transition:all .45s cubic-bezier(.34,1.56,.64,1);z-index:2}
.dk-orbit-node.n1{top:2%;left:50%}.dk-orbit-node.n2{top:50%;left:98%}.dk-orbit-node.n3{top:98%;left:50%}.dk-orbit-node.n4{top:50%;left:2%}
.dk-orbit-node.on{background:var(--teal);border-color:var(--teal);color:#03231d;transform:translate(-50%,-50%) scale(1.24);box-shadow:0 0 36px rgba(25,227,194,.65)}
.dk-orbit-chip{position:absolute;padding:8px 15px;border-radius:999px;background:rgba(14,16,40,.72);border:1px solid var(--line2);backdrop-filter:blur(8px);font-size:12px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;animation:dk-floaty 7s ease-in-out infinite alternate;white-space:nowrap}
.dk-orbit-chip.c1{top:-4%;left:-6%}.dk-orbit-chip.c2{top:6%;right:-10%;animation-delay:-2s}
.dk-orbit-chip.c3{bottom:4%;right:-8%;animation-delay:-4s}.dk-orbit-chip.c4{bottom:-4%;left:-4%;animation-delay:-1s}
.dk-orbit-caption{margin-top:40px;font-size:15px;font-weight:700;color:var(--muted)}
.dk-orbit-caption span{color:var(--gold)}
.dk-steps{display:flex;flex-direction:column;gap:16px}
.dk-steps li{display:grid;grid-template-columns:84px minmax(0,1fr);gap:22px;padding:38px 36px;border-radius:28px;background:rgba(16,18,44,.52);border:1px solid var(--line);cursor:pointer;transition:all .5s cubic-bezier(.22,1,.36,1)}
.dk-steps li:hover{transform:translateX(8px)}
.dk[dir=rtl] .dk-steps li:hover{transform:translateX(-8px)}
.dk-steps li.on{background:linear-gradient(130deg,rgba(25,227,194,.16),rgba(139,108,255,.16));border-color:rgba(25,227,194,.5);box-shadow:0 30px 64px rgba(0,0,0,.42)}
.dk-step-num{font-size:clamp(34px,3vw,48px);font-weight:800;letter-spacing:-.04em;color:transparent;-webkit-text-stroke:1.5px rgba(190,200,255,.5);line-height:1;transition:all .4s}
.dk-steps li.on .dk-step-num{color:var(--gold);-webkit-text-stroke:1.5px var(--gold)}
.dk-steps h3{font-size:clamp(26px,2.4vw,36px);line-height:1.05;color:#8b90c4;transition:color .4s}
.dk-steps li.on h3{color:var(--ink)}
.dk-steps p{margin-top:16px;color:var(--muted);font-size:15.5px;line-height:1.68}
.dk-proc-rail{display:flex;align-items:center;gap:16px;margin-top:30px;font-size:13px;font-weight:800;color:var(--faint)}
.dk-proc-rail span.on{color:var(--gold)}
.dk-proc-rail i{flex:1;height:3px;border-radius:99px;background:rgba(190,200,255,.15);overflow:hidden}
.dk-proc-rail i b{display:block;height:100%;background:linear-gradient(90deg,var(--teal),var(--gold));transform-origin:left;transition:transform .7s cubic-bezier(.22,1,.36,1)}
.dk[dir=rtl] .dk-proc-rail i b{transform-origin:right}

/* ---------- pricing ---------- */
.dk-plans{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:86px;align-items:stretch}
.dk-plan{position:relative;display:flex;flex-direction:column;overflow:hidden;padding:46px 40px;border-radius:34px;background:linear-gradient(165deg,rgba(24,26,60,.8),rgba(11,12,34,.86));border:1px solid var(--line);min-height:560px;transition:transform .55s cubic-bezier(.34,1.56,.64,1),box-shadow .55s,border-color .55s}
.dk-plan::before{content:"";position:absolute;width:300px;height:300px;border-radius:50%;top:-160px;inset-inline-end:-120px;background:radial-gradient(circle,rgba(139,108,255,.5),transparent 66%);filter:blur(30px);pointer-events:none}
.dk-plan:nth-child(2)::before{background:radial-gradient(circle,rgba(242,181,68,.62),transparent 66%)}
.dk-plan:nth-child(3)::before{background:radial-gradient(circle,rgba(25,227,194,.5),transparent 66%)}
.dk-plan:hover{transform:translateY(-12px) rotate(-.5deg);box-shadow:0 46px 92px rgba(0,0,0,.52)}
.dk-plan.pop{border-color:rgba(242,181,68,.65);box-shadow:0 34px 80px rgba(0,0,0,.5),0 0 70px -22px var(--gold);transform:translateY(-16px)}
.dk-plan.pop:hover{transform:translateY(-26px) rotate(-.5deg)}
.dk-plan.chosen{box-shadow:0 0 0 2px var(--teal),0 40px 84px rgba(0,0,0,.5)}
.dk-plan>*{position:relative}
.dk-pop{align-self:flex-start;padding:9px 18px;border-radius:999px;background:linear-gradient(120deg,#ffd98a,#ff8a4d);color:#241203;font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;margin-bottom:30px;box-shadow:0 12px 28px rgba(242,181,68,.4)}
.dk-plan h3{font-size:36px;color:var(--ink)}
.dk-price{margin:42px 0 10px}
.dk-price bdi{font-size:clamp(56px,4.8vw,76px);font-weight:800;letter-spacing:-.05em;line-height:1;color:var(--ink)}
.dk-plan.pop .dk-price bdi{color:var(--gold)}
.dk-price span{font-size:17px;letter-spacing:.04em;color:var(--teal)}
.dk-plan ul{margin-top:34px}
.dk-plan li{display:flex;gap:13px;align-items:baseline;padding:16px 0;border-top:1px solid var(--line);color:var(--muted);font-size:15.5px;line-height:1.55}
.dk-plan li::before{content:"✦";color:var(--gold);font-size:13px;flex:none}
.dk-plan-btn{margin-top:auto;width:100%}

/* ---------- calculator + FAQ ---------- */
.dk-calc{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(320px,.8fr);gap:20px;margin-top:86px;align-items:stretch}
.dk-calc-opts{padding:46px;border-radius:34px;background:linear-gradient(160deg,rgba(24,26,60,.78),rgba(11,12,34,.86));border:1px solid var(--line)}
.dk-calc-opts h3{font-size:13px;font-weight:800;letter-spacing:.15em;color:var(--teal);margin-bottom:22px}
.dk-calc-opts h3:not(:first-child){margin-top:48px}
.dk-calc-row{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.dk-calc-row button{padding:20px 16px;border:1px solid var(--line2);border-radius:22px;background:rgba(246,241,231,.04);color:var(--ink);font-size:15.5px;font-weight:700;line-height:1.3;transition:all .35s cubic-bezier(.34,1.56,.64,1)}
.dk-calc-row button span{display:block;margin-top:6px;font-size:13px;color:var(--muted)}
.dk-calc-row button:hover{transform:translateY(-4px);border-color:rgba(246,241,231,.5)}
.dk-calc-row button.on{background:linear-gradient(130deg,rgba(25,227,194,.24),rgba(139,108,255,.24));border-color:var(--teal);box-shadow:0 16px 36px rgba(0,0,0,.4),inset 0 0 0 1px var(--teal)}
.dk-calc-feats{border-top:1px solid var(--line)}
.dk-calc-feats button{display:flex;align-items:center;justify-content:space-between;gap:24px;width:100%;padding:21px 10px;border:0;border-bottom:1px solid var(--line);background:transparent;color:#d8daf2;font-size:17px;font-weight:600;text-align:start;border-radius:14px;transition:background .3s,color .3s,padding .3s}
.dk-calc-feats button span:last-child{flex:none;font-size:13.5px;font-weight:800;color:var(--gold);border:1px solid rgba(242,181,68,.5);border-radius:999px;padding:8px 16px;transition:all .3s}
.dk-calc-feats button:hover{color:var(--ink);background:rgba(246,241,231,.05)}
.dk-calc-feats button.on{background:linear-gradient(90deg,rgba(242,181,68,.16),transparent);color:var(--ink);padding-inline:20px}
.dk-calc-feats button.on span:last-child{background:var(--gold);border-color:var(--gold);color:#241203}
.dk-calc-result{position:relative;display:flex;flex-direction:column;overflow:hidden;padding:46px;border-radius:34px;color:#241203;
  background:linear-gradient(155deg,#ffe9b8,var(--gold) 42%,#ff8a4d 82%,var(--rose));box-shadow:0 44px 92px rgba(242,181,68,.28)}
.dk-calc-result::after{content:"";position:absolute;width:340px;height:340px;border-radius:50%;right:-140px;bottom:-170px;border:1.5px solid rgba(36,18,3,.3);box-shadow:0 0 0 44px rgba(255,255,255,.1),0 0 0 92px rgba(255,255,255,.06);pointer-events:none}
.dk-calc-result>*{position:relative;z-index:1}
.dk-calc-result .dk-eyebrow{color:#5c3405}
.dk-calc-result .dk-eyebrow-dot{background:#5c3405;box-shadow:none}
.dk-calc-total{margin-top:34px;font-size:clamp(54px,4.6vw,74px);font-weight:800;letter-spacing:-.05em;line-height:1}
.dk-calc-deposit{margin-top:20px;color:#5c3405;font-size:16px}
.dk-calc-deposit bdi{color:#241203;font-weight:800}
.dk-calc-plan{margin-top:10px;color:#5c3405;font-size:16px}
.dk-calc-plan strong{color:#241203;font-weight:800}
.dk-calc-result .dk-btn{width:100%;margin-top:14px}
.dk-calc-result .dk-btn-gold{margin-top:auto;background:#17102e;border-color:#17102e;color:#ffe9b8;box-shadow:0 18px 40px rgba(23,16,46,.4)}
.dk-calc-result .dk-btn-gold:hover{background:#241a4a}
.dk-calc-result .dk-btn-ghost{border-color:rgba(36,18,3,.55);color:#241203;background:rgba(255,255,255,.16)}
.dk-calc-result .dk-btn-ghost:hover{background:rgba(255,255,255,.34)}
.dk-faq{margin-top:160px;counter-reset:faq}
.dk-faq-title{font-size:clamp(42px,5vw,76px);margin:26px 0 60px;padding-bottom:.1em;color:var(--ink)}
.dk-faq-item{position:relative;border:1px solid var(--line);border-radius:26px;padding-inline-start:84px;margin-top:14px;background:rgba(16,18,44,.46);counter-increment:faq;transition:border-color .4s,background .4s}
.dk-faq-item.open{border-color:rgba(242,181,68,.55);background:linear-gradient(120deg,rgba(242,181,68,.1),rgba(139,108,255,.1))}
.dk-faq-item::before{content:counter(faq,decimal-leading-zero);position:absolute;inset-inline-start:28px;top:36px;font-size:15px;font-weight:800;color:var(--gold)}
.dk-faq-item>button{display:flex;align-items:center;justify-content:space-between;gap:30px;width:100%;padding:30px 28px 30px 0;border:0;background:transparent;color:var(--ink);font-size:clamp(20px,2.2vw,31px);font-weight:800;letter-spacing:-.03em;line-height:1.16;text-transform:uppercase;text-align:start}
.dk[dir=rtl] .dk-faq-item>button{padding:30px 0 30px 28px}
.dk-faq-item>button span:last-child{flex:none;display:inline-flex;align-items:center;justify-content:center;width:46px;height:46px;border:1px solid var(--line2);border-radius:50%;font-size:21px;font-weight:400;transition:all .45s cubic-bezier(.34,1.56,.64,1)}
.dk-faq-item>button:hover span:last-child{background:rgba(246,241,231,.13)}
.dk-faq-item.open>button span:last-child{background:var(--gold);border-color:var(--gold);color:#241203;transform:rotate(45deg)}
.dk-faq-item p{color:var(--muted);font-size:16px;line-height:1.72;max-width:800px;padding:0 28px 34px 0}
.dk[dir=rtl] .dk-faq-item p{padding:0 0 34px 28px}

/* ---------- contact ---------- */
section.dk-contact{padding:134px var(--gutter) 138px;overflow:hidden}
.dk-banner{position:relative;display:flex;align-items:flex-end;justify-content:space-between;gap:54px;overflow:hidden;
  padding:clamp(44px,5.4vw,80px);margin-bottom:160px;border-radius:40px;border:1px solid rgba(246,241,231,.24);
  background:linear-gradient(120deg,#2a1a5e,#5b2a86 38%,#a12c5e 68%,#e05a1f);box-shadow:0 54px 110px rgba(0,0,0,.55)}
.dk-banner-arc{position:absolute;width:560px;height:560px;border-radius:50%;right:-190px;top:-300px;border:1.5px solid rgba(255,233,184,.5);box-shadow:0 0 0 54px rgba(255,255,255,.06),0 0 0 112px rgba(255,255,255,.04);animation:dk-spin 60s linear infinite;pointer-events:none}
.dk-banner-arc2{position:absolute;width:380px;height:380px;border-radius:50%;left:-150px;bottom:-240px;border:1.5px dashed rgba(25,227,194,.55);animation:dk-spin 48s linear infinite reverse;pointer-events:none}
.dk-banner-glow{position:absolute;width:420px;height:420px;border-radius:50%;left:36%;top:-220px;background:radial-gradient(circle,rgba(242,181,68,.55),transparent 66%);filter:blur(34px);pointer-events:none}
.dk-banner>div:not([class]){position:relative;z-index:1;flex:1;min-width:0}
.dk-banner h2{font-size:clamp(42px,5.4vw,82px);max-width:880px;color:#fff8ec}
.dk-banner p{margin-top:26px;color:#f3ddff;font-size:17.5px;line-height:1.65;max-width:580px}
.dk-banner .dk-btn{position:relative;z-index:1;flex:none}
.dk-form-wrap{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:96px;align-items:start}
.dk-form-head h2{font-size:clamp(46px,5.6vw,86px);margin-top:28px;color:var(--ink)}
.dk-form{display:grid;grid-template-columns:1fr 1fr;gap:26px 20px;padding:44px;border-radius:34px;background:linear-gradient(160deg,rgba(24,26,60,.78),rgba(11,12,34,.86));border:1px solid var(--line);box-shadow:0 44px 92px rgba(0,0,0,.48)}
.dk-form label{display:flex;flex-direction:column;gap:11px;font-size:12.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--teal)}
.dk-form input,.dk-form select,.dk-form textarea{background:rgba(7,8,18,.62);border:1px solid var(--line2);border-radius:16px;color:var(--ink);padding:17px 19px;font:400 16px/1.4 var(--font-body),system-ui,sans-serif;text-transform:none;letter-spacing:0;width:100%;transition:border-color .3s,box-shadow .3s,background .3s}
.dk-form textarea{resize:vertical;min-height:112px}
.dk-form input::placeholder{color:#767bb0}
.dk-form input:focus,.dk-form select:focus,.dk-form textarea:focus{border-color:var(--gold);outline:none;box-shadow:0 0 0 4px rgba(242,181,68,.18);background:rgba(7,8,18,.85)}
.dk-form select option{background:#14163a;color:var(--ink)}
.dk-full{grid-column:1/-1}
.dk-form-note{font-size:13px;line-height:1.65;color:var(--muted);text-transform:none;letter-spacing:0;font-weight:400}
.dk-form .dk-btn{width:100%;padding:20px 28px}
.dk-form .dk-btn:disabled{opacity:.45;cursor:wait}
.dk-err{grid-column:1/-1;border:1px solid rgba(255,106,77,.65);background:rgba(255,106,77,.13);border-radius:16px;padding:17px 19px;font-size:15px;color:#ffc9b8}
.dk-ok{padding:48px;border-radius:34px;background:linear-gradient(150deg,rgba(25,227,194,.18),rgba(139,108,255,.16));border:1px solid rgba(25,227,194,.5)}
.dk-ok strong{font-size:clamp(30px,3vw,44px);font-weight:800;letter-spacing:-.035em;text-transform:uppercase;line-height:1.08;display:block;color:var(--ink)}
.dk-ok p{color:var(--muted);margin-top:20px;line-height:1.68}
.dk-ok-detail{color:#ffe3ae!important;border-top:1px solid var(--line);padding-top:22px;font-weight:700}
.dk-direct-contact{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}
.dk-wa-float{position:fixed;z-index:100;bottom:26px;inset-inline-end:26px;width:62px;height:62px;border-radius:50%;background:linear-gradient(140deg,#3ee08a,#128c5a);color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 20px 44px rgba(18,140,90,.5);animation:dk-floaty 5s ease-in-out infinite alternate}

/* ---------- footer ---------- */
.dk-footer{position:relative;z-index:1;padding:120px var(--gutter) 0;overflow:hidden;border-top:1px solid var(--line);
  background:radial-gradient(900px 480px at 50% 118%,rgba(139,108,255,.4),transparent 66%),radial-gradient(620px 360px at 88% 0%,rgba(25,227,194,.16),transparent 64%)}
.dk-footer-chrome,.dk-footer-dust{display:none}
.dk-footer-main{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:96px}
.dk-footer-tag{font-family:var(--font-serif),Georgia,serif;font-style:italic;font-weight:600;font-size:clamp(28px,2.8vw,42px);letter-spacing:0;line-height:1.24;text-transform:none;max-width:580px;color:#ffe3ae}
.dk-footer-cols{display:grid;grid-template-columns:repeat(3,1fr);gap:44px}
.dk-footer-cols h3{font-size:12.5px;font-weight:800;letter-spacing:.16em;color:var(--teal);margin-bottom:24px}
.dk-footer-cols a{display:block;padding:8px 0;color:#d8daf2;font-size:16.5px;transition:color .3s,transform .3s}
.dk-footer-cols a:hover{color:var(--gold);transform:translateX(6px)}
.dk[dir=rtl] .dk-footer-cols a:hover{transform:translateX(-6px)}
.dk-footer-word{margin-top:120px;font-family:var(--font-body),system-ui,sans-serif;font-size:12.4vw;font-weight:800;letter-spacing:-.05em;line-height:.9;text-transform:uppercase;white-space:nowrap;text-align:center;user-select:none;
  background:linear-gradient(94deg,rgba(25,227,194,.34),rgba(242,181,68,.5) 38%,rgba(255,95,158,.42) 68%,rgba(139,108,255,.4));-webkit-background-clip:text;background-clip:text;color:transparent}
.dk-footer-bottom{display:flex;align-items:center;justify-content:space-between;gap:30px;flex-wrap:wrap;border-top:1px solid var(--line);padding:26px 0;margin-top:40px}
.dk-rights,.dk-footer-mono{font-size:12px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:var(--muted)}
.dk-footer-mono{color:var(--gold)}

/* ---------- modals ---------- */
.dk-modal{position:fixed;inset:0;z-index:220;background:rgba(5,6,16,.88);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);overflow:auto;padding:3svh 3vw}
.dk-modal-box{background:linear-gradient(165deg,#191b44,#0b0d28);border:1px solid var(--line2);border-radius:30px;width:min(1260px,100%);margin:0 auto;max-height:94svh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 60px 130px rgba(0,0,0,.65);animation:dk-fade .45s cubic-bezier(.22,1,.36,1)}
@keyframes dk-fade{from{opacity:0;transform:translateY(26px) scale(.985)}}
.dk-modal-head{display:flex;align-items:center;gap:24px;flex-wrap:wrap;padding:22px 26px;border-bottom:1px solid var(--line)}
.dk-modal-head strong{display:block;font-size:24px;font-weight:800;letter-spacing:-.03em;text-transform:uppercase;line-height:1.05;color:var(--ink)}
.dk-modal-head>div>span{display:block;margin-top:7px;color:var(--teal);font-size:12.5px;font-weight:700;text-transform:uppercase;letter-spacing:.1em}
.dk-modal-visit{margin-inline-start:auto}
.dk-modal-x{width:48px;height:48px;flex:none;border:1px solid var(--line2);border-radius:50%;background:transparent;color:var(--ink);font-size:16px;transition:all .35s cubic-bezier(.34,1.56,.64,1)}
.dk-modal-x:hover{background:var(--coral);border-color:var(--coral);color:#fff;transform:rotate(90deg)}
.dk-modal-frame{flex:1;min-height:62svh;display:flex;justify-content:center;overflow:auto;background:#070812}
.dk-modal-frame iframe{width:100%;height:100%;min-height:62svh;border:0;background:#fff}
.dk-modal-frame.tablet iframe{width:834px;max-width:100%}
.dk-modal-frame.mobile iframe{width:390px;max-width:100%}
.dk-reel-track{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;padding:24px;overflow:auto}
.dk-reel-frame{border:1px solid var(--line);border-radius:22px;overflow:hidden;background:#0a0c22;padding:0;text-align:start;color:var(--ink);transition:transform .45s cubic-bezier(.34,1.56,.64,1),border-color .45s}
.dk-reel-frame:hover{transform:translateY(-8px) rotate(-1deg);border-color:rgba(242,181,68,.6)}
.dk-reel-frame img{width:100%;aspect-ratio:16/10;object-fit:cover;filter:saturate(.7) brightness(.82);transition:filter .45s,transform .7s cubic-bezier(.22,1,.36,1)}
.dk-reel-frame:hover img{filter:none;transform:scale(1.07)}
.dk-reel-frame span{display:block;padding:16px 18px;font-size:14px;font-weight:800;letter-spacing:.04em;text-transform:uppercase}

/* ---------- tablet ---------- */
@media (max-width:1080px){
  .dk-links{display:none}
  .dk-hero h1{font-size:clamp(48px,10.1vw,92px)}
  .dk-hline-2{margin-inline-start:8vw}
  .dk-canvas-wrap{width:min(84vw,760px);inset-inline-end:-16%}
  .dk-hero-chip.c6{display:none}
  .dk-master-main{grid-template-columns:1fr}
  .dk-master-info{border-inline-end:0;border-bottom:1px solid var(--line)}
  .dk-master-explore{margin-top:48px;padding-top:0}
  .dk-world,.dk-world.flip{grid-template-columns:1fr;gap:44px}
  .dk-world.flip .dk-world-frame{order:1}
  .dk-world.flip .dk-world-copy{order:2}
  .dk-story-grid{grid-template-columns:1fr;gap:54px}
  .dk-story-visual{position:relative;top:auto}
  .dk-grid4{grid-template-columns:1fr}
  .dk-process-grid{grid-template-columns:1fr}
  .dk-orbit{margin-inline:auto}
  .dk-orbit-caption{text-align:center}
  .dk-plans{grid-template-columns:1fr}
  .dk-plan{min-height:0}
  .dk-plan.pop{transform:none}
  .dk-plan-btn{margin-top:48px}
  .dk-calc{grid-template-columns:1fr}
  .dk-calc-result .dk-btn-gold{margin-top:48px}
  .dk-form-wrap{grid-template-columns:1fr;gap:64px}
  .dk-footer-main{grid-template-columns:1fr;gap:64px}
  .dk-master-thumbs{grid-template-columns:repeat(3,1fr)}
  .dk-reel-track{grid-template-columns:repeat(2,1fr)}
  .dk-float-card{display:none}
}
/* ---------- mobile ---------- */
@media (max-width:700px){
  .dk{--gutter:17px}
  .dk-nav{top:10px;left:10px;right:10px;height:58px;padding:0 16px}
  .dk-brand-img{height:24px}
  .dk-talk{display:none}
  .dk-burger{display:inline-flex}
  .dk-lang-btn{padding:10px 15px}
  section.dk-sec{padding:116px var(--gutter) 104px}
  .dk-sec-head h2,.dk-work-head h2,.dk-story-head h2,.dk-worlds-head h2,.dk-manifesto-inner h2{font-size:clamp(38px,11vw,52px)}
  .dk-hero{min-height:100svh}
  .dk-canvas-wrap{top:-2%;inset-inline-end:-34%;width:118vw;height:64svh;opacity:.92}
  .dk-hero-halo{width:110vw;inset-inline-end:-30%}
  .dk-hero-chip{font-size:11px;padding:8px 13px}
  .dk-hero-chip.c1{top:15%;inset-inline-end:52%}
  .dk-hero-chip.c2{top:11%;inset-inline-end:6%}
  .dk-hero-chip.c3{top:31%;inset-inline-end:3%}
  .dk-hero-chip.c1,.dk-hero-chip.c3,.dk-hero-chip.c4,.dk-hero-chip.c5{display:none}
  .dk-chapter-body{height:auto;opacity:1;transform:none}
  .dk-chapter h3{color:var(--ink)}
  .dk-hero-inner{padding:104px var(--gutter) 24px}
  .dk-hero h1{font-size:clamp(39px,11.6vw,54px)}
  .dk-hline{white-space:normal}
  .dk-hline-2{margin-inline-start:2vw;gap:.12em;flex-wrap:wrap}
  .dk-hero-pill{width:1.3em}
  .dk-hero-line3{margin-top:16px;font-size:20px}
  .dk-hero-bottom{display:block;margin-top:26px}
  .dk-hero-scroll{display:none}
  .dk-hero-sub{font-size:15px;max-width:330px}
  .dk-hero-actions{margin-top:20px;gap:10px}
  .dk-hero-actions .dk-btn{padding:14px 22px;font-size:12.5px}
  .dk-hero-meta{font-size:11px;flex-direction:row;justify-content:flex-end;margin-top:18px}
  .dk-hero-meta span:first-child{display:none}
  .dk-hero-proof{gap:9px;padding:14px var(--gutter) 4px}
  .dk-hero-proof li{flex-direction:column;align-items:flex-start;gap:7px;padding:15px 14px;border-radius:16px}
  .dk-hero-proof b{font-size:21px}
  .dk-hero-proof li:nth-child(2) b{font-size:13px;padding-top:4px}
  .dk-hero-proof span{font-size:9.5px}
  .dk-marquee{height:66px}
  .dk-marquee-item{gap:30px;padding-inline-end:30px}
  section.dk-work,section.dk-worlds,section.dk-story,section.dk-contact{padding:116px var(--gutter) 104px}
  .dk-master-card{margin-top:52px;border-radius:26px}
  .dk-master-main{border-radius:25px}
  .dk-master-info{padding:34px 26px}
  .dk-master-stage{height:470px}
  .dk-master-controls{gap:12px;padding:15px}
  .dk-master-devices button span{display:none}
  .dk-master-devices button{padding:11px 15px}
  .dk-master-size{display:none}
  .dk-master-actions button span,.dk-master-actions a span:first-child{display:none}
  .dk-master-actions button,.dk-master-actions a{padding:11px 15px}
  .dk-master-strip{padding:13px;gap:10px;border-radius:0 0 25px 25px}
  .dk-master-arrow{width:42px}
  .dk-master-thumbs{grid-template-columns:repeat(3,1fr);gap:9px}
  .dk-master-thumb-label{font-size:10.5px;gap:6px}
  .dk-master-brands{gap:22px;margin-top:48px;padding:24px}
  .dk-master-all{margin-inline-start:0}
  .dk-worlds-list{gap:96px;margin-top:70px}
  .dk-world-ghost{font-size:clamp(72px,21vw,120px)}
  .dk-story-grid{margin-top:56px}
  .dk-chapter{grid-template-columns:48px minmax(0,1fr);padding:30px 18px 30px 22px}
  .dk[dir=rtl] .dk-chapter{padding:30px 22px 30px 18px}
  section.dk-about{padding:126px var(--gutter) 114px}
  .dk-about-body{margin-top:48px}
  .dk-about-stats{grid-template-columns:1fr;margin-top:68px}
  .dk-grid4{margin-top:56px}
  .dk-svc{padding:38px 28px 42px}
  .dk-steps li{grid-template-columns:56px minmax(0,1fr);padding:30px 24px}
  .dk-plans{margin-top:56px}
  .dk-plan{padding:36px 28px}
  .dk-calc{margin-top:56px}
  .dk-calc-opts,.dk-calc-result{padding:32px 26px}
  .dk-calc-row{grid-template-columns:1fr}
  .dk-calc-row button{display:flex;justify-content:space-between;align-items:center;padding:18px 20px}
  .dk-calc-row button span{margin-top:0}
  .dk-faq{margin-top:104px}
  .dk-faq-item{padding-inline-start:56px;border-radius:20px}
  .dk-faq-item::before{inset-inline-start:20px;top:31px}
  .dk-banner{flex-direction:column;align-items:flex-start;gap:32px;margin-bottom:104px;border-radius:30px;padding:38px 28px}
  .dk-form{grid-template-columns:1fr;padding:30px 24px}
  .dk-footer{padding-top:88px}
  .dk-footer-cols{grid-template-columns:repeat(2,1fr);gap:36px 24px}
  .dk-footer-word{margin-top:80px;font-size:15vw}
  .dk-modal{padding:12px}
  .dk-modal-head{gap:14px;padding:18px}
  .dk-modal-visit{margin-inline-start:0}
  .dk-reel-track{grid-template-columns:1fr;padding:16px}
  .dk-aurora{filter:blur(52px)}
}
/* ---------- Arabic / RTL ---------- */
.dk[dir=rtl]{font-family:var(--font-arabic-body),system-ui,sans-serif}
.dk[dir=rtl] h1,.dk[dir=rtl] h2,.dk[dir=rtl] h3{font-family:var(--font-arabic-body),system-ui,sans-serif;font-weight:700;letter-spacing:0;text-transform:none;line-height:1.26}
.dk[dir=rtl] .dk-eyebrow,.dk[dir=rtl] .dk-btn,.dk[dir=rtl] .dk-links a,.dk[dir=rtl] .dk-talk,
.dk[dir=rtl] .dk-burger,.dk[dir=rtl] .dk-hero-line3,.dk[dir=rtl] .dk-hero-scroll,
.dk[dir=rtl] .dk-hero-meta,.dk[dir=rtl] .dk-master-cat,.dk[dir=rtl] .dk-master-services>p,
.dk[dir=rtl] .dk-master-explore,.dk[dir=rtl] .dk-master-thumb-label,.dk[dir=rtl] .dk-master-brands>p,
.dk[dir=rtl] .dk-master-all,.dk[dir=rtl] .dk-footer-cols h3,.dk[dir=rtl] .dk-world-cat,
.dk[dir=rtl] .dk-world-open,.dk[dir=rtl] .dk-faq-item>button,.dk[dir=rtl] .dk-calc-opts h3,
.dk[dir=rtl] .dk-form label,.dk[dir=rtl] .dk-pop,.dk[dir=rtl] .dk-story-chip,
.dk[dir=rtl] .dk-hero-label,.dk[dir=rtl] .dk-master-tag,.dk[dir=rtl] .dk-world-tag,
.dk[dir=rtl] .dk-footer-tag{letter-spacing:0;text-transform:none;font-family:var(--font-arabic-body),system-ui,sans-serif;font-style:normal}
.dk[dir=rtl] .dk-hero h1{font-size:clamp(50px,8.6vw,128px);line-height:1.2}
.dk[dir=rtl] .dk-hero-sub{font-size:16.5px;line-height:1.8;max-width:530px}
.dk[dir=rtl] .dk-sec-head h2,.dk[dir=rtl] .dk-work-head h2,.dk[dir=rtl] .dk-story-head h2,
.dk[dir=rtl] .dk-worlds-head h2,.dk[dir=rtl] .dk-manifesto-inner h2{font-size:clamp(40px,5.9vw,88px);line-height:1.3}
.dk[dir=rtl] .dk-about-body{letter-spacing:0;line-height:1.65}
.dk[dir=rtl] .dk-master-title,.dk[dir=rtl] .dk-world-copy h3{line-height:1.2}
.dk[dir=rtl] .dk-svc h3,.dk[dir=rtl] .dk-chapter h3{line-height:1.32}
.dk[dir=rtl] .dk-footer-word{font-family:var(--font-body),system-ui,sans-serif;letter-spacing:-.05em}
.dk[dir=rtl] .dk-marquee-item{font-family:var(--font-body),system-ui,sans-serif}
.dk[dir=rtl] .dk-hero-scroll{writing-mode:vertical-rl}
@media (max-width:700px){
  .dk[dir=rtl] .dk-hero h1{font-size:clamp(41px,12vw,58px)}
  .dk[dir=rtl] .dk-hero-sub{font-size:14.5px}
}
/* ---------- reduced motion ---------- */
@media (prefers-reduced-motion:reduce){
  .dk .reveal{opacity:1;transform:none;filter:none;transition:none}
  .dk-marquee-track,.dk-aurora,.dk-grain,.dk-hero-chip,.dk-float-card,.dk-orbit-chip,
  .dk-orbit-ring,.dk-banner-arc,.dk-banner-arc2,.dk-hero-halo,.dk-world-orb,
  .dk-svc-orb,.dk-eyebrow-dot,.dk-world-live i,.dk-hero-scroll,.dk-wa-float,
  .dk-master-live-dot.loading,.dk-pre-glow{animation:none}
  .dk-about-body span{opacity:1;transition:none}
  .dk-halo,.dk-cursor-ring{display:none}
  .dk *{transition-duration:.01ms!important}
}

/* ============================================================
   VOYC-TECHNIQUES TRANSLATION LAYER (2026-12-23, local only)
   Techniques studied live on voyc.ai, rebuilt originally in
   Atlas identity: midnight navy field, electric cyan + warm
   gold washes shifting per chapter, mono dot labels, pill CTAs,
   hairline editorial sections, per-letter headline reveals,
   diagram/node process chapter, giant footer wordmark.
   No reference branding, copy, fonts, assets or code.
   ============================================================ */
body:has(.dk){background:#050b1e}
.dk{
  --bg:#050b1e;--bg2:#07142a;--panel:rgba(10,24,48,.62);--panel2:rgba(13,32,62,.72);
  --line:rgba(160,205,240,.16);--line2:rgba(160,205,240,.32);
  --ink:#f4f7fb;--muted:#a9bdd6;--faint:#7d93b5;
  --teal:#18d8f2;--cyan:#18d8f2;--gold:#d9a441;--coral:#d9a441;--violet:#18d8f2;--rose:#d9a441;
  background:
    radial-gradient(1100px 640px at 85% -5%,rgba(24,216,242,.14),transparent 62%),
    radial-gradient(900px 560px at -10% 24%,rgba(217,164,65,.10),transparent 60%),
    radial-gradient(1000px 700px at 105% 58%,rgba(24,216,242,.08),transparent 62%),
    radial-gradient(900px 620px at 8% 88%,rgba(217,164,65,.09),transparent 60%),
    linear-gradient(180deg,#050b1e 0%,#061228 34%,#050e22 62%,#040a1a 100%);
}
.dk ::selection{background:var(--gold);color:#160f02}
.dk :focus-visible{outline-color:var(--cyan)}
.dk-aurora.a1{background:radial-gradient(circle,rgba(24,216,242,.42),transparent 65%)}
.dk-aurora.a2{background:radial-gradient(circle,rgba(217,164,65,.34),transparent 65%)}
.dk-aurora.a3{background:radial-gradient(circle,rgba(24,216,242,.26),transparent 65%)}
.dk-aurora.a4{background:radial-gradient(circle,rgba(217,164,65,.30),transparent 65%)}
.dk-lattice{opacity:.07}
.dk-grain{opacity:.035}
.dk-thread span{background:linear-gradient(90deg,var(--cyan),var(--gold))}
.dk-halo{background:radial-gradient(circle,rgba(217,164,65,.14),rgba(24,216,242,.06) 45%,transparent 68%)}
/* mono dot labels + pill CTAs */
.dk-eyebrow{font-family:var(--font-mono),monospace;font-size:11.5px;font-weight:500;letter-spacing:.18em;color:var(--cyan);
  padding:9px 16px;border:1px solid var(--line2);border-radius:999px;background:rgba(6,18,38,.55);backdrop-filter:blur(8px)}
.dk-eyebrow-dot{background:var(--gold);box-shadow:0 0 12px var(--gold)}
.dk-btn{min-height:48px;background:rgba(8,22,44,.5)}
.dk-btn-gold{background:linear-gradient(120deg,#f0c46c,var(--gold) 58%,#b97e25);color:#160f02;box-shadow:0 12px 34px rgba(217,164,65,.30)}
.dk-btn-gold:hover{box-shadow:0 20px 46px rgba(217,164,65,.42);border-color:transparent}
.dk-btn-ghost:hover{border-color:rgba(24,216,242,.55);background:rgba(24,216,242,.08)}
/* editorial section heads: composition over giant type */
section.dk-sec,section.dk-work,section.dk-worlds,section.dk-story,section.dk-contact{border-top:1px solid var(--line)}
.dk-sec-head h2,.dk-work-head h2,.dk-story-head h2,.dk-worlds-head h2,.dk-manifesto-inner h2{
  font-size:clamp(38px,5.2vw,74px);line-height:1.04;letter-spacing:-.03em;text-transform:none;
  background:none;-webkit-background-clip:initial;background-clip:initial;color:var(--ink);max-width:980px}
.dk[dir=rtl] .dk-sec-head h2,.dk[dir=rtl] .dk-work-head h2,.dk[dir=rtl] .dk-story-head h2,
.dk[dir=rtl] .dk-worlds-head h2,.dk[dir=rtl] .dk-manifesto-inner h2{font-size:clamp(36px,4.8vw,68px);line-height:1.32}
/* chapter fields shift cyan/gold like reference gradient chapters */
.dk-work{background:radial-gradient(900px 560px at 88% 0%,rgba(24,216,242,.10),transparent 62%)}
.dk-worlds{background:radial-gradient(900px 600px at 0% 12%,rgba(217,164,65,.09),transparent 62%)}
.dk-story{background:radial-gradient(900px 560px at 100% 30%,rgba(24,216,242,.08),transparent 62%)}
.dk-about{background:radial-gradient(820px 520px at 12% 0%,rgba(217,164,65,.10),transparent 62%)}
.dk-services{background:radial-gradient(900px 560px at 90% 8%,rgba(24,216,242,.09),transparent 62%)}
.dk-process{background:radial-gradient(900px 620px at 8% 40%,rgba(217,164,65,.08),transparent 62%)}
.dk-pricing{background:radial-gradient(900px 560px at 92% 0%,rgba(24,216,242,.10),transparent 62%)}
.dk-contact{background:radial-gradient(980px 620px at 50% 110%,rgba(217,164,65,.14),rgba(24,216,242,.06) 55%,transparent 72%)}
/* nav: transparent over field, navy glass when stuck, 44px targets */
.dk-nav-stuck{background:rgba(5,13,30,.78);box-shadow:0 18px 44px rgba(0,0,0,.42)}
.dk-links a{min-height:44px;display:inline-flex;align-items:center;font-family:var(--font-mono),monospace;font-size:12px;letter-spacing:.14em}
.dk-lang-btn,.dk-talk,.dk-burger{min-height:44px}
.dk-talk{background:linear-gradient(120deg,#f0c46c,var(--gold),#b97e25);color:#160f02;box-shadow:0 10px 28px rgba(217,164,65,.28)}
.dk-lang-menu{background:rgba(7,18,38,.96)}
.dk-lang-menu button:hover,.dk-lang-menu button.on{background:rgba(217,164,65,.14)}
.dk-mmenu{background:radial-gradient(700px 520px at 80% 0%,rgba(24,216,242,.22),transparent 65%),radial-gradient(600px 460px at 0% 90%,rgba(217,164,65,.20),transparent 65%),rgba(4,10,24,.97)}
.dk-brand-img{filter:brightness(0) invert(1) drop-shadow(0 0 10px rgba(217,164,65,.45))}
/* hero letter reveals */
.dk-hero h1{font-size:clamp(50px,7.4vw,114px)}
.dk[dir=rtl] .dk-hero-chip.c2{inset-inline-end:15%}
.dk[dir=rtl] .dk-hero h1{font-size:clamp(48px,7vw,108px)}
.dk-hline{overflow:hidden;padding-bottom:.09em;margin-bottom:-.09em}
.dk-letter{display:inline-block;will-change:transform,opacity}
.dk-word{display:inline-block;white-space:nowrap}
.dk-hero .dk-hline-2{background:none;-webkit-background-clip:initial;background-clip:initial;color:var(--gold);text-shadow:0 18px 54px rgba(0,0,0,.72)}
.dk-hero-inner{z-index:3}
.dk-chapter{background:linear-gradient(160deg,rgba(13,32,62,.62),rgba(7,18,38,.72));border:1px solid var(--line);border-radius:18px}
.dk-hero-proof li{background:rgba(7,18,38,.55);border-radius:16px}
.dk-hero-proof li:hover{border-color:rgba(217,164,65,.55)}
.dk-hero-proof b{color:var(--gold)}
.dk-hero-proof li:nth-child(2) b{color:var(--cyan)}
.dk-hero-proof li:nth-child(3) b{color:var(--gold)}
.dk-marquee{background:linear-gradient(90deg,rgba(24,216,242,.08),rgba(217,164,65,.08),rgba(24,216,242,.08))}
.dk-marquee-item{-webkit-text-stroke:1.5px rgba(244,247,251,.66)}
.dk-marquee-item i{color:var(--gold)}
.dk-preloader{background:radial-gradient(700px 500px at 50% 42%,#0a1e3e,#050b1e 70%)}
.dk-pre-glow{background:radial-gradient(circle,rgba(217,164,65,.38),transparent 65%)}
.dk-pre-ellipse{border-color:rgba(24,216,242,.4)}
.dk-pre-ellipse.e2{border-color:rgba(217,164,65,.45)}
.dk-pre-ellipse.e3{border-color:rgba(24,216,242,.3)}
.dk-pre-ellipse.e4{border-color:rgba(217,164,65,.3)}
/* cards/panels: navy glass, hairline, diagram feel */
.dk-svc,.dk-plan,.dk-calc-opts,.dk-calc-result,.dk-faq-item,.dk-form,.dk-world-copy,.dk-master-card{
  background:linear-gradient(160deg,rgba(13,32,62,.66),rgba(7,18,38,.72));border:1px solid var(--line);border-radius:18px}
.dk-svc:hover,.dk-plan:hover{border-color:rgba(24,216,242,.45)}
.dk-svc-num,.dk-step-num,.dk-chapter-num{font-family:var(--font-mono),monospace;color:var(--cyan)}
.dk-orbit-core{color:var(--gold)}
.dk-orbit-node.on{background:var(--gold);color:#160f02;border-color:var(--gold)}
.dk-proc-rail span.on{color:var(--gold)}
.dk-story-progress span{background:linear-gradient(180deg,var(--cyan),var(--gold))}
.dk-chapter.active h3{color:var(--ink)}
.dk-master-thumb-art,.dk-world-art{background:linear-gradient(150deg,rgba(24,216,242,.14),rgba(217,164,65,.10))}
.dk-banner{background:radial-gradient(720px 420px at 88% 0%,rgba(24,216,242,.28),transparent 62%),radial-gradient(640px 420px at 0% 110%,rgba(217,164,65,.30),transparent 62%),linear-gradient(120deg,#071a36,#0a2a52 52%,#07142a);border-color:rgba(160,205,240,.28)}
.dk-banner-arc{border-color:rgba(217,164,65,.45)}
.dk-master-explore i{background:linear-gradient(130deg,#f0c46c,var(--gold));color:#160f02}
.dk-footer{background:linear-gradient(180deg,transparent,rgba(3,8,20,.92))}
.dk-footer-word{color:transparent;-webkit-text-stroke:1.5px rgba(160,205,240,.34)}
.dk-footer-cols a{min-height:44px;display:inline-flex;align-items:center}
.dk-master-devices button,.dk-master-arrow,.dk-master-expand{min-height:44px;min-width:44px}
@media (max-width:1020px){
  .dk-hero-inner{padding-top:96px}
  .dk-sec-head h2,.dk-work-head h2,.dk-story-head h2,.dk-worlds-head h2{font-size:clamp(34px,9vw,52px)}
}
@media (max-width:700px){
  .dk-hero h1{font-size:clamp(42px,12vw,58px)}
  .dk[dir=rtl] .dk-hero h1{font-size:clamp(40px,12vw,56px)}
  .dk-hero-inner{padding-top:88px}
  .dk-eyebrow{font-size:10.5px;letter-spacing:.14em}
}
@media (prefers-reduced-motion:reduce){
  .dk-letter{transform:none!important;opacity:1!important}
}
`;
