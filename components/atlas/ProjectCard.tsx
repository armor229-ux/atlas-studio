"use client";

import { TAGLINES, tr, type Lang } from "./data";

export type Project = {
  id: string;
  name: string;
  cat: Record<Lang, string>;
  url: string;
  img: string;
  shot: string;
  pos: string;
  accent: string;
  blurb: Record<Lang, string>;
};

/** One project card, exactly like the reference: image-led, number + category
 *  top-left, name + tagline bottom-left over the image, circular arrow
 *  bottom-right. The whole card opens the live demo. */
export default function ProjectCard({
  project,
  index,
  active,
  lang,
  onOpen,
}: {
  project: Project;
  index: number;
  active: boolean;
  lang: Lang;
  onOpen: (i: number) => void;
}) {
  return (
    <article className={`dk-card ${active ? "active" : ""}`}>
      <button
        type="button"
        className="dk-card-media"
        data-demo-url={project.url}
        onClick={() => onOpen(index)}
        aria-label={`${project.name} — ${tr(lang, "work.view")}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={project.img} alt={`${project.name} website preview`} loading="lazy" style={{ objectPosition: project.pos }} />
        <span className="dk-card-cat">
          <b>0{index + 1}</b> / {project.cat[lang]}
        </span>
        <span className="dk-card-text">
          <h3>{project.name}</h3>
          <p>{tr(lang, TAGLINES[project.id])}</p>
        </span>
        <span className="dk-card-go" aria-hidden="true">
          {lang === "ar" ? "←" : "→"}
        </span>
      </button>
    </article>
  );
}
