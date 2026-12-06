import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { statusLabel, repoUrl, type Project, type Status } from "./data";

export function StatusPill({ status }: { status: Status }) {
  return <span className={`pill ${status}`}>{statusLabel[status]}</span>;
}

export function PageHeader({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede: string;
}) {
  return (
    <header>
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="lede">{lede}</p>
    </header>
  );
}

export function Callout({
  tone,
  title,
  children,
}: {
  tone?: "info" | "warn" | "stop";
  title: string;
  children: ReactNode;
}) {
  const cls = tone === "warn" ? "callout warn" : tone === "stop" ? "callout stop" : "callout";
  return (
    <div className={cls}>
      <strong>{title}</strong>
      <p>{children}</p>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card">
      <h3>
        <span className={`dot ${project.division}`} />
        {project.name}
        {project.version ? <span className="tag">{project.version}</span> : null}
      </h3>
      <p>{project.description}</p>
      <div className="card-meta">
        <StatusPill status={project.status} />
        <span className="tag">{project.language}</span>
        <span className="tag">{project.license}</span>
        <a href={repoUrl(project.repo)} target="_blank" rel="noreferrer">
          {project.repo} ↗
        </a>
      </div>
    </article>
  );
}

export function StatusTable({ projects }: { projects: Project[] }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Project</th>
            <th>Status</th>
            <th>What that means</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((p) => (
            <tr key={p.id}>
              <td className="name">
                <Link to="/projects">{p.name}</Link>
              </td>
              <td>
                <StatusPill status={p.status} />
              </td>
              <td className="muted small">{p.statusNote}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
