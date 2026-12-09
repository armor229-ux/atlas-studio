// Atlas Studio homepage — Mohamed's own design, verbatim.
// Source: ~/workspace/user/files/atlas_studio_site_6_dpsx.html
// (Navy #111827 / Electric Blue #69a7ff / Ivory #f4f5f8 — "Make it matter.
// Make it digital."). The HTML/CSS below are copied exactly from that
// file; only the preview modal is rewired: the six preview buttons now
// open the EXPANDED live demos under /ATLAS-STUDIO-DEMO-WEBSITES/
// instead of the file's original srcdoc hero pages (each preview button
// carries its demo URL in a data-demo-url attribute, so the link is in
// the prerendered HTML). The demos themselves
// are NOT touched. Do not redesign this page.
"use client";

import { useEffect } from "react";

const FILE_CSS = `
:root{--bg:#111827;--panel:#1b2638;--ink:#f4f5f8;--muted:#aeb8c8;--lime:#69a7ff;--line:rgba(244,245,248,.15);--serif:Georgia,serif}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--bg);color:var(--ink);font-family:Inter,Arial,sans-serif}a{color:inherit;text-decoration:none}button{font:inherit;cursor:pointer}
.wrap{width:min(1180px,calc(100% - 48px));margin:auto}.nav{height:82px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line)}.logo{font-size:23px;font-weight:850;letter-spacing:-1.5px}.logo span{color:var(--lime)}.navlinks{display:flex;gap:30px;color:#c0c8be;font-size:12px;text-transform:uppercase;letter-spacing:1.2px}.navlinks a:hover{color:var(--lime)}.nav-cta{border:1px solid var(--line);padding:12px 17px;border-radius:99px;font-size:12px}
.hero{min-height:680px;display:grid;grid-template-columns:1.05fr .95fr;align-items:center;gap:50px;padding:75px 0 90px}.eyebrow{color:var(--lime);font-size:11px;letter-spacing:2px;text-transform:uppercase;font-weight:700}.hero h1{font-size:clamp(54px,7.2vw,100px);line-height:.93;letter-spacing:-6px;margin:25px 0 25px;font-weight:650}.hero h1 em{font-family:var(--serif);font-weight:400;color:var(--lime)}.hero p{max-width:480px;color:var(--muted);font-size:16px;line-height:1.8}.actions{display:flex;gap:12px;margin-top:32px;flex-wrap:wrap}.btn{display:inline-flex;align-items:center;justify-content:center;padding:15px 21px;border-radius:99px;background:var(--lime);color:#111827;font-size:12px;font-weight:800;border:1px solid var(--lime);transition:.2s}.btn:hover{transform:translateY(-3px);background:#9bc4ff}.btn.ghost{background:transparent;color:var(--ink);border-color:var(--line)}.hero-art{height:490px;position:relative;overflow:hidden;border-radius:5px;background:radial-gradient(ellipse at 50% 40%,#527eb8 0,#243c62 38%,#17243a 72%,#111827 100%);border:1px solid #354d70}.orb{position:absolute;width:330px;height:330px;border-radius:43% 57% 62% 38%;background:linear-gradient(140deg,#dceaff,#6fa9f2 45%,#294b7b);left:50%;top:48%;transform:translate(-50%,-50%) rotate(-28deg);box-shadow:35px 35px 70px #080f1d, inset -24px -25px 50px #1d3152,inset 18px 18px 30px #eff7ff;filter:saturate(.8)}.orb:after{content:"";position:absolute;inset:18% 23%;border-radius:50%;border:1px solid rgba(255,255,255,.25);transform:rotate(32deg)}.art-ring{position:absolute;width:430px;height:430px;border:1px solid rgba(220,245,163,.35);border-radius:50%;left:50%;top:48%;transform:translate(-50%,-50%) rotate(28deg) scaleY(.45)}.art-label{position:absolute;bottom:22px;left:24px;font-size:10px;letter-spacing:2px;color:#d9e8ff}.art-index{position:absolute;right:24px;top:24px;font-family:var(--serif);font-size:24px;color:var(--lime)}
.section{padding:100px 0;border-top:1px solid var(--line)}.section-head{display:flex;justify-content:space-between;align-items:end;gap:30px;margin-bottom:40px}.section h2{font-size:clamp(38px,5vw,62px);letter-spacing:-3px;font-weight:600;margin:14px 0 0}.section-head p{color:var(--muted);max-width:330px;line-height:1.7;font-size:13px}.projects{display:grid;grid-template-columns:1fr 1fr;gap:22px}.project{background:var(--panel);border:1px solid var(--line);padding:10px;transition:.25s}.project:hover{transform:translateY(-5px);border-color:#718b4e}.project-art{height:300px;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center}.project-art:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.25),transparent)}.art-pal{background:linear-gradient(135deg,#e6dfc9,#b4a77f)}.art-pal .mock{font-family:var(--serif);font-size:clamp(35px,5vw,65px);color:#3e4c2d;letter-spacing:-3px;text-align:center}.art-arch{background:linear-gradient(145deg,#c5b7a0,#645d50)}.arch-shape{width:48%;height:80%;border:15px solid #eee3ce;border-bottom:0;border-radius:50% 50% 0 0;box-shadow:0 20px 40px #40382e}.art-fashion{background:linear-gradient(145deg,#e8e4dd,#9d9a91)}.fashion-type{font-size:70px;letter-spacing:-8px;color:#20201d;font-weight:900}.art-tech{background:radial-gradient(circle at 50% 50%,#4e765c,#14271d 70%)}.tech-box{width:62%;height:55%;border:1px solid #69a7ff;transform:perspective(500px) rotateY(-25deg) rotateX(12deg);box-shadow:0 0 55px #9ad34c55;display:grid;place-items:center;color:var(--lime);font-size:36px}.project-info{display:flex;justify-content:space-between;align-items:center;padding:18px 12px 12px}.project-info h3{margin:0 0 6px;font-size:18px}.project-info p{margin:0;color:var(--muted);font-size:11px;letter-spacing:1px;text-transform:uppercase}.view{background:none;color:var(--lime);border:1px solid var(--line);border-radius:50%;width:42px;height:42px;font-size:18px}.services{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid var(--line)}.service{padding:28px 25px 28px 0;border-bottom:1px solid var(--line)}.service small{color:var(--lime);letter-spacing:1px}.service h3{font-size:22px;font-weight:500;margin:28px 0 10px}.service p{color:var(--muted);font-size:13px;line-height:1.7;max-width:290px}.about{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:center}.about-copy{font-size:clamp(25px,3.3vw,42px);line-height:1.25;letter-spacing:-1.5px}.about-copy span{color:var(--lime);font-family:var(--serif);font-style:italic}.about-note{color:var(--muted);line-height:1.8;font-size:14px}.contact{background:var(--lime);color:#111827;padding:75px 0;margin-top:30px}.contact h2{font-size:clamp(48px,8vw,94px);line-height:.95;letter-spacing:-6px;margin:18px 0 30px}.contact .btn{background:#111827;color:var(--lime);border-color:#111827}.contact .eyebrow{color:#315b91}.footer{padding:28px 0;display:flex;justify-content:space-between;gap:20px;color:var(--muted);font-size:11px;letter-spacing:1px}
.modal{position:fixed;inset:0;background:rgba(0,0,0,.82);z-index:10;display:none;align-items:center;justify-content:center;padding:20px}.modal.open{display:flex}.modal-box{width:min(1100px,100%);height:min(760px,92vh);background:#e9e9e3;color:#172018;display:flex;flex-direction:column;border-radius:8px;overflow:hidden}.modal-bar{height:58px;display:flex;align-items:center;justify-content:space-between;padding:0 18px;background:#172018;color:#fff}.modal-title{font-size:12px;letter-spacing:1px}.modal-controls{display:flex;gap:8px}.modal-controls button,.close{border:1px solid #536054;background:transparent;color:white;padding:8px 12px;border-radius:4px;font-size:11px}.modal-controls button.active{background:var(--lime);color:#172018;border-color:var(--lime)}.close{font-size:18px;padding:4px 11px}.preview-stage{flex:1;display:flex;align-items:center;justify-content:center;background:#cfd2ca;padding:16px;overflow:auto}.preview-frame{height:100%;width:100%;border:0;background:white;box-shadow:0 8px 35px #0002;transition:width .25s}.preview-frame.mobile{width:390px;height: min(780px,100%);border:8px solid #202720;border-radius:25px;flex:none}
@media(max-width:760px){.wrap{width:min(100% - 32px,600px)}.nav{height:68px}.navlinks{display:none}.hero{grid-template-columns:1fr;padding:65px 0;gap:35px}.hero h1{letter-spacing:-4px}.hero-art{height:360px}.orb{width:245px;height:245px}.section{padding:72px 0}.section-head{display:block}.section-head p{margin-top:20px}.projects{grid-template-columns:1fr}.project-art{height:260px}.services{grid-template-columns:1fr}.service{padding:25px 0}.about{grid-template-columns:1fr;gap:20px}.contact h2{letter-spacing:-3px}.footer{flex-direction:column}.modal{padding:8px}.modal-box{height:95vh}.preview-frame.mobile{width:320px}}
`;

const FILE_BODY_HTML = `
<header class="wrap nav">
  <a class="logo" href="#">ATLAS<span>.</span></a>
  <nav class="navlinks"><a href="#work">Work</a><a href="#services">Services</a><a href="#about">Studio</a></nav>
  <a class="nav-cta" href="#contact">Start a project ↗</a>
</header>
<main>
<section class="wrap hero">
 <div><div class="eyebrow">Independent digital studio · Morocco / Worldwide</div><h1>Make it<br>matter<span style="color:var(--lime)">.</span><br><em>Make it</em><br><em>digital.</em></h1><p>We shape ambitious ideas into distinctive digital experiences. Strategy, design and development — thoughtfully connected.</p><div class="actions"><a class="btn" href="#work">Explore our work ↗</a><a class="btn ghost" href="#services">What we do</a></div></div>
 <div class="hero-art"><div class="art-ring"></div><div class="orb"></div><div class="art-index">A—01</div><div class="art-label">FORM FOLLOWS FEELING / 2026</div></div>
</section>
<section class="section" id="work"><div class="wrap">
 <div class="section-head"><div><div class="eyebrow">01 / Selected work</div><h2>Built to be<br>experienced.</h2></div><p>Explore live concept websites for hospitality, food, property and lifestyle brands. Every demo opens as an interactive website.</p></div>
 <div class="projects">
  <article class="project"><div class="project-art art-pal"><div class="mock">CAFÉ<br>AMARA</div></div><div class="project-info"><div><h3>Amara Café</h3><p>Café · Coffee house</p></div><button class="view" data-project="cafe" data-demo-url="/ATLAS-STUDIO-DEMO-WEBSITES/amara-cafe/index.html" aria-label="Preview café website">↗</button></div></article>
  <article class="project"><div class="project-art art-arch"><div class="arch-shape"></div></div><div class="project-info"><div><h3>Maison Table</h3><p>Restaurant · Fine dining</p></div><button class="view" data-project="restaurant" data-demo-url="/ATLAS-STUDIO-DEMO-WEBSITES/maison-table/index.html" aria-label="Preview restaurant website">↗</button></div></article>
  <article class="project"><div class="project-art art-fashion"><div class="fashion-type">AZUR.</div></div><div class="project-info"><div><h3>Azur Hotel</h3><p>Hotel · Hospitality</p></div><button class="view" data-project="hotel" data-demo-url="/ATLAS-STUDIO-DEMO-WEBSITES/azur-hotel/index.html" aria-label="Preview hotel website">↗</button></div></article>
  <article class="project"><div class="project-art art-tech"><div class="tech-box">ESTATE /</div></div><div class="project-info"><div><h3>Forma Estates</h3><p>Real estate · Property</p></div><button class="view" data-project="realestate" data-demo-url="/ATLAS-STUDIO-DEMO-WEBSITES/forma-estates/index.html" aria-label="Preview real estate website">↗</button></div></article>
  <article class="project"><div class="project-art" style="background:linear-gradient(135deg,#f6c96d,#f08d65)"><div class="mock" style="color:#713a27">FRESH<br>PRESS</div></div><div class="project-info"><div><h3>Fresh Press</h3><p>Juice bar · Smoothie shop</p></div><button class="view" data-project="juice" data-demo-url="/ATLAS-STUDIO-DEMO-WEBSITES/fresh-press/index.html" aria-label="Preview juice bar website">↗</button></div></article>
  <article class="project"><div class="project-art" style="background:linear-gradient(135deg,#e9b58d,#c95e42)"><div class="mock" style="color:#fff4e9;font-family:Arial;font-weight:900">BUN<br>CLUB</div></div><div class="project-info"><div><h3>Bun Club</h3><p>Fast food · Burger shop</p></div><button class="view" data-project="fastfood" data-demo-url="/ATLAS-STUDIO-DEMO-WEBSITES/bun-club/index.html" aria-label="Preview fast food website">↗</button></div></article>
 </div>
</div></section>
<section class="section" id="services"><div class="wrap"><div class="eyebrow">02 / Capabilities</div><h2>From first thought<br>to final pixel.</h2><div class="services">
 <div class="service"><small>01 — STRATEGY</small><h3>Direction & clarity</h3><p>Positioning, digital strategy and creative direction that give every decision a purpose.</p></div>
 <div class="service"><small>02 — DESIGN</small><h3>Identity & experience</h3><p>Distinctive visual systems and intuitive interfaces built around people and brands.</p></div>
 <div class="service"><small>03 — DEVELOPMENT</small><h3>Websites that work</h3><p>Responsive, fast and considered websites designed to perform across every screen.</p></div>
 </div></div></section>
<section class="section" id="about"><div class="wrap about"><div><div class="eyebrow">03 / The studio</div><h2>Small studio.<br>Wide perspective.</h2></div><div><div class="about-copy">Good design gets attention. <span>Great experiences</span> give people a reason to stay.</div><p class="about-note">ATLAS STUDIO is an independent digital creative studio focused on building meaningful online experiences. We bring strategy, visual craft and technology together to help ideas find their strongest form.</p></div></div></section>
<section class="contact" id="contact"><div class="wrap"><div class="eyebrow">04 / Have something in mind?</div><h2>Let's build<br>what's next.</h2><a class="btn" href="mailto:hello@atlas-studio.example?subject=New%20project%20enquiry">Start a conversation ↗</a></div></section>
</main>
<footer class="wrap footer"><span>© 2026 ATLAS STUDIO</span><span>INDEPENDENT BY DESIGN · BUILT WITH INTENT</span><a href="#">BACK TO TOP ↑</a></footer>
<div class="modal" id="previewModal" role="dialog" aria-modal="true" aria-label="Live website preview">
 <div class="modal-box"><div class="modal-bar"><div class="modal-title" id="previewTitle">PROJECT PREVIEW</div><div class="modal-controls"><button id="desktopBtn" class="active">Desktop</button><button id="mobileBtn">Mobile</button><button class="close" id="closeModal" aria-label="Close preview">×</button></div></div><div class="preview-stage"><iframe class="preview-frame" id="previewFrame" title="Interactive project website preview"></iframe></div></div>
</div>

`;

// Modal titles, exactly as in Mohamed's file. URLs point at the expanded
// demo websites (full menus, prices, carts, bookings), not the srcdoc pages.
const DEMOS: Record<string, { title: string; url: string }> = {
  cafe: { title: "AMARA CAFÉ — A good day starts here", url: "/ATLAS-STUDIO-DEMO-WEBSITES/amara-cafe/index.html" },
  restaurant: { title: "MAISON TABLE — Food worth gathering for", url: "/ATLAS-STUDIO-DEMO-WEBSITES/maison-table/index.html" },
  hotel: { title: "AZUR HOTEL — Find your own horizon", url: "/ATLAS-STUDIO-DEMO-WEBSITES/azur-hotel/index.html" },
  realestate: { title: "FORMA ESTATES — A place to call yours", url: "/ATLAS-STUDIO-DEMO-WEBSITES/forma-estates/index.html" },
  juice: { title: "FRESH PRESS — Feel good, naturally", url: "/ATLAS-STUDIO-DEMO-WEBSITES/fresh-press/index.html" },
  fastfood: { title: "BUN CLUB — Your new favourite bite", url: "/ATLAS-STUDIO-DEMO-WEBSITES/bun-club/index.html" },
};

// Neutralises only the Next.js app shell (globals.css) where it would leak
// into this verbatim page — no design change versus Mohamed's file:
// body type size, footer background, logo display, and two hover rules the
// shell adds that his file does not have.
const SHELL_FIX_CSS = `
body { font-size: 16px; line-height: normal; }
.footer { background: transparent; }
.logo { display: inline; }
.nav-cta:hover { background: transparent !important; color: inherit !important; }
.btn.ghost:hover { background: transparent; color: var(--ink); }
`;

export default function HomePage() {
  useEffect(() => {
    // His file is English-only: keep the shell's saved language/dir from
    // flipping this page to RTL.
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
    const modal = document.getElementById("previewModal");
    const frame = document.getElementById("previewFrame") as HTMLIFrameElement | null;
    const title = document.getElementById("previewTitle");
    const desktop = document.getElementById("desktopBtn");
    const mobile = document.getElementById("mobileBtn");
    if (!modal || !frame || !title || !desktop || !mobile) return;
    const setMode = (isMobile: boolean) => {
      frame.classList.toggle("mobile", isMobile);
      mobile.classList.toggle("active", isMobile);
      desktop.classList.toggle("active", !isMobile);
    };
    const close = () => {
      modal.classList.remove("open");
      document.body.style.overflow = "";
    };
    const onOpen = (e: Event) => {
      const key = (e.currentTarget as HTMLElement).dataset.project ?? "";
      const p = DEMOS[key];
      if (!p) return;
      title.textContent = p.title.toUpperCase();
      frame.src = (e.currentTarget as HTMLElement).dataset.demoUrl ?? p.url;
      modal.classList.add("open");
      document.body.style.overflow = "hidden";
      setMode(false);
    };
    const buttons = Array.from(document.querySelectorAll<HTMLElement>("[data-project]"));
    buttons.forEach((b) => b.addEventListener("click", onOpen));
    const onDesktop = () => setMode(false);
    const onMobile = () => setMode(true);
    desktop.addEventListener("click", onDesktop);
    mobile.addEventListener("click", onMobile);
    const closeBtn = document.getElementById("closeModal");
    closeBtn?.addEventListener("click", close);
    const onBackdrop = (e: MouseEvent) => {
      if (e.target === modal) close();
    };
    modal.addEventListener("click", onBackdrop);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      buttons.forEach((b) => b.removeEventListener("click", onOpen));
      desktop.removeEventListener("click", onDesktop);
      mobile.removeEventListener("click", onMobile);
      closeBtn?.removeEventListener("click", close);
      modal.removeEventListener("click", onBackdrop);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: FILE_CSS }} />
      <style dangerouslySetInnerHTML={{ __html: SHELL_FIX_CSS }} />
      <div dangerouslySetInnerHTML={{ __html: FILE_BODY_HTML }} />
    </>
  );
}
