"use client";

import Link from "next/link";
import Image from "next/image";
import type { Demo } from "@/lib/demos";
import { useLang } from "@/components/LanguageProvider";
import BookingForm from "@/components/BookingForm";

export default function DemoClient({ demo }: { demo: Demo }) {
  const { tr } = useLang();
  const dark = demo.slug === "dar-zellij";

  return (
    <div className={dark ? "demo-hero dark" : ""}>
      <section>
        <div className="wrap">
          <p className="label">
            <Link href="/#demos">Atlas Studio</Link> — {demo.category} · {demo.style}
          </p>
          <h1>{demo.name}</h1>
          <p className="lede">{demo.tagline}</p>
          <p>{demo.description}</p>
          <Image
            className="hero-img"
            src={demo.image}
            alt={`${demo.name} — ${demo.category}`}
            width={1200}
            height={525}
            priority
          />
          <div className="info-grid">
            <div className="info-box">
              <p className="label">{tr("demo.hours")}</p>
              <p>{demo.hours}</p>
            </div>
            <div className="info-box">
              <p className="label">{tr("demo.location")}</p>
              <p>{demo.location}</p>
              {demo.note ? <p>{demo.note}</p> : null}
            </div>
          </div>

          <div className="gallery">
            {demo.gallery.map((g, i) => (
              <Image key={i} src={g} alt={`${demo.name} photo ${i + 1}`} width={800} height={600} />
            ))}
          </div>

          {demo.sections?.map((s) => (
            <div key={s.title} className="menu-section">
              <h2>{s.title}</h2>
              {s.items.map((it) => (
                <div key={it.name} className="menu-item">
                  <div>
                    <div className="mname">{it.name}</div>
                    {it.desc ? <div className="mdesc">{it.desc.replace("Mountain gîte night", tr("travel.inc.gite"))}</div> : null}
                    {it.unit ? <div className="mdesc">{it.unit}</div> : null}
                  </div>
                  {it.price > 0 ? <span className="mprice">{it.price.toLocaleString()} MAD</span> : null}
                </div>
              ))}
            </div>
          ))}

          <div className="menu-section">
            <h2>{tr("demo.book")}</h2>
            <BookingForm demo={demo} />
          </div>
        </div>
      </section>
    </div>
  );
}
