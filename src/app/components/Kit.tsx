import { useLang } from "../i18n";
import type { ProjectMeta } from "../content";

export function PageHeader({ title, intro }: { title: string; intro: string }) {
  return (
    <header className="in head">
      <h1>{title}</h1>
      <p className="lead">{intro}</p>
    </header>
  );
}

export function ProjectLinks({ project }: { project: ProjectMeta }) {
  const { c } = useLang();
  if (!project.website && !project.github) return null;
  return (
    <p className="acts">
      {project.website && <a className="btn" href={project.website} target="_blank" rel="noopener noreferrer">{c.common.viewSite}</a>}
      {project.github && <a className="btn line" href={project.github} target="_blank" rel="noopener noreferrer">{c.common.code}</a>}
    </p>
  );
}
