import type { ReactNode } from "react";
import { site } from "@/lib/site";

export type Section = { id: string; title: string; body: ReactNode };

type Props = { title: string; intro: ReactNode; sections: Section[] };

/** Estrutura comum dos documentos: título, data, sumário e seções numeradas. */
export function LegalDocument({ title, intro, sections }: Props) {
  return (
    <article className="container document">
      <header className="document-header">
        <h1>{title}</h1>
        <p className="updated">
          Última atualização: <time dateTime={site.updatedAt}>{site.updatedAtLabel}</time>
        </p>
        <div className="intro">{intro}</div>
      </header>

      <nav className="toc" aria-labelledby="toc-title">
        <h2 id="toc-title">Sumário</h2>
        <ol>
          {sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`}>{section.title}</a>
            </li>
          ))}
        </ol>
      </nav>

      {sections.map((section, index) => (
        <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
          <h2 id={`${section.id}-title`}>
            {index + 1}. {section.title}
          </h2>
          {section.body}
        </section>
      ))}
    </article>
  );
}
