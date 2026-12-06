import { Callout, PageHeader } from "../components";
import { navGroups } from "../nav";

const stack = [
  { layer: "Framework", choice: "React 18 with TypeScript" },
  { layer: "Build", choice: "Vite, static output" },
  { layer: "Routing", choice: "React Router, browser history under /luna-docs/" },
  { layer: "Hosting", choice: "GitHub Pages, deployed by the Deploy documentation workflow on every push to main" },
  { layer: "Content", choice: "React components in src/pages — no CMS, no database" },
];

export default function LunaDocs() {
  return (
    <>
      <PageHeader
        eyebrow="Organizational documentation"
        title="Luna Docs, the record of what exists."
        lede="This site documents the organisation: each project, its state, and the boundaries between the pieces. It is written to be read before a repository is cloned, not after."
      />

      <h2>What it is for</h2>
      <div className="prose">
        <p>
          A repository says what the code does. It rarely says whether the project is finished, what
          it depends on, or which neighbouring project it must not depend on. Those are the questions
          this site answers, and it answers them in one place so the answer cannot be true on one page
          and stale on another.
        </p>
        <p>
          Every status claim here is meant to be checkable against the repository it describes. When a
          project is paused, the page says so and says what that means for anyone reading it.
        </p>
      </div>

      <h2>How the site is organised</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Group</th>
              <th>What it holds</th>
            </tr>
          </thead>
          <tbody>
            {navGroups.map((group) => (
              <tr key={group.group}>
                <td className="name">{group.group}</td>
                <td>{group.items.map((item) => item.label).join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>How it is built</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Layer</th>
              <th>Choice</th>
            </tr>
          </thead>
          <tbody>
            {stack.map((row) => (
              <tr key={row.layer}>
                <td className="name">{row.layer}</td>
                <td>{row.choice}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="prose">
        <p>
          Search filters the page titles in the sidebar as you type; it is not a full-text index.
          Pressing Enter opens the first match. Each page carries an edit link to its own source file,
          and the pager at the bottom follows the same order as the sidebar.
        </p>
      </div>

      <h2>Adding a page</h2>
      <div className="prose">
        <ol>
          <li>
            Write the component in <code>src/pages/</code>, using <code>PageHeader</code> and{" "}
            <code>Callout</code> so it looks like its neighbours.
          </li>
          <li>
            Add an entry to <code>src/nav.ts</code>. The sidebar, the edit link, the pager and the
            translations table all read from that list, so one entry is enough.
          </li>
          <li>
            Add the route in <code>src/App.tsx</code>.
          </li>
        </ol>
      </div>

      <Callout tone="info" title="Where the lessons live">
        Explanations written in an order, with exercises, are in{" "}
        <a href="https://luna-learn.pages.dev">Luna Learn</a> rather than here. This site explains
        what exists; the learning platform teaches it.
      </Callout>

      <p className="small muted">
        Related:{" "}
        <a href="#/learn">Luna Learn</a> · <a href="#/translations">Translations</a> ·{" "}
        <a href="#/contributing">Contributing and licence</a>
      </p>
    </>
  );
}
