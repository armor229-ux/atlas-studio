// Atlas Studio — complete redesign visual system.
// Light lavender-grey canvas, near-black ink, violet-to-peach gradients,
// huge tight grotesque headlines with italic serif accents, pill buttons
// and eyebrow chips, rounded scene cards, grain/dot texture, slow easing.
// Original Atlas content throughout; no reference branding or imagery.

export const CSS = `
.dk{--canvas:#f2f0f7;--ink:#111114;--muted:#5d5a68;--violet:#6d5df6;--violet2:#7c6bd9;--peach:#f6c7a8;--orange:#e86a2c;--lilac:#e7e0f8;--cream:#fdf6ee;--line:rgba(17,17,20,.13);--card:#fff;background:var(--canvas);color:var(--ink);font-family:var(--font-body),Archivo,system-ui,sans-serif;font-weight:500;min-height:100vh;overflow-x:clip;margin-top:-56px}
.dk *{box-sizing:border-box}
.dk a{color:inherit;text-decoration:none}
.dk button{font-family:inherit;cursor:pointer;color:inherit}
.dk img{display:block;max-width:100%}
.dk h1,.dk h2,.dk h3{font-family:var(--font-body),Archivo,sans-serif;font-weight:700;letter-spacing:-.035em;line-height:1.02;color:var(--ink);margin:0;text-wrap:balance}
.dk h2{font-size:clamp(38px,4.6vw,64px)}
.dk h3{letter-spacing:-.02em}
.dk p{margin:0}
.dk em{font-family:var(--font-serif),Georgia,serif;font-style:italic;font-weight:400;letter-spacing:-.01em}
.dk[dir=rtl]{font-family:var(--font-arabic-body),"Noto Sans Arabic",sans-serif}
.dk[dir=rtl] h1,.dk[dir=rtl] h2,.dk[dir=rtl] h3{font-family:var(--font-arabic-body),"Noto Sans Arabic",sans-serif;font-weight:800;letter-spacing:0;line-height:1.25}
.dk[dir=rtl] em{font-family:var(--font-arabic),Amiri,serif;font-style:normal;font-weight:700}
.dk section{scroll-margin-top:84px}
.reveal{opacity:0;transform:translateY(30px);transition:opacity .9s cubic-bezier(.22,1,.36,1),transform .9s cubic-bezier(.22,1,.36,1)}
.reveal.in{opacity:1;transform:none}
.dk-eyebrow{display:inline-flex;align-items:center;gap:9px;border:1px solid var(--line);border-radius:999px;padding:7px 15px 7px 12px;font-family:var(--font-mono),monospace;font-size:11px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--ink);background:rgba(255,255,255,.45)}
.dk[dir=rtl] .dk-eyebrow{font-family:var(--font-arabic-body),sans-serif;letter-spacing:0;font-size:13px;font-weight:700;padding:7px 12px 7px 15px}
.dk-eyebrow-dot{width:7px;height:7px;border-radius:50%;background:var(--orange);flex:none}
.dk .dk-btn{color:#fff;display:inline-flex;align-items:center;justify-content:center;gap:10px;border:1px solid var(--ink);border-radius:999px;background:var(--ink);color:#fff;padding:15px 30px;font-size:15px;font-weight:600;letter-spacing:-.01em;transition:background .25s,transform .25s,box-shadow .25s}
.dk-btn:hover{background:#2c2c31;transform:translateY(-2px);box-shadow:0 14px 30px rgba(17,17,20,.18)}
.dk .dk-btn-ghost{background:transparent;color:var(--ink)}
.dk-btn-ghost:hover{background:rgba(17,17,20,.06);box-shadow:none}
.dk-sec-sub{color:var(--muted);font-size:18px;line-height:1.55;max-width:620px;margin-top:18px}
.dk-sec-head{max-width:860px}
.dk-sec-head h2{margin-top:26px}
/* ---------- header ---------- */
.dk-nav{position:fixed;top:0;left:0;right:0;z-index:80;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:22px 5vw;transition:transform .45s cubic-bezier(.22,1,.36,1),background .35s,padding .35s}
.dk-nav-stuck{background:rgba(242,240,247,.78);backdrop-filter:blur(14px);padding-top:14px;padding-bottom:14px}
.dk-nav-hidden{transform:translateY(-110%)}
.dk-brand{display:flex;align-items:center;flex:none}
.dk-brand-img{height:38px;width:auto;filter:brightness(0)}
.dk-nav-right{display:flex;align-items:center;gap:30px}
.dk-links{display:flex;gap:32px;font-size:14.5px;font-weight:550}
.dk-links a{padding:6px 0;position:relative}
.dk-links a::after{content:"";position:absolute;left:0;right:100%;bottom:0;height:1.5px;background:var(--ink);transition:right .3s cubic-bezier(.22,1,.36,1)}
.dk-links a:hover::after{right:0}
.dk-lang-drop{position:relative}
.dk-lang-btn{display:inline-flex;align-items:center;gap:6px;border:1px solid rgba(17,17,20,.35);border-radius:999px;background:transparent;padding:9px 16px;font-size:13px;font-weight:650;transition:background .2s}
.dk-lang-btn:hover{background:rgba(17,17,20,.06)}
.dk-lang-chev{font-size:9px}
.dk-lang-menu{position:absolute;top:calc(100% + 10px);inset-inline-end:0;min-width:172px;margin:0;padding:6px;list-style:none;background:#fff;border:1px solid var(--line);border-radius:18px;box-shadow:0 24px 50px rgba(40,30,90,.16);z-index:90}
.dk-lang-menu button{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;border:0;background:transparent;padding:11px 13px;border-radius:12px;font-size:14px;font-weight:600;text-align:start}
.dk-lang-menu button:hover{background:var(--canvas)}
.dk-lang-menu button.on{color:var(--violet)}
.dk a.dk-talk{color:#fff;display:inline-flex;align-items:center;gap:9px;background:var(--ink);color:#fff;border-radius:999px;padding:12px 22px;font-size:14.5px;font-weight:600;transition:background .25s,transform .25s;white-space:nowrap}
.dk-talk:hover{background:#2c2c31;transform:translateY(-1px)}
.dk-burger{display:none;border:1px solid rgba(17,17,20,.3);background:rgba(255,255,255,.6);border-radius:999px;width:44px;height:44px;font-size:17px}
.dk-mmenu{position:fixed;inset:0;z-index:75;background:linear-gradient(160deg,var(--canvas),var(--lilac) 55%,var(--peach));display:flex;flex-direction:column;justify-content:center;gap:6px;padding:96px 8vw 40px}
.dk-mmenu a{font-size:clamp(34px,9vw,48px);font-weight:700;letter-spacing:-.03em;padding:8px 0;border-bottom:1px solid var(--line)}
/* ---------- hero ---------- */
.dk-hero{position:relative;min-height:100svh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;overflow:hidden;padding:150px 5vw 0;background:radial-gradient(900px 560px at 50% -10%,#fff 0%,transparent 60%),linear-gradient(180deg,#f4f1fa 0%,var(--canvas) 55%,#efe9f8 100%)}
.dk-hero::after{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(17,17,20,.14) 1px,transparent 1.4px);background-size:26px 26px;opacity:.16;pointer-events:none}
.vy-form{position:absolute;bottom:64px;width:min(34vw,460px);height:auto;z-index:0;pointer-events:none}
.vy-form-left{left:-7vw}
.vy-form-right{right:-7vw;transform:scaleX(-1)}
.vy-orbit{position:absolute;left:50%;top:47%;border:1px solid rgba(255,255,255,.95);border-radius:50%;pointer-events:none;z-index:0}
.vy-orbit-1{width:min(1180px,120vw);height:340px;transform:translate(-50%,-50%) rotate(-7deg)}
.vy-orbit-2{width:min(900px,96vw);height:250px;transform:translate(-50%,-50%) rotate(-7deg);border-color:rgba(124,107,217,.28)}
.dk-hero-inner{position:relative;z-index:2;max-width:980px;display:flex;flex-direction:column;align-items:center}
.dk-hero h1{font-size:clamp(46px,6.4vw,88px);line-height:1.0;margin-top:30px}
.dk[dir=rtl] .dk-hero h1{font-size:clamp(42px,5.4vw,76px);line-height:1.3}
.dk-hero h1 em{font-size:.96em}
.dk-hero-sub{margin-top:26px;font-size:18.5px;line-height:1.55;color:var(--muted);max-width:660px;font-weight:500}
.dk-hero-actions{margin-top:38px}
.dk-marquee{position:relative;z-index:2;width:100vw;margin-top:auto;transform:translateY(34%);border-top:1px solid var(--line);padding:26px 0 8px;overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.dk-marquee-track{display:flex;width:max-content;animation:vyMarquee 36s linear infinite}
.dk-marquee-set{display:flex;align-items:center}
.dk-marquee-item{display:inline-flex;align-items:center;gap:44px;padding-inline-end:44px;font-size:clamp(24px,2.6vw,36px);font-weight:700;letter-spacing:-.03em;color:rgba(17,17,20,.42);white-space:nowrap}
.dk-marquee-item i{font-style:normal;color:var(--orange);font-size:.6em}
@keyframes vyMarquee{to{transform:translateX(-50%)}}
.dk[dir=rtl] .dk-marquee-track{animation-direction:reverse}
/* ---------- story: sticky visual + expanding step rail ---------- */
.dk-story{background:#fff;border-radius:36px 36px 0 0;padding:130px 5vw 150px;position:relative;z-index:3}
.dk-story-inner{max-width:1400px;margin:0 auto}
.dk-story-head h2{margin-top:26px;max-width:820px}
.dk-story-grid{display:grid;grid-template-columns:1.25fr .75fr;gap:6vw;margin-top:76px;align-items:start}
.dk-story-visual{position:sticky;top:110px;border-radius:26px;overflow:hidden;aspect-ratio:4/3.1;background:linear-gradient(145deg,#ded4f7,#f6c7a8);box-shadow:0 40px 80px rgba(64,48,140,.16)}
.dk-story-visual img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.045);transition:opacity .9s cubic-bezier(.22,1,.36,1),transform 1.2s cubic-bezier(.22,1,.36,1)}
.dk-story-visual img.on{opacity:1;transform:scale(1)}
.dk-story-chip{position:absolute;z-index:2;background:rgba(255,255,255,.92);backdrop-filter:blur(8px);border-radius:999px;padding:9px 16px;font-size:13px;font-weight:650;box-shadow:0 12px 30px rgba(17,17,20,.14)}
.dk-story-chip-a{top:20px;inset-inline-start:20px}
.dk-story-chip-b{bottom:20px;inset-inline-end:20px;color:var(--violet)}
.dk-story-count{position:absolute;z-index:2;bottom:20px;inset-inline-start:20px;background:var(--ink);color:#fff;border-radius:999px;padding:8px 15px;font-family:var(--font-mono),monospace;font-size:12px;letter-spacing:.12em}
.dk-story-chapters{position:relative;padding-inline-start:38px}
.dk-story-chapters::before{content:"";position:absolute;inset-inline-start:7px;top:14px;bottom:14px;width:1.5px;background:linear-gradient(180deg,var(--violet),var(--peach))}
.dk-chapter{position:relative;padding:30px 0;border-bottom:1px solid var(--line);cursor:pointer;opacity:.42;transition:opacity .5s}
.dk-chapter::before{content:"";position:absolute;inset-inline-start:-38px;top:42px;width:15px;height:15px;border-radius:50%;background:#fff;border:2px solid rgba(17,17,20,.3);transition:background .4s,border-color .4s,transform .4s}
.dk-chapter.active{opacity:1}
.dk-chapter.active::before{background:var(--orange);border-color:var(--orange);transform:scale(1.25)}
.dk-chapter-num{font-family:var(--font-mono),monospace;font-size:12px;letter-spacing:.18em;color:var(--violet)}
.dk-chapter h3{font-size:clamp(27px,2.5vw,36px);margin-top:8px}
.dk-chapter-body{max-height:0;opacity:0;overflow:hidden;transition:max-height .65s cubic-bezier(.22,1,.36,1),opacity .5s}
.dk-chapter.active .dk-chapter-body{max-height:280px;opacity:1}
.dk-chapter-body p{color:var(--muted);font-size:16.5px;line-height:1.6;margin-top:14px;max-width:460px}
.dk-chapter-cta{margin-top:22px;padding:12px 24px;font-size:14px}
/* ---------- showcase: peach scene + giant white card ---------- */
.dk-work{position:relative;z-index:4;margin-top:-36px;border-radius:36px 36px 0 0;padding:120px 5vw 110px;background:linear-gradient(180deg,#f8d9bd 0%,#fbeadd 42%,var(--cream) 100%)}
.dk-work-head{text-align:center;max-width:860px;margin:0 auto}
.dk-work-head h2{margin-top:26px}
.dk-work-head .dk-sec-sub{margin-inline:auto}
.dk-master-card{max-width:1400px;margin:70px auto 0;background:#fff;border-radius:30px;padding:clamp(26px,4vw,60px);box-shadow:0 50px 110px rgba(150,90,40,.18)}
.dk-master-main{display:grid;grid-template-columns:.72fr 1.55fr;gap:clamp(34px,4.5vw,72px);align-items:center}
.dk-master-info{animation:vyFade .65s cubic-bezier(.22,1,.36,1)}
@keyframes vyFade{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
.dk-master-counter{display:flex;align-items:center;gap:16px;font-family:var(--font-mono),monospace;font-size:13px;letter-spacing:.16em;color:var(--muted)}
.dk-master-counter span{color:var(--ink);font-weight:600}
.dk-master-counter i{flex:1;height:1.5px;background:var(--line);position:relative;overflow:hidden;border-radius:2px}
.dk-master-counter i b{position:absolute;inset:0 auto 0 0;background:var(--orange);transition:width .6s cubic-bezier(.22,1,.36,1)}
.dk[dir=rtl] .dk-master-counter i b{inset:0 0 0 auto}
.dk-master-cat{display:inline-flex;align-items:center;gap:9px;margin-top:34px;border:1px solid var(--line);border-radius:999px;padding:7px 15px 7px 12px;font-family:var(--font-mono),monospace;font-size:11px;letter-spacing:.15em;text-transform:uppercase}
.dk[dir=rtl] .dk-master-cat{font-family:var(--font-arabic-body),sans-serif;letter-spacing:0;font-size:13px;font-weight:700}
.dk-master-cat span{width:7px;height:7px;border-radius:50%;background:var(--violet)}
.dk-master-title{font-size:clamp(42px,4.4vw,66px);margin-top:22px}
.dk-master-tag{font-family:var(--font-serif),Georgia,serif;font-style:italic;font-size:clamp(21px,2vw,27px);color:var(--violet);margin-top:14px}
.dk[dir=rtl] .dk-master-tag{font-family:var(--font-arabic),Amiri,serif;font-style:normal}
.dk-master-blurb{color:var(--muted);font-size:16.5px;line-height:1.62;margin-top:16px;max-width:420px}
.dk-master-services{margin-top:28px}
.dk-master-services>p{font-family:var(--font-mono),monospace;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.dk[dir=rtl] .dk-master-services>p{font-family:var(--font-arabic-body),sans-serif;letter-spacing:0;font-size:13px;font-weight:700}
.dk-master-services ul{list-style:none;margin:14px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:9px}
.dk-master-services li{border:1px solid var(--line);background:var(--canvas);border-radius:999px;padding:8px 15px;font-size:13.5px;font-weight:600}
.dk a.dk-master-explore{color:#fff;display:inline-flex;align-items:center;gap:12px;margin-top:36px;background:var(--ink);color:#fff;border-radius:999px;padding:15px 28px;font-size:15px;font-weight:600;transition:background .25s,transform .25s}
.dk-master-explore:hover{background:#2c2c31;transform:translateY(-2px)}
.dk-master-browser{background:#f7f5fb;border:1px solid var(--line);border-radius:22px;overflow:hidden;box-shadow:0 34px 70px rgba(64,48,140,.16)}
.dk-master-browser:fullscreen{background:#111;display:flex;flex-direction:column}
.dk-master-bar{display:flex;align-items:center;gap:16px;padding:13px 18px;background:#fff;border-bottom:1px solid var(--line)}
.dk-master-dots{display:flex;gap:7px}
.dk-master-dots i{width:11px;height:11px;border-radius:50%}
.dk-master-dots i:nth-child(1){background:#ff5f57}.dk-master-dots i:nth-child(2){background:#febc2e}.dk-master-dots i:nth-child(3){background:#28c840}
.dk-master-url{flex:1;display:flex;align-items:center;justify-content:center;gap:9px;background:var(--canvas);border-radius:999px;padding:8px 16px;font-family:var(--font-mono),monospace;font-size:12.5px;color:var(--muted)}
.dk-master-live-dot{width:8px;height:8px;border-radius:50%;background:#c9c4d8}
.dk-master-live-dot.live{background:#28c840;box-shadow:0 0 0 4px rgba(40,200,64,.16)}
.dk-master-live-dot.loading{background:var(--orange)}
.dk-master-expand{border:1px solid var(--line);background:#fff;border-radius:999px;width:36px;height:36px;font-size:15px}
.dk-master-stage{position:relative;height:clamp(380px,44vw,600px);overflow:hidden;background:linear-gradient(150deg,#e9e2fa,#fbe3cf)}
.dk-master-browser:fullscreen .dk-master-stage{flex:1;height:auto}
.dk-master-viewport{position:absolute;left:50%;top:50%;transform-origin:center;background:#fff;box-shadow:0 20px 50px rgba(17,17,20,.16)}
.dk-master-viewport iframe{width:100%;height:100%;border:0;display:block}
.dk-master-poster{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .7s}
.dk-master-poster.hidden{opacity:0;pointer-events:none}
.dk-master-frame-note{position:absolute;z-index:3;left:50%;bottom:20px;transform:translateX(-50%);background:rgba(17,17,20,.88);color:#fff;border-radius:999px;padding:10px 20px;font-size:13.5px;white-space:nowrap;max-width:92%;overflow:hidden;text-overflow:ellipsis}
.dk-master-frame-note a{text-decoration:underline}
.dk-master-controls{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:15px 18px;background:#fff;border-top:1px solid var(--line)}
.dk-master-devices{display:flex;background:var(--canvas);border-radius:999px;padding:4px}
.dk-master-devices button{display:inline-flex;align-items:center;gap:7px;border:0;background:transparent;border-radius:999px;padding:9px 16px;font-size:13.5px;font-weight:600;color:var(--muted);transition:background .25s,color .25s}
.dk-master-devices button.on{background:var(--ink);color:#fff}
.dk-master-size{font-family:var(--font-mono),monospace;font-size:12px;color:var(--muted);letter-spacing:.08em}
.dk-master-actions{display:flex;gap:10px}
.dk-master-actions button,.dk-master-actions a{display:inline-flex;align-items:center;gap:8px;border:1px solid rgba(17,17,20,.3);background:transparent;border-radius:999px;padding:10px 18px;font-size:13.5px;font-weight:650;transition:background .2s}
.dk-master-actions button:hover,.dk-master-actions a:hover{background:var(--canvas)}
.dk-master-strip{display:flex;align-items:center;gap:18px;margin-top:44px}
.dk-master-arrow{flex:none;width:52px;height:52px;border-radius:50%;border:1px solid rgba(17,17,20,.3);background:#fff;font-size:19px;transition:background .2s,color .2s}
.dk-master-arrow:hover{background:var(--ink);color:#fff}
.dk-master-thumbs{flex:1;display:grid;grid-template-columns:repeat(6,1fr);gap:16px}
.dk-master-thumb{border:0;background:transparent;padding:0;text-align:start;opacity:.55;transition:opacity .35s,transform .35s}
.dk-master-thumb:hover{opacity:.85;transform:translateY(-3px)}
.dk-master-thumb.on{opacity:1}
.dk-master-thumb-art{display:block;border-radius:16px;overflow:hidden;aspect-ratio:16/10.5;border:2px solid transparent;transition:border-color .3s}
.dk-master-thumb.on .dk-master-thumb-art{border-color:var(--violet)}
.dk-master-thumb-art img{width:100%;height:100%;object-fit:cover}
.dk-master-thumb-label{display:flex;gap:9px;align-items:baseline;margin-top:11px;font-size:14.5px;font-weight:650;letter-spacing:-.01em}
.dk-master-thumb-label b{font-family:var(--font-mono),monospace;font-size:11px;color:var(--orange);letter-spacing:.1em}
.dk-master-brands{max-width:1400px;margin:64px auto 0;display:flex;align-items:center;justify-content:space-between;gap:34px;flex-wrap:wrap}
.dk-master-brands>p{font-family:var(--font-mono),monospace;font-size:11.5px;letter-spacing:.15em;text-transform:uppercase;color:#8a6a52}
.dk[dir=rtl] .dk-master-brands>p{font-family:var(--font-arabic-body),sans-serif;letter-spacing:0;font-size:13.5px;font-weight:700}
.dk-master-brand-names{display:flex;gap:38px;flex-wrap:wrap;font-size:19px;font-weight:700;letter-spacing:-.02em;color:rgba(17,17,20,.4)}
.dk-master-all{display:inline-flex;align-items:center;gap:10px;border:1px solid rgba(17,17,20,.35);border-radius:999px;background:transparent;padding:13px 24px;font-size:14.5px;font-weight:650;transition:background .2s,color .2s}
.dk-master-all:hover{background:var(--ink);color:#fff}
/* ---------- manifesto ---------- */
.dk-manifesto{position:relative;overflow:hidden;text-align:center;padding:160px 5vw;background:linear-gradient(180deg,#e9e1fb,#ded2f8)}
.dk-manifesto::before{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(109,93,246,.35) 1.2px,transparent 1.7px);background-size:28px 28px;opacity:.35}
.dk-manifesto-rings{position:absolute;left:50%;top:50%;width:980px;height:980px;transform:translate(-50%,-50%);border-radius:50%;border:1px solid rgba(255,255,255,.75);box-shadow:0 0 0 130px rgba(255,255,255,.14),0 0 0 270px rgba(255,255,255,.1),0 0 0 420px rgba(255,255,255,.07);pointer-events:none}
.dk-manifesto-inner{position:relative;z-index:2;max-width:980px;margin:0 auto;display:flex;flex-direction:column;align-items:center}
.dk-manifesto h2{font-size:clamp(42px,5.4vw,74px);margin-top:30px}
.dk-manifesto-text{margin-top:38px;font-size:clamp(21px,2.5vw,31px);line-height:1.42;font-weight:600;letter-spacing:-.02em;max-width:900px}
.dk-manifesto-text span{opacity:.18;transition:opacity .8s ease}
.dk-manifesto .reveal.in .dk-manifesto-text span{opacity:1}
.dk-about-stats{display:flex;gap:16px;flex-wrap:wrap;justify-content:center;margin-top:56px}
.dk-about-stats>div{background:rgba(255,255,255,.72);border:1px solid rgba(255,255,255,.9);border-radius:22px;padding:24px 34px;min-width:190px}
.dk-about-stats strong{display:block;font-size:44px;font-weight:750;letter-spacing:-.04em}
.dk-about-stats span{display:block;margin-top:6px;color:var(--muted);font-size:14px;line-height:1.45}
/* ---------- differentiators ---------- */
.dk-sec{padding:140px 5vw}
.dk-services{background:#fff}
.dk-services .dk-sec-head,.dk-pricing .dk-sec-head{max-width:1400px;margin:0 auto}
.dk-grid4{max-width:1400px;margin:72px auto 0;display:grid;grid-template-columns:repeat(4,1fr);gap:22px}
.dk-svc{border:1px solid var(--line);border-radius:22px;background:#fff;padding:22px 26px 34px;min-height:520px;display:flex;flex-direction:column;transition:transform .45s cubic-bezier(.22,1,.36,1),box-shadow .45s}
.dk-svc:hover{transform:translateY(-8px);box-shadow:0 34px 64px rgba(64,48,140,.14)}
.dk-svc-art{position:relative;height:238px;border-radius:16px;overflow:hidden;margin-bottom:30px;background-image:radial-gradient(rgba(255,255,255,.55) 1.4px,transparent 1.9px);background-size:18px 18px,100% 100%}
.dk-svc-1 .dk-svc-art{background-color:#7c6bd9;background-image:radial-gradient(rgba(255,255,255,.5) 1.4px,transparent 1.9px),linear-gradient(150deg,#6d5df6,#a58fe8)}
.dk-svc-2 .dk-svc-art{background-color:#f2b183;background-image:radial-gradient(rgba(255,255,255,.55) 1.4px,transparent 1.9px),linear-gradient(150deg,#f6c7a8,#e86a2c)}
.dk-svc-3 .dk-svc-art{background-color:#232329;background-image:radial-gradient(rgba(255,255,255,.32) 1.4px,transparent 1.9px),linear-gradient(150deg,#2c2c34,#111114)}
.dk-svc-4 .dk-svc-art{background-color:#ded2f8;background-image:radial-gradient(rgba(109,93,246,.35) 1.4px,transparent 1.9px),linear-gradient(150deg,#e7e0f8,#f6c7a8)}
.dk-svc-orb{position:absolute;width:150px;height:150px;border-radius:50%;background:rgba(255,255,255,.34);left:50%;top:46%;transform:translate(-50%,-50%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.65)}
.dk-svc-ring{position:absolute;width:230px;height:92px;border:1.5px solid rgba(255,255,255,.8);border-radius:50%;left:50%;top:52%;transform:translate(-50%,-50%) rotate(-14deg)}
.dk-svc-num{font-family:var(--font-mono),monospace;font-size:12px;letter-spacing:.16em;color:var(--orange)}
.dk-svc h3{font-size:29px;margin-top:12px}
.dk-svc p{color:var(--muted);font-size:15.5px;line-height:1.62;margin-top:14px}
/* ---------- orbital process ---------- */
.dk-process{background:linear-gradient(160deg,#ece6fb 0%,#e2d8f9 48%,#f7ddc8 115%);position:relative;overflow:hidden}
.dk-process::before{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(17,17,20,.16) 1px,transparent 1.4px);background-size:26px 26px;opacity:.18}
.dk-process-grid{position:relative;max-width:1400px;margin:0 auto;display:grid;grid-template-columns:1.05fr .95fr;gap:6vw;align-items:start}
.dk-process-left{position:sticky;top:104px}
.dk-orbit{position:relative;width:min(520px,100%);aspect-ratio:1;margin:56px auto 0}
.dk-orbit-ring{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);border:1px solid rgba(109,93,246,.4);border-radius:50%}
.dk-orbit-ring.r1{width:46%;height:46%}.dk-orbit-ring.r2{width:72%;height:72%}.dk-orbit-ring.r3{width:98%;height:98%}
.dk-orbit-core{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:128px;height:128px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;letter-spacing:.14em;font-size:16px;box-shadow:0 24px 50px rgba(64,48,140,.2)}
.dk-orbit-node{position:absolute;width:56px;height:56px;border-radius:50%;background:#fff;border:1px solid var(--line);display:flex;align-items:center;justify-content:center;font-family:var(--font-mono),monospace;font-size:14px;transition:background .4s,color .4s,transform .4s;z-index:2}
.dk-orbit-node.on{background:var(--ink);color:#fff;transform:scale(1.16)}
.dk-orbit-node.n1{left:50%;top:1%;transform:translateX(-50%)}.dk-orbit-node.n1.on{transform:translateX(-50%) scale(1.16)}
.dk-orbit-node.n2{right:1%;top:50%;transform:translateY(-50%)}.dk-orbit-node.n2.on{transform:translateY(-50%) scale(1.16)}
.dk-orbit-node.n3{left:50%;bottom:1%;transform:translateX(-50%)}.dk-orbit-node.n3.on{transform:translateX(-50%) scale(1.16)}
.dk-orbit-node.n4{left:1%;top:50%;transform:translateY(-50%)}.dk-orbit-node.n4.on{transform:translateY(-50%) scale(1.16)}
.dk-orbit-chip{position:absolute;background:rgba(255,255,255,.9);border:1px solid rgba(255,255,255,1);border-radius:999px;padding:8px 15px;font-size:13px;font-weight:650;box-shadow:0 14px 30px rgba(64,48,140,.14);white-space:nowrap}
.dk-orbit-chip.c1{left:6%;top:16%}.dk-orbit-chip.c2{right:2%;top:22%}.dk-orbit-chip.c3{right:8%;bottom:14%}.dk-orbit-chip.c4{left:2%;bottom:20%}
.dk-orbit-caption{text-align:center;margin-top:34px;font-size:16px;font-weight:650}
.dk-orbit-caption span{font-family:var(--font-mono),monospace;color:var(--violet);font-size:13px;letter-spacing:.12em}
.dk-steps{list-style:none;margin:0;padding:0}
.dk-steps li{display:flex;gap:26px;padding:52px 34px;border-radius:24px;background:rgba(255,255,255,.42);border:1px solid transparent;margin-bottom:18px;opacity:.5;cursor:pointer;transition:opacity .5s,background .5s,border-color .5s,transform .5s}
.dk-steps li.on{opacity:1;background:#fff;border-color:rgba(255,255,255,1);box-shadow:0 30px 60px rgba(64,48,140,.13);transform:translateX(6px)}
.dk[dir=rtl] .dk-steps li.on{transform:translateX(-6px)}
.dk-step-num{font-family:var(--font-mono),monospace;font-size:13px;color:var(--orange);letter-spacing:.14em;padding-top:8px}
.dk-steps h3{font-size:clamp(26px,2.4vw,34px)}
.dk-steps p{color:var(--muted);font-size:16px;line-height:1.62;margin-top:12px;max-width:480px}
/* ---------- pricing ---------- */
.dk-pricing{background:#fff}
.dk-plans{max-width:1240px;margin:72px auto 0;display:grid;grid-template-columns:repeat(3,1fr);gap:22px;align-items:stretch}
.dk-plan{position:relative;border:1px solid var(--line);border-radius:24px;background:#fff;padding:42px 38px;display:flex;flex-direction:column;transition:transform .45s cubic-bezier(.22,1,.36,1),box-shadow .45s}
.dk-plan:hover{transform:translateY(-8px);box-shadow:0 34px 64px rgba(64,48,140,.13)}
.dk-plan.pop{background:var(--ink);color:#fff;border-color:var(--ink)}
.dk-plan.pop h3,.dk-plan.pop .dk-price{color:#fff}
.dk-pop{position:absolute;top:-15px;inset-inline-start:34px;background:var(--orange);color:#fff;border-radius:999px;padding:7px 16px;font-size:12.5px;font-weight:700;letter-spacing:.04em}
.dk-plan h3{font-size:24px}
.dk-price{font-size:clamp(46px,4vw,60px);font-weight:750;letter-spacing:-.045em;margin-top:22px}
.dk-price span{font-size:17px;font-weight:600;color:var(--muted);letter-spacing:0}
.dk-plan.pop .dk-price span{color:rgba(255,255,255,.6)}
.dk-plan ul{list-style:none;margin:30px 0 38px;padding:0;display:grid;gap:15px;font-size:15.5px}
.dk-plan li{display:flex;gap:12px;align-items:baseline}
.dk-plan li::before{content:"✓";color:var(--violet);font-weight:800}
.dk-plan.pop li::before{color:var(--peach)}
.dk-plan-btn{margin-top:auto;width:100%}
.dk-plan.pop .dk-plan-btn{background:#fff;color:var(--ink);border-color:#fff}
.dk-plan.pop .dk-plan-btn:hover{background:var(--peach)}
/* ---------- calculator + FAQ ---------- */
.dk-faqcalc{background:linear-gradient(180deg,#f7f4fc,var(--canvas))}
.dk-faqcalc .dk-sec-head{text-align:center;margin:0 auto}
.dk-faqcalc .dk-sec-sub{margin-inline:auto}
.dk-calc{max-width:1180px;margin:70px auto 0;background:#fff;border:1px solid var(--line);border-radius:28px;padding:clamp(28px,4vw,54px);display:grid;grid-template-columns:1.35fr .85fr;gap:clamp(34px,4vw,64px);box-shadow:0 40px 84px rgba(64,48,140,.1)}
.dk-calc-opts h3{font-size:19px;margin-bottom:16px}
.dk-calc-opts h3:not(:first-child){margin-top:38px}
.dk-calc-row{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.dk-calc-row button,.dk-calc-feats button{border:1px solid var(--line);background:#fff;border-radius:18px;padding:18px;font-size:15px;font-weight:650;text-align:start;transition:border-color .25s,background .25s,transform .25s}
.dk-calc-row button span{display:block;margin-top:7px;color:var(--muted);font-size:13.5px;font-weight:600}
.dk-calc-row button:hover,.dk-calc-feats button:hover{transform:translateY(-2px);border-color:rgba(109,93,246,.55)}
.dk-calc-row button.on,.dk-calc-feats button.on{background:#efeafd;border-color:var(--violet);color:var(--ink)}
.dk-calc-feats{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.dk-calc-feats button{display:flex;justify-content:space-between;gap:14px;align-items:center}
.dk-calc-feats button span:last-child{color:var(--violet);font-family:var(--font-mono),monospace;font-size:12.5px;white-space:nowrap}
.dk-calc-result{border-radius:24px;padding:38px;background:linear-gradient(155deg,#6d5df6,#9a7bd8 52%,#f2b183);color:#fff;display:flex;flex-direction:column;align-items:flex-start}
.dk-calc-result .dk-eyebrow{background:rgba(255,255,255,.16);border-color:rgba(255,255,255,.4);color:#fff}
.dk-calc-result .dk-eyebrow-dot{background:#fff}
.dk-calc-total{font-size:clamp(44px,4vw,60px);font-weight:750;letter-spacing:-.045em;margin-top:26px;line-height:1}
.dk-calc-deposit{margin-top:14px;font-size:16.5px;color:rgba(255,255,255,.88)}
.dk-calc-plan{margin-top:8px;font-size:15.5px;color:rgba(255,255,255,.88)}
.dk-calc-result .dk-btn{margin-top:32px;background:#fff;color:var(--ink);border-color:#fff;width:100%}
.dk-calc-result .dk-btn:hover{background:var(--ink);color:#fff}
.dk-calc-result .dk-btn-ghost{background:transparent;color:#fff;border-color:rgba(255,255,255,.65);margin-top:12px}
.dk-calc-result .dk-btn-ghost:hover{background:rgba(255,255,255,.14)}
.dk-faq{max-width:820px;margin:130px auto 0;text-align:center}
.dk-faq-title{font-size:clamp(36px,4.2vw,56px);margin-top:26px}
.dk-faq-item{background:#fff;border:1px solid var(--line);border-radius:20px;margin-top:14px;text-align:start;overflow:hidden;transition:box-shadow .35s}
.dk-faq-item.open{box-shadow:0 24px 48px rgba(64,48,140,.1)}
.dk-faq-item>button{width:100%;display:flex;align-items:center;justify-content:space-between;gap:22px;border:0;background:transparent;padding:26px 30px;font-size:18px;font-weight:650;letter-spacing:-.015em;text-align:start}
.dk-faq-item>button span:last-child{flex:none;width:38px;height:38px;border:1px solid rgba(17,17,20,.3);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:400;transition:background .25s,color .25s}
.dk-faq-item.open>button span:last-child{background:var(--ink);color:#fff}
.dk-faq-item p{padding:0 30px 28px;color:var(--muted);font-size:16px;line-height:1.65;max-width:680px;animation:vyFade .45s ease}
/* ---------- final CTA + contact ---------- */
.dk-contact{padding:150px 5vw;background:linear-gradient(135deg,#f6c7a8 0%,#f3d9e8 45%,#cdbcf3 100%);position:relative;overflow:hidden}
.dk-contact::before{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.65) 1.2px,transparent 1.7px);background-size:28px 28px;opacity:.4}
.dk-banner,.dk-form-wrap{position:relative;z-index:2;max-width:1400px;margin:0 auto}
.dk-banner{display:grid;grid-template-columns:1.35fr .65fr;gap:5vw;align-items:end}
.dk-banner h2{font-size:clamp(48px,6vw,84px);max-width:900px}
.dk-banner p{margin-top:24px;font-size:18.5px;line-height:1.55;color:rgba(17,17,20,.68);max-width:560px}
.dk-banner .dk-btn{justify-self:end;padding:18px 34px;font-size:16px}
.dk-banner-arc,.dk-banner-arc2,.dk-banner-glow{display:none}
.dk-form-wrap{margin-top:90px;background:#fff;border-radius:30px;padding:clamp(30px,4.5vw,64px);display:grid;grid-template-columns:.8fr 1.2fr;gap:5vw;box-shadow:0 50px 100px rgba(90,50,120,.18)}
.dk-form-head h2{font-size:clamp(36px,3.8vw,54px);margin-top:24px}
.dk-form{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.dk-form label{display:flex;flex-direction:column;gap:9px;font-size:14px;font-weight:650}
.dk-form input,.dk-form select,.dk-form textarea{border:1px solid var(--line);border-radius:16px;background:#fbfafc;padding:16px 18px;font:inherit;font-size:15.5px;font-weight:500;color:var(--ink);outline:none;transition:border-color .2s,box-shadow .2s;width:100%}
.dk-form textarea{resize:vertical}
.dk-form input:focus,.dk-form select:focus,.dk-form textarea:focus{border-color:var(--violet);box-shadow:0 0 0 4px rgba(109,93,246,.14)}
.dk-full{grid-column:1/-1}
.dk-form-note{color:var(--muted);font-size:13.5px;line-height:1.55}
.dk-err{grid-column:1/-1;color:#b3261e;font-size:14.5px}
.dk-ok{background:#efeafd;border-radius:22px;padding:38px}
.dk-ok strong{font-size:26px;letter-spacing:-.02em}
.dk-ok p{color:var(--muted);margin-top:12px;line-height:1.6}
.dk-direct-contact{display:flex;gap:12px;flex-wrap:wrap;margin-top:24px}
.dk-wa-float{position:fixed;z-index:70;bottom:26px;inset-inline-end:26px;width:60px;height:60px;border-radius:50%;background:#25d366;color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 18px 38px rgba(17,17,20,.24)}
/* ---------- footer ---------- */
.dk-footer{position:relative;overflow:hidden;background:#1e1e21;color:#fff;padding:110px 5vw 42px}
.dk-footer::before,.dk-footer::after{content:"";position:absolute;bottom:-190px;width:520px;height:520px;border-radius:50%;background-image:radial-gradient(rgba(255,255,255,.34) 2.2px,transparent 2.8px);background-size:16px 16px;opacity:.16;mask-image:radial-gradient(closest-side,#000,transparent)}
.dk-footer::before{left:-170px}.dk-footer::after{right:-170px}
.dk-footer-main{position:relative;z-index:2;max-width:1400px;margin:0 auto;display:grid;grid-template-columns:1.25fr .95fr;gap:7vw}
.dk-footer-word{font-size:clamp(64px,9.5vw,148px);font-weight:800;letter-spacing:-.05em;line-height:.92}
.dk-footer-tag{margin-top:28px;color:rgba(255,255,255,.58);font-size:16.5px;line-height:1.6;max-width:420px}
.dk-footer-cols{display:grid;grid-template-columns:repeat(3,1fr);gap:36px}
.dk-footer-cols h3{color:rgba(255,255,255,.45);font-family:var(--font-mono),monospace;font-size:11.5px;font-weight:500;letter-spacing:.17em;text-transform:uppercase;margin-bottom:22px}
.dk[dir=rtl] .dk-footer-cols h3{font-family:var(--font-arabic-body),sans-serif;letter-spacing:0;font-size:14px;font-weight:700}
.dk-footer-cols a{display:block;padding:7px 0;font-size:16px;font-weight:550;color:rgba(255,255,255,.88);transition:color .2s,transform .2s}
.dk-footer-cols a:hover{color:var(--peach);transform:translateX(3px)}
.dk[dir=rtl] .dk-footer-cols a:hover{transform:translateX(-3px)}
.dk-footer-bottom{position:relative;z-index:2;max-width:1400px;margin:96px auto 0;padding-top:28px;border-top:1px solid rgba(255,255,255,.14);display:flex;justify-content:space-between;gap:24px;flex-wrap:wrap;color:rgba(255,255,255,.48);font-size:13.5px}
.dk-footer-mono{font-family:var(--font-mono),monospace;font-size:11.5px;letter-spacing:.15em}
/* ---------- modal / reel ---------- */
.dk-modal{position:fixed;inset:0;z-index:120;background:rgba(24,20,44,.62);backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;padding:26px}
.dk-modal-box{background:#fff;border-radius:26px;width:min(1240px,100%);max-height:94svh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 50px 120px rgba(0,0,0,.35);animation:vyFade .45s cubic-bezier(.22,1,.36,1)}
.dk-modal-head{display:flex;align-items:center;gap:20px;flex-wrap:wrap;padding:20px 26px;border-bottom:1px solid var(--line)}
.dk-modal-head strong{display:block;font-size:21px;letter-spacing:-.02em}
.dk-modal-head span{color:var(--muted);font-size:13.5px}
.dk-device{display:flex;background:var(--canvas);border-radius:999px;padding:4px;margin-inline-start:auto}
.dk-device button{border:0;background:transparent;border-radius:999px;padding:9px 17px;font-size:13.5px;font-weight:650;color:var(--muted)}
.dk-device button.on{background:var(--ink);color:#fff}
.dk-modal-visit{padding:11px 22px;font-size:14px}
.dk-modal-x{width:42px;height:42px;border-radius:50%;border:1px solid var(--line);background:#fff;font-size:16px}
.dk-modal-frame{height:min(72svh,760px);background:var(--canvas);display:flex;justify-content:center}
.dk-modal-frame iframe{width:100%;height:100%;border:0;background:#fff}
.dk-modal-frame.tablet iframe{width:834px;max-width:100%}
.dk-modal-frame.mobile iframe{width:390px;max-width:100%}
.dk-reel-box{width:min(1380px,100%)}
.dk-reel-track{display:flex;gap:20px;overflow-x:auto;padding:30px;scroll-snap-type:x mandatory}
.dk-reel-frame{flex:0 0 min(520px,82vw);border:0;background:transparent;padding:0;text-align:start;scroll-snap-align:start}
.dk-reel-frame img{width:100%;aspect-ratio:16/10.5;object-fit:cover;border-radius:20px}
.dk-reel-frame span{display:block;margin-top:14px;font-size:19px;font-weight:700;letter-spacing:-.02em}
/* ---------- trailing cursor ---------- */
.dk-cursor{position:fixed;left:0;top:0;z-index:200;pointer-events:none;opacity:0;transition:opacity .3s}
.dk-cursor.on{opacity:1}
.dk-cursor-glow{display:none}
.dk-cursor-ring{position:absolute;left:0;top:0;width:14px;height:14px;border-radius:50%;background:var(--violet);transform:translate(-50%,-50%);transition:width .3s cubic-bezier(.22,1,.36,1),height .3s cubic-bezier(.22,1,.36,1),background .3s,border-color .3s;border:1.5px solid transparent}
.dk-cursor-dot{position:absolute;left:0;top:0;width:4px;height:4px;border-radius:50%;background:#fff;transform:translate(-50%,-50%);opacity:0;transition:opacity .25s}
.dk-cursor.is-hover .dk-cursor-ring{width:44px;height:44px;background:rgba(109,93,246,.12);border-color:var(--violet)}
.dk-cursor.is-card .dk-cursor-ring{width:58px;height:58px}
.dk-cursor.is-hover .dk-cursor-dot{opacity:1;background:var(--violet)}
.dk-cursor.is-down .dk-cursor-ring{width:30px;height:30px}
.dk-cursor.is-text{opacity:0}
@media(hover:none),(pointer:coarse){.dk-cursor{display:none}}

/* ---------- eyebrow dot removed (cleaner, less template-like) ---------- */
.dk-eyebrow-dot,.dk-master-cat span{display:none}
.dk-eyebrow,.dk-master-cat{gap:0;padding:7px 15px}
.dk[dir=rtl] .dk-eyebrow{padding:7px 15px}
/* ---------- responsive ---------- */
@media(max-width:1360px){.dk-master-size{display:none}}
@media(max-width:1180px){
.dk-grid4{grid-template-columns:repeat(2,1fr)}
.dk-svc{min-height:460px}
.dk-master-thumbs{grid-template-columns:repeat(3,1fr)}
.dk-links{gap:22px}
}
@media(max-width:1020px){
.dk-links{display:none}
.dk-burger{display:block}
.dk-story-grid{grid-template-columns:1fr;gap:54px}
.dk-story-visual{position:relative;top:auto}
.dk-master-main{grid-template-columns:1fr}
.dk-master-blurb{max-width:640px}
.dk-process-grid{grid-template-columns:1fr}
.dk-process-left{position:relative;top:auto}
.dk-plans{grid-template-columns:1fr;max-width:620px}
.dk-calc{grid-template-columns:1fr}
.dk-banner{grid-template-columns:1fr;align-items:start}
.dk-banner .dk-btn{justify-self:start}
.dk-form-wrap{grid-template-columns:1fr}
.dk-footer-main{grid-template-columns:1fr}
.vy-form{width:52vw;opacity:.36;bottom:36px}
}
@media(max-width:700px){
.dk-nav{padding:16px 5vw}
.dk-brand-img{height:32px}
.dk-talk{display:none}
.dk-nav-right{gap:12px}
.dk-hero{padding:128px 6vw 0;min-height:100svh}
.dk-hero h1{font-size:clamp(42px,12.5vw,58px)}
.dk-hero-sub{font-size:16.5px}
.vy-form{width:74vw;bottom:120px;opacity:.42}
.vy-form-left{left:-38vw}.vy-form-right{right:-38vw}
.vy-orbit-1{height:230px}.vy-orbit-2{height:170px}
.dk-marquee-item{font-size:23px;gap:30px;padding-inline-end:30px}
.dk-story,.dk-work,.dk-sec{padding:92px 5vw}
.dk-story{border-radius:28px 28px 0 0}
.dk-work{border-radius:28px 28px 0 0;margin-top:-28px}
.dk-master-card{border-radius:24px;padding:24px 18px}
.dk-master-stage{height:460px}
.dk-master-controls{justify-content:center}
.dk-master-size{display:none}
.dk-master-devices button span{display:none}
.dk-master-devices button{padding:10px 14px}
.dk-master-actions button span,.dk-master-actions a span:first-child{display:none}
.dk-master-strip{gap:10px}
.dk-master-arrow{width:44px;height:44px}
.dk-master-thumbs{grid-template-columns:repeat(2,1fr);gap:14px}
.dk-master-brand-names{gap:20px;font-size:16px}
.dk-manifesto{padding:110px 6vw}
.dk-about-stats>div{min-width:150px;padding:20px 24px}
.dk-grid4{grid-template-columns:1fr}
.dk-svc{min-height:0}
.dk-svc-art{height:200px}
.dk-orbit-chip{display:none}
.dk-steps li{padding:38px 24px}
.dk-calc-row{grid-template-columns:1fr}
.dk-calc-feats{grid-template-columns:1fr}
.dk-faq{margin-top:92px}
.dk-faq-item>button{padding:22px;font-size:16.5px}
.dk-faq-item p{padding:0 22px 24px}
.dk-contact{padding:100px 5vw}
.dk-form{grid-template-columns:1fr}
.dk-footer{padding:84px 6vw 36px}
.dk-footer-cols{grid-template-columns:1fr 1fr}
.dk-modal{padding:12px}
.dk-modal-frame{height:66svh}
.dk-device{margin-inline-start:0}
}
@media(prefers-reduced-motion:reduce){
.dk *, .dk *::before, .dk *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
.reveal{opacity:1;transform:none}
.dk-manifesto-text span{opacity:1}
.dk-marquee-track{animation:none}
}
/* ---------- faithful scene choreography layer ---------- */
.dk-grain{position:fixed;inset:0;z-index:65;pointer-events:none;opacity:.05;mix-blend-mode:multiply;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E")}
.dk-preloader{position:fixed;inset:0;z-index:300;background:radial-gradient(700px 460px at 50% 46%,#efe9fb,#f2f0f7 70%);display:flex;align-items:center;justify-content:center;transition:opacity .6s cubic-bezier(.22,1,.36,1)}
.dk-preloader.done{opacity:0;pointer-events:none}
.dk-pre-glow{position:absolute;width:340px;height:340px;border-radius:50%;background:radial-gradient(closest-side,rgba(167,139,250,.5),transparent);filter:blur(10px)}
.dk-pre-spokes{position:absolute;width:110vmax;height:110vmax;border-radius:50%;background:repeating-conic-gradient(from 0deg,rgba(124,107,217,.16) 0deg .6deg,transparent .6deg 9deg);mask-image:radial-gradient(closest-side,transparent 12%,#000 55%,transparent 78%)}
.dk-pre-ellipse{position:absolute;border:1px solid rgba(124,107,217,.4);border-radius:50%}
.dk-pre-ellipse.e1{width:340px;height:150px}.dk-pre-ellipse.e2{width:560px;height:250px;opacity:.75}
.dk-pre-ellipse.e3{width:820px;height:370px;opacity:.5}.dk-pre-ellipse.e4{width:1120px;height:510px;opacity:.32}
.dk-pre-pct{position:relative;font-family:var(--font-mono),monospace;font-size:15px;letter-spacing:.2em;color:var(--ink)}
.dk-pre-word{position:absolute;bottom:44px;font-size:12px;font-weight:700;letter-spacing:.34em;color:rgba(17,17,20,.5)}
.dk-hero-cool{position:absolute;inset:0;background:linear-gradient(180deg,#eef0f2,#fff);opacity:0;pointer-events:none;z-index:0}
.dk-story-progress{position:absolute;inset-inline-start:7px;top:14px;bottom:14px;width:1.5px;z-index:1}
.dk-story-progress span{display:block;width:100%;height:100%;background:var(--ink);transform-origin:top;transform:scaleY(0)}
.dk[dir=rtl] .dk-story-progress span{transform-origin:top}
.dk-story-visual img{transition:none}
.dk-chapter{transition:none}
.dk-float-card{position:absolute;z-index:3;background:rgba(255,255,255,.72);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.9);border-radius:18px;padding:16px 20px;font-weight:700;letter-spacing:-.02em;box-shadow:0 26px 54px rgba(64,48,140,.16);display:flex;flex-direction:column;gap:3px;text-align:start}
.dk-float-card i{font-style:normal;font-size:12.5px;font-weight:600;color:var(--violet)}
.dk-float-a{top:12%;inset-inline-start:6%}
.dk-float-b{bottom:10%;inset-inline-end:6%}
.dk-grid4.reveal article{transition:opacity .9s cubic-bezier(.22,1,.36,1),transform .9s cubic-bezier(.22,1,.36,1)}
.dk-grid4.reveal article:nth-child(2){transition-delay:.12s}
.dk-grid4.reveal article:nth-child(3){transition-delay:.24s}
.dk-grid4.reveal article:nth-child(4){transition-delay:.36s}
.dk-process{--pp:0}
.dk-process-deep{position:absolute;inset:0;pointer-events:none;opacity:var(--pp);background:radial-gradient(900px 620px at 30% 50%,rgba(109,93,246,.34),transparent 65%),linear-gradient(100deg,rgba(109,93,246,.22),transparent 55%,rgba(246,199,168,.3))}
.dk-orbit-core{transform:translate(-50%,-50%) scale(calc(1 + var(--pp)*.38))}
.dk-orbit-node.on{background:var(--violet)}
.dk-proc-rail{display:none}
.dk-contact::after{content:"";position:absolute;top:0;left:0;right:0;height:150px;background:linear-gradient(180deg,var(--canvas),transparent);pointer-events:none;z-index:1}
@media(min-width:1021px){
.dk-process{min-height:100svh;display:flex;flex-direction:column;justify-content:center;padding-top:84px;padding-bottom:84px}
.dk-process .dk-orbit{width:min(408px,100%);margin-top:30px}
.dk-process .dk-orbit-caption{margin-top:18px}
.vy-form{transform-origin:50% 100%}
.dk-process-grid{align-items:center;width:100%}
.dk-steps{position:relative;height:440px}
.dk-steps li{position:absolute;inset:0;margin:0;align-content:center;opacity:0;pointer-events:none;transform:translateY(26px);transition:opacity .55s cubic-bezier(.22,1,.36,1),transform .55s cubic-bezier(.22,1,.36,1)}
.dk-steps li.on{opacity:1;pointer-events:auto;transform:none}
.dk-proc-rail{display:flex;align-items:center;gap:18px;position:absolute;bottom:42px;inset-inline-end:5vw;z-index:3;font-family:var(--font-mono),monospace;font-size:13px;color:rgba(17,17,20,.4)}
.dk-proc-rail span.on{color:var(--ink);font-weight:700}
.dk-proc-rail i{display:block;width:130px;height:2px;background:rgba(17,17,20,.16);overflow:hidden}
.dk-proc-rail i b{display:block;height:100%;background:var(--ink);transform-origin:left;transition:transform .5s cubic-bezier(.22,1,.36,1)}
}
@media(max-width:1020px){.dk-float-card{display:none}}
@media(prefers-reduced-motion:reduce){.dk-preloader{display:none}.dk-grain{opacity:.03}}
/* ---------- hero profile background ---------- */
.dk-hero{background:radial-gradient(760px 520px at 50% 42%,#fff 0%,rgba(255,255,255,.55) 42%,transparent 72%),radial-gradient(1200px 700px at 50% 115%,#e9e2f6 0%,transparent 60%),linear-gradient(180deg,#f6f3fb 0%,var(--canvas) 52%,#ece7f5 100%)}
.vy-form{width:min(37vw,540px);bottom:26px;opacity:.62;user-select:none;-webkit-user-drag:none;mask-image:radial-gradient(115% 92% at 50% 46%,#000 62%,transparent 98%);-webkit-mask-image:radial-gradient(115% 92% at 50% 46%,#000 62%,transparent 98%)}
.vy-form-left{left:-6.5vw}
.vy-form-right{right:-6.5vw}
.vy-orbit{top:46%}
.vy-orbit-1{width:min(1240px,124vw);height:380px;border-color:rgba(255,255,255,.9)}
.vy-orbit-2{width:min(940px,98vw);height:282px;border-color:rgba(124,107,217,.22)}
.dk-footer::before,.dk-footer::after{bottom:-120px;width:460px;height:575px;border-radius:0;background-image:var(--vy-profile);background-size:cover;background-position:center;opacity:.14;filter:grayscale(1) invert(1) brightness(1.6);mix-blend-mode:screen;mask-image:radial-gradient(115% 92% at 50% 46%,#000 58%,transparent 97%);-webkit-mask-image:radial-gradient(115% 92% at 50% 46%,#000 58%,transparent 97%)}
.dk-footer::before{left:-150px}
.dk-footer::after{right:-150px;transform:scaleX(-1)}
@media(max-width:1020px){.vy-form{width:56vw;opacity:.4;bottom:30px}.vy-form-left{left:-24vw}.vy-form-right{right:-24vw}}
@media(max-width:700px){.vy-form{width:86vw;opacity:.34;bottom:86px}.vy-form-left{left:-52vw}.vy-form-right{right:-52vw}.dk-footer::before,.dk-footer::after{width:320px;height:400px;opacity:.1}}
@media(max-width:700px){.dk a.dk-talk{display:none}}
/* ---------- hero live depth layers + idle shimmer ---------- */
.dk-hero{--mx-hand:0px;--mx-face:0px;--mx-torso:0px}
.vy-form{aspect-ratio:760/950}
.vy-form-left{--dir:1}
.vy-form-right{--dir:-1}
.vy-layer{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;user-select:none;-webkit-user-drag:none;}
.vy-layer-torso{transform:translate3d(calc(var(--mx-torso)*var(--dir)),0,0)}
.vy-layer-face{transform:translate3d(calc(var(--mx-face)*var(--dir)),0,0)}
.vy-layer-hand{transform:translate3d(calc(var(--mx-hand)*var(--dir)),0,0)}
.vy-shimmer{position:absolute;inset:0;pointer-events:none;mix-blend-mode:overlay;opacity:.16;background:linear-gradient(115deg,transparent 32%,rgba(255,255,255,.85) 47%,rgba(246,199,168,.55) 53%,transparent 68%);background-size:260% 100%;background-position:120% 0;mask-image:var(--vy-profile);mask-size:100% 100%;-webkit-mask-image:var(--vy-profile);-webkit-mask-size:100% 100%;animation:vy-shimmer 7.5s ease-in-out infinite alternate}
@keyframes vy-shimmer{from{background-position:125% 0;opacity:.1}to{background-position:-25% 0;opacity:.2}}
@media(prefers-reduced-motion:reduce){.vy-shimmer{animation:none;opacity:.08}.vy-layer{transform:none}}
@media(pointer:coarse){.vy-layer{transform:none}}

/* ---------- audit fixes: process card fill + varied service art ---------- */
.dk-steps{height:250px;align-self:center}
.dk-steps li{align-items:center}
.dk-svc-2 .dk-svc-orb{transform:translate(34px,-16px) scale(.82)}
.dk-svc-2 .dk-svc-ring{transform:rotate(-18deg) translateY(14px)}
.dk-svc-3 .dk-svc-orb{transform:translate(-30px,20px) scale(1.12);border-radius:38% 62% 55% 45%}
.dk-svc-3 .dk-svc-ring{transform:rotate(12deg)}
.dk-svc-4 .dk-svc-orb{transform:translate(18px,26px) scale(.7)}
.dk-svc-4 .dk-svc-ring{transform:rotate(-8deg) scale(1.08)}
/* ---------- pixel-compare corrections (measured vs reference 1440x900) ---------- */
.dk{--canvas:#e9e9e9}
.dk h2{font-size:clamp(24px,2.39vw,34.4px);font-weight:800;line-height:1.15;letter-spacing:-.03em}
.dk[dir=rtl] h2{font-size:clamp(26px,2.8vw,40px);line-height:1.3}
.dk-sec-sub{font-size:16px;line-height:1.5;margin-top:14px}
.dk-sec-head h2,.dk-story-head h2,.dk-work-head h2{margin-top:20px}
.dk-nav{padding:16px 28px}
.dk-nav-stuck{padding-top:12px;padding-bottom:12px;background:rgba(233,233,233,.82)}
.dk-brand-img{height:30px}
.dk-links{gap:36px;font-size:15px;font-weight:500}
.dk-lang-btn{padding:10px 16px;font-size:14px;background:rgba(255,255,255,.55)}
.dk a.dk-talk{padding:11px 20px;font-size:15px;font-weight:550}
.dk .dk-btn{padding:12px 24px;font-size:15px;font-weight:550}
.dk-hero{background:radial-gradient(720px 520px at 50% 44%,#f4f4f6 0%,rgba(244,244,246,.5) 46%,transparent 74%),linear-gradient(180deg,#ededed 0%,#e9e9e9 58%,#e6e6ea 100%);padding:104px 28px 0}
.dk-hero .dk-eyebrow{display:none}
.dk-hero-inner{max-width:680px}
.dk-hero h1{font-size:clamp(32px,3.19vw,45.9px);font-weight:800;line-height:1.15;letter-spacing:-.03em;margin-top:0}
.dk[dir=rtl] .dk-hero h1{font-size:clamp(30px,3.4vw,48px);line-height:1.35}
.dk-hero-sub{margin-top:20px;font-size:16px;line-height:1.45;color:var(--ink);max-width:380px;font-weight:500}
.dk-hero-actions{margin-top:28px}
.vy-form{width:min(46vw,660px);bottom:-6px;opacity:.92}
.vy-form-left{left:-1.5vw}.vy-form-right{right:-1.5vw}
.dk-marquee{padding:20px 0 4px}
.dk-marquee-item{font-size:clamp(18px,1.7vw,24px);font-weight:650;color:rgba(17,17,20,.55)}
.dk-story{background:#e9e9e9;border-radius:0;padding:110px 28px 120px}
.dk-story-inner{max-width:none}
.dk-story-head h2{max-width:560px}
.dk-story-grid{grid-template-columns:1.55fr .85fr;gap:48px;margin-top:56px}
.dk-story-visual{border-radius:10px;aspect-ratio:4/3;box-shadow:none;border:1px solid var(--line)}
.dk-chapter h3{font-size:clamp(22px,1.9vw,28px)}
.dk-work{margin-top:0;border-radius:0;padding:110px 28px 100px;background:linear-gradient(180deg,#f3c9b8 0%,#f8ddd2 46%,#fdf3ec 100%)}
.dk-work-head{text-align:start;max-width:none;margin:0}
.dk-work-head .dk-sec-sub{margin-inline:0}
.dk-master-card{max-width:none;margin-top:54px;border-radius:12px;padding:clamp(22px,3vw,44px);box-shadow:0 24px 54px rgba(150,90,40,.12)}
.dk-manifesto{padding:130px 28px;background:linear-gradient(180deg,#efeaf7,#e3d9f4)}
.dk-manifesto-inner{max-width:840px}
.dk-manifesto h2{font-size:clamp(32px,3.19vw,45.9px);line-height:1.15}
.dk-manifesto-text{font-size:clamp(18px,1.7vw,24px);max-width:760px}
.dk-sec{padding:110px 28px}
.dk-services{background:#e9e9e9}
.dk-services .dk-sec-head,.dk-pricing .dk-sec-head{max-width:none}
.dk-grid4{max-width:none;margin-top:54px;grid-template-columns:repeat(3,1fr);gap:24px}
.dk-svc{border-radius:12px;padding:20px 20px 30px;min-height:560px}
.dk-svc-art{height:320px;border-radius:8px}
.dk-svc h3{font-size:24px}
.dk-process{background:linear-gradient(100deg,#efe9f2 0%,#c9c6f2 52%,#e8e2f2 100%)}
.dk-process-grid{max-width:none;gap:48px}
.dk-orbit-core{width:230px;height:230px;background:rgba(255,255,255,.55);box-shadow:none;border:1px solid rgba(17,17,20,.16)}
.dk-proc-rail{flex-direction:column;align-items:flex-end;gap:26px;bottom:auto;top:50%;transform:translateY(-50%);inset-inline-end:28px}
.dk-proc-rail i{width:2px;height:130px}
.dk-proc-rail i b{transform-origin:top}
.dk-pricing{background:#e9e9e9}
.dk-plans{max-width:none;margin-top:54px;gap:24px}
.dk-plan{border-radius:12px}
.dk-faqcalc{background:#e9e9e9}
.dk-faqcalc .dk-sec-head{text-align:start;margin:0}
.dk-faqcalc .dk-sec-sub{margin-inline:0}
.dk-calc{max-width:none;margin-top:54px;border-radius:12px;box-shadow:none}
.dk-faq{max-width:760px;margin-top:100px}
.dk-faq-item{border-radius:8px}
.dk-faq-item>button{padding:20px 22px;font-size:16px}
.dk-contact{padding:110px 28px;background:linear-gradient(100deg,#f2b49b 0%,#f3e3e2 46%,#c9c2ef 100%)}
.dk-banner,.dk-form-wrap{max-width:none}
.dk-banner h2{font-size:clamp(32px,3.19vw,45.9px);line-height:1.15;max-width:820px}
.dk-banner p{font-size:16px}
.dk-banner .dk-btn{padding:12px 24px;font-size:15px}
.dk-footer{background:#272727;padding:84px 28px 34px;min-height:540px}
.dk-footer-main{max-width:none}
.dk-footer-word{font-size:clamp(44px,4.6vw,66px)}
.dk-hero-sub{max-width:470px}
@media(min-width:1021px){.dk-process-grid{padding-inline-end:84px}.dk-proc-rail{z-index:5}.dk-hero-inner{transform:translateY(54px)}}
.dk-footer-bottom{max-width:none;margin-top:72px}
@media(max-width:1020px){
.dk-nav{padding:14px 20px}
.vy-form{width:62vw;opacity:.55}
.dk-story,.dk-work,.dk-sec,.dk-contact{padding-left:20px;padding-right:20px}
.dk-grid4{grid-template-columns:repeat(2,1fr)}
.dk-proc-rail{display:none}
}
@media(max-width:700px){
.dk-nav{padding:14px 16px}
.dk-hero{padding:96px 16px 0}
.dk-hero h1{font-size:32.2px}
.dk h2{font-size:24.1px}
.dk[dir=rtl] h2{font-size:28px}
.vy-form{width:92vw;opacity:.5;bottom:70px}
.vy-form-left{left:-46vw}.vy-form-right{right:-46vw}
.dk-story,.dk-work,.dk-sec{padding:84px 16px}
.dk-grid4{grid-template-columns:1fr}
.dk-svc{min-height:0}.dk-svc-art{height:260px}
.dk-manifesto{padding:96px 16px}
.dk-contact{padding:88px 16px}
.dk-footer{padding:72px 16px 30px;min-height:0}
}

/* flagship accessibility and performance layer */
.dk :focus-visible{outline:2px solid var(--violet);outline-offset:3px;border-radius:6px}
.dk .dk-btn:focus-visible,.dk a.dk-talk:focus-visible,.dk-lang-btn:focus-visible{outline-color:#fff;box-shadow:0 0 0 5px var(--violet)}
.dk-chapter{cursor:default}
.dk-steps li:focus-visible{outline-offset:-2px}
@media(hover:none){.dk-btn:hover,.dk-svc:hover,.dk-plan:hover{transform:none}}

/* ---------- flagship combination layer ----------
   Voyc spine + missing-list fixes, Lusion giant statement and rounded
   live banner with line-mask reveals, Resn restraint (one signature
   bust, micro caps hints, short branded loader), Active Theory
   particle and chrome atmosphere in the footer dark scene only.
   Original Atlas artwork and words throughout. */
html{scroll-behavior:smooth}
.dk-eyebrow{padding:5px 11px;font-size:10px;letter-spacing:.14em}
.dk[dir=rtl] .dk-eyebrow{padding:5px 11px;font-size:12px}
/* preloader: two offset ellipse centres, italic serif percent */
.dk-preloader::before,.dk-preloader::after{content:"";position:absolute;border:1px solid rgba(124,107,217,.34);border-radius:50%;width:620px;height:280px}
.dk-preloader::before{transform:translate(-190px,-30px) rotate(-8deg)}
.dk-preloader::after{transform:translate(190px,30px) rotate(-8deg);opacity:.7}
.dk-pre-pct{font-family:var(--font-serif),Georgia,serif;font-style:italic;font-size:34px;letter-spacing:0}
.dk-pre-word{bottom:34px;font-size:10px;letter-spacing:.42em}
/* nav: bolder mark, white language pill */
.dk-brand-img{height:34px}
.dk-lang-btn{background:#fff;border-color:rgba(17,17,20,.14);box-shadow:0 4px 14px rgba(17,17,20,.06)}
/* hero: converging spokes, softer figures, quieter orbits */
.vy-spokes{position:absolute;left:50%;top:46%;width:150vmax;height:150vmax;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;z-index:0;background:repeating-conic-gradient(from -90deg,rgba(255,255,255,.85) 0deg .35deg,transparent .35deg 7.5deg);-webkit-mask-image:radial-gradient(closest-side,transparent 8%,#000 38%,transparent 72%);mask-image:radial-gradient(closest-side,transparent 8%,#000 38%,transparent 72%);opacity:.55}
.vy-orbit-1{border-color:rgba(255,255,255,.5)}
.vy-orbit-2{border-color:rgba(124,107,217,.13)}
.vy-form{opacity:.86}
.vy-layer{filter:saturate(.66) brightness(1.07) contrast(.96)}
.dk-hero:active .vy-layer{filter:saturate(.8) brightness(1.1) contrast(.98)}
.dk-line{display:block;overflow:hidden;padding-bottom:.08em;margin-bottom:-.08em}
.dk-line>span{display:block;animation:dkLineUp 1.05s cubic-bezier(.22,1,.36,1) both}
.dk-line:nth-child(2)>span{animation-delay:.13s}
@keyframes dkLineUp{from{transform:translateY(112%)}to{transform:translateY(0)}}
.dk-hero-micro{position:relative;z-index:2;width:100%;display:flex;justify-content:space-between;gap:20px;padding:0 4px;margin-top:44px;font-family:var(--font-mono),monospace;font-size:10px;letter-spacing:.3em;color:rgba(17,17,20,.48);text-transform:uppercase}
.dk[dir=rtl] .dk-hero-micro{font-family:var(--font-arabic-body),sans-serif;letter-spacing:.05em;font-size:12px;font-weight:700}
.dk-marquee{transform:none;border-top:0;padding:16px 0 26px;margin-top:10px}
@media(min-width:1021px){.dk-hero-inner{transform:translateY(26px)}}
/* story: clean white UI panel, mono kickers, black active bar */
.dk-story-visual{background:#fff;border:1px solid rgba(17,17,20,.1);border-radius:12px}
.dk-story-visual::before{content:"ATLAS · LIVE PREVIEW";position:absolute;z-index:3;top:0;left:0;right:0;height:46px;display:flex;align-items:center;padding:0 20px;font-family:var(--font-mono),monospace;font-size:10px;letter-spacing:.26em;color:rgba(17,17,20,.55);border-bottom:1px solid rgba(17,17,20,.08);background:#fff}
.dk-story-visual img{inset:62px 18px 18px;width:calc(100% - 36px);height:calc(100% - 80px);border-radius:8px}
.dk-story-chip{box-shadow:none;border:1px solid rgba(17,17,20,.1);font-family:var(--font-mono),monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;padding:7px 13px}
.dk[dir=rtl] .dk-story-chip{font-family:var(--font-arabic-body),sans-serif;letter-spacing:0;font-size:12.5px;font-weight:700;text-transform:none}
.dk-story-chip-a{top:60px;inset-inline-start:32px}
.dk-story-chip-b{bottom:32px;inset-inline-end:32px;color:var(--ink)}
.dk-story-count{bottom:32px;inset-inline-start:32px;background:#fff;color:var(--ink);border:1px solid rgba(17,17,20,.14)}
.dk-story-chapters::before{background:rgba(17,17,20,.14)}
.dk-chapter::before{width:3px;height:0;border:0;border-radius:2px;background:var(--ink);top:34px;inset-inline-start:-39px;transition:height .5s cubic-bezier(.22,1,.36,1)}
.dk-chapter.active::before{height:52px;background:var(--ink);transform:none}
.dk-chapter-num{color:rgba(17,17,20,.5)}
.dk-chapter.active .dk-chapter-num{color:var(--ink)}
/* work: inset rounded live banner, monochrome browser dots, calm info */
.dk-master-card{margin-inline:clamp(0px,8.5vw,170px);border-radius:28px}
.dk-master-dots i{background:#d8d5de!important}
.dk-master-title{font-size:clamp(34px,3.4vw,50px)}
.dk-master-blurb{max-width:370px}
.dk-master-services li{padding:7px 13px;font-size:12.5px}
.dk-master-browser{border-radius:18px}
/* manifesto: filled concentric circles, giant statement, detailed cards */
.dk-manifesto-rings{background:radial-gradient(circle,rgba(255,255,255,.5) 0 16%,rgba(255,255,255,.34) 16% 30%,rgba(255,255,255,.22) 30% 45%,rgba(255,255,255,.13) 45% 62%,rgba(255,255,255,.07) 62% 82%,transparent 82%);border:0;box-shadow:none}
.dk-manifesto h2{font-size:clamp(44px,6vw,86px);line-height:1.04;letter-spacing:-.04em}
.dk[dir=rtl] .dk-manifesto h2{font-size:clamp(38px,5vw,68px);line-height:1.3}
.dk-manifesto-text{font-size:clamp(18px,1.9vw,25px)}
.dk-float-card{min-width:190px;border-radius:14px;padding:18px 20px}
.dk-float-card b{font-family:var(--font-mono),monospace;font-size:10px;letter-spacing:.24em;color:rgba(17,17,20,.5);margin-bottom:8px}
.dk-float-card u{display:block;height:5px;border-radius:3px;margin-top:14px;background:linear-gradient(90deg,var(--violet2) 0 62%,rgba(17,17,20,.1) 62%)}
/* services: four tall cards in one row, mono chip, detailed UI art */
@media(min-width:1181px){.dk-grid4{grid-template-columns:repeat(4,1fr)}.dk-svc{min-height:540px}.dk-svc-art{height:262px}}
.dk-svc{position:relative}
.dk-svc::before{position:absolute;z-index:2;top:36px;inset-inline-start:36px;background:rgba(255,255,255,.92);border-radius:999px;padding:6px 12px;font-family:var(--font-mono),monospace;font-size:10px;letter-spacing:.2em;color:var(--ink)}
.dk-svc:nth-child(1)::before{content:"ATLAS / 01"}.dk-svc:nth-child(2)::before{content:"ATLAS / 02"}
.dk-svc:nth-child(3)::before{content:"ATLAS / 03"}.dk-svc:nth-child(4)::before{content:"ATLAS / 04"}
.dk-svc-art::before{content:"";position:absolute;left:16px;right:16px;top:52px;height:34px;border-radius:8px;background:rgba(255,255,255,.32);box-shadow:0 46px 0 rgba(255,255,255,.2),0 92px 0 rgba(255,255,255,.13)}
.dk-svc-art::after{content:"";position:absolute;left:16px;bottom:16px;width:44%;height:10px;border-radius:5px;background:rgba(255,255,255,.75);box-shadow:0 0 0 0 transparent}
.dk-svc-num{color:rgba(17,17,20,.5)}
/* process: centred core, satellites, dotted connectors, plus badges */
.dk-orbit-ring{border-style:dotted;border-color:rgba(109,93,246,.5)}
.dk-orbit-core{background:radial-gradient(circle at 34% 30%,#fff,rgba(255,255,255,.55) 58%,rgba(201,198,242,.5));letter-spacing:.3em;font-size:14px}
.dk-orbit-node{width:64px;height:64px;background:rgba(255,255,255,.92);box-shadow:0 16px 34px rgba(64,48,140,.14)}
.dk-orbit-node::after{content:"+";position:absolute;top:-7px;inset-inline-end:-7px;width:20px;height:20px;border-radius:50%;background:var(--ink);color:#fff;font-size:13px;display:flex;align-items:center;justify-content:center}
.dk-orbit-node.on{background:var(--ink);color:#fff}
@media(min-width:1021px){
.dk-process-grid{grid-template-columns:1fr;padding-inline-end:0}
.dk-process-left{position:relative;top:auto}
.dk-process .dk-sec-head{max-width:620px}
.dk-process .dk-orbit{width:min(540px,62vw);margin-top:8px}
.dk-steps{position:absolute;inset-inline-end:96px;top:56%;transform:translateY(-50%);width:min(390px,30vw);height:280px;z-index:4}
.dk-steps li{background:rgba(255,255,255,.94);border-radius:16px;box-shadow:0 30px 60px rgba(64,48,140,.16)}
}
/* faq: centred, italic serif title, quiet rows */
.dk-faq-title{font-family:var(--font-serif),Georgia,serif;font-style:italic;font-weight:400;font-size:clamp(32px,3.6vw,48px)}
.dk[dir=rtl] .dk-faq-title{font-family:var(--font-arabic),Amiri,serif;font-style:normal}
.dk-faq-item{border-radius:6px}
.dk-faq-item>button span:last-child{background:#efedf2;border-color:transparent;width:34px;height:34px}
/* cta: headline low-left, button under it, calmer form radius */
.dk-banner{grid-template-columns:1fr;align-items:end;min-height:400px;padding-bottom:26px}
.dk-banner .dk-btn{justify-self:start;margin-top:30px}
.dk-form-wrap{border-radius:16px;margin-top:64px}
/* footer dark scene: particle dust, chrome ring, logo and columns */
.dk-footer{background-color:#232326;background-image:radial-gradient(rgba(246,199,168,.5) 1.1px,transparent 1.7px),radial-gradient(rgba(150,170,255,.45) 1px,transparent 1.6px),radial-gradient(900px 520px at 82% -10%,rgba(109,93,246,.34),transparent 62%);background-size:120px 120px,170px 170px,100% 100%;background-position:0 0,60px 90px,0 0}
.dk-footer-dust{position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(rgba(255,255,255,.55) 1px,transparent 1.5px);background-size:64px 64px;opacity:.16;-webkit-mask-image:linear-gradient(180deg,#000,transparent 72%);mask-image:linear-gradient(180deg,#000,transparent 72%)}
.dk-footer-chrome{position:absolute;top:-120px;inset-inline-end:6vw;width:340px;height:340px;border-radius:50%;pointer-events:none;background:conic-gradient(from 210deg,#8fb7ff,#e9d5ff 22%,#f6c7a8 42%,#5f7cff 62%,#d9f2ff 80%,#8fb7ff);-webkit-mask-image:radial-gradient(closest-side,transparent 63%,#000 64%,#000 78%,transparent 79%);mask-image:radial-gradient(closest-side,transparent 63%,#000 64%,#000 78%,transparent 79%);opacity:.5;filter:blur(.4px);animation:dkChrome 26s linear infinite}
@keyframes dkChrome{to{transform:rotate(360deg)}}
.dk-footer::before,.dk-footer::after{bottom:0;height:100%;opacity:.1}
.dk-footer-main{grid-template-columns:.85fr 1.15fr}
.dk-footer-word{font-size:30px;letter-spacing:.18em;line-height:1.25}
.dk-footer-word br{display:none}
.dk-footer-bottom{border-top:0;margin-top:64px}
.dk-footer-cols h3{color:rgba(255,255,255,.55)}
/* cursor: small black dot */
.dk-cursor-ring{width:8px;height:8px;background:#111114;border-color:transparent}
.dk-cursor.is-hover .dk-cursor-ring{width:40px;height:40px;background:rgba(17,17,20,.05);border-color:rgba(17,17,20,.65)}
.dk-cursor.is-card .dk-cursor-ring{width:52px;height:52px}
.dk-cursor.is-hover .dk-cursor-dot{opacity:1;background:#111114;width:4px;height:4px}
.dk-cursor.is-down .dk-cursor-ring{width:26px;height:26px}
/* mobile: CTA pill stays, circle burger, micro row quiet */
@media(max-width:1020px){.dk-master-card{margin-inline:0}}
@media(max-width:700px){
.dk-brand-img{height:26px}
.dk a.dk-talk{display:inline-flex;padding:9px 14px;font-size:12.5px}
.dk-lang-btn{padding:8px 11px;font-size:12px}
.dk-burger{width:42px;height:42px;background:#fff;border-color:rgba(17,17,20,.14);box-shadow:0 4px 14px rgba(17,17,20,.06)}
.dk-nav-right{gap:8px}
.dk-hero-micro{display:none}
.dk-marquee{padding-bottom:20px}
.dk-master-card{border-radius:20px}
.dk-footer-chrome{width:220px;height:220px;top:-80px}
.dk-footer-main{grid-template-columns:1fr}
.dk-banner{min-height:300px}
}
@media(prefers-reduced-motion:reduce){
html{scroll-behavior:auto}
.dk-line>span{animation:none}
.dk-footer-chrome{animation:none}
.vy-spokes{opacity:.35}
}

/* flagship combo correction round: browser details */
.vy-spokes{opacity:.3;background:repeating-conic-gradient(from -90deg,rgba(255,255,255,.8) 0deg .3deg,transparent .3deg 10deg)}
.dk-hero-micro{margin-top:auto;padding-top:44px}
.dk-marquee{margin-top:6px}
.dk-master-main{align-items:start}
.dk-master-info{padding-top:18px}
@media(min-width:1021px){
.dk-process .dk-orbit{transform:translateX(-110px)}
.dk[dir=rtl] .dk-process .dk-orbit{transform:translateX(110px)}
.dk-steps{width:min(360px,28vw);inset-inline-end:84px}
}
.dk-banner{min-height:340px}
.dk h3.dk-faq-title{font-family:var(--font-serif),Georgia,serif;font-style:italic;font-weight:400;letter-spacing:-.01em}
.dk[dir=rtl] h3.dk-faq-title{font-family:var(--font-arabic),Amiri,serif;font-style:normal}
.dk-footer{background-image:radial-gradient(rgba(246,199,168,.32) 1px,transparent 1.6px),radial-gradient(rgba(150,170,255,.3) .9px,transparent 1.5px),radial-gradient(900px 520px at 82% -10%,rgba(109,93,246,.3),transparent 62%);background-size:190px 190px,260px 260px,100% 100%}
.dk-footer-dust{opacity:.09;background-size:96px 96px}
.dk-footer-chrome{inset-inline-end:auto;inset-inline-start:36%;top:-190px;opacity:.34}
.dk-footer-word{line-height:1.18}
.dk-footer-word br{display:block}
@media(max-width:700px){
.dk-nav{padding:12px 12px;gap:8px}
.dk-brand-img{height:22px}
.dk a.dk-talk{padding:8px 11px;font-size:12px;gap:5px}
.dk-lang-btn{padding:7px 9px;font-size:11.5px}
.dk-burger{width:38px;height:38px;flex:none}
.dk-nav-right{gap:6px}
.vy-spokes{opacity:.2}
}

.dk-footer-chrome{top:-250px;opacity:.24}
@media(max-width:1020px){.dk-hero-micro{margin-top:auto}}
@media(max-width:700px){.dk-marquee{margin-top:auto}}

/* hero autonomous life: one figure per side, wavy idle sway first,
   mouse lean second. Idle runs with no input (touch included);
   reduced-motion stops both. */
.dk-hero{--mx-fig:0px;--mx-rot:0deg}
.vy-figure{position:absolute;inset:0;transform-origin:50% 96%;transform:translate3d(calc(var(--mx-fig)*var(--dir)),0,0) rotate(calc(var(--mx-rot)*var(--dir)));will-change:transform}
.vy-figure-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;user-select:none;-webkit-user-drag:none;filter:saturate(.66) brightness(1.07) contrast(.96);transform-origin:50% 96%;animation:vyIdleSway 9s ease-in-out infinite alternate}
.vy-form-right .vy-figure-img{animation-delay:-4.5s}
.dk-hero:active .vy-figure-img{filter:saturate(.8) brightness(1.1) contrast(.98)}
@keyframes vyIdleSway{
0%{transform:translate3d(-7px,3px,0) rotate(-.85deg) scale(1)}
38%{transform:translate3d(2px,-6px,0) rotate(.25deg) scale(1.012)}
68%{transform:translate3d(8px,-1px,0) rotate(.95deg) scale(1.006)}
100%{transform:translate3d(-3px,5px,0) rotate(-.45deg) scale(1.015)}
}
@media(prefers-reduced-motion:reduce){.vy-figure{transform:none}.vy-figure-img{animation:none}}

/* scroll and demo lag fixes: the preview never traps page scroll,
   story images crossfade cleanly one at a time, chapter layout is
   stable while scrolling, hero paint cost is trimmed. */
.dk-master-stage iframe{pointer-events:none}
.dk-master-stage.interacting iframe{pointer-events:auto}
.dk-master-interact{position:absolute;z-index:5;left:50%;bottom:16px;transform:translateX(-50%);border:1px solid rgba(17,17,20,.16);background:rgba(255,255,255,.94);color:var(--ink);border-radius:999px;padding:10px 18px;font:600 13px/1 inherit;cursor:pointer;box-shadow:0 12px 30px rgba(17,17,20,.18);white-space:nowrap}
.dk-master-interact:hover{background:#fff}
.dk-master-interact.on{background:var(--ink);color:#fff;border-color:var(--ink)}
.dk-master-interact:focus-visible{outline:2px solid var(--violet2);outline-offset:2px}
.dk-story-visual img{transition:opacity .45s ease}
.dk-chapter-body{max-height:280px;visibility:hidden}
.dk-chapter.active .dk-chapter-body{visibility:visible}
.vy-figure{will-change:auto}
.vy-figure-img{filter:none}
.dk-hero:active .vy-figure-img{filter:none}
.vy-spokes{width:110vmax;height:110vmax;opacity:.22}
@media(prefers-reduced-motion:reduce){.dk-story-visual img{transition:none}}
/* process: CSS sticky instead of a JS pin (no spacer jump) */
@media(min-width:1021px){
.dk-process{height:calc(100svh + 1500px);min-height:0;padding-top:0;padding-bottom:0;overflow-x:clip;overflow-y:visible}
.dk-process-grid{position:sticky;top:0;min-height:100svh;align-content:center}
.dk-proc-rail{position:sticky;bottom:42px;margin-top:-76px}
}
@media(min-width:1021px) and (prefers-reduced-motion:reduce){
.dk-process{height:auto;min-height:100svh;padding-top:84px;padding-bottom:84px}
.dk-process-grid{position:relative;min-height:0}
.dk-proc-rail{position:absolute;margin-top:0}
}

/* ===== complete flagship upgrade =====
   One coherent system: Voyc scene spine, Lusion framing, Resn
   restraint, one dark atmosphere. Original Atlas artwork and words. */
.dk{--ease:cubic-bezier(.22,1,.36,1);--scene-glow:rgba(124,107,217,.16)}
.dk[data-scene=work]{--scene-glow:rgba(232,106,44,.15)}
.dk[data-scene=about]{--scene-glow:rgba(124,107,217,.2)}
.dk[data-scene=services]{--scene-glow:rgba(95,124,255,.14)}
.dk[data-scene=process]{--scene-glow:rgba(124,107,217,.22)}
.dk[data-scene=pricing]{--scene-glow:rgba(232,106,44,.13)}
.dk[data-scene=contact]{--scene-glow:rgba(246,199,168,.3)}
.dk[data-scene=footer]{--scene-glow:rgba(95,124,255,.22)}
.dk-atmosphere{position:fixed;inset:0;z-index:3;pointer-events:none;opacity:.75}
.dk-grain{z-index:4}
.dk-progress{position:fixed;top:0;left:0;right:0;height:2px;z-index:120;background:transparent;pointer-events:none}
.dk-progress-bar{height:100%;transform:scaleX(0);transform-origin:0 50%;background:linear-gradient(90deg,var(--violet),var(--orange))}
.dk[dir=rtl] .dk-progress-bar{transform-origin:100% 50%}
/* magnetic buttons */
.dk .dk-btn,.dk a.dk-talk{transform:translate3d(var(--mag-x,0px),var(--mag-y,0px),0);transition:background .25s,box-shadow .25s,transform .45s var(--ease)}
.dk .dk-btn:hover{transform:translate3d(var(--mag-x,0px),calc(var(--mag-y,0px) - 2px),0)}
.dk .dk-btn:active{transform:translate3d(var(--mag-x,0px),var(--mag-y,0px),0) scale(.985)}
/* hero depth + proof */
.vy-depth-halo{position:absolute;left:50%;top:46%;width:min(760px,86vw);aspect-ratio:1;border-radius:50%;transform:translate(calc(-50% + var(--mx-fig,0px)),-50%);background:radial-gradient(circle,var(--scene-glow),transparent 62%);pointer-events:none;transition:background 1.2s ease}
.vy-depth-ring{position:absolute;left:50%;top:46%;width:min(620px,78vw);aspect-ratio:1.55;border:1px solid rgba(17,17,20,.1);border-radius:50%;transform:translate(calc(-50% - var(--mx-fig,0px)),-50%) rotate(calc(var(--mx-rot,0deg) * .4));pointer-events:none}
.dk-hero-actions{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
.dk-hero-proof{display:flex;gap:0;justify-content:center;list-style:none;margin:34px auto 0;padding:0;border:1px solid rgba(17,17,20,.12);border-radius:999px;background:rgba(255,255,255,.42);backdrop-filter:blur(10px);width:fit-content;max-width:94vw}
.dk-hero-proof li{display:flex;align-items:baseline;gap:8px;padding:11px 20px;white-space:nowrap}
.dk-hero-proof li+li{border-inline-start:1px solid rgba(17,17,20,.1)}
.dk-hero-proof b{font-size:14px;font-weight:800;letter-spacing:-.01em}
.dk-hero-proof span{font-size:12px;color:var(--muted);font-weight:550}
.dk[dir=rtl] .dk-hero-proof span{font-size:12.5px}
/* section scene depth */
.dk section{position:relative}
.dk-story,.dk-work,.dk-manifesto,.dk-services,.dk-process,.dk-pricing,.dk-faqcalc,.dk-contact{isolation:isolate}
.dk-sec-head h2,.dk-work-head h2{text-wrap:balance}
.dk-eyebrow{backdrop-filter:blur(8px)}
/* showcase spatial card */
.dk-master-card{position:relative;transform:perspective(1600px) rotateX(var(--tilt-x,0deg)) rotateY(var(--tilt-y,0deg));transition:transform .7s var(--ease),box-shadow .7s var(--ease);transform-style:preserve-3d}
.dk-master-card::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:radial-gradient(520px circle at var(--glow-x,50%) var(--glow-y,50%),rgba(246,199,168,.22),transparent 62%);opacity:.85}
.dk-master-info{animation:dkInfoIn .55s var(--ease)}
@keyframes dkInfoIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.dk-master-thumb{transition:transform .45s var(--ease),box-shadow .45s var(--ease),border-color .3s}
.dk-master-thumb:hover{transform:translateY(-5px)}
.dk-master-thumb.on{box-shadow:0 18px 38px rgba(64,48,140,.18)}
.dk-master-arrow{transition:transform .35s var(--ease),background .25s,color .25s}
.dk-master-arrow:hover{transform:scale(1.08);background:var(--ink);color:#fff}
/* cards depth */
.dk-svc,.dk-plan,.dk-calc,.dk-faq-item{transition:transform .55s var(--ease),box-shadow .55s var(--ease),border-color .35s}
.dk-svc:hover{transform:translateY(-8px);box-shadow:0 34px 64px rgba(64,48,140,.16)}
.dk-plan:hover{transform:translateY(-6px);box-shadow:0 30px 58px rgba(17,17,20,.13)}
.dk-plan.pop:hover{transform:translateY(-6px) scale(1.01)}
.dk-svc-art .dk-svc-orb{transition:transform 1.1s var(--ease)}
.dk-svc:hover .dk-svc-art .dk-svc-orb{transform:translate3d(10px,-12px,0) scale(1.08)}
.dk-float-card{animation:dkFloaty 7s ease-in-out infinite alternate}
.dk-float-b{animation-delay:-3.5s}
@keyframes dkFloaty{from{transform:translateY(-6px)}to{transform:translateY(8px)}}
/* typography polish */
.dk p{line-height:1.6}
.dk-sec-sub{line-height:1.62}
.dk-master-blurb,.dk-svc p,.dk-plan li{line-height:1.58}
.dk h2{letter-spacing:-.032em}
.dk[dir=rtl] h2{letter-spacing:0}
/* focus visibility everywhere */
.dk a:focus-visible,.dk button:focus-visible,.dk input:focus-visible,.dk textarea:focus-visible,.dk select:focus-visible{outline:2px solid var(--violet2);outline-offset:3px;border-radius:6px}
.dk .dk-btn:focus-visible,.dk a.dk-talk:focus-visible{outline-color:var(--violet2);box-shadow:0 0 0 5px rgba(124,107,217,.25)}
/* responsive flagship */
@media(max-width:1020px){
.dk-atmosphere{opacity:.5}
.dk-hero-proof li{padding:10px 14px}
.dk-hero-proof span{display:none}
.dk-hero-proof li{gap:0}
}
@media(max-width:700px){
.dk-hero-actions{flex-direction:column;align-items:center}
.dk-hero-actions .dk-btn{width:min(320px,86vw)}
.dk-hero-proof{margin-top:26px}
.dk-hero-proof li{padding:9px 13px}
.dk-master-card{transform:none}
.dk-svc:hover,.dk-plan:hover{transform:none}
}
@media(max-width:380px){
.dk-hero-proof b{font-size:12px}
.dk-hero-proof li{padding:8px 10px}
.dk-eyebrow{font-size:10px;letter-spacing:.12em}
}
@media(prefers-reduced-motion:reduce){
.dk-atmosphere{display:none}
.dk-master-card,.dk-svc,.dk-plan,.dk-master-thumb{transform:none!important;transition:none}
.dk-float-card,.dk-master-info{animation:none}
.dk .dk-btn,.dk a.dk-talk{transform:none;transition:none}
}

/* second-review polish: exact device aspect (no lavender letterbox
   band, poster and live frame share one uncropped rectangle),
   process entry starts at the top, rail lives inside the sticky
   process grid so it can never leak into Services. */
.dk-master-stage{height:auto;aspect-ratio:1440/900;background:#fff}
.dk-master-stage.tablet{aspect-ratio:834/1040;width:min(100%,514px);margin-inline:auto}
.dk-master-stage.mobile{aspect-ratio:390/760;width:min(100%,300px);margin-inline:auto}
.dk-master-browser:fullscreen .dk-master-stage{aspect-ratio:auto;width:100%}
.dk-master-poster{object-fit:cover}
.dk-master-stage.tablet .dk-master-poster,.dk-master-stage.mobile .dk-master-poster{object-fit:contain;background:#fff}
@media(min-width:1021px){
.dk-process{display:block}
.dk-process-grid{position:sticky;top:0}
.dk-proc-rail{position:absolute;top:50%;bottom:auto;margin-top:0;transform:translateY(-50%);inset-inline-end:28px}
}
@media(max-width:1020px){
.dk-proc-rail{display:none}
}
`;
