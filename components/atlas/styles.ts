// Atlas Studio — dark luxury flagship styles.
// Obsidian black, champagne gold, warm ivory, midnight blue.
// Matches the FIRST reference screenshot: hero, 3x2 project grid, banner, footer.

export const CSS = `
.dk{--bg:#050505;--bg2:#0b0b0d;--panel:#101013;--panel2:#141417;--line:rgba(216,185,138,.16);--line2:rgba(243,237,225,.1);--gold:#d8b98a;--gold2:#b9975f;--ivory:#f3ede1;--muted:#a49d8f;--blue:#0e1b2e;background:var(--bg);color:var(--ivory);font-family:var(--font-body),Archivo,system-ui,sans-serif;min-height:100vh;overflow-x:hidden;margin-top:-56px}
.dk a{color:inherit;text-decoration:none}
.dk button{font-family:inherit;cursor:pointer}
.dk img{display:block}
.dk h1,.dk h2,.dk h3{font-family:var(--font-body),Archivo,sans-serif;font-weight:600;letter-spacing:-.01em;color:var(--ivory)}
.dk em{font-family:var(--font-serif),Georgia,serif;font-style:italic;font-weight:500}
.reveal{opacity:0;transform:translateY(26px);transition:opacity .8s ease,transform .8s ease}
.reveal.in{opacity:1;transform:none}
/* nav — logo left, links truly centered, actions right */
.dk-nav{position:fixed;top:0;left:0;right:0;z-index:60;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:20px;padding:.77vw 5vw 1.09vw 4.55vw;background:linear-gradient(180deg,rgba(5,5,5,.92),rgba(5,5,5,.75) 70%,transparent);backdrop-filter:blur(10px)}
/* navbar inside the hero, overlaying the hero image like the reference */
.dk-nav.dk-nav-hero{position:absolute;background:transparent;backdrop-filter:none}
.dk-nav.dk-nav-stuck{position:fixed;background:linear-gradient(180deg,rgba(5,5,5,.94),rgba(5,5,5,.82) 70%,transparent);backdrop-filter:blur(10px)}
.dk-brand{display:flex;align-items:center;gap:11px;font-weight:700;letter-spacing:.22em;font-size:14px;justify-self:start}
.dk-brand-img{height:34px;width:auto;display:block}
/* Nav logo only (the footer logo keeps 34px): measured from the FIRST
   reference, the visible logo glyphs are 160x31px at 1234px wide, i.e.
   the img is 46px tall at 1280px but its glyphs are only ~143x27px
   (transparent padding inside the PNG crop). 53px (4.14vw on desktop)
   restores the glyphs to ~162x31px. The glyphs sit ~12px inside the
   img's left edge, so the nav's left padding is 4.55vw (58px at 1280)
   to land the glyphs at x72 like the reference; in RTL the same
   transparent padding sits on the viewport side, so the img is
   translated right by 2.02x its height (see the desktop block below)
   to land the glyphs at the mirrored reference position. Top padding
   is 0.77vw, not a fixed 9px: measured, the logo glyphs sat 3px
   (1440), 5px (1600) and 8px (1920) too high, because the glyph
   offset inside the PNG scales with the img height (0.28x) while a
   fixed 9px top padding does not; 0.77vw = 9.9px at 1280px and
   14.8px at 1920px, landing the glyphs within 1px of the reference
   at every width. */
.dk-nav .dk-brand-img{height:46px}
.dk-links{display:flex;gap:36px;font-size:14px;font-weight:500;justify-self:center;position:relative}
.dk-links a{padding:6px 2px;color:#cfc8ba;position:relative;transition:color .2s}
.dk-links a:hover{color:var(--gold)}
.dk-links a.on{color:var(--ivory)}
.dk-nav-dot{position:absolute;bottom:-4px;width:5px;height:5px;border-radius:50%;background:var(--gold);transform:translateX(-50%);transition:left .38s cubic-bezier(.22,1,.36,1),opacity .25s;pointer-events:none}
.dk-nav-right{display:flex;align-items:center;gap:14px;justify-self:end}
/* Single compact language dropdown (replaces the old EN/FR/AR pills and
   the burger-menu language row): one button in the navbar on every
   screen size, menu anchored to the button's inline end so it mirrors
   correctly in RTL and never overflows the viewport. */
.dk-lang-drop{position:relative}
.dk-lang-btn{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line2);border-radius:999px;background:rgba(255,255,255,.03);padding:6px 10px;font-size:11px;font-weight:700;color:var(--ivory);letter-spacing:.05em;transition:color .2s,border-color .2s,background .2s;white-space:nowrap}
.dk-lang-btn:hover{color:var(--gold);border-color:rgba(216,185,138,.45)}
.dk-lang-chev{font-size:9px;line-height:1;color:var(--gold);transition:transform .16s ease}
.dk-lang-drop.open .dk-lang-chev{transform:rotate(180deg)}
.dk-lang-menu{position:absolute;top:calc(100% + 8px);inset-inline-end:0;min-width:168px;max-width:calc(100vw - 32px);margin:0;padding:6px;list-style:none;background:#101013;border:1px solid var(--line);border-radius:14px;box-shadow:0 18px 44px rgba(0,0,0,.55);z-index:70;animation:dkLangIn .16s ease}
@keyframes dkLangIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}
.dk-lang-menu button{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;border:0;background:transparent;padding:10px 12px;border-radius:9px;font-size:13px;font-weight:600;line-height:1.35;color:#cfc8ba;text-align:start;transition:background .15s,color .15s}
.dk-lang-menu button:hover{background:rgba(216,185,138,.1);color:var(--ivory)}
.dk-lang-menu button.on{color:var(--gold);background:rgba(216,185,138,.12)}
.dk-lang-check{color:var(--gold);font-size:12px}
.dk-talk{display:inline-flex;align-items:center;gap:10px;border:1px solid rgba(243,237,225,.28);border-radius:999px;padding:9px 10px 9px 18px;font-size:13px;font-weight:600;transition:border-color .2s,background .2s;white-space:nowrap}
.dk-talk:hover{border-color:var(--gold);background:rgba(216,185,138,.08)}
.dk-talk-arrow{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;background:var(--ivory);color:#0a0a0a;font-size:13px}
.dk-burger{display:none;border:1px solid var(--line2);background:transparent;color:var(--ivory);border-radius:10px;padding:8px 12px;font-size:16px}
.dk-mmenu{display:none;flex-direction:column;gap:4px;padding:84px 24px 18px;background:#0a0a0a;border-bottom:1px solid var(--line2);position:fixed;top:0;left:0;right:0;z-index:55}
.dk-mmenu a{padding:12px 4px;font-weight:600;border-bottom:1px solid var(--line2)}
/* hero — short band like the FIRST reference screenshot: hero height is
   ~39% of the viewport width (480px at the reference's 1234px), NOT a full
   viewport tall. The text block sits at the top (eyebrow ~26% down), the
   photo fills the whole band height, and Our Projects starts right below.
   PROPORTIONAL LAW (measured 2026-12-11): the reference is a fixed
   1234px-wide composition, so the hero must scale with the viewport —
   at 1440/1600/1920px the old 640px cap left the headline 16/22/59px
   too high and the centred 1280px inner pushed it 80/160/325px right
   of the logo. Hence height max(500px,39.06vw) with NO upper cap
   (39.06vw = 500px at 1280px, the verified width), the inner has no
   max-width centring (its side padding is 5.39vw = the reference's
   69px margin), and the hero type scales in vw with its 1280px values
   as floors (desktop block below). FR keeps height:auto and AR keeps
   the 640px cap (parity section) — only EN has a reference to match. */
.dk-hero{position:relative;height:max(500px,39.06vw);min-height:0;display:block;overflow:hidden;background:#07070a;padding:0;border-top:0}
.dk-hero-bg{position:absolute;inset:0;overflow:hidden}
/* Exact reference photograph (584x431, text-free crop from the reference):
   height-matched to the hero so the WHOLE building shows uncropped — tree,
   geometry, lit ground floor, golden arc. No black band below the photo.
   Only the left edge fades into the black, like the reference. */
.dk-hero-photo{position:absolute;top:0;right:0;height:100%;aspect-ratio:584/431;width:auto;transition:transform .35s ease-out;will-change:transform}
.dk-hero-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 12%);mask-image:linear-gradient(90deg,transparent 0,#000 12%)}
/* Golden arc overlay: the photograph's own arc is dim (JPEG crop) and its
   lower sweep is cut where the photo crop ends, while the FIRST reference
   shows a bright arc sweeping from the top edge down over the tree.
   This SVG traces the arc exactly as it renders on screen (measured live:
   photo-local (169,0) -> (64,120) -> (12,180)) so it lands precisely on
   the photo's own arc and extends its lower sweep over the tree, like the
   reference. It lives inside .dk-hero-photo so it moves with the photo's
   parallax. The mask stays on the <img> only, so the arc is never faded. */
.dk-hero-arc-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}
/* Dark overlay: strong only where the text sits (left), fading out over the
   photo so the villa stays clearly visible. Measured live vs the FIRST
   reference: the text zone already matches (mean 43 vs 44), but the lit
   ground-floor windows were 27% too dark (45 vs 62) — the old bottom
   fade (.35) and mid gradient (.45 @40%) hid the villa. Both are cut
   back; the left text zone is untouched so the headline stays readable. */
.dk-hero-shade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(5,5,5,.97) 0%,rgba(5,5,5,.9) 26%,rgba(5,5,5,.30) 40%,rgba(5,5,5,.06) 55%,rgba(5,5,5,.02) 70%,rgba(5,5,5,0) 85%),linear-gradient(0deg,rgba(5,5,5,.12) 0%,rgba(5,5,5,0) 22%),linear-gradient(180deg,rgba(5,5,5,.25) 0%,rgba(5,5,5,0) 24%)}
.dk-hero-glow{position:absolute;width:560px;height:560px;border-radius:50%;background:radial-gradient(circle,rgba(216,185,138,.16),transparent 65%);top:8%;right:-6%;pointer-events:none;transition:transform .5s ease-out}
.dk-hero-arc{position:absolute;top:-40px;right:-60px;width:640px;height:420px;pointer-events:none;opacity:.55}
/* Text block at the TOP of the hero like the reference. Measured: the live
   eyebrow and headline glyphs both sat 9px too low (eyebrow 135 vs 126,
   headline 173 vs 164), so padding-top is 24.0% of the hero height, not
   25.8%. Content starts at the reference's 69px left margin (was 51px).
   Margins retuned to the reference's vertical rhythm: headline->subtitle
   gap was 32px (ref 16px), subtitle->buttons was 29px (ref 44px).
   NO max-width centring: at viewports wider than 1280px the centred
   1280px inner pushed the headline 80px (1440px) to 325px (1920px)
   right of the logo. Side padding is 5.39vw = 69px at 1280px, the
   reference's margin, so logo and headline stay aligned at every width. */
.dk-hero-inner{position:relative;z-index:2;width:100%;padding:calc(min(max(500px,39vw),640px)*.24) 5.39vw 48px}
.dk-eyebrow{font-family:var(--font-mono),monospace;font-size:12px;letter-spacing:.32em;text-transform:uppercase;color:var(--gold);display:flex;align-items:center;gap:14px;margin:0 0 14px}
.dk-eyebrow-line{display:inline-block;width:64px;height:1px;background:var(--gold);opacity:.7}
.dk-hero h1{font-size:clamp(38px,4.3vw,58px);line-height:1.14;margin:0 0 4px;max-width:660px;font-weight:500}
/* EN is the reference language: measured live vs the FIRST reference, the
   headline is ~22% too small (cap height 37 vs 45px, line widths 359 vs
   439px, 397 vs 483px, ~550 vs 688px — all ratios 1.22-1.25). 67px
   restores the reference size; max-width 690px lets the third line
   ("move brands forward.", 678px) stay on one line as in the reference.
   Line-height 0.97 is measured, not guessed: the reference's line pitch
   is 62px at a ~65px font (62/65 = 0.96); the old 1.06 put line 2
   5px and line 3 14px too low at 1280px and pushed the subtitle 12px
   low. FR/AR keep the base size — their longer headlines would wrap
   to an extra line at 67px and there is no FR/AR reference. Above
   1280px the 67px cap is lifted by the desktop block below (5.23vw),
   so the headline keeps scaling with the reference. */
html[lang="en"] .dk-hero h1{font-size:clamp(38px,5.23vw,67px);line-height:.97;max-width:690px}
.dk-hero h1 em{color:var(--gold);font-size:1.05em}
.dk-hero-sub{font-size:clamp(15px,1.6vw,18px);line-height:1.7;color:#d6cfc1;max-width:520px;margin:0 0 24px}
.dk-hero-actions{display:flex;align-items:center;gap:26px;flex-wrap:wrap}
/* Hero buttons only (the shared .dk-btn is used elsewhere): the FIRST
   reference's gold pill is 43px tall, the live one 54px; the play circle
   is ~40px, live 46px. */
.dk-hero-actions .dk-btn{padding:12px 28px}
.dk-hero-actions .dk-play{width:42px;height:42px}
.dk-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;border-radius:999px;padding:15px 28px;font-size:14px;font-weight:700;border:1px solid transparent;transition:transform .2s,background .2s,color .2s,border-color .2s}
.dk-btn:hover{transform:translateY(-2px)}
.dk-btn.dk-btn-gold{background:var(--ivory);color:#0a0a0a}
.dk-btn.dk-btn-gold:hover{background:var(--gold)}
.dk-btn.dk-btn-ghost{background:transparent;color:var(--ivory);border-color:rgba(243,237,225,.3)}
.dk-btn.dk-btn-ghost:hover{border-color:var(--gold);color:var(--gold)}
.dk-reel-btn{display:inline-flex;align-items:center;gap:12px;background:transparent;border:0;color:var(--ivory);font-size:14px;font-weight:600}
.dk-play{width:46px;height:46px;border-radius:50%;border:1px solid rgba(243,237,225,.4);display:inline-flex;align-items:center;justify-content:center;transition:border-color .2s,background .2s}
.dk-reel-btn:hover .dk-play{border-color:var(--gold);background:rgba(216,185,138,.14)}
/* "06 Premium Projects" card — TRANSPARENT glass, like the FIRST reference.
   CORRECTED MEASUREMENT (2026-12-11, re-measured from the reference with
   edge detection + an annotated grid — the previous round's x985-1185 /
   y334-486 was WRONG: it mistook the photo's own ceiling line (~y337)
   and dark-band edge (~y479) for the card's edges). The baked card's
   glass border lines are unambiguous spikes: top edge y356 (row-diff
   23.1 vs 1.4 control), bottom edge y451 (29.7 vs 2.6), right edge
   x1182, left edge x1006 (confirmed on the annotated crop: all four
   lines sit exactly on the visible glass edges). So the baked card is
   x1006-1182, y356-451 (176x95px) in the reference.
   The displayed photo is the reference crop x650-1234, y70-501
   (584x431) shown at 677x500, so reference points map to live points
   as live_x = 603 + (ref_x-650) x 1.159, live_y = (ref_y-70) x 1.160.
   That puts the baked card at live x1016-1220, y332-442, i.e. x
   61.0-91.1%, y 66.4-88.4% of the photo — the live card sits EXACTLY
   over it (same % box) with a light glass fill (rgba .22) + blur, so
   the villa's blinds stay visible through it and the baked text
   underneath is blurred into a soft shadow instead of showing doubled.
   Content, measured the same way (annotated grid + bright-pixel ink
   scan): the "06" digits' ink is x1031-1066, y382-405 (36x24px) and
   the label "Premium Projects" is x1030-1130, y405-427 on ONE line
   below the digits; the 4 gold bars are x1148-1175, y395-428,
   bottom-aligned with the label baseline. Mapped live (1280px):
   digits ink 40x27px — the live Fraunces digits render a little
   wider than the reference's narrower serif (56px box vs 40px baked
   ink), which is fine: the wider live digits fully cover the baked
   ones, and the serif itself is shared with the headline so it is
   NOT changed; label 14px, one line, directly under the digits;
   bars 3px wide, heights 14/23/19/38px, right inset 9px, bottom
   inset 27px; corner radius 16px.
   SCALING: the card's inner sizes use container query units (cqh/cqw)
   off the card itself (container-type:size), with the 1280px px value
   as a fallback first — so the digits/label/bars track the card
   exactly in every language and viewport (FR's taller hero and AR
   tablet's 660px hero scale the card, and the content follows), with
   no per-language px overrides. CAREFUL: cqh/cqw resolve against the
   card's CONTENT box, not its border box — at 1280px that is 163x81px
   (204px wide minus 30px left + 9px right padding + 2px border;
   110px tall minus 27px bottom padding + 2px border), so every %
   below is computed on 81px height / 163px width (e.g. digits
   44px = 54.3cqh). % padding resolves against the photo width
   (4.4% = 30px left, 4% = 27px bottom, 1.3% = 9px right at 1280px);
   border-radius % is of the card itself (7.8% of width, 14.5% of
   height = 16px). The digits' line box (44px) is taller than the
   glyph (31px) by 13px of dead descender space, so the label
   carries margin-top -10px to sit on the digits' baseline grid.
   Measured live 2026-12-11 (ink, px from the card top): digits
   30-57 (baked 30-57), label 60-77 (baked 57-82), bars 44-82
   (baked 45-83) — all on the baked positions. The digits' ink sits
   ~5px below its line-box top (Fraunces ascent), so the text column
   carries margin-bottom 5px to lift the digits/label onto the baked
   ink; the bars are a separate flex item and stay on the
   padding-bottom line. */
.dk-hero-card{position:absolute;z-index:3;left:61%;top:66.4%;width:30.1%;height:22%;container-type:size;display:flex;align-items:flex-end;justify-content:space-between;background:rgba(12,11,10,.22);border:1px solid rgba(243,237,225,.18);border-radius:7.8%/14.5%;padding:0 1.3% 4% 4.4%;backdrop-filter:blur(12px);box-shadow:0 10px 28px rgba(0,0,0,.28)}
.dk-hero-card-text{display:flex;flex-direction:column;align-items:flex-start;margin-bottom:5px;margin-bottom:6.2cqh}
.dk-hero-card strong{font-family:var(--font-serif),Georgia,serif;font-size:44px;font-size:54.3cqh;font-weight:500;line-height:1}
.dk-hero-card span{font-size:14px;font-size:17.3cqh;color:#d6cfc1;line-height:1.3;white-space:nowrap;margin-top:-10px;margin-top:-12.4cqh}
.dk-hero-card .dk-bars{height:38px;height:46.9cqh;gap:3px;gap:1.8cqw}
.dk-hero-card .dk-bars b{width:3px;width:1.8cqw}
.dk-hero-card .dk-bars b:nth-child(1){height:14px;height:17.3cqh}
.dk-hero-card .dk-bars b:nth-child(2){height:23px;height:28.4cqh}
.dk-hero-card .dk-bars b:nth-child(3){height:19px;height:23.5cqh}
.dk-hero-card .dk-bars b:nth-child(4){height:38px;height:46.9cqh}
.dk-bars{display:flex;align-items:flex-end;gap:4px;height:26px}
.dk-bars b{width:4px;background:var(--gold);border-radius:2px;display:block}
.dk-bars b:nth-child(1){height:10px}.dk-bars b:nth-child(2){height:18px}.dk-bars b:nth-child(3){height:14px}.dk-bars b:nth-child(4){height:24px}
/* Hero scroll cue: hidden — the corrected hero band is only ~500px tall
   and the buttons end ~27px above its bottom edge, so the 32px cue would
   overlap the "Explore Our Work" button. The FIRST reference screenshot
   has no scroll cue inside the hero either. */
.dk-scroll{display:none;position:absolute;z-index:3;left:clamp(20px,4vw,56px);bottom:26px;align-items:center;gap:10px;font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:var(--muted)}
.dk-mouse{width:20px;height:32px;border:1px solid rgba(243,237,225,.4);border-radius:12px;display:inline-flex;justify-content:center;padding-top:6px}
.dk-mouse i{width:3px;height:8px;border-radius:3px;background:var(--gold);display:block;animation:dkscroll 1.8s ease-in-out infinite}
@keyframes dkscroll{0%{transform:translateY(0);opacity:1}70%{transform:translateY(10px);opacity:0}100%{opacity:0}}
/* ================================================================
   DESKTOP PROPORTIONAL SCALING (min-width:821px) — the hero is a
   fixed 1234px-wide reference composition, so above the verified
   1280px width every hero length scales with the viewport (anchored
   at its 1280px value, with that value as a max() floor so nothing
   shrinks below 1280px). Below 821px the base rules above apply
   unchanged (tablet/mobile were verified as-is). EN only lifts the
   67px headline cap above 1280px (5.23vw); FR/AR keep their caps.
   ================================================================ */
@media (min-width:821px){
  html[lang="en"] .dk-hero h1{font-size:5.23vw;max-width:56vw;margin-bottom:.94vw}
  /* EN text block sits 1.4% of the hero height lower than the shared
     24% line (7px at the 500px band): measured ink tops put the EN
     headline glyphs 7px above the Arabic ones at desktop and tablet
     (EN 159 vs AR 166 at 1280px) because the EN headline's tighter
     line-height lifts its glyphs inside the same box. The extra
     offset aligns the EN eyebrow/headline ink with the Arabic
     vertical rhythm under the logo/navbar. EN only; FR/AR keep 24%. */
  html[lang="en"] .dk-hero-inner{padding-top:calc(max(500px,39.06vw)*.254)}
  html[lang="en"] .dk-hero-sub{margin-bottom:2.34vw}
  .dk-nav .dk-brand-img{height:4.14vw}
  [dir="rtl"] .dk-nav .dk-brand-img{transform:translateX(8.37vw)}
  .dk-eyebrow{font-size:max(12px,.94vw);margin-bottom:max(14px,1.09vw);gap:max(14px,1.09vw)}
  .dk-eyebrow-line{width:max(64px,5vw)}
  .dk-hero-sub{font-size:max(15px,1.4vw);max-width:max(520px,40.63vw)}
  .dk-hero-actions{gap:max(26px,2.03vw)}
  .dk-hero-actions .dk-btn{padding:max(12px,.94vw) max(28px,2.19vw);font-size:max(14px,1.09vw)}
  .dk-hero-actions .dk-play{width:max(42px,3.28vw);height:max(42px,3.28vw)}
  .dk-reel-btn{gap:max(12px,.94vw);font-size:max(14px,1.09vw)}
  /* The "06" card needs no vw rules here: its inner sizes are cqh/cqw
     off the card itself, so they track the card (and the photo) at
     every width, in every language. */
  .dk-bars{height:max(26px,2.03vw);gap:max(4px,.31vw)}
  .dk-bars b{width:max(4px,.31vw)}
  .dk-bars b:nth-child(1){height:max(10px,.78vw)}.dk-bars b:nth-child(2){height:max(18px,1.41vw)}.dk-bars b:nth-child(3){height:max(14px,1.09vw)}.dk-bars b:nth-child(4){height:max(24px,1.88vw)}
}
/* golden scroll LED — vertical section indicator on the right edge, like the reference */
.dk-led{position:fixed;right:22px;top:50%;transform:translateY(-50%);z-index:55;display:flex;flex-direction:column;align-items:center;gap:18px}
.dk-led-line{position:absolute;top:8px;bottom:8px;width:1px;background:rgba(243,237,225,.16)}
.dk-led-dot{position:relative;width:7px;height:7px;border-radius:50%;border:0;padding:0;background:rgba(243,237,225,.35);transition:background .3s,box-shadow .3s,transform .3s}
.dk-led-dot:hover{background:var(--gold)}
.dk-led-dot.on{background:var(--gold);transform:scale(1.4);box-shadow:0 0 10px rgba(216,185,138,.75),0 0 3px rgba(216,185,138,.9)}
@media (max-width:820px){.dk-led{display:none}
.dk-work-arc{display:none}}
/* work — 3 columns x 2 rows, image-led cards exactly like the reference */
.dk-work{position:relative;max-width:1280px;margin:0 auto;padding:44px clamp(20px,4vw,56px) 40px;border-top:0}
/* Faint golden arc behind the Projects grid, exactly like the FIRST
   reference screenshot: a large thin gold circle mostly off-screen left,
   its right edge sweeping through the far-left margin behind the first
   card row. Reference (1234px wide): warm glow at x 0-56, y 694-762 —
   a near-vertical faint arc. This circle (1000px, center at
   section-relative (60,290)) puts its edge at x 55-60 across the first
   row. It sits behind the cards, so it only shows in the left margin,
   like the reference. Hidden on phones. */
.dk-work-arc{position:absolute;left:-950px;top:-210px;width:1000px;height:1000px;border-radius:50%;border:1px solid rgba(216,185,138,.45);box-shadow:0 0 100px rgba(216,185,138,.3),inset 0 0 80px rgba(216,185,138,.12);pointer-events:none;z-index:0}
/* Broad warm glow bathing the far-left margin behind the first card row,
   like the FIRST reference: the reference's left margin is warmly lit
   (mean R ~29 over x 0-50), not just a thin line. Centred on the arc's
   brightest zone (section-relative (0,285)). */
.dk-work-glow{position:absolute;left:-260px;top:25px;width:520px;height:520px;border-radius:50%;background:radial-gradient(ellipse 240px 170px at 50% 50%,rgba(216,185,138,.12),rgba(216,185,138,.035) 60%,transparent 75%);pointer-events:none;z-index:0}
.dk-work-head,.dk-grid{position:relative;z-index:1}
.dk-work-head{display:flex;align-items:baseline;gap:22px;flex-wrap:wrap;margin-bottom:34px}
.dk-work-head h2{font-size:clamp(30px,3.6vw,44px);margin:0;font-weight:500}
.dk-work-rule{flex:1;height:1px;background:linear-gradient(90deg,var(--line),transparent);min-width:60px}
.dk-work-head p{color:var(--muted);font-size:14px;margin:0}
.dk-work-arrows{display:flex;gap:10px;margin-left:auto}
.dk-work-arrows button{width:44px;height:44px;border-radius:50%;border:1px solid var(--line2);background:transparent;color:var(--ivory);font-size:16px;transition:border-color .2s,background .2s}
.dk-work-arrows button:hover{border-color:var(--gold);background:rgba(216,185,138,.1)}
.dk-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:40px 22px}
/* ---- 3D showroom: each project is a floating browser mockup ---- */
/* The stage sets the perspective; the mockup itself rotates on pointer
   position (CSS vars --rx/--ry, set from JS, mouse only). The float
   animation lives on a separate wrapper so it never fights the tilt.
   Chrome bar + screen sit on different translateZ planes for real
   depth; the floor shadow and the faded reflection sell the float. */
.dk-show{position:relative}
.dk-show-stage{position:relative;perspective:1300px;perspective-origin:50% 28%}
.dk-show-float{animation:dkfloat 7s ease-in-out infinite;animation-delay:calc(var(--i,0)*-1.3s)}
/* The float pauses the moment the user reaches for a mockup — a moving
   click target is bad UX (and it lets the tilt settle under the cursor). */
.dk-show:hover .dk-show-float,.dk-show:focus-within .dk-show-float{animation-play-state:paused}
@keyframes dkfloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
.dk-browser{position:relative;display:block;width:100%;padding:0;border:1px solid rgba(243,237,225,.14);border-radius:14px;background:#0b0b0e;cursor:pointer;overflow:hidden;transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transform-style:preserve-3d;transition:transform .18s ease-out,border-color .3s ease,box-shadow .3s ease;box-shadow:0 24px 50px rgba(0,0,0,.55),0 4px 14px rgba(0,0,0,.5);will-change:transform}
.dk-show.active .dk-browser{border-color:rgba(216,185,138,.65);box-shadow:0 30px 70px rgba(0,0,0,.65),0 0 0 1px rgba(216,185,138,.25),0 0 42px rgba(216,185,138,.14)}
.dk-browser-bar{display:flex;align-items:center;gap:10px;padding:9px 12px;background:linear-gradient(180deg,#1b1b1f,#121215);border-bottom:1px solid rgba(243,237,225,.08);transform:translateZ(28px)}
.dk-browser-dots{display:flex;gap:6px;flex:0 0 auto}
.dk-browser-dots i{width:9px;height:9px;border-radius:50%;background:#3a3a40}
.dk-browser-dots i:first-child{background:#e0655a}
.dk-browser-dots i:nth-child(2){background:#e8b93e}
.dk-browser-dots i:nth-child(3){background:#5ec46a}
.dk-browser-url{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center;font-size:11px;letter-spacing:.02em;color:#8f887a;background:rgba(255,255,255,.05);border:1px solid rgba(243,237,225,.07);border-radius:999px;padding:4px 12px}
.dk-browser-live{flex:0 0 auto;font-size:10px;font-weight:800;letter-spacing:.12em;color:var(--gold)}
.dk-browser-screen{position:relative;display:block;overflow:hidden;transform:translateZ(14px)}
.dk-browser-screen img{width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top center;filter:saturate(.96)}
.dk-browser-sheen{position:absolute;inset:0;background:linear-gradient(115deg,transparent 32%,rgba(255,255,255,.13) 46%,rgba(255,255,255,.04) 56%,transparent 70%);pointer-events:none}
.dk-show-shadow{position:absolute;left:50%;bottom:2px;width:66%;height:24px;transform:translateX(calc(-50% + var(--shx,0px)));background:radial-gradient(ellipse at center,rgba(0,0,0,.8),transparent 70%);filter:blur(7px);pointer-events:none;z-index:0}
.dk-show-reflect{display:block;height:56px;overflow:hidden;margin-top:3px;-webkit-mask-image:linear-gradient(180deg,rgba(0,0,0,.4),transparent 85%);mask-image:linear-gradient(180deg,rgba(0,0,0,.4),transparent 85%);opacity:.55;pointer-events:none}
.dk-show-reflect img{width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top center;transform:scaleY(-1);filter:saturate(.9)}
.dk-show-cap{padding:16px 4px 0}
.dk-show-cat{font-size:12px;letter-spacing:.08em;color:#efe8d8}
.dk-show-cat b{color:var(--gold);font-weight:700}
.dk-show-cap-row{display:flex;align-items:flex-end;gap:14px;margin-top:9px}
.dk-show-open{flex:1;min-width:0;padding:0;border:0;background:none;text-align:start;color:inherit}
.dk-show-open h3{margin:0;font-size:19px;letter-spacing:.04em;text-transform:uppercase}
.dk-show-open p{margin:5px 0 0;color:#cfc8ba;font-size:13.5px;line-height:1.5}
.dk-show-go{flex:0 0 auto;width:42px;height:42px;border-radius:50%;border:1px solid rgba(243,237,225,.55);display:flex;align-items:center;justify-content:center;color:var(--ivory);background:rgba(5,5,5,.35);backdrop-filter:blur(6px);font-size:16px;transition:background .2s,border-color .2s,transform .2s}
@media (hover:hover){
  .dk-browser:hover{border-color:rgba(216,185,138,.55)}
  .dk-show:hover .dk-show-go{background:var(--gold);border-color:var(--gold);color:#0a0a0a;transform:rotate(-45deg)}
  .dk-show:hover .dk-show-open h3{color:var(--gold)}
}
/* story — "Every brand has a story." scroll-driven, minimal */
.dk-story{max-width:1280px;margin:0 auto;padding:96px clamp(20px,4vw,56px);border-top:1px solid var(--line2)}
.dk-story-inner{max-width:1280px;margin:0 auto}
.dk-story-head{max-width:720px;margin-bottom:44px}
.dk-story-head h2{font-size:clamp(30px,4vw,46px);margin:14px 0 0;font-weight:500}
.dk-story-grid{display:grid;grid-template-columns:1.05fr 1fr;gap:56px;align-items:start}
.dk-story-visual{position:sticky;top:96px;aspect-ratio:16/11;border-radius:18px;overflow:hidden;border:1px solid var(--line2);background:var(--panel)}
.dk-story-visual img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .9s ease}
.dk-story-visual img.on{opacity:1}
.dk-story-count{position:absolute;right:16px;bottom:14px;z-index:2;font-family:var(--font-mono),monospace;font-size:12px;letter-spacing:.14em;color:var(--ivory);background:rgba(5,5,5,.55);border:1px solid rgba(243,237,225,.16);border-radius:999px;padding:7px 12px;backdrop-filter:blur(6px)}
.dk-story-chapters{display:flex;flex-direction:column}
.dk-chapter{display:flex;gap:22px;padding:30px 6px;border-top:1px solid var(--line2);cursor:pointer;opacity:.45;transition:opacity .4s ease}
.dk-chapter:last-child{border-bottom:1px solid var(--line2)}
.dk-chapter.active{opacity:1}
.dk-chapter-num{font-family:var(--font-serif),Georgia,serif;font-size:26px;color:var(--gold);line-height:1.1;min-width:44px}
.dk-chapter h3{font-size:21px;margin:2px 0 10px}
.dk-chapter p{margin:0;color:var(--muted);font-size:15px;line-height:1.7}
/* partners — Selected Concepts, ivory wordmarks only */
.dk-partners{max-width:1280px;margin:0 auto;padding:72px clamp(20px,4vw,56px) 8px;text-align:center}
.dk-partners .dk-eyebrow{justify-content:center}
.dk-partners-note{color:var(--muted);font-size:14px;margin:0 0 30px}
.dk-partners-row{display:flex;align-items:center;justify-content:center;gap:0;flex-wrap:wrap;border-top:1px solid var(--line2);border-bottom:1px solid var(--line2)}
.dk-partner{padding:26px 28px;font-size:15px;letter-spacing:.18em;text-transform:uppercase;color:#cfc8ba;background:none;border:0;border-left:1px solid var(--line2);transition:color .2s}
.dk-partner:first-child{border-left:0}
.dk-partner:hover{color:var(--gold)}
.dk-partner.serif{font-family:var(--font-serif),Georgia,serif;letter-spacing:.1em;font-size:17px}
.dk-partner.black{font-weight:800;letter-spacing:.06em}
/* sections */
.dk-sec{max-width:1280px;margin:0 auto;padding:88px clamp(20px,4vw,56px)}
.dk-sec-head{max-width:720px;margin-bottom:38px}
.dk-sec-head h2{font-size:clamp(30px,4vw,46px);margin:14px 0 0;font-weight:500}
.dk-sec-sub{color:var(--muted);font-size:16px;line-height:1.65;margin:12px 0 0}
.dk-about{max-width:1280px;margin:0 auto;padding:88px clamp(20px,4vw,56px);border-top:1px solid var(--line2)}
.dk-about h2{font-size:clamp(30px,4vw,46px);margin:14px 0 18px;font-weight:500}
.dk-about-body{color:#cfc8ba;font-size:17px;line-height:1.75;max-width:760px;margin:0 0 34px}
.dk-about-stats{display:flex;gap:0;border-top:1px solid var(--line2);padding-top:28px;flex-wrap:wrap}
.dk-about-stats div{flex:1;min-width:180px;padding:0 22px;border-left:1px solid var(--line2)}
.dk-about-stats div:first-child{border-left:0;padding-left:0}
.dk-about-stats strong{display:block;font-family:var(--font-serif),Georgia,serif;font-size:38px;font-weight:500;color:var(--gold)}
.dk-about-stats span{font-size:13px;color:var(--muted);line-height:1.5}
.dk-grid4{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.dk-svc{border:1px solid var(--line2);border-radius:16px;padding:26px 22px;background:var(--panel);transition:border-color .25s,transform .25s}
.dk-svc:hover{border-color:rgba(216,185,138,.5);transform:translateY(-4px)}
.dk-svc-num{font-family:var(--font-mono),monospace;font-size:12px;color:var(--gold);letter-spacing:.1em}
.dk-svc h3{font-size:19px;margin:16px 0 10px}
.dk-svc p{margin:0;color:var(--muted);font-size:14px;line-height:1.65}
.dk-steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:18px;counter-reset:step}
.dk-steps li{border-top:1px solid var(--line);padding-top:20px}
.dk-step-num{display:inline-flex;width:38px;height:38px;border-radius:50%;border:1px solid var(--gold);color:var(--gold);align-items:center;justify-content:center;font-family:var(--font-serif),Georgia,serif;font-size:17px;margin-bottom:16px}
.dk-steps h3{font-size:17px;margin:0 0 8px}
.dk-steps p{margin:0;color:var(--muted);font-size:13.5px;line-height:1.6}
.dk-plans{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.dk-plan{border:1px solid var(--line2);border-radius:18px;padding:30px 26px;background:var(--panel);position:relative;display:flex;flex-direction:column}
.dk-plan.pop{border-color:rgba(216,185,138,.6);background:linear-gradient(180deg,rgba(216,185,138,.09),rgba(16,16,19,1) 55%)}
.dk-pop{position:absolute;top:-13px;left:26px;background:var(--gold);color:#0a0a0a;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;border-radius:999px;padding:6px 12px}
.dk-plan h3{font-size:18px;margin:6px 0 10px}
.dk-price{font-family:var(--font-serif),Georgia,serif;font-size:44px;margin:0 0 20px;color:var(--ivory)}
.dk-price span{font-size:15px;font-family:var(--font-body),sans-serif;color:var(--muted)}
.dk-plan ul{list-style:none;margin:0 0 26px;padding:0;display:flex;flex-direction:column;gap:10px;flex:1}
.dk-plan li{font-size:14px;color:#cfc8ba;padding-left:22px;position:relative;line-height:1.5}
.dk-plan li::before{content:"✓";position:absolute;left:0;color:var(--gold);font-size:13px}
.dk-plan-btn{width:100%}
/* contact */
.dk-contact{max-width:1280px;margin:0 auto;padding:40px clamp(20px,4vw,56px) 96px}
.dk-banner{position:relative;overflow:hidden;border:1px solid var(--line2);border-radius:22px;background:var(--panel2);padding:52px clamp(24px,4vw,56px);display:flex;align-items:center;justify-content:space-between;gap:28px;flex-wrap:wrap}
.dk-banner-arc{position:absolute;left:-170px;bottom:-190px;width:320px;height:320px;border-radius:50%;border:2px solid rgba(216,185,138,.9);box-shadow:0 0 120px rgba(216,185,138,.5),inset 0 0 80px rgba(216,185,138,.25);pointer-events:none}
/* Second, fainter concentric arc — the reference banner shows two arcs:
   a bright one and a fainter parallel one sweeping the same way. */
.dk-banner-arc2{position:absolute;left:-210px;bottom:-230px;width:400px;height:400px;border-radius:50%;border:1px solid rgba(216,185,138,.3);box-shadow:0 0 70px rgba(216,185,138,.14);pointer-events:none}
/* Broad warm halo filling the banner's left third, like the FIRST
   reference: the reference banner glows warm gold around the arc, not
   just along the thin line. */
.dk-banner-glow{position:absolute;left:-140px;top:-90px;width:620px;height:380px;background:radial-gradient(ellipse at 40% 50%,rgba(216,185,138,.38),rgba(216,185,138,.16) 40%,rgba(216,185,138,.05) 65%,transparent 80%);pointer-events:none}
.dk-banner h2{font-size:clamp(26px,3.4vw,38px);margin:0 0 10px;font-weight:500;position:relative}
.dk-banner p{margin:0;color:var(--muted);font-size:15px;position:relative}
.dk-banner .dk-btn{position:relative}
.dk-form-wrap{margin-top:56px;display:grid;grid-template-columns:1fr 1.2fr;gap:48px;align-items:start}
.dk-form-head h2{font-size:clamp(28px,3.4vw,40px);margin:14px 0 12px;font-weight:500}
.dk-contact-lines{margin-top:22px;font-size:14px;color:var(--muted)}
.dk-form{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.dk-form label{display:flex;flex-direction:column;gap:8px;font-size:13px;font-weight:600;color:#cfc8ba}
.dk-form input,.dk-form select,.dk-form textarea{background:#0d0d10;border:1px solid var(--line2);border-radius:12px;padding:13px 14px;color:var(--ivory);font-size:14px;font-family:inherit;width:100%;box-sizing:border-box}
.dk-form input:focus,.dk-form select:focus,.dk-form textarea:focus{outline:none;border-color:var(--gold)}
.dk-form select option{background:#0d0d10}
.dk-full{grid-column:1/-1}
.dk-err{grid-column:1/-1;color:#e8a49a;font-size:13px;margin:0}
.dk-ok{border:1px solid rgba(216,185,138,.5);border-radius:16px;padding:28px;background:rgba(216,185,138,.07)}
.dk-ok strong{font-size:18px}
.dk-ok p{color:var(--muted);line-height:1.6}
.dk-ok-detail{color:var(--gold) !important;font-family:var(--font-mono),monospace;font-size:13px}
/* footer — one row like the reference: brand left, nav center, socials right */
.dk-footer{border-top:1px solid var(--line2);padding:44px clamp(20px,4vw,56px) 34px}
.dk-footer-row{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:20px}
.dk-footer-row .dk-brand{justify-self:start}
.dk-footer-nav{display:flex;gap:28px;font-size:14px;justify-self:center}
.dk-footer-nav a{color:#cfc8ba}
.dk-footer-nav a:hover{color:var(--gold)}
.dk-social{display:flex;gap:14px;align-items:center;justify-self:end}
.dk-social a{width:40px;height:40px;border-radius:50%;border:1px solid var(--line2);display:flex;align-items:center;justify-content:center;color:#cfc8ba;transition:border-color .2s,color .2s}
.dk-social a:hover{border-color:var(--gold);color:var(--gold)}
.dk-footer-tag{color:var(--muted);font-size:14px;margin:18px 0 0;text-align:center}
.dk-rights{color:var(--muted);font-size:12px;margin:8px 0 0;text-align:center}
/* modals */
.dk-modal{position:fixed;inset:0;z-index:100;background:rgba(0,0,0,.82);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px}
.dk-modal-box{width:min(1100px,100%);max-height:92vh;display:flex;flex-direction:column;background:#0d0d10;border:1px solid var(--line);border-radius:18px;overflow:hidden}
.dk-modal-head{display:flex;align-items:center;gap:16px;padding:14px 18px;border-bottom:1px solid var(--line2);flex-wrap:wrap}
.dk-modal-head>div:first-child{display:flex;flex-direction:column;gap:2px;margin-right:auto}
.dk-modal-head strong{font-size:16px;text-transform:uppercase;letter-spacing:.04em}
.dk-modal-head span{font-size:12px;color:var(--muted)}
.dk-modal-visit{padding:10px 18px;font-size:13px}
.dk-modal-x{width:38px;height:38px;border-radius:50%;border:1px solid var(--line2);background:transparent;color:var(--ivory);font-size:15px}
.dk-modal-x:hover{border-color:var(--gold);color:var(--gold)}
.dk-modal-frame{flex:1;min-height:0;background:#000}
.dk-modal-frame iframe{width:100%;height:100%;min-height:62vh;border:0;display:block;background:#fff}
.dk-modal-frame.mobile iframe{max-width:400px;margin:0 auto;display:block;border-left:1px solid var(--line2);border-right:1px solid var(--line2)}
.dk-modal-frame.tablet iframe{max-width:820px;margin:0 auto;display:block;border-left:1px solid var(--line2);border-right:1px solid var(--line2)}
.dk-device{display:inline-flex;border:1px solid var(--line2);border-radius:999px;overflow:hidden;background:#0d0d10}
.dk-device button{border:0;background:transparent;padding:9px 16px;font-size:12px;font-weight:700;color:var(--muted)}
.dk-device button.on{background:var(--gold);color:#0a0a0a}
.dk-reel-box{width:min(1000px,100%)}
.dk-reel-track{display:flex;gap:16px;padding:22px;overflow-x:auto;animation:dkreel 36s linear infinite}
.dk-reel-track:hover{animation-play-state:paused}
@keyframes dkreel{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.dk-reel-frame{flex:0 0 300px;border:1px solid var(--line2);border-radius:14px;overflow:hidden;background:#000;padding:0;text-align:left;transition:border-color .2s}
.dk-reel-frame:hover{border-color:var(--gold)}
.dk-reel-frame img{width:100%;aspect-ratio:16/10;object-fit:cover}
.dk-reel-frame span{display:block;padding:12px 14px;font-size:13px;font-weight:700;color:var(--ivory);background:#0d0d10}
@media (max-width: 960px){
  .dk-nav{grid-template-columns:1fr auto}
  .dk-links{display:none}
  .dk-burger{display:block}
  .dk-mmenu{display:flex}
  .dk-grid{grid-template-columns:repeat(2,1fr)}
  .dk-grid4,.dk-steps,.dk-plans{grid-template-columns:repeat(2,1fr)}
  .dk-form-wrap{grid-template-columns:1fr}
  .dk-story-grid{grid-template-columns:1fr;gap:28px}
  .dk-story-visual{position:relative}
  /* Tablet: the photo is the same 677px wide as desktop (hero height is
     clamped at 500px), so the card keeps the desktop % box over the baked
     card; its content scales with the card itself (cqh/cqw), so no
     tablet overrides are needed. Bars stay visible. */
  .dk-hero{display:block}
  .dk-scroll{display:none}
  .dk-footer-row{grid-template-columns:1fr;justify-items:center;gap:16px}
  .dk-footer-row .dk-brand,.dk-footer-nav,.dk-social{justify-self:center}
}
/* RTL logo below 821px: the img is 46px tall there, so its transparent
   right padding is 93px — translate it right by that much so the
   visible glyphs land at the mirrored reference position. (Above
   821px the desktop block uses 8.37vw, which scales with the img.) */
@media (max-width:820px){[dir="rtl"] .dk-nav .dk-brand-img{transform:translateX(93px)}}
/* EN tablet: same +1.4% hero-height text offset as desktop (7px at
   the 500px band), aligning EN headline ink with the Arabic rhythm.
   FR/AR tablet keep the shared 24% padding. */
@media (min-width:621px) and (max-width:820px){
  html[lang="en"] .dk-hero-inner{padding-top:calc(min(max(500px,39vw),640px)*.254)}
}
@media (max-width: 620px){
  .dk-grid,.dk-grid4,.dk-steps,.dk-plans{grid-template-columns:1fr}
  .dk-form{grid-template-columns:1fr}
  .dk-hero-inner{padding-top:40svh;padding-bottom:64px}
  /* EN phones: headline ink measured 5px above the Arabic position;
     nudge the EN text block down to match. FR/AR unchanged. */
  html[lang="en"] .dk-hero-inner{padding-top:calc(40svh + 5px)}
  .dk-hero{justify-content:flex-start;height:auto;min-height:100svh}
  .dk-hero h1{font-size:42px}
  /* EN desktop rule (67px) has higher specificity than the 42px rule
     above, so it must be restated here for phones. */
  html[lang="en"] .dk-hero h1{font-size:42px;line-height:1.14}
  /* Photo keeps its true aspect ratio on phones too, so the baked "06"
     card stays at 61-91% x, 66-88% y of the panel — the live card below
     covers it exactly (same % box as desktop). Text starts below the
     photo (40svh padding). height:auto is required: the base rule sets
     height:100%, and with both width and height set the aspect-ratio
     would be ignored and the photo stretched. The card content scales
     with the card itself (cqh/cqw); only the label gets a readability
     bump (10px instead of the scaled 8px) and the bars stay hidden,
     as before. */
  .dk-hero-photo{width:100%;height:auto}
  .dk-hero-card span{font-size:10px}
  .dk-hero-card .dk-bars{display:none}
  .dk-talk{display:none}
  /* Phones: keep the open language menu compact so that in RTL it
     clears the hero "06" card (menu anchored to the button's inline
     end would otherwise overlap the card's top-left corner in AR). */
  .dk-lang-menu{min-width:144px}
  .dk-lang-menu button{padding:9px 12px}
  .dk-work-arrows{display:none}
  .dk-modal-frame iframe{min-height:56vh}
  .dk-hero-arc{display:none}
}

/* ================================================================
   FR / AR PARITY — scoped fixes only. The English version is the
   approved master and is NOT touched by anything below: every rule
   here is scoped to html[lang="fr"], [dir="rtl"], or the mobile
   menu language row (which only renders inside the burger menu).
   ================================================================ */

/* 1. FR desktop hero grows with its longer headline so the CTA buttons
   are never clipped below the band. EN keeps its fixed 500px band. */
html[lang="fr"] .dk-hero{height:auto;min-height:clamp(500px,39.06vw,640px)}
/* 1b. AR keeps the 640px hero cap (only EN scales uncapped — only EN
   has a reference to match). */
html[lang="ar"] .dk-hero{height:clamp(500px,39.06vw,640px)}

/* 2. Arabic font: Noto Sans Arabic (already bundled via next/font in
   app/layout.tsx) with comfortable spacing, RTL only. EN typography
   (Archivo / Fraunces) is unchanged. */
[dir="rtl"] .dk{font-family:var(--font-arabic-body),"Noto Sans Arabic",var(--font-body),Archivo,system-ui,sans-serif}
[dir="rtl"] .dk h1,[dir="rtl"] .dk h2,[dir="rtl"] .dk h3,[dir="rtl"] .dk em,[dir="rtl"] .dk-hero-card strong,[dir="rtl"] .dk-price,[dir="rtl"] .dk-about-stats strong,[dir="rtl"] .dk-chapter-num,[dir="rtl"] .dk-step-num{font-family:var(--font-arabic-body),"Noto Sans Arabic",sans-serif}
/* 2b. Letter-spacing breaks Arabic joining: with the base .32em the
   eyebrow renders as disconnected letters ("ا س ت و د ي و") in every
   section kicker. And letter-spacing:0 alone is NOT enough: the eyebrow
   font is IBM Plex Mono, which has no Arabic glyphs at all, so the
   letters stay isolated even at normal spacing (proven in the browser:
   text width 87px in mono vs 66px in Noto Sans Arabic, zoomed screenshot
   shows the join only after the font switch). RTL eyebrows therefore get
   the Arabic font as well as no letter-spacing. .dk-ok-detail (the order
   confirmation line, e.g. "المميز — 4,900 MAD …") is the same mono font
   carrying Arabic text, so it gets the Arabic font too. Verified: .08em
   still joins fine, so .dk-pop/.dk-card-cat need no change. */
[dir="rtl"] .dk-eyebrow{font-family:var(--font-arabic-body),"Noto Sans Arabic",sans-serif;letter-spacing:0}
[dir="rtl"] .dk-ok-detail{font-family:var(--font-arabic-body),"Noto Sans Arabic",sans-serif}

/* 3. RTL hero mirror — photo panel to the left, text block on the
   right over the black background: the same composition as EN,
   mirrored. The "06" card sits on the left (see the card rule below);
   the Arabic photograph has the baked-in card removed so no duplicate
   shows where the live card used to cover it. */
[dir="rtl"] .dk-hero-photo{right:auto;left:0}
[dir="rtl"] .dk-hero-img{-webkit-mask-image:linear-gradient(270deg,transparent 0,#000 12%);mask-image:linear-gradient(270deg,transparent 0,#000 12%)}
[dir="rtl"] .dk-hero-shade{background:linear-gradient(270deg,rgba(5,5,5,.97) 0%,rgba(5,5,5,.9) 26%,rgba(5,5,5,.30) 40%,rgba(5,5,5,.06) 55%,rgba(5,5,5,.02) 70%,rgba(5,5,5,0) 85%),linear-gradient(0deg,rgba(5,5,5,.12) 0%,rgba(5,5,5,0) 22%),linear-gradient(180deg,rgba(5,5,5,.25) 0%,rgba(5,5,5,0) 24%)}
[dir="rtl"] .dk-hero-glow{right:auto;left:-6%}
/* RTL card is the horizontal MIRROR of English (user direction
   2026-12-12), inside AND out: the whole card sits on the LEFT of the
   hero (EN: bottom-right, right edge 60px from the viewport edge at
   1280px; AR: left edge the same 60px from the left edge), with gold
   bars on the LEFT inside it, "06" on the RIGHT, the Arabic label
   directly below the digits, right-aligned. direction:rtl makes the
   card's flex row run right-to-left (text block first = right, bars
   last = left; the bars group mirrors too, tallest bar at the far
   left like EN's far right), and the side paddings swap so the
   insets mirror exactly (text 4.4% from its edge, bars 1.3%).
   Position: left is relative to the photo panel (anchored left in
   RTL, so panel left = viewport left). The photo carries a 1.06
   parallax scale in the switched-to-Arabic state, which pulls a
   left-side card ~20px further left, so the offset is 11.7% of the
   panel (not the naive 8.9% mirror of EN's 61%) — measured rendered
   left edge 60px at 1280px, 35px on phones (EN right gaps: 60/35px).
   Above ~1640px the AR hero height caps at 640px while EN keeps
   scaling, so the 6.34vw term takes over to hold the mirrored gap
   (measured ~98px at 1920px vs EN's 91px). Card size, glass, border,
   blur and type are unchanged; the content box keeps the same width,
   so the cqh/cqw inner sizes are identical. The baked-in card this
   uncovers is removed from the Arabic photograph (HERO_IMG_AR).
   EN/FR untouched. */
[dir="rtl"] .dk-hero-card{direction:rtl;padding:0 4.4% 4% 1.3%;left:max(11.7%,6.34vw)}
/* The baked "06" is a serif numeral. In RTL the strong inherits the
   Arabic body font (the long RTL font rule above), whose digits render
   ~17% smaller and sit higher, so the live digits would not cover the
   baked ones (measured AR tablet: 55px tall vs baked 65px, 12px high
   at the bottom; AR desktop the same way). Force the serif here — the
   strong holds only the digits "06", no Arabic text — so the digits
   match the baked ones in every language. */
[dir="rtl"] .dk-hero-card strong{font-family:var(--font-serif),Georgia,serif}
/* 3b. On phones the photo sits on top and the text below, so the
   desktop side-to-side shade gradient is wrong in RTL: it darkens the
   right side of the photo, where the "06" card sits, until the card
   text is nearly unreadable (measured max brightness 92 vs 233 in EN
   mobile). On mobile RTL keep only the vertical fades. EN mobile is
   untouched. */
@media (max-width:620px){[dir="rtl"] .dk-hero-shade{background:linear-gradient(0deg,rgba(5,5,5,.12) 0%,rgba(5,5,5,0) 22%),linear-gradient(180deg,rgba(5,5,5,.25) 0%,rgba(5,5,5,0) 24%)}}

/* RTL tablet: the live card must stay VISIBLE (never hidden) and must
   not cover Arabic text. Measured 2026-12-11: at 621-1030px the
   right-aligned Arabic buttons reach into the card zone, so at hero
   500px the card would sit behind the buttons; above ~1050px the
   buttons clear the card at hero 500px. Fix for 621-1060px: grow the
   hero to 660px — the card's top (66.4% = 438px) then clears the
   buttons (bottom at most ~417px) — and anchor the photo to the RIGHT
   (unchanged composition). Since 2026-12-12 the card sits on the LEFT
   (mirror of EN), so its left offset is computed against the
   right-anchored 894px photo panel: calc(970px - 100vw) puts the
   rendered left edge at 60px at 768px (EN tablet right gap: 60px),
   staying on the left across the whole 621-1060px range (measured
   ~44-70px). The card's inner sizes scale with the card itself
   (cqh/cqw), so no digit/padding overrides are needed here. The text
   block does not move: the inner padding-top stays 120px (the base
   calc is already 120px in this range). Do NOT hide the card at any
   width in any language. */
@media (min-width:621px) and (max-width:1060px){
  html[lang="ar"] .dk-hero{height:660px}
  [dir="rtl"] .dk-hero-photo{left:auto;right:0}
  [dir="rtl"] .dk-hero-card{left:calc(970px - 100vw)}
  /* The RTL shade is dark on the RIGHT, and at tablet widths the card
     sits in its dark zone (measured: the live "06" peaked at 164
     brightness instead of 228 — the shade was dimming the card's own
     text, because the card lives inside the photo's stacking context
     and the shade paints above the photo). The headline/buttons sit
     above the shade (z-index 2) so they are never dimmed; only the
     card's text is. Fade the shade out below 50% of the hero height
     — the headline ends at 43% so it keeps its darkened backdrop,
     while the card (top 66.4%, digits from ~72%) sits in the clear zone. */
  [dir="rtl"] .dk-hero-shade{-webkit-mask-image:linear-gradient(180deg,#000 0,#000 50%,transparent 65%);mask-image:linear-gradient(180deg,#000 0,#000 50%,transparent 65%)}
}

/* 4. RTL mirrors for the decorative arcs and glows (left <-> right). */
[dir="rtl"] .dk-work-arc{left:auto;right:-950px}
[dir="rtl"] .dk-work-glow{left:auto;right:-260px}
[dir="rtl"] .dk-banner-arc{left:auto;right:-170px}
[dir="rtl"] .dk-banner-arc2{left:auto;right:-210px}
[dir="rtl"] .dk-banner-glow{left:auto;right:-140px}

/* 5. RTL mirrors for the showroom caption: the circular arrow sits at
   the inline end, and its hover turn mirrors too. */
[dir="rtl"] .dk-show-go{transform:none}
@media (hover:hover){[dir="rtl"] .dk-show:hover .dk-show-go{transform:rotate(45deg)}}

/* 6. RTL separators and markers that are physical in EN. */
[dir="rtl"] .dk-work-rule{background:linear-gradient(270deg,var(--line),transparent)}
[dir="rtl"] .dk-about-stats div{border-left:0;border-right:1px solid var(--line2)}
[dir="rtl"] .dk-about-stats div:first-child{border-right:0;padding-right:0}
[dir="rtl"] .dk-partner{border-left:0;border-right:1px solid var(--line2)}
[dir="rtl"] .dk-partner:first-child{border-right:0}
[dir="rtl"] .dk-plan li{padding-left:0;padding-right:22px}
[dir="rtl"] .dk-plan li::before{left:auto;right:0}
/* 6b. The "Most popular" badge is physical-left (left:26px) in EN; in
   RTL it must sit at the inline-start corner (top-right) like the rest
   of the card content. Verified AR desktop 2026-12-11: badge at x477
   (top-left of the middle card) while the plan name/price are
   right-aligned. EN/FR untouched (rule is [dir="rtl"] only). */
[dir="rtl"] .dk-pop{left:auto;right:26px}
[dir="rtl"] .dk-story-count{right:auto;left:16px}
[dir="rtl"] .dk-modal-head>div:first-child{margin-right:0;margin-left:auto}

/* 7. (removed) The old burger-menu language row is gone: the single
   .dk-lang-drop button in the navbar is visible on phones too. */

/* 8. Reduced motion — the showroom is still fully usable, just still:
   no float, no tilt transition, no reel scroll, no reveal slide. */
@media (prefers-reduced-motion: reduce){
  .dk-show-float{animation:none}
  .dk-browser{transition:border-color .3s ease,box-shadow .3s ease}
  .dk-reel-track{animation:none}
  .reveal{transition:none}
  .dk-show:hover .dk-show-go{transform:none}
}

/* 9. Phones: the showroom stacks to one column (see the 620px block);
   the reflection stays short so the page keeps its rhythm. */
@media (max-width:620px){
  .dk-show-stage{perspective:900px}
  .dk-show-reflect{height:40px}
  .dk-show-cap{padding-top:12px}
  .dk-browser-url{font-size:10px}
}

/* ================================================================
   EXTREME QUALITY LAYER (2026-12-15)
   Atmosphere, editorial hierarchy, micro-interactions, focus and
   contrast refinement below the hero. The approved hero composition,
   floating 06 counter and 3D showroom geometry are untouched; this
   layer only deepens the existing obsidian/champagne/ivory identity.
   ================================================================ */
.dk{--muted:#b3ab9c}
.dk ::selection{background:rgba(216,185,138,.85);color:#0a0a0a}
html{scroll-behavior:smooth}
.dk section[id],.dk footer[id]{scroll-margin-top:84px}
/* visible keyboard focus everywhere (was: form fields only) */
.dk a:focus-visible,.dk button:focus-visible,.dk input:focus-visible,.dk select:focus-visible,.dk textarea:focus-visible{outline:2px solid var(--gold);outline-offset:3px;border-radius:6px}
/* nav: firmer glass once stuck, gold underline sweep on links */
.dk-nav.dk-nav-stuck{background:linear-gradient(180deg,rgba(5,5,5,.96),rgba(5,5,5,.88) 72%,rgba(5,5,5,.55));backdrop-filter:blur(16px) saturate(1.2);border-bottom:1px solid rgba(216,185,138,.14);box-shadow:0 18px 44px rgba(0,0,0,.45)}
.dk-links a{position:relative;padding:6px 0;transition:color .25s}
.dk-links a::after{content:"";position:absolute;left:0;right:100%;bottom:0;height:1px;background:var(--gold);transition:right .38s cubic-bezier(.22,1,.36,1)}
.dk-links a:hover{color:var(--gold)}
.dk-links a:hover::after{right:0}
[dir="rtl"] .dk-links a::after{left:100%;right:0;transition:left .38s cubic-bezier(.22,1,.36,1)}
[dir="rtl"] .dk-links a:hover::after{left:0}
/* buttons: physical press + lift, spring-ish settle */
.dk-btn{transition:transform .28s cubic-bezier(.34,1.4,.64,1),background .25s,color .25s,border-color .25s,box-shadow .28s}
.dk-btn:hover{transform:translateY(-2px);box-shadow:0 14px 34px rgba(0,0,0,.5),0 0 0 1px rgba(216,185,138,.25)}
.dk-btn:active{transform:translateY(0) scale(.98)}
.dk-talk{transition:border-color .25s,background .25s,transform .28s cubic-bezier(.34,1.4,.64,1)}
.dk-talk:hover{border-color:var(--gold);background:rgba(216,185,138,.08);transform:translateY(-1px)}
/* section atmosphere: warm radial fields alternating sides + gold
   hairline that fades at both ends instead of flat black bands */
.dk-story,.dk-about,.dk-sec,.dk-partners,.dk-contact{position:relative}
.dk-story::before,.dk-about::before,.dk-sec::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(900px 480px at 85% 0%,rgba(216,185,138,.07),transparent 62%),radial-gradient(700px 420px at 0% 100%,rgba(14,27,46,.35),transparent 65%)}
.dk-sec:nth-of-type(even)::before{background:radial-gradient(900px 480px at 8% 0%,rgba(216,185,138,.06),transparent 62%),radial-gradient(700px 420px at 100% 100%,rgba(14,27,46,.3),transparent 65%)}
.dk-story{border-top:0}
.dk-story::after,.dk-about::after{content:"";position:absolute;top:0;left:4vw;right:4vw;height:1px;background:linear-gradient(90deg,transparent,rgba(216,185,138,.4),transparent)}
.dk-story-inner,.dk-about>*{position:relative;z-index:1}
/* editorial hierarchy: larger, tighter section headlines */
.dk-story-head h2,.dk-sec-head h2,.dk-about h2{font-size:clamp(32px,4.4vw,54px);line-height:1.08;letter-spacing:-.02em}
.dk-work-head h2{font-size:clamp(32px,3.9vw,48px);letter-spacing:-.02em}
.dk-sec-head,.dk-story-head{max-width:780px}
.dk-about-body{font-size:18px}
/* story: inactive chapters readable, active numeral glows, framed visual */
.dk-chapter{opacity:.62}
.dk-chapter:hover{opacity:.85}
.dk-chapter.active .dk-chapter-num{text-shadow:0 0 22px rgba(216,185,138,.55)}
.dk-story-visual{border-color:rgba(216,185,138,.28);box-shadow:0 34px 80px rgba(0,0,0,.6),0 0 0 1px rgba(216,185,138,.08),0 0 90px rgba(216,185,138,.07)}
/* partners: wash + lift on hover */
.dk-partner{transition:color .25s,background .3s}
.dk-partner:hover{background:linear-gradient(180deg,rgba(216,185,138,.09),rgba(216,185,138,.02))}
/* about stats: serif numerals get presence */
.dk-about-stats strong{font-size:46px;line-height:1}
/* service + plan cards: layered panel, inner highlight, deeper hover */
.dk-svc,.dk-plan{background:linear-gradient(180deg,#141417,#0e0e11 60%);box-shadow:inset 0 1px 0 rgba(243,237,225,.06),0 18px 44px rgba(0,0,0,.4);transition:border-color .3s,transform .34s cubic-bezier(.22,1,.36,1),box-shadow .34s}
.dk-svc:hover{transform:translateY(-6px);box-shadow:inset 0 1px 0 rgba(216,185,138,.18),0 30px 60px rgba(0,0,0,.55),0 0 44px rgba(216,185,138,.08)}
.dk-plan:hover{transform:translateY(-6px);border-color:rgba(216,185,138,.45);box-shadow:inset 0 1px 0 rgba(216,185,138,.16),0 32px 64px rgba(0,0,0,.55)}
.dk-plan.pop{box-shadow:inset 0 1px 0 rgba(216,185,138,.25),0 30px 70px rgba(0,0,0,.6),0 0 60px rgba(216,185,138,.1)}
@media (min-width:961px){.dk-plan.pop{transform:translateY(-10px)}.dk-plan.pop:hover{transform:translateY(-16px)}}
.dk-price{font-size:50px;letter-spacing:-.01em}
.dk-svc-num{display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border:1px solid rgba(216,185,138,.4);border-radius:50%;background:rgba(216,185,138,.06)}
.dk-svc h3{margin-top:20px;font-size:20px}
/* steps: connecting gold thread */
.dk-steps li{position:relative}
.dk-steps li::before{content:"";position:absolute;top:-1px;left:0;width:0;height:1px;background:var(--gold);transition:width .6s cubic-bezier(.22,1,.36,1)}
.dk-steps li:hover::before{width:100%}
[dir="rtl"] .dk-steps li::before{left:auto;right:0}
/* banner: richer field, taller presence */
.dk-banner{background:linear-gradient(115deg,#191611 0%,#121114 46%,#0c1018 100%);box-shadow:inset 0 1px 0 rgba(243,237,225,.07),0 34px 80px rgba(0,0,0,.5);min-height:210px}
.dk-banner h2{font-size:clamp(30px,3.8vw,44px);letter-spacing:-.015em}
/* form: soft gold focus ring, hover affordance, placeholder tone */
.dk-form input,.dk-form select,.dk-form textarea{transition:border-color .25s,box-shadow .25s,background .25s}
.dk-form input:hover,.dk-form select:hover,.dk-form textarea:hover{border-color:rgba(216,185,138,.35)}
.dk-form input:focus,.dk-form select:focus,.dk-form textarea:focus{border-color:var(--gold);box-shadow:0 0 0 3px rgba(216,185,138,.18);background:#101014}
.dk-form ::placeholder{color:#7d7668}
/* reveal: cinematic ease, slight blur-to-sharp */
.reveal{transform:translateY(34px);transition:opacity .95s cubic-bezier(.22,1,.36,1),transform .95s cubic-bezier(.22,1,.36,1)}
/* footer: gold crown line */
.dk-footer{position:relative}
.dk-footer::before{content:"";position:absolute;top:-1px;left:4vw;right:4vw;height:1px;background:linear-gradient(90deg,transparent,rgba(216,185,138,.5),transparent)}
.dk-social a{transition:border-color .25s,color .25s,transform .3s cubic-bezier(.34,1.4,.64,1),background .25s}
.dk-social a:hover{transform:translateY(-3px);background:rgba(216,185,138,.08)}
/* modal: deeper stage */
.dk-modal{background:rgba(0,0,0,.88);backdrop-filter:blur(10px)}
.dk-modal-box{box-shadow:0 44px 110px rgba(0,0,0,.75),0 0 0 1px rgba(216,185,138,.12)}
@media (prefers-reduced-motion: reduce){
  html{scroll-behavior:auto}
  .dk-btn,.dk-talk,.dk-svc,.dk-plan,.dk-social a{transition:border-color .2s,color .2s,background .2s}
  .dk-btn:hover,.dk-talk:hover,.dk-svc:hover,.dk-plan:hover,.dk-plan.pop,.dk-plan.pop:hover,.dk-social a:hover{transform:none}
  .reveal{transform:none}
}

/* ================================================================
   REFINEMENT PASS (2026-12-16) — audit of the restored showroom
   version. One architectural grid: logo, hero and every section
   share --gutter. Showroom becomes a quiet exhibition: real demo
   heroes, monochrome chrome, no ambient float, no fake reflection.
   ================================================================ */
.dk{--gutter:clamp(20px,5.39vw,112px);--muted:#b8b0a0}
.dk-nav{padding-left:calc(var(--gutter) - .84vw);padding-right:var(--gutter)}
[dir="rtl"] .dk-nav{padding-left:var(--gutter);padding-right:calc(var(--gutter) - .84vw)}
.dk-hero-inner{padding-left:var(--gutter);padding-right:var(--gutter)}
.dk-work,.dk-story,.dk-partners,.dk-sec,.dk-about,.dk-contact{max-width:none;padding-left:var(--gutter);padding-right:var(--gutter)}
.dk-footer{padding-left:var(--gutter);padding-right:var(--gutter)}
.dk-story::after,.dk-about::after,.dk-footer::before{left:var(--gutter);right:var(--gutter)}
.dk-eyebrow{font-size:11px;letter-spacing:.26em}
[dir="rtl"] .dk-eyebrow{letter-spacing:0}
.dk-hero-sub{line-height:1.65}
.dk-work{padding-top:64px;padding-bottom:88px}
.dk-work-head{align-items:flex-end;margin-bottom:44px}
.dk-work-head h2{line-height:1.02}
.dk-work-count{font-family:var(--font-mono),monospace;font-size:12px;letter-spacing:.18em;color:var(--gold);padding-bottom:6px}
.dk-work-arrows{margin-left:0}
[dir="rtl"] .dk-work-arrows{margin-left:0;margin-right:0}
.dk-grid{gap:64px 28px}
/* exhibition stage: hairline floor, restrained accent light */
.dk-show-stage{padding:22px 18px 30px;background:linear-gradient(180deg,rgba(243,237,225,.025),transparent 55%);border-top:1px solid rgba(243,237,225,.07)}
.dk-show-stage::before{content:"";position:absolute;inset:0;background:radial-gradient(420px 200px at 50% 0%,color-mix(in srgb,var(--accent) 16%,transparent),transparent 70%);opacity:.55;pointer-events:none}
.dk-show-float{animation:none;position:relative;z-index:1}
.dk-browser{border-radius:10px;border-color:rgba(243,237,225,.18);box-shadow:0 34px 70px rgba(0,0,0,.62),0 6px 18px rgba(0,0,0,.5);transition:transform .45s cubic-bezier(.22,1,.36,1),border-color .3s,box-shadow .45s}
.dk-show.active .dk-browser{border-color:rgba(216,185,138,.75);box-shadow:0 40px 84px rgba(0,0,0,.68),0 0 0 1px rgba(216,185,138,.22)}
@media (hover:hover){
  .dk-show:hover .dk-browser{transform:translateY(-6px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));border-color:rgba(216,185,138,.6);box-shadow:0 48px 96px rgba(0,0,0,.7),0 10px 24px rgba(0,0,0,.5)}
  .dk-browser-sheen{opacity:0;transition:opacity .45s}
  .dk-show:hover .dk-browser-sheen{opacity:.55}
}
.dk-browser-bar{padding:10px 14px;background:#101013;border-bottom:1px solid rgba(243,237,225,.09)}
.dk-browser-dots i{width:8px;height:8px;background:#4a463e}
.dk-browser-dots i:first-child{background:var(--gold)}
.dk-browser-dots i:nth-child(2){background:#8a8172}
.dk-browser-dots i:nth-child(3){background:#3d3a34}
.dk-browser-url{background:transparent;border-color:rgba(243,237,225,.1);color:#a79e8d;font-size:10.5px}
.dk-browser-screen img{aspect-ratio:16/10;object-fit:cover;filter:none}
.dk-show-shadow{bottom:16px;width:72%;height:20px;opacity:.75}
.dk-show-floor{position:absolute;left:18px;right:18px;bottom:14px;height:1px;background:linear-gradient(90deg,transparent,rgba(216,185,138,.4),transparent);pointer-events:none}
.dk-show-reflect{display:none}
.dk-show-cap{padding:20px 2px 0;border-top:1px solid rgba(243,237,225,.08);margin-top:18px}
.dk-show-cat{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#a79e8d}
.dk-show-open h3{font-size:20px;letter-spacing:.015em}
.dk-show-open p{color:#b8b0a0}
/* story / services / plans: editorial, less card-kit */
.dk-story{padding-top:104px;padding-bottom:104px}
.dk-story-visual{border-radius:10px;aspect-ratio:16/10}
.dk-partners{padding-top:84px;padding-bottom:20px}
.dk-about,.dk-sec{padding-top:96px;padding-bottom:96px}
.dk-svc{border:0;border-top:1px solid rgba(216,185,138,.35);border-radius:0;background:transparent;box-shadow:none;padding:26px 4px 8px}
.dk-svc:hover{transform:none;box-shadow:none;border-top-color:var(--gold)}
.dk-svc-num{border:0;background:transparent;width:auto;height:auto;font-family:var(--font-serif),Georgia,serif;font-size:20px;color:var(--gold)}
.dk-plan{border-radius:12px}
.dk-banner{border-radius:14px}
.dk-banner-glow{opacity:.55}
.dk-form input,.dk-form select,.dk-form textarea{border-radius:8px}
.dk-modal-box{border-radius:12px}
.dk-reel-frame{border-radius:10px}
@media (max-width:960px){
  .dk-grid{gap:52px 22px}
  .dk-work{padding-top:52px;padding-bottom:72px}
  .dk-story,.dk-about,.dk-sec{padding-top:76px;padding-bottom:76px}
}
@media (max-width:620px){
  .dk{--gutter:20px}
  .dk-nav{padding-left:12px;padding-right:20px}
  [dir="rtl"] .dk-nav{padding-left:20px;padding-right:12px}
  .dk-grid{gap:48px}
  .dk-show-stage{padding:16px 10px 24px}
  .dk-work-head{margin-bottom:34px}
  .dk-work-count{display:none}
}
@media (prefers-reduced-motion:reduce){
  .dk-browser,.dk-show:hover .dk-browser{transition:border-color .2s;transform:none}
}

/* refinement QA fixes: grid items may shrink; tablet head stays one row */
.dk-grid>*{min-width:0}
.dk-show{min-width:0}
.dk-show-cap-row{width:100%}
.dk-show-open h3{overflow-wrap:anywhere}
@media (max-width:960px){
  .dk-work-head{flex-wrap:nowrap}
  .dk-work-rule{min-width:24px}
  .dk-work-head p{font-size:13px}
  .dk-work-count{display:none}
  .dk-work-arrows button{width:40px;height:40px}
}
@media (max-width:620px){
  .dk-work-head{flex-wrap:wrap}
  .dk-work-rule{display:none}
}

/* ---- FAQ + pricing calculator + WhatsApp float ---- */
.dk-calc{display:grid;grid-template-columns:1.6fr 1fr;gap:clamp(20px,4vw,56px);align-items:start}
.dk-calc h3{font-size:13px;letter-spacing:.24em;text-transform:uppercase;color:var(--gold);margin:26px 0 12px}
.dk-calc h3:first-child{margin-top:0}
.dk-calc-row{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.dk-calc-row button,.dk-calc-feats button{background:transparent;border:1px solid var(--line2);color:var(--ivory);border-radius:14px;padding:16px;text-align:start;display:flex;flex-direction:column;gap:6px;font-size:15px;cursor:pointer;transition:border-color .2s,background .2s}
.dk-calc-row button span,.dk-calc-feats button span:last-child{color:var(--muted);font-size:13px}
.dk-calc-row button.on,.dk-calc-feats button.on{border-color:var(--gold);background:rgba(216,185,138,.08)}
.dk-calc-feats{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.dk-calc-feats button{flex-direction:row;justify-content:space-between;align-items:center}
.dk-calc-result{border:1px solid var(--line2);border-radius:20px;padding:28px;background:rgba(216,185,138,.04);display:flex;flex-direction:column;gap:12px;position:sticky;top:100px}
.dk-calc-total{font-size:clamp(34px,4vw,48px);font-weight:800;margin:0;color:var(--ivory)}
.dk-calc-deposit,.dk-calc-plan{margin:0;color:var(--muted)}
.dk-calc-plan strong{color:var(--gold)}
.dk-faq{margin-top:clamp(40px,6vw,72px);max-width:860px}
.dk-faq-title{font-size:clamp(24px,3vw,34px);margin:0 0 18px}
.dk-faq-item{border-top:1px solid var(--line2)}
.dk-faq-item:last-child{border-bottom:1px solid var(--line2)}
.dk-faq-item button{width:100%;background:transparent;border:0;color:var(--ivory);display:flex;justify-content:space-between;gap:16px;text-align:start;padding:20px 4px;font-size:17px;font-weight:600;cursor:pointer}
.dk-faq-item p{margin:0 4px 22px;color:var(--muted);line-height:1.75;max-width:72ch}
.dk-direct-contact{display:flex;gap:12px;flex-wrap:wrap;margin-top:18px}
.dk-wa-float{position:fixed;inset-inline-end:20px;bottom:20px;z-index:60;width:56px;height:56px;border-radius:50%;background:#25d366;color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 30px rgba(0,0,0,.45)}
@media (max-width:820px){
  .dk-calc{grid-template-columns:1fr}
  .dk-calc-result{position:static}
  .dk-calc-feats{grid-template-columns:1fr}
  .dk-calc-row{grid-template-columns:1fr}
}

/* ---- Cinematic portfolio grid + golden cursor (2026-12-17) ---- */
.dk-poster-grid{position:relative;z-index:1;display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(22px,2.6vw,36px);perspective:1400px}
.dk-poster{--rx:0deg;--ry:0deg;--mx:50%;--my:50%;--px:0px;--py:0px;min-width:0;transform:rotateX(var(--rx)) rotateY(var(--ry));transform-style:preserve-3d;transition:transform .55s cubic-bezier(.22,1,.36,1);will-change:transform}
.dk-poster.tilting{transition:transform .12s ease-out}
@media (hover:hover) and (pointer:fine){
  .dk-poster:hover{transform:translateY(-8px) scale(1.018) rotateX(var(--rx)) rotateY(var(--ry))}
}
.dk-poster-main{display:block;width:100%;padding:0;border:0;background:transparent;text-align:start}
.dk-poster-art{position:relative;display:block;aspect-ratio:10/11;overflow:hidden;border-radius:18px;border:1px solid rgba(243,237,225,.16);background:#0b0b0e;box-shadow:0 34px 80px rgba(0,0,0,.62),0 8px 24px rgba(0,0,0,.5);transition:border-color .35s,box-shadow .45s}
.dk-poster:hover .dk-poster-art,.dk-poster:focus-within .dk-poster-art{border-color:rgba(216,185,138,.65);box-shadow:0 52px 110px rgba(0,0,0,.72),0 0 0 1px rgba(216,185,138,.2),0 18px 50px color-mix(in srgb,var(--accent) 28%,transparent)}
.dk-poster-art img{position:absolute;inset:-4%;width:108%;height:108%;object-fit:cover;transform:translate3d(var(--px),var(--py),0) scale(1.04);transition:transform .35s ease-out}
.dk-poster-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,5,5,.42),transparent 32%,transparent 48%,rgba(5,5,5,.88) 100%)}
.dk-poster-light{position:absolute;inset:0;opacity:0;transition:opacity .4s;background:radial-gradient(420px circle at var(--mx) var(--my),rgba(216,185,138,.28),rgba(216,185,138,.08) 38%,transparent 68%)}
.dk-poster:hover .dk-poster-light{opacity:1}
.dk-poster-top{position:absolute;top:0;left:0;right:0;display:flex;align-items:center;gap:12px;padding:20px 22px;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:rgba(243,237,225,.88);transform:translateZ(38px)}
.dk-poster-top span:first-child{color:var(--gold);font-weight:700}
.dk-poster-live{margin-inline-start:auto;color:var(--gold);border:1px solid rgba(216,185,138,.5);border-radius:999px;padding:5px 9px;background:rgba(5,5,5,.35);backdrop-filter:blur(6px)}
.dk-poster-copy{position:absolute;left:0;right:0;bottom:0;display:block;padding:26px 24px 24px;transform:translateZ(46px)}
.dk-poster-name{display:block;font-size:clamp(27px,2.5vw,38px);line-height:1.02;font-weight:600;letter-spacing:.01em;text-transform:uppercase;color:var(--ivory);text-wrap:balance}
.dk-poster-tag{display:block;margin-top:10px;font-family:var(--font-serif),Georgia,serif;font-style:italic;font-size:17px;color:rgba(243,237,225,.86)}
[dir="rtl"] .dk-poster-tag{font-family:var(--font-arabic-body),"Noto Sans Arabic",sans-serif;font-style:normal}
.dk-poster-foot{padding:18px 4px 0}
.dk-poster-foot p{margin:0;color:var(--muted);font-size:14px;line-height:1.65;min-height:46px}
.dk-poster-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}
.dk-poster-actions .dk-btn{padding:12px 20px;font-size:13.5px}
@media (max-width:1020px){.dk-poster-grid{grid-template-columns:repeat(2,1fr)}}
@media (max-width:620px){
  .dk-poster-grid{grid-template-columns:1fr;gap:34px}
  .dk-poster-art{aspect-ratio:10/10.4;border-radius:16px}
  .dk-poster-foot p{min-height:0}
  .dk-poster-actions .dk-btn{flex:1;text-align:center}
}
@media (prefers-reduced-motion:reduce){
  .dk-poster,.dk-poster-art img,.dk-poster-light{transition:none}
  .dk-poster:hover{transform:none}
}
/* golden cursor: champagne --gold #d8b98a, precise pointers only */
.dk-cursor{display:none}
@media (hover:hover) and (pointer:fine){
  html.dk-has-cursor .dk,html.dk-has-cursor .dk a,html.dk-has-cursor .dk button,html.dk-has-cursor .dk label{cursor:none}
  html.dk-has-cursor .dk input,html.dk-has-cursor .dk textarea,html.dk-has-cursor .dk select{cursor:text}
  .dk-cursor{display:block;position:fixed;left:0;top:0;width:34px;height:34px;z-index:200;pointer-events:none;opacity:0;transition:opacity .25s}
  .dk-cursor.on{opacity:1}
  .dk-cursor.is-text{opacity:0}
  .dk-cursor-glow{position:absolute;inset:-26px;border-radius:50%;background:radial-gradient(circle,rgba(216,185,138,.34),rgba(216,185,138,.12) 42%,transparent 70%);transition:transform .35s cubic-bezier(.22,1,.36,1),opacity .3s}
  .dk-cursor-ring{position:absolute;inset:0;border-radius:50%;border:1px solid rgba(216,185,138,.85);box-shadow:0 0 18px rgba(216,185,138,.35),inset 0 0 12px rgba(216,185,138,.14);transition:transform .35s cubic-bezier(.22,1,.36,1),background .3s,border-color .3s}
  .dk-cursor-dot{position:absolute;left:50%;top:50%;width:5px;height:5px;border-radius:50%;background:var(--gold);transform:translate(-50%,-50%);box-shadow:0 0 10px rgba(216,185,138,.9)}
  .dk-cursor.is-hover .dk-cursor-ring{transform:scale(1.65);background:rgba(216,185,138,.08);border-color:rgba(216,185,138,.95)}
  .dk-cursor.is-hover .dk-cursor-glow{transform:scale(1.55)}
  .dk-cursor.is-card .dk-cursor-ring{transform:scale(2.05);background:rgba(216,185,138,.1)}
  .dk-cursor.is-card .dk-cursor-glow{transform:scale(1.9)}
  .dk-cursor.is-down .dk-cursor-ring{transform:scale(1.25)}
}
@media (prefers-reduced-motion:reduce){
  .dk-cursor-glow,.dk-cursor-ring{transition:none}
}

/* ---- Authentic human art direction pass (2026-12-17) ----
   Anti-slop audit fixes: no equal-card formula, no LIVE pills, no tracked
   caps eyebrows on every section, no glow arc, no overlay caps names,
   no duplicate pill buttons. Editorial asymmetry, real hero photography
   uncropped by shade, quiet type, one restrained gold accent. */
.dk-eyebrow{letter-spacing:.14em;font-size:11px;opacity:.85}
.dk-eyebrow-line{width:36px;opacity:.45}
.dk-led-dot.on{box-shadow:none}
.dk-work-count{letter-spacing:.08em;color:var(--muted)}
.dk-poster-grid{grid-template-columns:repeat(12,1fr);gap:clamp(28px,3.4vw,52px) clamp(22px,2.6vw,40px);align-items:start}
.dk-poster:nth-child(1){grid-column:1/8}
.dk-poster:nth-child(2){grid-column:8/13;margin-top:76px}
.dk-poster:nth-child(3){grid-column:1/6}
.dk-poster:nth-child(4){grid-column:6/13;margin-top:44px}
.dk-poster:nth-child(5){grid-column:1/7}
.dk-poster:nth-child(6){grid-column:7/13;margin-top:64px}
.dk-poster-art{border-radius:3px;border-color:rgba(243,237,225,.12);box-shadow:0 18px 44px rgba(0,0,0,.45)}
.dk-poster:nth-child(1) .dk-poster-art,.dk-poster:nth-child(4) .dk-poster-art{aspect-ratio:16/10}
.dk-poster:nth-child(2) .dk-poster-art,.dk-poster:nth-child(3) .dk-poster-art{aspect-ratio:4/4.6}
.dk-poster:nth-child(5) .dk-poster-art,.dk-poster:nth-child(6) .dk-poster-art{aspect-ratio:16/11}
.dk-poster:hover .dk-poster-art,.dk-poster:focus-within .dk-poster-art{border-color:rgba(216,185,138,.45);box-shadow:0 26px 60px rgba(0,0,0,.55)}
@media (hover:hover) and (pointer:fine){
  .dk-poster:hover{transform:translateY(-4px) rotateX(var(--rx)) rotateY(var(--ry))}
}
.dk-poster-art img{inset:-2%;width:104%;height:104%;transform:translate3d(var(--px),var(--py),0) scale(1.02)}
.dk-poster-light{background:radial-gradient(360px circle at var(--mx) var(--my),rgba(216,185,138,.13),transparent 62%)}
.dk-poster-foot{padding:20px 2px 0;max-width:52ch}
.dk-poster-meta{margin:0 0 8px;color:var(--muted);font-size:13px}
.dk-poster-meta span{color:var(--gold)}
.dk-poster-name{margin:0;font-family:var(--font-serif),Georgia,serif;font-size:clamp(26px,2.4vw,36px);font-weight:500;line-height:1.08;letter-spacing:0;text-transform:none;color:var(--ivory)}
[dir="rtl"] .dk-poster-name{font-family:var(--font-arabic-body),"Noto Sans Arabic",sans-serif}
.dk-poster-tag{margin:8px 0 0;font-family:var(--font-serif),Georgia,serif;font-style:italic;font-size:16px;color:rgba(243,237,225,.78)}
.dk-poster-blurb{margin:10px 0 0;color:var(--muted);font-size:14px;line-height:1.65;min-height:0}
.dk-poster-actions{display:flex;gap:26px;flex-wrap:wrap;margin-top:16px}
.dk-text-link{background:none;border:0;border-bottom:1px solid rgba(216,185,138,.55);color:var(--ivory);padding:2px 0 5px;font-size:14px;font-weight:600;text-decoration:none;cursor:pointer;transition:color .2s,border-color .2s}
.dk-text-link:hover{color:var(--gold);border-color:var(--gold)}
.dk-calc h3{letter-spacing:.06em;text-transform:none;font-size:15px;color:var(--ivory)}
.dk-calc-row button,.dk-calc-feats button{border-radius:3px}
.dk-calc-result{border-radius:3px;background:transparent}
@media (hover:hover) and (pointer:fine){
  .dk-cursor-glow{inset:-16px;background:radial-gradient(circle,rgba(216,185,138,.16),transparent 68%)}
  .dk-cursor-ring{border-color:rgba(216,185,138,.65);box-shadow:none}
  .dk-cursor-dot{width:4px;height:4px;box-shadow:none}
  .dk-cursor.is-hover .dk-cursor-ring{transform:scale(1.45);background:rgba(216,185,138,.05)}
  .dk-cursor.is-hover .dk-cursor-glow{transform:scale(1.3)}
  .dk-cursor.is-card .dk-cursor-ring{transform:scale(1.7);background:rgba(216,185,138,.06)}
  .dk-cursor.is-card .dk-cursor-glow{transform:scale(1.45)}
}
@media (max-width:1020px){
  .dk-poster-grid{grid-template-columns:repeat(2,1fr)}
  .dk-poster:nth-child(n){grid-column:auto;margin-top:0}
  .dk-poster:nth-child(even){margin-top:40px}
  .dk-poster:nth-child(n) .dk-poster-art{aspect-ratio:4/4.4}
  .dk-poster:nth-child(1) .dk-poster-art,.dk-poster:nth-child(4) .dk-poster-art{aspect-ratio:4/3.4}
}
@media (max-width:620px){
  .dk-poster-grid{grid-template-columns:1fr;gap:44px}
  .dk-poster:nth-child(n){margin-top:0}
  .dk-poster:nth-child(n) .dk-poster-art{aspect-ratio:16/12;border-radius:3px}
  .dk-poster:nth-child(2) .dk-poster-art,.dk-poster:nth-child(5) .dk-poster-art{aspect-ratio:4/4.2}
  .dk-poster-actions{gap:22px}
}
/* Intentional crops: portrait cards favour the photograph, not half a headline */
.dk-poster:nth-child(2) .dk-poster-art img{object-position:88% 50% !important}
.dk-poster:nth-child(3) .dk-poster-art img{object-position:72% 42% !important}
@media (prefers-reduced-motion:reduce){
  .dk-poster:hover{transform:none}
}

/* ---- Section 9: premium typography system ----
   Display: Fraunces (EN/FR) / Amiri (AR). Body & UI: Archivo / Noto Sans Arabic.
   Labels: IBM Plex Mono, restrained tracking. */
.dk{font-feature-settings:"kern" 1,"liga" 1;text-rendering:optimizeLegibility}
.dk h1,.dk h2{font-family:var(--font-serif),Georgia,serif;font-weight:400;letter-spacing:-.015em;text-wrap:balance}
.dk h3{font-family:var(--font-body),Archivo,sans-serif;font-weight:600;letter-spacing:-.005em}
.dk p{text-wrap:pretty}
.dk-hero h1{line-height:1.04}
html[lang="en"] .dk-hero h1{font-size:clamp(38px,4.6vw,62px);line-height:1.04}
.dk h3.dk-poster-name{font-family:var(--font-serif),Georgia,serif;font-weight:400}
[dir="rtl"] .dk h3.dk-poster-name{font-family:var(--font-arabic),Amiri,serif;font-weight:700}
.dk-hero-sub{line-height:1.62;letter-spacing:.002em}
.dk-links{font-size:13.5px;letter-spacing:.02em}
.dk-eyebrow{letter-spacing:.18em}
.dk-work-head h2,.dk-sec-head h2,.dk-story-head h2,.dk-about h2,.dk-banner h2{line-height:1.08}
.dk-about-body,.dk-sec-sub{line-height:1.72}
.dk-poster-name{font-weight:400;letter-spacing:-.01em}
.dk-faq-item button{font-weight:500;letter-spacing:-.005em}
.dk-calc-total{font-family:var(--font-serif),Georgia,serif;font-weight:500;letter-spacing:-.01em}
[dir="rtl"] .dk h1,[dir="rtl"] .dk h2,[dir="rtl"] .dk-poster-name{font-family:var(--font-arabic),Amiri,serif;font-weight:700;letter-spacing:0;line-height:1.38}
[dir="rtl"] .dk h3,[dir="rtl"] .dk-poster-tag{font-family:var(--font-arabic-body),"Noto Sans Arabic",sans-serif}
[dir="rtl"] .dk-hero h1{line-height:1.42}
[dir="rtl"] .dk p{line-height:1.9}
@media (max-width:620px){html[lang="en"] .dk-hero h1{font-size:40px;line-height:1.08}}

/* ---- Final master reference: transparent nav + project presentation ---- */
.dk-nav,.dk-nav.dk-nav-hero,.dk-nav.dk-nav-stuck{background:transparent;backdrop-filter:none;border:0;box-shadow:none}
.dk-nav.dk-nav-stuck{background:linear-gradient(180deg,rgba(5,5,5,.88),rgba(5,5,5,.45) 72%,transparent)}
.dk-links{gap:clamp(26px,3.4vw,54px)}
.dk-links a{padding:8px 2px 10px}
.dk-links a.on{color:var(--ivory)}
.dk-links a.on::after{right:0}
.dk-nav-dot{display:none}
.dk-lang-btn{border-color:transparent;background:transparent}
.dk-talk{padding:10px 18px}
.dk-talk-arrow{background:transparent;color:inherit;width:auto;height:auto}
.dk-master{position:relative;overflow:hidden;padding-top:clamp(44px,4.6vw,76px);padding-bottom:34px;background:radial-gradient(900px 520px at 18% 18%,rgba(216,185,138,.13),transparent 62%),radial-gradient(760px 460px at 88% 8%,rgba(216,185,138,.07),transparent 65%),#050505}
.dk-master-ambient{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.dk-master-ambient img{position:absolute;left:-12%;top:-18%;width:58%;height:88%;object-fit:cover;opacity:.13;filter:blur(24px) saturate(.8);mask-image:radial-gradient(ellipse 72% 78% at 38% 42%,#000 22%,transparent 76%);animation:dkMasterFade .8s ease both}
[dir="rtl"] .dk-master-ambient img{left:auto;right:-12%}
.dk-master-main{position:relative;z-index:1;display:grid;grid-template-columns:minmax(300px,.82fr) 1.55fr;gap:clamp(38px,4.6vw,84px);align-items:center;min-height:520px}
.dk-master-info{animation:dkMasterIn .65s cubic-bezier(.22,1,.36,1) both;max-width:470px}
@keyframes dkMasterIn{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
@keyframes dkMasterFade{from{opacity:0}to{opacity:.13}}
.dk-master-counter{display:flex;align-items:center;gap:12px;margin:0 0 clamp(34px,4vw,62px);font-size:15px;color:#cfc8ba}
.dk-master-counter span{color:var(--ivory);font-weight:600}
.dk-master-counter i{position:relative;display:block;width:min(190px,38%);height:1px;background:rgba(243,237,225,.22);margin-inline-start:16px}
.dk-master-counter b{position:absolute;inset-inline-start:0;top:0;height:1px;background:var(--gold);transition:width .5s cubic-bezier(.22,1,.36,1)}
.dk-master-cat{display:inline-flex;align-items:center;gap:9px;margin:0 0 24px;padding:8px 15px;border:1px solid rgba(216,185,138,.14);border-radius:999px;background:rgba(216,185,138,.08);color:#e6d7ba;font-size:13px}
.dk-master-cat span{width:6px;height:6px;border-radius:50%;background:var(--gold)}
.dk-master-title{margin:0;font-size:clamp(52px,4.7vw,76px);line-height:1.02;font-weight:400;letter-spacing:-.025em}
.dk-master-tag{margin:22px 0 0;font-size:clamp(19px,1.55vw,24px);line-height:1.35;color:var(--ivory)}
.dk-master-blurb{margin:18px 0 0;max-width:42ch;color:#c9c1b1;font-size:16.5px;line-height:1.65}
.dk-master-explore{display:inline-flex;align-items:center;gap:22px;margin-top:clamp(36px,4vw,58px);color:var(--ivory);text-decoration:none;font-size:17px;font-weight:550}
.dk-master-explore>span{border-bottom:1px solid var(--gold);padding-bottom:9px}
.dk-master-explore i{display:flex;align-items:center;justify-content:center;width:52px;height:52px;border:1px solid rgba(216,185,138,.75);border-radius:50%;font-style:normal;transition:background .25s,color .25s,transform .25s}
.dk-master-explore:hover i{background:var(--gold);color:#0a0a0a;transform:translateX(3px)}
[dir="rtl"] .dk-master-explore:hover i{transform:translateX(-3px)}
.dk-master-browser{--rx:0deg;--ry:0deg;--mx:50%;--my:50%;--px:0px;--py:0px;min-width:0;border:1px solid rgba(243,237,225,.20);border-radius:15px;overflow:hidden;background:#111;box-shadow:0 46px 110px rgba(0,0,0,.72),0 12px 34px rgba(0,0,0,.55);transform:perspective(1500px) rotateY(calc(-2.4deg + var(--ry))) rotateX(calc(.5deg + var(--rx)));transition:transform .55s cubic-bezier(.22,1,.36,1),border-color .3s;animation:dkMasterBrowser .7s cubic-bezier(.22,1,.36,1) both}
.dk-master-browser.tilting{transition:transform .14s ease-out}
@keyframes dkMasterBrowser{from{opacity:0;transform:perspective(1500px) rotateY(-4deg) translateY(16px)}to{opacity:1}}
[dir="rtl"] .dk-master-browser{transform:perspective(1500px) rotateY(calc(2.4deg + var(--ry))) rotateX(calc(.5deg + var(--rx)))}
.dk-master-bar{display:grid;grid-template-columns:90px 1fr 44px;align-items:center;gap:14px;padding:13px 18px;background:linear-gradient(180deg,#242424,#171717);border-bottom:1px solid rgba(243,237,225,.10)}
.dk-master-dots{display:flex;gap:8px}.dk-master-dots i{width:12px;height:12px;border-radius:50%}.dk-master-dots i:nth-child(1){background:#ff5f57}.dk-master-dots i:nth-child(2){background:#febc2e}.dk-master-dots i:nth-child(3){background:#28c840}
.dk-master-url{justify-self:center;width:min(520px,100%);text-align:center;padding:8px 18px;border-radius:8px;background:rgba(255,255,255,.07);color:#ddd6c8;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dk-master-expand{justify-self:end;border:0;background:transparent;color:#ddd6c8;font-size:18px;padding:6px}
.dk-master-screen{position:relative;display:block;width:100%;padding:0;border:0;background:#000;overflow:hidden;aspect-ratio:16/10}
.dk-master-screen img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:translate3d(var(--px),var(--py),0) scale(1.015);transition:transform .35s ease-out}
.dk-master-light{position:absolute;inset:0;pointer-events:none;background:radial-gradient(520px circle at var(--mx) var(--my),rgba(216,185,138,.14),transparent 62%)}
.dk-master-strip{position:relative;z-index:1;margin-top:clamp(38px,4vw,62px);padding-inline:68px}
.dk-master-thumbs{display:grid;grid-template-columns:repeat(6,1fr);gap:clamp(14px,1.6vw,26px)}
.dk-master-thumb{min-width:0;padding:0;border:0;background:transparent;color:#cfc8ba;text-align:start}
.dk-master-thumb-art{display:block;overflow:hidden;border:1px solid rgba(243,237,225,.16);border-radius:9px;aspect-ratio:16/9.6;background:#111;transition:border-color .3s,box-shadow .3s,transform .3s}
.dk-master-thumb-art img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s cubic-bezier(.22,1,.36,1)}
.dk-master-thumb:hover .dk-master-thumb-art{border-color:rgba(216,185,138,.55);transform:translateY(-3px)}
.dk-master-thumb:hover img{transform:scale(1.045)}
.dk-master-thumb.on{color:var(--ivory)}
.dk-master-thumb.on .dk-master-thumb-art{border-color:var(--gold);box-shadow:0 0 0 1px rgba(216,185,138,.65),0 14px 34px rgba(0,0,0,.5)}
.dk-master-thumb-label{display:flex;gap:12px;align-items:baseline;margin-top:13px;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dk-master-thumb-label b{color:#9d9688;font-weight:500}
.dk-master-thumb.on .dk-master-thumb-label b{color:var(--gold)}
.dk-master-arrow{position:absolute;top:38%;z-index:2;width:48px;height:48px;border-radius:50%;border:1px solid rgba(243,237,225,.28);background:rgba(5,5,5,.55);color:var(--ivory);font-size:19px;transition:border-color .25s,background .25s,transform .25s}
.dk-master-arrow:hover{border-color:var(--gold);background:rgba(216,185,138,.12)}
.dk-master-arrow.prev{inset-inline-start:0}.dk-master-arrow.next{inset-inline-end:0}
[dir="rtl"] .dk-master-arrow{transform:scaleX(-1)}
.dk-master-brands{position:relative;z-index:1;display:flex;align-items:center;gap:clamp(24px,3.4vw,58px);margin-top:clamp(38px,4vw,58px);padding-top:26px;border-top:1px solid rgba(243,237,225,.07)}
.dk-master-brands>p{margin:0;color:#a49d8f;font-size:13px;white-space:nowrap}
.dk-master-brand-names{flex:1;display:flex;align-items:center;justify-content:space-around;gap:24px;color:rgba(243,237,225,.48);font-family:var(--font-serif),Georgia,serif;font-size:15px;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap;overflow:hidden}
.dk-master-all{display:inline-flex;align-items:center;gap:14px;padding:13px 22px;border:1px solid rgba(216,185,138,.55);border-radius:999px;background:transparent;color:var(--ivory);font-size:14px;font-weight:600;white-space:nowrap;transition:background .25s,color .25s}
.dk-master-all:hover{background:var(--gold);color:#0a0a0a}
@media (max-width:1180px){
 .dk-master-main{grid-template-columns:minmax(280px,.85fr) 1.35fr;gap:36px;min-height:460px}
 .dk-master-brand-names span:nth-child(n+5){display:none}
}
@media (max-width:900px){
 .dk-master-main{grid-template-columns:1fr;min-height:0;gap:38px}
 .dk-master-info{max-width:620px}.dk-master-counter{margin-bottom:28px}
 .dk-master-browser{transform:none}[dir="rtl"] .dk-master-browser{transform:none}
 .dk-master-strip{padding-inline:54px}
 .dk-master-thumbs{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:8px;scrollbar-width:none}
 .dk-master-thumbs::-webkit-scrollbar{display:none}
 .dk-master-thumb{flex:0 0 42%;scroll-snap-align:start}
 .dk-master-brands{flex-wrap:wrap}.dk-master-brand-names{order:3;flex-basis:100%;justify-content:flex-start}
}
@media (max-width:620px){
 .dk-master{padding-top:38px}.dk-master-title{font-size:46px}.dk-master-tag{font-size:19px}.dk-master-blurb{font-size:15.5px}
 .dk-master-explore{margin-top:32px}.dk-master-explore i{width:46px;height:46px}
 .dk-master-bar{grid-template-columns:64px 1fr 36px;padding:10px 12px}.dk-master-dots i{width:9px;height:9px}.dk-master-url{font-size:11px;padding:7px 8px}
 .dk-master-screen{aspect-ratio:16/10.5}
 .dk-master-strip{padding-inline:0;margin-top:34px}.dk-master-arrow{display:none}.dk-master-thumb{flex-basis:68%}
 .dk-master-brands{gap:18px}.dk-master-brands>p{white-space:normal}.dk-master-all{margin-inline-start:auto;padding:11px 17px}
 .dk-master-brand-names{font-size:12px;gap:18px}.dk-master-brand-names span:nth-child(n+4){display:none}
}
@media (prefers-reduced-motion:reduce){
 .dk-master-info,.dk-master-browser,.dk-master-ambient img{animation:none}
 .dk-master-browser,.dk-master-screen img,.dk-master-thumb-art,.dk-master-thumb-art img{transition:none}
 .dk-master-browser{transform:none}
}
/* ---- Flagship project preview refinement ---- */
.dk-master-main{grid-template-columns:minmax(280px,.68fr) 1.72fr;gap:clamp(34px,4vw,68px)}
.dk-master-services{margin-top:30px;padding-top:22px;border-top:1px solid rgba(243,237,225,.1)}
.dk-master-services>p{margin:0 0 12px;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--gold)}
.dk-master-services ul{margin:0;padding:0;list-style:none}
.dk-master-services li{position:relative;padding:5px 0 5px 20px;color:#d8d0bf;font-size:14.5px;line-height:1.5}
[dir="rtl"] .dk-master-services li{padding:5px 20px 5px 0}
.dk-master-services li::before{content:"";position:absolute;inset-inline-start:0;top:14px;width:9px;height:1px;background:var(--gold)}
.dk-master-browser{transform:none;animation:none}
[dir="rtl"] .dk-master-browser{transform:none}
.dk-master-url{display:flex;align-items:center;justify-content:center;gap:8px}
.dk-master-live-dot{width:7px;height:7px;border-radius:50%;background:#8a8378;flex:none}
.dk-master-live-dot.live{background:#7fb069;box-shadow:0 0 0 3px rgba(127,176,105,.18)}
.dk-master-live-dot.loading{background:var(--gold);animation:dkMasterPulse 1.1s ease-in-out infinite}
@keyframes dkMasterPulse{50%{opacity:.35}}
.dk-master-stage{position:relative;height:clamp(430px,58vh,640px);overflow:hidden;background:radial-gradient(720px 420px at 50% 0%,rgba(216,185,138,.08),transparent 65%),#0a0a0c}
.dk-master-viewport{position:absolute;left:50%;top:50%;transform-origin:center;background:#fff;box-shadow:0 24px 70px rgba(0,0,0,.55);transition:width .55s cubic-bezier(.22,1,.36,1),height .55s cubic-bezier(.22,1,.36,1)}
.dk-master-viewport iframe{display:block;width:100%;height:100%;border:0;background:#fff}
.dk-master-stage.mobile .dk-master-viewport,.dk-master-stage.tablet .dk-master-viewport{border-radius:18px;overflow:hidden;outline:1px solid rgba(243,237,225,.22)}
.dk-master-poster{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:1;transition:opacity .5s ease;pointer-events:none}
.dk-master-poster.hidden{opacity:0}
.dk-master-frame-note{position:absolute;inset-inline-start:16px;bottom:16px;z-index:2;margin:0;padding:9px 14px;border:1px solid rgba(216,185,138,.35);border-radius:999px;background:rgba(5,5,5,.78);color:#e6d7ba;font-size:12.5px;backdrop-filter:blur(6px)}
.dk-master-frame-note a{color:var(--gold);font-weight:600}
.dk-master-controls{display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:12px 14px;background:linear-gradient(180deg,#1b1b1b,#131313);border-top:1px solid rgba(243,237,225,.1)}
.dk-master-devices{display:inline-flex;border:1px solid rgba(243,237,225,.16);border-radius:999px;overflow:hidden;background:rgba(255,255,255,.03)}
.dk-master-devices button{display:inline-flex;align-items:center;gap:7px;border:0;background:transparent;padding:9px 15px;font-size:12.5px;font-weight:600;color:#b7b0a1;transition:background .25s,color .25s}
.dk-master-devices button:hover{color:var(--ivory)}
.dk-master-devices button.on{background:var(--gold);color:#0a0a0a}
.dk-master-size{color:#8a8378;font-size:11.5px;letter-spacing:.04em}
.dk-master-actions{margin-inline-start:auto;display:inline-flex;gap:10px;flex-wrap:wrap}
.dk-master-actions button,.dk-master-actions a{display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border:1px solid rgba(216,185,138,.5);border-radius:999px;background:transparent;color:var(--ivory);font-size:12.5px;font-weight:600;text-decoration:none;transition:background .25s,color .25s,border-color .25s}
.dk-master-actions button:hover,.dk-master-actions a:hover{background:var(--gold);color:#0a0a0a}
.dk-master-browser:fullscreen{display:flex;flex-direction:column;background:#050505;border-radius:0}
.dk-master-browser:fullscreen .dk-master-stage{flex:1;height:auto}
.dk-modal-frame.mobile iframe{max-width:390px}
.dk-modal-frame.tablet iframe{max-width:834px}
@media (max-width:1180px){.dk-master-main{grid-template-columns:minmax(260px,.72fr) 1.5fr}}
@media (max-width:900px){
 .dk-master-main{grid-template-columns:1fr}
 .dk-master-stage{height:clamp(480px,72vh,640px)}
 .dk-master-stage.desktop{height:clamp(400px,58vw,560px)}
}
@media (max-width:620px){
 .dk-master-stage{height:min(74vh,620px)}
 .dk-master-controls{gap:10px;padding:10px}
 .dk-master-devices button{padding:8px 11px}
 .dk-master-devices button span{display:none}
 .dk-master-size{display:none}
 .dk-master-actions{margin-inline-start:0}
 .dk-master-actions button span,.dk-master-actions a span:first-child{display:none}
 .dk-master-actions button,.dk-master-actions a{padding:9px 13px}
 .dk-master-services{margin-top:24px}
}
@media (prefers-reduced-motion:reduce){
 .dk-master-viewport,.dk-master-poster,.dk-master-devices button{transition:none}
 .dk-master-live-dot.loading{animation:none}
}

/* ================================================================
   HERO -> PROJECTS TRANSITION CORRECTION (2026-12-17)
   Focused fix only: cursor, navbar and preview behaviour untouched.
   Root causes measured in-browser: the fixed hero band clipped the
   EN actions and hid the AR actions entirely; the projects section
   then began with a hard photo edge and a brown ambient wash that
   did not match the obsidian/champagne identity elsewhere.
   ================================================================ */
/* Hero keeps its approved minimum band, but may grow to contain its
   own copy in every language instead of clipping it. */
.dk-hero{height:auto;min-height:max(500px,39.06vw)}
html[lang="fr"] .dk-hero,html[lang="ar"] .dk-hero{height:auto;min-height:clamp(500px,39.06vw,640px)}
/* The photograph now dissolves into the page ground at the boundary
   instead of ending on a hard horizontal cut. */
.dk-hero-shade{background:linear-gradient(90deg,rgba(5,5,5,.97) 0%,rgba(5,5,5,.9) 26%,rgba(5,5,5,.30) 40%,rgba(5,5,5,.06) 55%,rgba(5,5,5,.02) 70%,rgba(5,5,5,0) 85%),linear-gradient(0deg,rgba(5,5,5,.96) 0%,rgba(5,5,5,.58) 9%,rgba(5,5,5,0) 28%),linear-gradient(180deg,rgba(5,5,5,.25) 0%,rgba(5,5,5,0) 24%)}
[dir="rtl"] .dk-hero-shade{background:linear-gradient(270deg,rgba(5,5,5,.97) 0%,rgba(5,5,5,.9) 26%,rgba(5,5,5,.30) 40%,rgba(5,5,5,.06) 55%,rgba(5,5,5,.02) 70%,rgba(5,5,5,0) 85%),linear-gradient(0deg,rgba(5,5,5,.96) 0%,rgba(5,5,5,.58) 9%,rgba(5,5,5,0) 28%),linear-gradient(180deg,rgba(5,5,5,.25) 0%,rgba(5,5,5,0) 24%)}
/* Projects section: same obsidian ground and restrained champagne
   lighting as the rest of Atlas; the blurred project ambient is a
   whisper, not a brown panel. A fading gold hairline marks the
   intentional boundary, matching the story/about separators. */
.dk-master{padding-top:clamp(56px,5vw,84px);background:linear-gradient(180deg,#050505 0%,#07070a 190px,#050505 560px),radial-gradient(900px 520px at 18% 12%,rgba(216,185,138,.032),transparent 62%),radial-gradient(760px 460px at 88% 4%,rgba(216,185,138,.02),transparent 65%),#050505}
.dk-master::before{content:"";position:absolute;top:0;left:4vw;right:4vw;height:1px;background:linear-gradient(90deg,transparent,rgba(216,185,138,.34),transparent);pointer-events:none;z-index:2}
/* The blurred project ambient created the mismatched brown panel and
   a visible vertical seam; the section now uses the site ground. */
.dk-master-ambient{display:none}
/* Counter/info and preview share one top baseline; no centred drift. */
.dk-master-main{align-items:start}
.dk-master-counter{margin-bottom:clamp(28px,3.2vw,44px)}
.dk-master-cat{border-color:var(--line);background:rgba(216,185,138,.05)}
.dk-master-services{border-top-color:var(--line2)}
.dk-master-browser{border-color:rgba(243,237,225,.16);background:var(--panel);box-shadow:0 34px 84px rgba(0,0,0,.62),0 10px 28px rgba(0,0,0,.48)}
.dk-master-bar{background:linear-gradient(180deg,#141417,#0e0e11);border-bottom-color:var(--line2)}
.dk-master-controls{background:linear-gradient(180deg,#121215,#0d0d10);border-top-color:var(--line2)}
.dk-master-thumb-art{border-color:var(--line2);background:var(--panel)}
.dk-master-brands{border-top-color:var(--line2)}
/* Preserve the measured Arabic tablet composition: its taller band
   is what keeps the 06 card clear of the support copy and actions. */
@media (min-width:621px) and (max-width:1060px){
 html[lang="ar"] .dk-hero{min-height:660px}
}
@media (max-width:620px){
 .dk-hero{min-height:100svh}
 .dk-master{padding-top:48px}
 .dk-master-counter{margin-bottom:24px}
 [dir="rtl"] .dk-hero-shade{background:linear-gradient(0deg,rgba(5,5,5,.96) 0%,rgba(5,5,5,.58) 9%,rgba(5,5,5,0) 28%),linear-gradient(180deg,rgba(5,5,5,.25) 0%,rgba(5,5,5,0) 24%)}
}

/* ===== Editorial scene layer (Atlas dark/gold) =====
   Scene rhythm, oversized type, marquee, manifesto, orbital process,
   oversized footer. Cursor + project preview untouched. */
.dk-nav{transition:transform .45s cubic-bezier(.22,1,.36,1),background .3s}
.dk-nav-hidden{transform:translateY(-110%)}
.dk-eyebrow{display:inline-flex;align-items:center;gap:10px;border:1px solid rgba(216,185,138,.28);border-radius:999px;padding:7px 14px;background:rgba(216,185,138,.05)}
.dk-eyebrow::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--gold);flex:none}
.dk-hero .dk-eyebrow{border:0;background:none;padding:0}
.dk-hero .dk-eyebrow::before{display:none}
html[lang="en"] .dk-hero h1{font-size:clamp(44px,5.6vw,84px);line-height:1.0;letter-spacing:-.015em;max-width:760px}
html[lang="fr"] .dk-hero h1{font-size:clamp(40px,4.9vw,72px);line-height:1.04;max-width:720px}
[dir="rtl"] .dk-hero h1{font-size:clamp(42px,4.9vw,72px)}
.dk-hero-sub{font-size:18px;max-width:560px}
.dk-marquee{position:absolute;left:0;right:0;bottom:0;overflow:hidden;border-top:1px solid rgba(243,237,225,.08);padding:14px 0;mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);z-index:3;pointer-events:none}
.dk-marquee-track{display:flex;width:max-content;animation:dk-marquee 36s linear infinite}
.dk-marquee-set{display:flex}
.dk-marquee-item{font-family:var(--font-serif),Georgia,serif;font-size:19px;color:rgba(243,237,225,.52);white-space:nowrap;padding:0 6px}
.dk-marquee-item i{font-style:normal;color:var(--gold);padding:0 18px}
@keyframes dk-marquee{to{transform:translateX(-50%)}}
[dir="rtl"] .dk-marquee-track{animation-direction:reverse}
.dk-scroll{bottom:64px}
.dk-story,.dk-about,.dk-sec,.dk-partners{background-image:radial-gradient(rgba(243,237,225,.045) 1px,transparent 1px);background-size:26px 26px}
.dk-sec-head h2,.dk-story-head h2{font-size:clamp(38px,4.8vw,68px);letter-spacing:-.015em;max-width:900px}
.dk-sec{padding-top:clamp(96px,9vw,150px);padding-bottom:clamp(96px,9vw,150px)}
.dk-story{padding-top:clamp(96px,9vw,150px);padding-bottom:clamp(96px,9vw,150px)}
.dk-chapter{opacity:.45;transition:opacity .6s cubic-bezier(.22,1,.36,1)}
.dk-chapter.active{opacity:1}
.dk-chapter h3{font-family:var(--font-serif),Georgia,serif;font-size:clamp(24px,2.4vw,34px);font-weight:500}
.dk-manifesto{padding-top:clamp(110px,11vw,180px);padding-bottom:clamp(110px,11vw,180px);text-align:center;background-image:radial-gradient(rgba(216,185,138,.07) 1px,transparent 1px);background-size:24px 24px}
.dk-manifesto .reveal{display:flex;flex-direction:column;align-items:center}
.dk-manifesto h2{font-size:clamp(42px,5.6vw,80px);letter-spacing:-.015em;margin:22px 0 30px}
.dk-manifesto-text{font-family:var(--font-serif),Georgia,serif;font-size:clamp(22px,2.6vw,34px);line-height:1.45;color:var(--ivory);max-width:980px}
.dk-manifesto-text span{opacity:.18;transition:opacity .8s ease}
.dk-manifesto .reveal.in .dk-manifesto-text span{opacity:1}
.dk-manifesto .dk-about-stats{width:100%;text-align:start}
.dk-grid4{gap:22px;align-items:start}
.dk-svc{min-height:340px;padding:34px 28px;border-radius:20px;display:flex;flex-direction:column;background:linear-gradient(180deg,rgba(243,237,225,.035),rgba(243,237,225,.012))}
.dk-svc:nth-child(2){transform:translateY(36px)}
.dk-svc:nth-child(4){transform:translateY(36px)}
.dk-svc:hover{transform:translateY(-6px)}
.dk-svc:nth-child(2):hover,.dk-svc:nth-child(4):hover{transform:translateY(30px)}
.dk-svc h3{font-family:var(--font-serif),Georgia,serif;font-size:30px;font-weight:500;margin:auto 0 12px}
.dk-svc p{font-size:15px;line-height:1.7}
.dk-orbit{position:relative;height:420px;max-width:640px;margin:10px auto 64px}
.dk-orbit-ring{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);border:1px solid rgba(216,185,138,.22);border-radius:50%}
.dk-orbit-ring.r1{width:210px;height:210px}
.dk-orbit-ring.r2{width:330px;height:330px;border-color:rgba(216,185,138,.14)}
.dk-orbit-ring.r3{width:450px;height:450px;border-color:rgba(243,237,225,.08)}
.dk-orbit-core{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:118px;height:118px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#2a2419,#12100c);border:1px solid rgba(216,185,138,.5);display:flex;align-items:center;justify-content:center;font-family:var(--font-serif),Georgia,serif;letter-spacing:.22em;font-size:14px;color:var(--gold)}
.dk-orbit-node{position:absolute;width:52px;height:52px;border-radius:50%;background:#0d0d10;border:1px solid rgba(216,185,138,.45);display:flex;align-items:center;justify-content:center;font-family:var(--font-serif),Georgia,serif;color:var(--ivory);font-size:15px}
.dk-orbit-node.n1{left:calc(50% - 26px);top:calc(50% - 191px)}
.dk-orbit-node.n2{left:calc(50% + 139px);top:calc(50% - 26px)}
.dk-orbit-node.n3{left:calc(50% - 26px);top:calc(50% + 139px)}
.dk-orbit-node.n4{left:calc(50% - 191px);top:calc(50% - 26px)}
.dk-banner{min-height:320px;padding:clamp(44px,6vw,84px)}
.dk-banner h2{font-size:clamp(38px,5vw,68px);letter-spacing:-.015em;max-width:760px}
.dk-footer{padding-top:70px;overflow:hidden;background:linear-gradient(180deg,#050505,#0a0908)}
.dk-footer-word{font-family:var(--font-serif),Georgia,serif;font-size:clamp(52px,10.5vw,168px);line-height:.95;letter-spacing:.01em;color:rgba(243,237,225,.92);margin:0 0 54px;white-space:nowrap}
.dk-footer-tag,.dk-rights{text-align:start}
@media (max-width:960px){
 .dk-grid4{grid-template-columns:repeat(2,1fr)}
 .dk-svc{min-height:280px}
 .dk-svc:nth-child(2),.dk-svc:nth-child(4){transform:none}
 .dk-orbit{height:360px}
 .dk-orbit-ring.r3{width:360px;height:360px}
 .dk-orbit-node.n1{top:calc(50% - 206px)} .dk-orbit-node.n3{top:calc(50% + 154px)}
 .dk-orbit-node.n2{left:calc(50% + 154px)} .dk-orbit-node.n4{left:calc(50% - 206px)}
}
@media (max-width:620px){
 html[lang="en"] .dk-hero h1{font-size:44px}
 .dk-grid4{grid-template-columns:1fr}
 .dk-svc{min-height:0}
 .dk-svc h3{margin-top:44px}
 .dk-orbit{height:320px;margin-bottom:44px}
 .dk-orbit-ring.r2{width:270px;height:270px}.dk-orbit-ring.r3{width:320px;height:320px}
 .dk-orbit-node{width:44px;height:44px}
 .dk-orbit-node.n1{left:calc(50% - 22px);top:calc(50% - 157px)}
 .dk-orbit-node.n3{left:calc(50% - 22px);top:calc(50% + 113px)}
 .dk-orbit-node.n2{left:calc(50% + 113px);top:calc(50% - 22px)}
 .dk-orbit-node.n4{left:calc(50% - 157px);top:calc(50% - 22px)}
 .dk-footer-word{font-size:13.5vw}
 .dk-scroll{display:none}
}
@media (prefers-reduced-motion:reduce){
 .dk-marquee-track{animation:none}
 .dk-manifesto-text span{opacity:1;transition:none}
 .dk-nav{transition:none}
}

.dk-hero-inner{padding-bottom:104px}
.dk-svc-num{align-self:flex-start;text-align:start}
@media (min-width:621px) and (max-width:1060px){
 html[lang="en"] .dk-hero h1,html[lang="fr"] .dk-hero h1{font-size:clamp(44px,6vw,58px)}
}
@media (max-width:620px){.dk-hero-inner{padding-bottom:96px}}
`;
