import { Link } from "react-router-dom";
import { PageHeader, StatusTable } from "../components";
import { divisions, projects, repositories } from "../data";

export default function Home() {
  const publicCount = repositories.filter((r) => r.visibility === "public").length;

  return (
    <>
      <div className="hero">
        <PageHeader
          eyebrow="Luna Productions · Ecosystem documentation"
          title="One ecosystem, built in the open where the licence allows."
          lede="Luna Productions is the parent company behind the Luna Ecosystem: an artificial intelligence division, a tools division, a runtime and language platform, and an education programme. This site describes what each one actually ships today."
        />

        <div className="hero-stats">
          <div className="stat">
            <b>{repositories.length}</b>
            <span>Repositories</span>
          </div>
          <div className="stat">
            <b>{publicCount}</b>
            <span>Public</span>
          </div>
          <div className="stat">
            <b>{divisions.filter((d) => d.id === "neko" || d.id === "anvil").length}</b>
            <span>Divisions</span>
          </div>
          <div className="stat">
            <b>3</b>
            <span>Licences in use</span>
          </div>
        </div>
      </div>

      <h2>What Luna Productions is</h2>
      <div className="prose">
        <p>
          Luna Productions is the company that owns and funds the work. It is not a single product.
          Under it sit specialised groups, each with its own remit: Neko AI for artificial
          intelligence, Anvilluna for tools. Around them sit a runtime platform and an education
          programme that will eventually become companies of their own.
        </p>
        <p>
          The ambition is one unified platform. The method is narrower: ship one layer at a time,
          publish the evidence for each layer, and say plainly when a layer is a proposal rather than
          an implementation.
        </p>
      </div>

      <h2>Where the work sits</h2>
      <div className="grid grid-2">
        {divisions.map((d) => (
          <article className="card" key={d.id}>
            <h3>
              <span className={`dot ${d.id}`} />
              {d.name}
            </h3>
            <p>{d.summary}</p>
            <div className="card-meta">
              <span className="tag">{d.role}</span>
              <span className="tag">
                {d.projects.length} {d.projects.length === 1 ? "project" : "projects"}
              </span>
            </div>
          </article>
        ))}
      </div>

      <h2>Status, honestly</h2>
      <p className="muted">
        Every project reports its real state. A paused language is labelled paused. A runtime without
        a language front end says so. A model repository with no weights says that too.
      </p>
      <StatusTable projects={projects} />

      <div className="callout">
        <strong>How to read this documentation</strong>
        <p>
          Status labels come from evidence in the project repositories, not from roadmap intent. See{" "}
          <Link to="/contributing">Contributing and licence</Link> for the vocabulary.
        </p>
      </div>
    </>
  );
}
