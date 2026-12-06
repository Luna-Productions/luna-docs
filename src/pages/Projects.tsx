import { Callout, PageHeader, ProjectCard } from "../components";
import { projects } from "../data";

export default function Projects() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Everything in the organisation, with its real status."
        lede="Seven projects across two divisions, the Moon platform, the education programme and this documentation site. Each card links to the repository that owns the code."
      />

      <div className="grid grid-2">
        {projects.map((p) => (
          <ProjectCard project={p} key={p.id} />
        ))}
      </div>

      <h2>What each status means</h2>
      <div className="prose">
        <ul>
          <li>
            <strong>In development</strong> — working code exists, interfaces may still change.
          </li>
          <li>
            <strong>Paused</strong> — work has stopped, and the repository says why.
          </li>
          <li>
            <strong>Private</strong> — not public, and no public release is authorised.
          </li>
          <li>
            <strong>Shipped</strong> — released and usable by someone outside the organisation.
          </li>
        </ul>
      </div>

      <Callout title="AvanT is maintained by Neko AI">
        The framework is developed inside the artificial intelligence division and published under
        Apache-2.0. It is a research-grade construction framework, not a GPU driver or a cloud
        platform, and it does not require any external platform to run.
      </Callout>

      <h2>Not listed as a project</h2>
      <div className="prose">
        <p>
          <code>luna-produtions</code> is GitHub's starter repository, kept for demonstration. It is
          not a product and does not appear above. The full repository list, including private work,
          is on the <a href="#/repositories">repositories</a> page.
        </p>
      </div>
    </>
  );
}
