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
.dk-banner{background:radial-gradient(760px 340px at 12% 50%,rgba(216,185,138,.16),transparent 68%),linear-gradient(115deg,#171410 0%,#121114 52%,#0c1018 100%);box-shadow:inset 0 1px 0 rgba(243,237,225,.07),0 34px 80px rgba(0,0,0,.5);min-height:210px}
.dk-banner-glow{width:900px;background:radial-gradient(ellipse 460px 240px at 38% 50%,rgba(216,185,138,.34),rgba(216,185,138,.13) 45%,rgba(216,185,138,.04) 68%,transparent 85%)}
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
   THE ATLAS PAVILION — flagship 3D exhibition hall
   Stage, editorial caption, index rail, travel controls.
   ================================================================ */
.dk-pav{position:relative;z-index:1}
.dk-pav-stage{position:relative;height:clamp(540px,76vh,780px);border:1px solid rgba(216,185,138,.22);border-radius:26px;overflow:hidden;background:#060607;box-shadow:0 50px 120px rgba(0,0,0,.65),inset 0 1px 0 rgba(243,237,225,.07);touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none}
.dk-pav-stage:active{cursor:grabbing}
.dk-pav-stage canvas{display:block}
.dk-pav-poster{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.42) saturate(.85);z-index:0}
.dk-pav-stage>div:not(.dk-pav-cap):not(.dk-pav-rail){position:relative;z-index:1}
.dk-pav-vignette{position:absolute;inset:0;z-index:2;pointer-events:none;background:linear-gradient(180deg,rgba(5,5,5,.5),transparent 22%,transparent 58%,rgba(5,5,5,.78) 100%),linear-gradient(90deg,rgba(5,5,5,.55),transparent 30%,transparent 72%,rgba(5,5,5,.45))}
[dir="rtl"] .dk-pav-vignette{background:linear-gradient(180deg,rgba(5,5,5,.5),transparent 22%,transparent 58%,rgba(5,5,5,.78) 100%),linear-gradient(270deg,rgba(5,5,5,.55),transparent 30%,transparent 72%,rgba(5,5,5,.45))}
.dk-pav-toggle{position:absolute;top:18px;inset-inline-end:18px;z-index:5;padding:8px 16px;border-radius:999px;border:1px solid rgba(243,237,225,.28);background:rgba(8,8,10,.55);backdrop-filter:blur(10px);color:var(--ivory);font-size:12px;font-weight:600;letter-spacing:.06em;transition:border-color .25s,background .25s}
.dk-pav-toggle:hover{border-color:var(--gold);background:rgba(216,185,138,.14)}
.dk-pav-toggle.static{position:static}
.dk-pav-simplebar{display:flex;justify-content:flex-end;margin-bottom:18px;position:relative;z-index:1}
.dk-pav-cap{position:absolute;z-index:4;inset-inline-start:clamp(22px,4vw,54px);bottom:clamp(64px,9vh,88px);max-width:min(480px,72%);pointer-events:none;animation:dkpavcap .8s cubic-bezier(.22,1,.36,1) both}
@keyframes dkpavcap{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
.dk-pav-index{display:flex;align-items:center;gap:14px;font-family:var(--font-mono),monospace;font-size:12px;letter-spacing:.3em;text-transform:uppercase;color:var(--gold)}
.dk-pav-index b{font-size:15px}
.dk-pav-index i{display:block;width:52px;height:1px;background:linear-gradient(90deg,var(--gold),transparent)}
[dir="rtl"] .dk-pav-index i{background:linear-gradient(270deg,var(--gold),transparent)}
.dk-pav-cap h3{margin:14px 0 0;font-size:clamp(36px,4.6vw,58px);line-height:1.02;font-weight:600;letter-spacing:-.015em;text-transform:uppercase;text-shadow:0 6px 34px rgba(0,0,0,.7)}
.dk-pav-tag{margin:12px 0 0;font-family:var(--font-serif),Georgia,serif;font-style:italic;font-size:clamp(17px,1.9vw,22px);color:#e9dfc9}
.dk-pav-blurb{margin:10px 0 0;font-size:14.5px;line-height:1.65;color:#c9c0ab;max-width:400px}
.dk-pav-actions{display:flex;align-items:center;gap:22px;margin-top:26px;pointer-events:auto;flex-wrap:wrap}
.dk-pav-enter{padding:15px 30px}
.dk-pav-visit{color:var(--ivory);font-size:14px;font-weight:600;text-decoration:none;border-bottom:1px solid rgba(216,185,138,.55);padding-bottom:3px;transition:color .25s,border-color .25s}
.dk-pav-visit:hover{color:var(--gold);border-color:var(--gold)}
.dk-pav-rail{position:absolute;z-index:4;bottom:22px;inset-inline-end:clamp(22px,4vw,54px);display:flex;gap:6px}
.dk-pav-rail button{display:flex;flex-direction:column;align-items:flex-start;gap:7px;padding:8px 10px 4px;border:0;background:none;color:#8f887a;font-family:var(--font-mono),monospace;font-size:11.5px;letter-spacing:.14em;transition:color .3s}
.dk-pav-rail button i{display:block;width:34px;height:2px;background:rgba(243,237,225,.22);transition:width .55s cubic-bezier(.22,1,.36,1),background .3s}
.dk-pav-rail button:hover{color:var(--ivory)}
.dk-pav-rail button.on{color:var(--gold)}
.dk-pav-rail button.on i{width:58px;background:var(--gold)}
.dk-pav-nav{position:absolute;z-index:4;top:50%;transform:translateY(-50%);width:54px;height:54px;border-radius:50%;border:1px solid rgba(243,237,225,.3);background:rgba(8,8,10,.5);backdrop-filter:blur(10px);color:var(--ivory);font-size:19px;display:flex;align-items:center;justify-content:center;transition:border-color .25s,background .25s,transform .25s}
.dk-pav-nav:hover{border-color:var(--gold);background:rgba(216,185,138,.16)}
.dk-pav-prev{inset-inline-start:20px}
.dk-pav-next{inset-inline-end:20px}
.dk-pav-hint{position:absolute;z-index:4;top:24px;inset-inline-start:clamp(22px,4vw,54px);font-family:var(--font-mono),monospace;font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:rgba(201,192,171,.75);pointer-events:none}
@media (min-width:1025px){.dk-pav-cap{inset-inline-start:96px}}
@media (max-width:1024px){
  .dk-pav-stage{height:clamp(560px,78vh,720px)}
  .dk-pav-cap{max-width:min(440px,80%)}
}
@media (max-width:640px){
  .dk-pav-stage{height:600px;border-radius:20px}
  .dk-pav-cap{inset-inline-start:20px;inset-inline-end:20px;bottom:84px;max-width:none}
  .dk-pav-cap h3{font-size:31px;letter-spacing:0}
  .dk-pav-blurb{display:none}
  .dk-pav-nav{width:46px;height:46px;top:44%;bottom:auto;transform:translateY(-50%)}
  .dk-pav-prev{inset-inline-start:14px}
  .dk-pav-next{inset-inline-end:14px}
  .dk-pav-rail{inset-inline-end:8px;bottom:14px}
  .dk-pav-rail button{padding:8px 6px 4px}
  .dk-pav-rail button i{width:22px}
  .dk-pav-rail button.on i{width:38px}
  .dk-pav-hint{display:none}
  .dk-pav-actions{gap:16px;margin-top:20px}
}
@media (prefers-reduced-motion: reduce){
  .dk-pav-cap{animation:none}
  .dk-pav-rail button i{transition:none}
}

/* Six Rooms refinement: ghost numeral, progress thread, accent wash */
.dk-pav-ghost{position:absolute;z-index:2;top:6%;inset-inline-end:4%;font-family:var(--font-serif),Georgia,serif;font-size:clamp(120px,17vw,240px);line-height:1;font-weight:600;color:transparent;-webkit-text-stroke:1px color-mix(in srgb,var(--pav-accent,#d8b98a) 55%,transparent);opacity:.5;pointer-events:none;animation:dkpavghost 1.1s cubic-bezier(.22,1,.36,1) both}
@keyframes dkpavghost{from{opacity:0;transform:translateY(26px)}to{opacity:.5;transform:none}}
.dk-pav-progress{position:absolute;z-index:5;top:0;inset-inline-start:0;width:100%;height:2px;background:rgba(243,237,225,.08);pointer-events:none}
.dk-pav-progress i{display:block;height:100%;background:linear-gradient(90deg,var(--gold),var(--pav-accent,#d8b98a));transition:width .8s cubic-bezier(.22,1,.36,1)}
.dk-pav-stage::after{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;background:radial-gradient(58% 46% at 72% 42%,color-mix(in srgb,var(--pav-accent,#d8b98a) 17%,transparent),transparent 70%);transition:background .8s}
[dir="rtl"] .dk-pav-stage::after{background:radial-gradient(58% 46% at 28% 42%,color-mix(in srgb,var(--pav-accent,#d8b98a) 17%,transparent),transparent 70%)}
.dk-pav-cap h3{text-wrap:balance}
@media (max-width:640px){.dk-pav-ghost{font-size:110px;top:9%}.dk-pav-index{letter-spacing:.16em;font-size:10.5px;white-space:nowrap}.dk-pav-index i{width:26px}}
@media (prefers-reduced-motion: reduce){.dk-pav-ghost{animation:none}.dk-pav-progress i{transition:none}}

/* ===== ENERGY FIBRES — cinematic scroll showroom ===== */
.dk-ef-track{position:relative;width:100vw;margin-inline:calc(50% - 50vw);height:760vh;z-index:1}
.dk-ef-stage{position:sticky;top:0;height:100svh;min-height:560px;overflow:hidden;background:#050505;isolation:isolate}
.dk-ef-canvas{position:absolute;inset:0;z-index:0}
.dk-ef-canvas canvas{display:block;width:100%;height:100%}
.dk-ef-vignette{position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(90% 75% at 50% 46%,transparent 55%,rgba(5,5,5,.55) 100%),linear-gradient(180deg,rgba(5,5,5,.55),transparent 18%,transparent 80%,rgba(5,5,5,.72))}
.dk-ef-thread{position:absolute;top:0;inset-inline-start:0;width:100%;height:2px;background:rgba(243,237,225,.07);z-index:6;pointer-events:none}
.dk-ef-thread i{display:block;height:100%;background:linear-gradient(90deg,var(--gold2,#b9975f),var(--gold));transform-origin:0 50%;transform:scaleX(0)}
[dir="rtl"] .dk-ef-thread i{transform-origin:100% 50%}
.dk-ef-toggle{z-index:7}
.dk-ef-act{position:absolute;z-index:4;opacity:0;pointer-events:none;will-change:opacity,transform}
.dk-ef-kicker{display:inline-flex;align-items:center;gap:14px;font-size:11px;font-weight:700;letter-spacing:.34em;text-transform:uppercase;color:var(--gold)}
.dk-ef-kicker::after{content:"";width:52px;height:1px;background:linear-gradient(90deg,var(--gold),transparent)}
[dir="rtl"] .dk-ef-kicker::after{background:linear-gradient(270deg,var(--gold),transparent)}
.dk-ef-act h3{margin:18px 0 0;font-weight:600;letter-spacing:-.02em;line-height:1.04;text-shadow:0 8px 44px rgba(0,0,0,.8)}
.dk-ef-act p{color:rgba(243,237,225,.82);line-height:1.65;text-shadow:0 4px 24px rgba(0,0,0,.85)}
.dk-ef-act1{inset-inline-start:clamp(22px,6vw,96px);top:54%;translate:0 -50%;max-width:min(640px,86vw)}
.dk-ef-act1 h3{font-size:clamp(34px,4.6vw,64px);text-transform:uppercase}
.dk-ef-act1 p{margin-top:20px;font-size:clamp(15px,1.35vw,18px);max-width:480px}
.dk-ef-scrollcue{display:inline-block;margin-top:34px;font-size:11px;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:rgba(243,237,225,.66);animation:dkefcue 2.6s ease-in-out infinite}
@keyframes dkefcue{0%,100%{transform:translateY(0);opacity:.55}50%{transform:translateY(7px);opacity:1}}
.dk-ef-act3{left:50%;top:50%;translate:-50% -50%;text-align:center;max-width:min(760px,88vw);width:100%}
.dk-ef-act3 .dk-ef-kicker{justify-content:center}
.dk-ef-act3 h3{font-size:clamp(40px,5.6vw,80px);font-family:var(--font-serif),Georgia,serif;font-weight:500}
.dk-ef-act3 p{margin:22px auto 0;font-size:clamp(15px,1.4vw,19px);max-width:600px}
.dk-ef-act4k{position:absolute;z-index:4;top:clamp(70px,11vh,110px);left:50%;translate:-50% 0;font-size:11px;font-weight:700;letter-spacing:.34em;text-transform:uppercase;color:var(--gold);opacity:0;pointer-events:none;white-space:nowrap}
.dk-ef-act6{left:50%;top:50%;translate:-50% -50%;text-align:center;max-width:min(720px,90vw);width:100%}
.dk-ef-act6 .dk-ef-kicker{justify-content:center}
.dk-ef-act6 h3{font-size:clamp(48px,7vw,104px);text-transform:uppercase;letter-spacing:.01em}
.dk-ef-act6 p{margin:20px auto 0;font-size:clamp(15px,1.4vw,19px);max-width:560px}
.dk-ef-proj{position:absolute;z-index:4;inset:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);align-items:center;gap:clamp(24px,4.5vw,72px);padding:clamp(84px,12vh,130px) clamp(22px,6vw,96px) clamp(76px,11vh,110px);opacity:0;pointer-events:none;will-change:opacity,transform}
.dk-ef-ghost{position:absolute;top:4%;inset-inline-end:3%;font-family:var(--font-serif),Georgia,serif;font-size:clamp(130px,19vw,280px);line-height:1;font-weight:600;color:transparent;-webkit-text-stroke:1px color-mix(in srgb,var(--ef-accent,#d8b98a) 60%,transparent);opacity:.42;pointer-events:none}
.dk-ef-index{display:flex;align-items:center;gap:14px;font-family:var(--font-mono),monospace;font-size:12px;letter-spacing:.28em;text-transform:uppercase;color:var(--gold)}
.dk-ef-index b{font-size:15px}
.dk-ef-index i{display:block;width:52px;height:1px;background:linear-gradient(90deg,var(--gold),transparent)}
[dir="rtl"] .dk-ef-index i{background:linear-gradient(270deg,var(--gold),transparent)}
.dk-ef-proj-text h3{margin:16px 0 0;font-size:clamp(40px,5.2vw,74px);line-height:1;font-weight:600;letter-spacing:-.015em;text-transform:uppercase;text-shadow:0 8px 44px rgba(0,0,0,.85)}
.dk-ef-tag{margin:16px 0 0;font-family:var(--font-serif),Georgia,serif;font-style:italic;font-size:clamp(18px,1.9vw,25px);color:rgba(243,237,225,.92)}
.dk-ef-blurb{margin:14px 0 0;color:rgba(243,237,225,.74);line-height:1.65;max-width:440px;font-size:15.5px}
.dk-ef-actions{display:flex;align-items:center;gap:22px;flex-wrap:wrap;margin-top:30px}
.dk-ef-actions.center{justify-content:center}
.dk-ef-visit{font-weight:700;font-size:14px;color:var(--ivory);border-bottom:1px solid rgba(216,185,138,.55);padding-bottom:3px;transition:color .25s,border-color .25s}
.dk-ef-visit:hover{color:var(--gold);border-color:var(--gold)}
.dk-ef-shot{position:relative;display:block;width:100%;aspect-ratio:16/10;border:1px solid color-mix(in srgb,var(--ef-accent,#d8b98a) 42%,rgba(243,237,225,.16));border-radius:18px;overflow:hidden;padding:0;background:#0a0a0c;cursor:pointer;box-shadow:0 44px 110px rgba(0,0,0,.72),0 0 90px color-mix(in srgb,var(--ef-accent,#d8b98a) 22%,transparent);transition:transform .6s cubic-bezier(.22,1,.36,1),box-shadow .6s}
.dk-ef-shot:hover{transform:translateY(-6px) scale(1.012)}
.dk-ef-shot img{width:100%;height:100%;object-fit:cover;display:block}
.dk-ef-shot span{position:absolute;inset:0;background:linear-gradient(180deg,transparent 62%,rgba(5,5,5,.42));pointer-events:none}
.dk-ef-rail{position:absolute;z-index:6;inset-inline-end:clamp(14px,2.6vw,40px);bottom:clamp(20px,4vh,40px);display:flex;gap:6px;opacity:0}
.dk-ef-rail button{display:flex;flex-direction:column;align-items:center;gap:7px;background:none;border:0;padding:8px 7px;color:rgba(243,237,225,.55);font-family:var(--font-mono),monospace;font-size:11px;letter-spacing:.14em;transition:color .3s}
.dk-ef-rail button i{display:block;width:24px;height:2px;background:rgba(243,237,225,.24);transition:width .45s cubic-bezier(.22,1,.36,1),background .3s}
.dk-ef-rail button.on{color:var(--gold)}
.dk-ef-rail button.on i{width:42px;background:var(--gold)}
.dk-ef-rail button:hover{color:var(--ivory)}
@media (max-width:900px){
  .dk-ef-track{height:680vh}
  .dk-ef-proj{grid-template-columns:1fr;align-content:center;gap:22px;padding:96px 22px 92px}
  .dk-ef-proj-text h3{font-size:clamp(34px,10vw,48px)}
  .dk-ef-blurb{display:none}
  .dk-ef-shot{max-height:36svh}
  .dk-ef-ghost{font-size:120px;top:7%}
  .dk-ef-act1 h3{font-size:clamp(32px,9.4vw,46px)}
  .dk-ef-rail{inset-inline-end:8px;bottom:14px}
  .dk-ef-rail button i{width:17px}
  .dk-ef-rail button.on i{width:30px}
}
@media (prefers-reduced-motion: reduce){
  .dk-ef-scrollcue{animation:none}
  .dk-ef-shot{transition:none}
}
/* overflow-x:clip (not hidden) so the sticky Energy Fibres stage
   and story visual can actually stick — hidden creates a scroll
   container ancestor that breaks position:sticky. */
.dk{overflow-x:clip}

/* ===== GLOBAL CINEMATIC — one stage, whole website ===== */
.dk-global{position:relative;isolation:isolate}
.dk-global-stage{position:fixed;inset:0;z-index:0;background:#050505;pointer-events:none}
.dk-global-stage .dk-ef-canvas{position:absolute;inset:0}
.dk-global-vignette{position:absolute;inset:0;background:radial-gradient(95% 80% at 50% 46%,transparent 52%,rgba(5,5,5,.6) 100%),linear-gradient(180deg,rgba(5,5,5,.5),transparent 16%,transparent 84%,rgba(5,5,5,.66))}
.dk-global-thread{position:absolute;top:0;inset-inline-start:0;width:100%;height:2px;background:rgba(243,237,225,.07);z-index:3}
.dk-global-thread i{display:block;height:100%;background:linear-gradient(90deg,var(--gold2,#b9975f),var(--gold));transform-origin:0 50%;transform:scaleX(0)}
[dir="rtl"] .dk-global-thread i{transform-origin:100% 50%}
.dk-global-content{position:relative;z-index:1}
.dk-global[data-cinematic="on"] .dk-hero,
.dk-global[data-cinematic="on"] .dk-about,
.dk-global[data-cinematic="on"] .dk-story,
.dk-global[data-cinematic="on"] .dk-partners,
.dk-global[data-cinematic="on"] .dk-sec,
.dk-global[data-cinematic="on"] .dk-work,
.dk-global[data-cinematic="on"] .dk-contact,
.dk-global[data-cinematic="on"] .dk-footer{background:transparent;border-top-color:rgba(216,185,138,.12)}
/* Act 01 — hero inside the fibre universe: approved content, photo
   becomes a faint architectural memory behind the living fibres. */
.dk-global[data-cinematic="on"] .dk-hero{height:auto;min-height:100svh;background:transparent}
.dk-global[data-cinematic="on"] .dk-hero-photo{opacity:.17;mix-blend-mode:screen}
.dk-global[data-cinematic="on"] .dk-hero-shade{background:linear-gradient(90deg,rgba(5,5,5,.88) 0%,rgba(5,5,5,.62) 34%,rgba(5,5,5,.12) 62%,rgba(5,5,5,0) 85%),linear-gradient(0deg,rgba(5,5,5,.72),transparent 34%),linear-gradient(180deg,rgba(5,5,5,.45),transparent 26%)}
[dir="rtl"] .dk-global[data-cinematic="on"] .dk-hero-shade{background:linear-gradient(270deg,rgba(5,5,5,.88) 0%,rgba(5,5,5,.62) 34%,rgba(5,5,5,.12) 62%,rgba(5,5,5,0) 85%),linear-gradient(0deg,rgba(5,5,5,.72),transparent 34%),linear-gradient(180deg,rgba(5,5,5,.45),transparent 26%)}
.dk-global[data-cinematic="on"] .dk-hero-inner{padding-top:24svh;padding-bottom:16svh}
.dk-global[data-cinematic="on"] .dk-hero-anim{opacity:1!important;transform:none!important}
.dk-global[data-cinematic="on"] .dk-nav.dk-nav-hero{position:fixed;background:linear-gradient(180deg,rgba(5,5,5,.82),transparent);backdrop-filter:blur(8px)}
.dk-global[data-cinematic="on"] h1,.dk-global[data-cinematic="on"] h2{text-shadow:0 8px 44px rgba(0,0,0,.85)}
/* Editorial panels float in the environment, never opaque slabs. */
.dk-global[data-cinematic="on"] .dk-svc,
.dk-global[data-cinematic="on"] .dk-plan,
.dk-global[data-cinematic="on"] .dk-banner,
.dk-global[data-cinematic="on"] .dk-form-wrap{background:rgba(9,9,11,.74);backdrop-filter:blur(14px);border:1px solid rgba(216,185,138,.18);border-radius:18px}
.dk-global[data-cinematic="on"] .dk-form-wrap{padding:clamp(24px,4vw,48px)}
.dk-global[data-cinematic="on"] .dk-plan.pop{background:linear-gradient(180deg,rgba(216,185,138,.16),rgba(9,9,11,.62) 58%)}
.dk-global[data-cinematic="on"] .dk-story-visual{background:rgba(9,9,11,.5);backdrop-filter:blur(10px)}
.dk-global[data-cinematic="on"] .dk-chapter{background:rgba(9,9,11,.42);backdrop-filter:blur(10px);border:1px solid rgba(243,237,225,.08);border-radius:14px;padding:20px}
.dk-global[data-cinematic="on"] .dk-about .reveal,
.dk-global[data-cinematic="on"] .dk-sec-head{background:rgba(5,5,5,.56);backdrop-filter:blur(8px);border-radius:18px;padding:clamp(20px,3vw,36px)}
.dk-global[data-cinematic="on"] .dk-about{padding-top:16svh;padding-bottom:16svh}
.dk-global[data-cinematic="on"] #services,.dk-global[data-cinematic="on"] #process{padding-top:16svh;padding-bottom:16svh}
.dk-global[data-cinematic="on"] .dk-svc:nth-child(2){transform:translateY(26px)}
.dk-global[data-cinematic="on"] .dk-svc:nth-child(4){transform:translateY(26px)}
.dk-global[data-cinematic="on"] .dk-steps li{background:rgba(9,9,11,.5);backdrop-filter:blur(12px);border:1px solid rgba(216,185,138,.16);border-radius:16px;padding:24px 20px}
.dk-global[data-cinematic="on"] #pricing{padding-top:12svh}
.dk-global[data-cinematic="on"] .dk-contact{padding-top:14svh;padding-bottom:14svh}
.dk-global[data-cinematic="on"] .dk-banner{background:rgba(9,9,11,.4)}
/* Act 04 — six worlds in flow */
.dk-worlds{max-width:none;padding-inline:0}
.dk-worlds .dk-work-head{max-width:1280px;margin-inline:auto;padding-inline:clamp(20px,4vw,56px);padding-top:14svh}
.dk-world{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);align-items:center;gap:clamp(24px,4.5vw,72px);min-height:100svh;max-width:1440px;margin:0 auto;padding:12svh clamp(22px,6vw,96px);scroll-margin-top:0}
.dk-world.flip .dk-ef-proj-text{order:2}
.dk-world.flip .dk-ef-shot{order:1}
.dk-world .dk-ef-ghost{top:6%}
.dk-world .dk-ef-blurb{display:block}
.dk-world .dk-ef-proj-text{background:rgba(5,5,5,.52);backdrop-filter:blur(9px);border-radius:20px;padding:clamp(20px,2.6vw,36px)}
.dk-world-rail{position:sticky;top:92px;z-index:20;display:flex;justify-content:flex-end;gap:6px;max-width:1440px;margin:0 auto;padding-inline:clamp(22px,6vw,96px);pointer-events:none}
.dk-world-rail button{pointer-events:auto;display:flex;flex-direction:column;align-items:center;gap:7px;background:rgba(5,5,5,.45);backdrop-filter:blur(8px);border:1px solid rgba(243,237,225,.1);border-radius:12px;padding:8px 9px;color:rgba(243,237,225,.55);font-family:var(--font-mono),monospace;font-size:11px;letter-spacing:.14em;transition:color .3s,border-color .3s}
.dk-world-rail button i{display:block;width:24px;height:2px;background:rgba(243,237,225,.24);transition:width .45s cubic-bezier(.22,1,.36,1),background .3s}
.dk-world-rail button.on{color:var(--gold);border-color:rgba(216,185,138,.45)}
.dk-world-rail button.on i{width:42px;background:var(--gold)}
/* Fallback: conventional readable worlds, no canvas */
.dk-global[data-cinematic="off"] .dk-world{min-height:0;padding-top:56px;padding-bottom:56px;border-top:1px solid var(--line2)}
.dk-global[data-cinematic="off"] .dk-world .dk-ef-proj-text h3{color:var(--ivory)}
@media (max-width:900px){
  .dk-global[data-cinematic="on"] .dk-hero-inner{padding-top:20svh}
  .dk-global[data-cinematic="on"] .dk-hero-photo{width:100%;height:100%}
  .dk-global[data-cinematic="on"] .dk-hero-card{left:54%;top:74%;width:42%;height:13%}
  .dk-world{grid-template-columns:1fr;align-content:center;gap:22px;min-height:100svh;padding:14svh 22px 10svh}
  .dk-world.flip .dk-ef-proj-text{order:1}
  .dk-world.flip .dk-ef-shot{order:2}
  .dk-world .dk-ef-shot{max-height:34svh}
  .dk-world-rail{top:74px;padding-inline:14px}
  .dk-world-rail button i{width:16px}
  .dk-world-rail button.on i{width:28px}
  .dk-global[data-cinematic="on"] .dk-svc:nth-child(2),.dk-global[data-cinematic="on"] .dk-svc:nth-child(4){transform:none}
  .dk-global[data-cinematic="on"] .dk-about,.dk-global[data-cinematic="on"] #services,.dk-global[data-cinematic="on"] #process{padding-top:12svh;padding-bottom:12svh}
}
@media (prefers-reduced-motion: reduce){
  .dk-world-rail button i{transition:none}
}
/* ===== FIBRES ARE THE EXPERIENCE — foreground spatial rebuild =====
   No panels, no cards, no hero container. Type and project planes are
   woven into the fibre volume; a near-camera foreground pass crosses
   in front of them. Fallback (cinematic off) keeps the same editorial
   composition on obsidian with a gold field, fully readable. */
.dk-global-front{position:fixed;inset:0;z-index:40;pointer-events:none}
.dk-global-front .dk-ef-canvas{position:absolute;inset:0}
.dk-global-front canvas{display:block;width:100%;height:100%}
/* --- Act 01 hero from zero --- */
.dk-hero2{position:relative;min-height:100svh;display:flex;flex-direction:column;justify-content:flex-end;overflow:hidden;padding:13svh clamp(22px,6vw,96px) 8svh;background:radial-gradient(70% 55% at 82% 30%,rgba(216,185,138,.14),transparent 62%),#050505}
.dk-global[data-cinematic="on"] .dk-hero2{background:transparent}
.dk-hero2-atlas{position:absolute;top:6svh;inset-inline-end:-1vw;font-size:clamp(120px,24vw,380px);line-height:.82;font-weight:800;letter-spacing:.01em;color:transparent;-webkit-text-stroke:1px rgba(216,185,138,.34);pointer-events:none;user-select:none}
.dk-hero2-inner{position:relative;max-width:1500px;width:100%;margin:0 auto}
.dk-hero2-kicker{display:flex;align-items:center;gap:16px;font-size:11px;font-weight:700;letter-spacing:.34em;text-transform:uppercase;color:var(--gold);margin:0 0 3.5svh}
.dk-hero2-kicker span{display:block;width:72px;height:1px;background:linear-gradient(90deg,var(--gold),transparent)}
[dir="rtl"] .dk-hero2-kicker span{background:linear-gradient(270deg,var(--gold),transparent)}
.dk-hero2-title{margin:0;font-size:clamp(44px,7vw,108px);line-height:.96;letter-spacing:-.02em;font-weight:650;text-shadow:0 10px 50px rgba(0,0,0,.75)}
.dk-hero2-line{display:block}
.dk-hero2-shift{margin-inline-start:clamp(0px,10vw,170px);color:transparent;-webkit-text-stroke:1.5px rgba(243,237,225,.85)}
.dk-hero2-title em{color:var(--gold);font-size:1.04em}
.dk-hero2-row{display:flex;align-items:flex-end;justify-content:space-between;gap:36px;flex-wrap:wrap;margin-top:4.5svh}
.dk-hero2-sub{max-width:460px;margin:0;font-size:clamp(15px,1.35vw,18px);line-height:1.7;color:rgba(243,237,225,.86);text-shadow:0 4px 24px rgba(0,0,0,.9)}
.dk-hero2-actions{display:flex;align-items:center;gap:26px;flex-wrap:wrap}
.dk-hero2-index{position:absolute;inset-inline-end:clamp(22px,6vw,96px);top:19svh;display:flex;flex-direction:column;align-items:flex-end;gap:2px;text-align:end}
.dk-hero2-index{text-shadow:0 6px 34px rgba(0,0,0,.95)}
.dk-hero2-index strong{font-family:var(--font-serif),Georgia,serif;font-size:clamp(54px,6vw,92px);line-height:1;font-weight:500;color:var(--ivory);text-shadow:0 8px 40px rgba(0,0,0,.8)}
.dk-hero2-index span{font-size:11px;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:var(--gold)}
.dk-hero2-index i{display:block;width:120px;height:1px;margin-top:12px;background:linear-gradient(90deg,transparent,var(--gold))}
[dir="rtl"] .dk-hero2-index i{background:linear-gradient(270deg,transparent,var(--gold))}
.dk-hero2-scroll{position:absolute;inset-inline-start:50%;translate:-50% 0;bottom:3svh;white-space:nowrap;display:flex;align-items:center;gap:14px;font-size:11px;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:rgba(243,237,225,.72)}
.dk-hero2-scroll span{display:block;width:1px;height:52px;background:linear-gradient(180deg,var(--gold),transparent);animation:dkefcue 2.6s ease-in-out infinite}
/* --- de-panel everything when cinematic --- */
.dk-global[data-cinematic="on"] .dk-about .reveal,
.dk-global[data-cinematic="on"] .dk-sec-head,
.dk-global[data-cinematic="on"] .dk-svc,
.dk-global[data-cinematic="on"] .dk-plan,
.dk-global[data-cinematic="on"] .dk-plan.pop,
.dk-global[data-cinematic="on"] .dk-banner,
.dk-global[data-cinematic="on"] .dk-form-wrap,
.dk-global[data-cinematic="on"] .dk-chapter,
.dk-global[data-cinematic="on"] .dk-steps li,
.dk-global[data-cinematic="on"] .dk-world .dk-ef-proj-text{background:transparent!important;backdrop-filter:none!important;border:0!important;border-radius:0!important;box-shadow:none!important}
.dk-global[data-cinematic="on"] .dk-about .reveal,.dk-global[data-cinematic="on"] .dk-sec-head{padding:0}
.dk-global[data-cinematic="on"] .dk-form-wrap{padding:0}
.dk-global[data-cinematic="on"] h2{font-size:clamp(38px,5.4vw,76px);line-height:1.02;letter-spacing:-.02em}
.dk-global[data-cinematic="on"] .dk-about h2{max-width:12ch}
.dk-global[data-cinematic="on"] .dk-about-body{font-size:clamp(16px,1.5vw,20px);max-width:640px;margin-inline-start:clamp(0px,8vw,140px);text-shadow:0 4px 24px rgba(0,0,0,.9)}
.dk-global[data-cinematic="on"] .dk-about-stats{border-top:0;margin-top:8svh}
.dk-global[data-cinematic="on"] .dk-about-stats strong{font-size:clamp(44px,5vw,72px)}
.dk-global[data-cinematic="on"] .dk-story-visual{border:0;border-radius:0;background:transparent;backdrop-filter:none;clip-path:polygon(0 0,100% 4%,97% 100%,3% 96%)}
.dk-global[data-cinematic="on"] .dk-chapter{border-top:1px solid rgba(216,185,138,.22)!important;padding:26px 0}
.dk-global[data-cinematic="on"] .dk-partners-row{border:0}
.dk-global[data-cinematic="on"] .dk-partner{border:0;font-size:clamp(13px,1.6vw,19px)}
/* services: hairline rows woven through structure, staggered */
.dk-global[data-cinematic="on"] .dk-grid4{display:block}
.dk-global[data-cinematic="on"] .dk-svc{display:grid;grid-template-columns:90px minmax(0,.9fr) minmax(0,1.1fr);align-items:baseline;gap:clamp(16px,4vw,64px);padding:34px 0;border-top:1px solid rgba(216,185,138,.25)!important;transform:none!important}
.dk-global[data-cinematic="on"] .dk-svc:nth-child(2){margin-inline-start:clamp(0px,7vw,120px)}
.dk-global[data-cinematic="on"] .dk-svc:nth-child(3){margin-inline-start:clamp(0px,14vw,240px)}
.dk-global[data-cinematic="on"] .dk-svc:nth-child(4){margin-inline-start:clamp(0px,7vw,120px)}
.dk-global[data-cinematic="on"] .dk-svc h3{font-size:clamp(26px,3.2vw,44px);margin:0}
.dk-global[data-cinematic="on"] .dk-svc p{font-size:15.5px;color:rgba(243,237,225,.8);text-shadow:0 4px 20px rgba(0,0,0,.9)}
.dk-global[data-cinematic="on"] .dk-svc-num{font-size:14px}
/* process: sequence, ghost numerals */
.dk-global[data-cinematic="on"] .dk-steps{gap:clamp(20px,4vw,64px)}
.dk-global[data-cinematic="on"] .dk-steps li{border-top:1px solid rgba(216,185,138,.3)!important;padding:26px 0 0}
.dk-global[data-cinematic="on"] .dk-step-num{font-family:var(--font-serif),Georgia,serif;font-size:clamp(48px,5vw,76px);color:transparent;-webkit-text-stroke:1px rgba(216,185,138,.65);line-height:1}
.dk-global[data-cinematic="on"] .dk-steps h3{font-size:20px;margin-top:16px}
/* pricing: hairline columns, no boxes */
.dk-global[data-cinematic="on"] .dk-plans{gap:clamp(24px,4vw,72px)}
.dk-global[data-cinematic="on"] .dk-plan{padding:34px 0 0;border-top:1px solid rgba(216,185,138,.3)!important}
.dk-global[data-cinematic="on"] .dk-plan.pop{border-top:2px solid var(--gold)!important}
.dk-global[data-cinematic="on"] .dk-price{font-size:clamp(38px,4vw,58px)}
/* projects: type overlaps the plane, plane is clipped, no card */
.dk-global[data-cinematic="on"] .dk-world{gap:0;max-width:1560px}
.dk-global[data-cinematic="on"] .dk-world .dk-ef-proj-text{position:relative;z-index:3;padding:0;margin-inline-end:-9vw}
.dk-global[data-cinematic="on"] .dk-world.flip .dk-ef-proj-text{margin-inline-end:0;margin-inline-start:-9vw}
.dk-global[data-cinematic="on"] .dk-world .dk-ef-shot{border:0;border-radius:0;clip-path:polygon(4% 0,100% 3%,96% 100%,0 97%);box-shadow:none}
.dk-global[data-cinematic="on"] .dk-ef-proj-text h3{font-size:clamp(48px,6.4vw,96px)}
.dk-global[data-cinematic="on"] .dk-world-rail button{background:transparent;backdrop-filter:none;border:0;border-radius:0}
.dk-global[data-cinematic="on"] .dk-work-head h2{font-size:clamp(40px,5.6vw,80px)}
/* contact: iris composition, underline form */
.dk-global[data-cinematic="on"] .dk-banner{padding:6svh 0;overflow:visible}
.dk-global[data-cinematic="on"] .dk-banner-arc,.dk-global[data-cinematic="on"] .dk-banner-arc2,.dk-global[data-cinematic="on"] .dk-banner-glow{display:none}
.dk-global[data-cinematic="on"] .dk-banner h2{font-size:clamp(40px,6vw,84px);max-width:14ch}
.dk-global[data-cinematic="on"] .dk-form input,.dk-global[data-cinematic="on"] .dk-form select,.dk-global[data-cinematic="on"] .dk-form textarea{background:rgba(5,5,5,.35);border:0;border-bottom:1px solid rgba(216,185,138,.4);border-radius:0;padding:15px 4px}
.dk-global[data-cinematic="on"] .dk-form input:focus,.dk-global[data-cinematic="on"] .dk-form select:focus,.dk-global[data-cinematic="on"] .dk-form textarea:focus{border-bottom-color:var(--gold)}
.dk-global[data-cinematic="on"] .dk-footer{background:transparent}
.dk-global[data-cinematic="on"] .dk-nav{background:linear-gradient(180deg,rgba(5,5,5,.72),transparent);backdrop-filter:none}
@media (max-width:900px){
  .dk-hero2{padding:15svh 22px 12svh}
  .dk-hero2-atlas{font-size:34vw;top:9svh}
  .dk-hero2-title{font-size:clamp(40px,12.5vw,58px)}
  .dk-hero2-shift{margin-inline-start:8vw}
  .dk-hero2-index{bottom:auto;top:19svh;inset-inline-end:22px}
  .dk-hero2-index strong{font-size:44px}
  .dk-hero2-index i{width:64px}
  .dk-hero2-scroll{inset-inline-start:22px;translate:none;bottom:3.5svh}
  .dk-global[data-cinematic="on"] .dk-svc{grid-template-columns:52px 1fr;grid-template-rows:auto auto}
  .dk-global[data-cinematic="on"] .dk-svc p{grid-column:2}
  .dk-global[data-cinematic="on"] .dk-svc:nth-child(n){margin-inline-start:0}
  .dk-global[data-cinematic="on"] .dk-world .dk-ef-proj-text,.dk-global[data-cinematic="on"] .dk-world.flip .dk-ef-proj-text{margin:0 0 -34px}
  .dk-global[data-cinematic="on"] .dk-ef-proj-text h3{font-size:clamp(40px,11vw,56px)}
  .dk-global[data-cinematic="on"] .dk-about-body{margin-inline-start:0}
}
[dir="rtl"] .dk-hero2-title{font-size:clamp(40px,6.1vw,94px)}
[dir="rtl"] .dk-hero2-shift{margin-inline-start:clamp(0px,5vw,80px)}
/* stacking: foreground fibres cross content, never nav/modal/menu */
.dk-global-content{z-index:auto}
.dk-global-content>*{position:relative;z-index:1}
.dk-global-content>.dk-work{z-index:auto}
.dk-global-content>.dk-led{position:fixed;z-index:55}
.dk-global-content>.dk-modal{position:fixed;z-index:100}
@media (prefers-reduced-motion: reduce){
  .dk-hero2-scroll span{animation:none}
}
/* ===== TYPOGRAPHY & READABILITY CORRECTION (2026-12-16) =====
   Root cause of the audit failures: the foreground rebuild stripped
   every surface to transparent, so ivory type sat directly on the
   brightest fibre core (white-on-white, erased pricing/headings).
   Fix: feathered dark "type fields" local to each text block (fibres
   dim behind copy, stay alive around it), solid surfaces only where
   money/forms demand it (pricing, order form), header backdrop,
   full-bleed feathered stage, solid buttons. Techniques adapted
   originally from AnimatedWebs free references (Semantic Bloom:
   words light as strands pass; Scroll Path Text: glyph stagger
   reveal) — no template code or prompt text copied. */
/* full-bleed stage: no rectangle edge, strands feather into obsidian */
.dk-global-stage{inset:-3vmax;background:radial-gradient(75% 60% at 78% 32%,rgba(216,185,138,.13),transparent 60%),#050505}
.dk-global-stage .dk-ef-canvas{transform:scale(1.05)}
.dk-global-vignette{background:radial-gradient(88% 76% at 50% 46%,transparent 46%,rgba(5,5,5,.62) 100%),linear-gradient(180deg,rgba(5,5,5,.55),transparent 16%,transparent 82%,rgba(5,5,5,.7));box-shadow:inset 0 0 190px 70px rgba(5,5,5,.92)}
.dk-global-front{opacity:.85}
/* header: reliable backdrop, content never collides */
.dk-global[data-cinematic="on"] .dk-nav{background:rgba(5,5,5,.88);backdrop-filter:blur(16px) saturate(1.2);border-bottom:1px solid rgba(216,185,138,.16);padding-block:12px}
.dk-global-content section[id]{scroll-margin-top:92px}
/* type fields: local dimming behind copy, feathered, no box edge */
.dk-global[data-cinematic="on"] .dk-hero2-inner,
.dk-global[data-cinematic="on"] .dk-about .reveal,
.dk-global[data-cinematic="on"] .dk-sec-head,
.dk-global[data-cinematic="on"] .dk-svc,
.dk-global[data-cinematic="on"] .dk-chapter,
.dk-global[data-cinematic="on"] .dk-steps li,
.dk-global[data-cinematic="on"] .dk-world .dk-ef-proj-text,
.dk-global[data-cinematic="on"] .dk-work-head,
.dk-global[data-cinematic="on"] .dk-banner,
.dk-global[data-cinematic="on"] .dk-partners .reveal{position:relative;isolation:isolate}
.dk-global[data-cinematic="on"] .dk-hero2-inner::before,
.dk-global[data-cinematic="on"] .dk-about .reveal::before,
.dk-global[data-cinematic="on"] .dk-sec-head::before,
.dk-global[data-cinematic="on"] .dk-svc::before,
.dk-global[data-cinematic="on"] .dk-chapter::before,
.dk-global[data-cinematic="on"] .dk-steps li::before,
.dk-global[data-cinematic="on"] .dk-world .dk-ef-proj-text::before,
.dk-global[data-cinematic="on"] .dk-work-head::before,
.dk-global[data-cinematic="on"] .dk-banner::before,
.dk-global[data-cinematic="on"] .dk-partners .reveal::before{content:"";position:absolute;inset:-30px -42px;z-index:-1;pointer-events:none;background:radial-gradient(125% 145% at 32% 42%,rgba(5,5,5,.86) 0%,rgba(5,5,5,.66) 52%,rgba(5,5,5,.28) 74%,transparent 88%)}
[dir="rtl"] .dk-global[data-cinematic="on"] .dk-hero2-inner::before,
[dir="rtl"] .dk-global[data-cinematic="on"] .dk-about .reveal::before,
[dir="rtl"] .dk-global[data-cinematic="on"] .dk-sec-head::before,
[dir="rtl"] .dk-global[data-cinematic="on"] .dk-svc::before,
[dir="rtl"] .dk-global[data-cinematic="on"] .dk-world .dk-ef-proj-text::before{background:radial-gradient(125% 145% at 68% 42%,rgba(5,5,5,.86) 0%,rgba(5,5,5,.66) 52%,rgba(5,5,5,.28) 74%,transparent 88%)}
/* hero: deliberate first paint, no clipped ghost, solid middle line */
.dk-hero2{background:radial-gradient(72% 56% at 82% 28%,rgba(216,185,138,.16),transparent 62%),radial-gradient(50% 42% at 12% 88%,rgba(216,185,138,.07),transparent 65%),#050505}
.dk-global[data-cinematic="on"] .dk-hero2{background:radial-gradient(72% 56% at 82% 28%,rgba(216,185,138,.1),transparent 62%)}
.dk-hero2-atlas{inset-inline-end:1.5vw;font-size:clamp(110px,19vw,300px);-webkit-text-stroke:1px rgba(216,185,138,.26)}
.dk-hero2-shift{color:rgba(243,237,225,.94);-webkit-text-stroke:0;font-family:var(--font-serif),Georgia,serif;font-style:italic;font-weight:500}
.dk-hero2-title{text-shadow:0 6px 38px rgba(0,0,0,.92),0 2px 10px rgba(0,0,0,.9)}
.dk-hero2-sub{color:rgba(243,237,225,.94)}
.dk-hero2-index{background:radial-gradient(120% 120% at 50% 50%,rgba(5,5,5,.78),transparent 72%);padding:18px 22px}
/* solid readable buttons, no marbled translucency */
.dk-btn-gold{background:linear-gradient(180deg,#e6c996,#c9a45f);color:#1a1206;box-shadow:0 14px 36px rgba(0,0,0,.55)}
.dk-reel-btn,.dk-talk{background:rgba(8,8,10,.88);backdrop-filter:blur(10px);border:1px solid rgba(216,185,138,.4);color:var(--ivory)}
.dk-ef-visit{background:rgba(5,5,5,.72);padding:10px 14px;border:1px solid rgba(216,185,138,.35);border-radius:999px}
/* pricing: solid contrast surfaces — money must always read */
.dk-global[data-cinematic="on"] .dk-plan{background:linear-gradient(180deg,rgba(16,15,18,.96),rgba(9,9,11,.96))!important;backdrop-filter:blur(18px);border:1px solid rgba(216,185,138,.24)!important;border-radius:18px!important;padding:36px 30px 32px;box-shadow:0 34px 80px rgba(0,0,0,.66)!important}
.dk-global[data-cinematic="on"] .dk-plan.pop{background:linear-gradient(180deg,rgba(42,34,20,.97),rgba(13,11,9,.97))!important;border:1px solid rgba(216,185,138,.72)!important;box-shadow:0 40px 96px rgba(0,0,0,.72),0 0 70px rgba(216,185,138,.14)!important}
.dk-global[data-cinematic="on"] .dk-plan h3{color:var(--ivory)}
.dk-global[data-cinematic="on"] .dk-price{color:#fff8ea}
.dk-global[data-cinematic="on"] .dk-plan li{color:#e9e1cf}
.dk-global[data-cinematic="on"] .dk-plans{gap:22px;align-items:stretch}
/* contact form: solid surface, legible labels/fields */
.dk-global[data-cinematic="on"] .dk-form-wrap{background:linear-gradient(180deg,rgba(15,14,17,.95),rgba(9,9,11,.95))!important;backdrop-filter:blur(18px);border:1px solid rgba(216,185,138,.22)!important;border-radius:20px!important;padding:clamp(28px,4vw,52px);box-shadow:0 40px 96px rgba(0,0,0,.68)!important}
.dk-global[data-cinematic="on"] .dk-form label{color:var(--ivory)}
.dk-global[data-cinematic="on"] .dk-form input,.dk-global[data-cinematic="on"] .dk-form select,.dk-global[data-cinematic="on"] .dk-form textarea{background:rgba(243,237,225,.07);border:1px solid rgba(216,185,138,.32);border-radius:10px;padding:14px 16px;color:var(--ivory)}
.dk-global[data-cinematic="on"] .dk-form select option{color:#141310}
.dk-form textarea{resize:vertical}
/* projects: title clear of plane, one number only, genuine preview framed */
.dk-global[data-cinematic="on"] .dk-world .dk-ef-proj-text{margin-inline-end:-4vw;padding:8px 0}
.dk-global[data-cinematic="on"] .dk-world.flip .dk-ef-proj-text{margin-inline-start:-4vw}
.dk-ef-ghost{display:none}
.dk-global[data-cinematic="on"] .dk-world .dk-ef-shot{clip-path:none;border:1px solid rgba(216,185,138,.3);border-radius:14px;box-shadow:0 44px 110px rgba(0,0,0,.72)}
.dk-ef-blurb{color:rgba(243,237,225,.92)}
.dk-ef-tag{color:#f6eeda}
.dk-world-rail button{background:rgba(5,5,5,.82)!important;backdrop-filter:blur(10px);border:1px solid rgba(243,237,225,.14)!important;border-radius:12px}
/* body copy contrast floor everywhere */
.dk-global[data-cinematic="on"] p{color:rgba(243,237,225,.92)}
.dk-global[data-cinematic="on"] .dk-sec-sub,.dk-global[data-cinematic="on"] .dk-about-body{color:rgba(243,237,225,.9)}
.dk-eyebrow,.dk-ef-kicker{text-shadow:0 2px 14px rgba(0,0,0,.95)}
.dk-step-num{color:var(--gold);-webkit-text-stroke:0}
.dk-footer{background:rgba(5,5,5,.9)!important;backdrop-filter:blur(14px);border-top:1px solid rgba(216,185,138,.16)}
/* RTL independent fixes */
[dir="rtl"] .dk-form label{text-align:right}
[dir="rtl"] .dk-form input,[dir="rtl"] .dk-form select,[dir="rtl"] .dk-form textarea{text-align:right}
[dir="rtl"] .dk-form input[dir="ltr"]{text-align:left}
[dir="rtl"] .dk-hero2-title{line-height:1.14}
[dir="rtl"] .dk-price{direction:ltr;text-align:right}
[dir="rtl"] .dk-led{right:auto;left:22px}
@media (max-width:900px){
  .dk-global[data-cinematic="on"] .dk-hero2-inner::before,.dk-global[data-cinematic="on"] .dk-sec-head::before,.dk-global[data-cinematic="on"] .dk-world .dk-ef-proj-text::before{inset:-20px -16px}
  .dk-hero2-atlas{font-size:26vw;top:11svh}
  .dk-global[data-cinematic="on"] .dk-world .dk-ef-proj-text{margin:0 0 -18px}
  .dk-global[data-cinematic="on"] .dk-plan{padding:30px 24px 28px}
  .dk-global-content section[id]{scroll-margin-top:76px}
}

.dk-logo{display:inline-flex;align-items:center;gap:12px;direction:ltr}
.dk-logo svg{width:34px;height:34px;display:block;flex:none}
.dk-logo-word{display:flex;flex-direction:column;line-height:1.05;font-weight:750;letter-spacing:.3em;font-size:15px;color:var(--ivory)}
.dk-logo-word em{font-style:normal;font-weight:600;letter-spacing:.44em;font-size:10.5px;color:var(--gold)}
.dk-footer .dk-logo svg{width:30px;height:30px}
@keyframes dkword{from{opacity:.32;filter:blur(3px)}to{opacity:1;filter:blur(0)}}
.dk-word{display:inline-block;animation:dkword 1.1s cubic-bezier(.22,1,.36,1) both}
@media (prefers-reduced-motion: reduce){.dk-word{animation:none}}
.dk-word{margin-inline-end:.24em}
.dk-word:last-child{margin-inline-end:0}
.dk-global[data-cinematic="on"] .dk-hero2-inner::before,.dk-global[data-cinematic="on"] .dk-about .reveal::before,.dk-global[data-cinematic="on"] .dk-sec-head::before,.dk-global[data-cinematic="on"] .dk-svc::before,.dk-global[data-cinematic="on"] .dk-chapter::before,.dk-global[data-cinematic="on"] .dk-steps li::before,.dk-global[data-cinematic="on"] .dk-world .dk-ef-proj-text::before,.dk-global[data-cinematic="on"] .dk-work-head::before,.dk-global[data-cinematic="on"] .dk-banner::before,.dk-global[data-cinematic="on"] .dk-partners .reveal::before{inset:-70px -90px;background:radial-gradient(105% 125% at 34% 44%,rgba(5,5,5,.84) 0%,rgba(5,5,5,.58) 46%,rgba(5,5,5,.2) 66%,transparent 80%)}
.dk-hero2-atlas{font-size:clamp(96px,15.5vw,240px);inset-inline-end:3vw;top:10svh}
.dk-global[data-cinematic="on"] .dk-plan.pop{border-radius:18px!important}
.dk-global[data-cinematic="on"] .dk-hero2-inner::before,.dk-global[data-cinematic="on"] .dk-about .reveal::before,.dk-global[data-cinematic="on"] .dk-sec-head::before,.dk-global[data-cinematic="on"] .dk-svc::before,.dk-global[data-cinematic="on"] .dk-chapter::before,.dk-global[data-cinematic="on"] .dk-steps li::before,.dk-global[data-cinematic="on"] .dk-world .dk-ef-proj-text::before,.dk-global[data-cinematic="on"] .dk-work-head::before,.dk-global[data-cinematic="on"] .dk-banner::before,.dk-global[data-cinematic="on"] .dk-partners .reveal::before{-webkit-mask-image:radial-gradient(closest-side,black 52%,transparent 98%);mask-image:radial-gradient(closest-side,black 52%,transparent 98%)}

/* ===== Spatial arc rebuild (original, Arc-Folio-inspired architecture) ===== */
.dk{background:#070605}
.dk-arc{position:relative;padding:104px clamp(20px,5vw,72px) 64px;background:radial-gradient(90% 70% at 50% 0%,#1d1712 0%,#070605 62%);overflow:hidden}
.dk-arc-head{max-width:1280px;margin:0 auto;text-align:center}
.dk-arc-eyebrow{letter-spacing:.28em;text-transform:uppercase;font-size:11px;color:var(--gold);margin:0 0 18px}
.dk-arc-title{font-size:clamp(40px,5.6vw,82px);line-height:.98;margin:0;font-weight:650}
.dk-arc-title em{color:var(--gold)}
.dk-arc-sub{max-width:640px;margin:22px auto 0;color:#cfc7b8;font-size:clamp(15px,1.6vw,18px);line-height:1.65}
.dk-arc-controls{display:inline-flex;gap:4px;margin-top:30px;padding:4px;border:1px solid var(--line);border-radius:999px;background:#100d0a}
.dk-arc-controls button{border:0;background:transparent;color:var(--muted);padding:9px 22px;border-radius:999px;font-weight:700;font-size:13px}
.dk-arc-controls button.on{background:var(--gold);color:#14100a}
.dk-arc-stage{position:relative;height:min(52vh,520px);min-height:380px;max-width:1400px;margin:26px auto 0;perspective:1500px;touch-action:pan-y;outline:none}
.dk-arc-stage:focus-visible{box-shadow:0 0 0 2px var(--gold);border-radius:24px}
.dk-arc-card{position:absolute;left:50%;top:50%;width:min(520px,72vw);aspect-ratio:16/10;border-radius:18px;overflow:hidden;background:#14110d;border:1px solid rgba(216,185,138,.35);box-shadow:0 34px 80px rgba(0,0,0,.65);cursor:pointer;will-change:transform;transition:opacity .3s}
.dk-arc-card img{width:100%;height:100%;object-fit:cover;object-position:top;pointer-events:none}
.dk-arc-card-meta{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:34px 20px 16px;background:linear-gradient(180deg,transparent,rgba(5,4,3,.92) 55%);color:var(--ivory)}
.dk-arc-card-meta span{font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:var(--gold)}
.dk-arc-card-meta strong{font-size:22px}
.dk-arc-card.active{border-color:var(--gold)}
.dk-arc-stage.view-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;height:auto;min-height:0;perspective:none}
.dk-arc-stage.view-grid .dk-arc-card{position:relative;left:auto;top:auto;width:100%;transform:none!important;opacity:1!important;filter:none!important}
.dk-arc-caption{max-width:1280px;margin:8px auto 0;display:flex;align-items:center;gap:28px;flex-wrap:wrap;background:#100d0a;border:1px solid var(--line);border-radius:18px;padding:20px 24px}
.dk-arc-caption>div:first-child{flex:1;min-width:240px}
.dk-arc-caption strong{font-size:24px}
.dk-arc-caption p{margin:6px 0 0;color:#cfc7b8;line-height:1.55}
.dk-arc-actions{display:flex;gap:12px;flex-wrap:wrap}
.dk-arc-actions .dk-btn:not(.dk-btn-gold){border-color:rgba(243,237,225,.35);color:var(--ivory)}
.dk-arc-nav{display:flex;align-items:center;gap:14px;font-family:var(--font-mono),monospace;color:var(--gold)}
.dk-arc-nav button{width:44px;height:44px;border-radius:50%;border:1px solid var(--line);background:#171310;color:var(--ivory);font-size:18px}
.dk-arc-hint{text-align:center;color:var(--muted);font-size:13px;margin:18px auto 0}
.dk-modal-head button{background:transparent;border:1px solid var(--line2);color:var(--ivory);border-radius:999px;padding:8px 14px;margin-inline-start:8px}
.dk-modal-head button.on{background:var(--gold);color:#14100a;border-color:var(--gold)}
.dk-modal-head a{margin-inline-start:12px;color:var(--gold);font-weight:700}
/* Solid readable sections — no text over animated background */
.dk-about,.dk-sec,.dk-contact,.dk-story,.dk-partners{background:#070605}
.dk-svc,.dk-plan,.dk-steps li{background:linear-gradient(180deg,#161310,#0e0c0a);border:1px solid rgba(216,185,138,.2);border-radius:16px}
.dk-steps li{padding:22px 20px}
.dk-plan.pop{background:linear-gradient(180deg,#2a2114,#171208);border-color:var(--gold)}
.dk-work-head,.dk-sec-head{background:#070605}
@media (max-width:900px){
  .dk-arc{padding-top:96px}
  .dk-arc-stage{height:46vh;min-height:340px}
  .dk-arc-card{width:min(420px,84vw)}
  .dk-arc-stage.view-grid{grid-template-columns:1fr 1fr}
  .dk-arc-caption{flex-direction:column;align-items:stretch}
}
@media (max-width:560px){.dk-arc-stage.view-grid{grid-template-columns:1fr}}
@media (prefers-reduced-motion: reduce){.dk-arc-card{transition:none}}
/* ---- Editorial bent-plane chapters (About / Story / Services / Process) ----
   One fixed canvas draws WebGL planes over the real DOM screenshots.
   Canvas sits above section grounds, below header (60) and modal (100);
   captions and the story counter sit above the canvas. No canvas
   rectangle: the canvas is transparent except where a plane is drawn. */
.dk-bent-canvas{position:fixed;inset:0;width:100%;height:100%;z-index:3;pointer-events:none}
.dk img[data-bent]{transition:opacity .45s ease}
.dk img.bent-live{opacity:0!important}
.dk-ed-grid{display:grid;grid-template-columns:1.02fr .98fr;gap:clamp(32px,4.5vw,64px);align-items:center;position:relative;z-index:1}
.dk-ed-flip{grid-template-columns:.98fr 1.02fr}
.dk-about .dk-ed-grid{align-items:start}
.dk-plane{display:block;position:relative}
.dk-plane figure{margin:0}
.dk-plane-media{display:block;position:relative;aspect-ratio:16/11;border-radius:18px;overflow:hidden;background:linear-gradient(180deg,#171310,#0d0b09);border:1px solid rgba(216,185,138,.22);box-shadow:0 34px 80px rgba(0,0,0,.6)}
.dk-plane-tall .dk-plane-media{aspect-ratio:4/3.4}
.dk-plane-media img{width:100%;height:100%;object-fit:cover;object-position:top}
.dk-plane figcaption{position:relative;z-index:4;display:flex;align-items:baseline;gap:14px;padding:16px 4px 0;color:var(--muted)}
.dk-plane figcaption span:first-child{font-family:var(--font-mono),monospace;font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:var(--gold)}
.dk-plane figcaption strong{font-size:19px;color:var(--ivory);font-weight:600}
.dk-plane-arrow{margin-inline-start:auto;color:var(--gold);font-size:17px;transition:transform .25s ease}
.dk-plane:hover .dk-plane-arrow{transform:translate(3px,-3px)}
[dir="rtl"] .dk-plane:hover .dk-plane-arrow{transform:translate(-3px,-3px) scaleX(-1)}
[dir="rtl"] .dk-plane-arrow{transform:scaleX(-1)}
.dk-plane-sticky{position:sticky;top:104px;align-self:start}
.dk-ed-rows{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
.dk-ed-row{display:grid;grid-template-columns:64px 1fr;gap:20px;padding:26px 6px;border-top:1px solid var(--line2);align-items:start;transition:background .3s ease}
.dk-ed-row:last-child{border-bottom:1px solid var(--line2)}
.dk-ed-row:hover{background:linear-gradient(90deg,rgba(216,185,138,.06),transparent 70%)}
[dir="rtl"] .dk-ed-row:hover{background:linear-gradient(-90deg,rgba(216,185,138,.06),transparent 70%)}
.dk-ed-num{font-family:var(--font-serif),Georgia,serif;font-size:30px;line-height:1;color:var(--gold);padding-top:2px}
[dir="rtl"] .dk-ed-num{font-family:var(--font-arabic-body),"Noto Sans Arabic",sans-serif}
.dk-ed-row h3{font-size:21px;margin:0 0 8px}
.dk-ed-row p{margin:0;color:#b8b0a0;font-size:15px;line-height:1.65;max-width:520px}
.dk-story-count{z-index:4;background:rgba(5,5,5,.8)}
/* Story content above the bent canvas (counter + chapter text readable);
   the visual frame is transparent so the plane shows through it, and the
   DOM img covers it fully in the no-WebGL fallback. */
.dk-story-inner{z-index:4}
.dk-story-visual{background:transparent}
@media (max-width:960px){
  .dk-ed-grid,.dk-ed-flip{grid-template-columns:1fr;gap:36px}
  .dk-plane-sticky{position:relative;top:auto}
  .dk-plane-media{aspect-ratio:16/10}
  .dk-plane-tall .dk-plane-media{aspect-ratio:16/11}
  .dk-ed-row{grid-template-columns:48px 1fr;gap:14px;padding:22px 2px}
  .dk-ed-num{font-size:24px}
}
@media (max-width:560px){
  .dk-about-stats{flex-wrap:nowrap}
  .dk-about-stats div{min-width:0;padding:0 12px}
  .dk-about-stats div:first-child{padding-left:0}
  [dir="rtl"] .dk-about-stats div:first-child{padding-right:0}
  .dk-about-stats strong{font-size:30px}
  .dk-about-stats span{font-size:11.5px}
}
@media (prefers-reduced-motion: reduce){
  .dk img[data-bent]{transition:none}
  .dk-plane-arrow{transition:none}
}
`;
