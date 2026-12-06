import { Callout, PageHeader, ProjectCard } from "../components";
import { divisions, projects } from "../data";

const moonComponents = [
  { name: "MoonLn", role: "Central runtime", state: "Phase 2 — first executable slice" },
  { name: "Moon Tool", role: "Development tooling", state: "Named in the runtime architecture" },
  { name: "Moon PlayGame", role: "Game framework", state: "Named in the runtime architecture" },
  { name: ".NetMoon", role: ".NET interoperability", state: "Binding exists and passes conformance checks" },
  { name: "MoonApp", role: "Application framework", state: "Named in the runtime architecture" },
];

export default function Ecosystem() {
  const byDivision = (id: string) => projects.filter((p) => p.division === id);

  return (
    <>
      <PageHeader
        eyebrow="Ecosystem"
        title="Two divisions, one platform, one programme."
        lede="Each part of the ecosystem has a defined boundary. The boundaries exist so that work in one part does not quietly depend on unfinished work in another."
      />

      <h2>Divisions</h2>
      <div className="prose">
        <p>
          Divisions are the organisational units of Luna Productions. They own projects, licences and
          release decisions.
        </p>
      </div>

      <div className="grid grid-2">
        {divisions
          .filter((d) => d.id === "neko" || d.id === "anvil")
          .map((d) => (
            <article className="card" key={d.id}>
              <h3>
                <span className={`dot ${d.id}`} />
                {d.name}
              </h3>
              <p>{d.summary}</p>
              <div className="card-meta">
                <span className="tag">{d.role}</span>
                {d.projects.length === 0 ? (
                  <span className="tag">No public repositories yet</span>
                ) : (
                  <span className="tag">
                    {d.projects.length} {d.projects.length === 1 ? "project" : "projects"}
                  </span>
                )}
              </div>
            </article>
          ))}
      </div>

      {byDivision("neko").length > 0 ? (
        <>
          <h2>Neko AI projects</h2>
          <div className="grid grid-2">
            {byDivision("neko").map((p) => (
              <ProjectCard project={p} key={p.id} />
            ))}
          </div>
        </>
      ) : null}

      <h2>The Moon platform</h2>
      <div className="prose">
        <p>
          Moon is the execution foundation. MoonLn is the central runtime: it loads compiled modules,
          manages their memory, schedules their work, mediates access to the outside world through
          capabilities, and exposes one stable boundary to every host that embeds it.
        </p>
        <p>
          Luna Script is a separate project built on the runtime, not inside it. Other languages reach
          the runtime through a C ABI, with .NetMoon for .NET interoperability. A Luna Script
          application does not require .NET, and the runtime CI proves it by building with .NET removed
          from the path.
        </p>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Component</th>
              <th>Role</th>
              <th>State</th>
            </tr>
          </thead>
          <tbody>
            {moonComponents.map((c) => (
              <tr key={c.name}>
                <td className="name">{c.name}</td>
                <td>{c.role}</td>
                <td className="muted small">{c.state}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-2">
        {byDivision("moon").map((p) => (
          <ProjectCard project={p} key={p.id} />
        ))}
      </div>

      <Callout tone="warn" title="Luna Script is paused">
        The language repository contains an architecture proposal and nothing else: no compiler, no
        grammar, no workspace. It will be rebuilt on top of MoonLn when the runtime supports calls,
        memory and aggregates. Nothing in this documentation should be read as a shipping language.
      </Callout>

      <h2>Education</h2>
      <div className="grid grid-2">
        {byDivision("learn").map((p) => (
          <ProjectCard project={p} key={p.id} />
        ))}
      </div>
    </>
  );
}
