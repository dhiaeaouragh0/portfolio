import { useState } from "react";
import { SEO } from "../components/SEO";
import { PageHeader, ProjectLinks } from "../components/Kit";
import { useLang } from "../i18n";
import { PROJECTS, SHOPS, type Category } from "../content";

type Filter = "all" | Category;
const FILTERS: Filter[] = ["all", "ecommerce", "gaming", "infra", "mobile"];

export default function Projects() {
  const { c } = useLang();
  const p = c.projectsPage;
  const [filter, setFilter] = useState<Filter>("all");
  const list = PROJECTS.filter((x) => filter === "all" || x.category === filter);

  return (
    <>
      <SEO title={p.title} description={p.intro} />
      <PageHeader title={p.title} intro={p.intro} />
      <div className="in" style={{ paddingBottom: 40 }}>
        <div className="filt">
          {FILTERS.map((f) => (
            <button type="button" key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}>{p.filters[f]}</button>
          ))}
        </div>
        {list.map((project) => {
          const text = c.projects[project.id];
          const offline = project.id === "outer5";
          return (
            <article className={text.highlights.length ? "proj" : "proj small"} id={project.id} key={project.id}>
              {project.id === "saas" ? (
                <ul className="shops" aria-label={p.shopsTitle}>
                  {SHOPS.map((s) => (
                    <li key={s.id}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer">
                        <img src={s.image} alt="" width={1200} height={750} />
                        <span>{s.name}{s.demo && ` (${c.common.demo})`}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <img src={project.image} alt="" loading="lazy" width={1200} height={750} />
              )}
              <div>
                <p>{text.type}{offline && `, ${c.common.offline.toLowerCase()}`}</p>
                <h2>{text.title}</h2>
                <p>{text.summary}</p>
                {text.highlights.length > 0 && <ul>{text.highlights.map((h) => <li key={h}>{h}</li>)}</ul>}
                <p className="made">{project.stack.join(", ")}</p>
                <ProjectLinks project={project} />
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
