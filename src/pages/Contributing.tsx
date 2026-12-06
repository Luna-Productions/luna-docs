import { Callout, PageHeader } from "../components";

const vocabulary = [
  { label: "Shipped", meaning: "Released and usable outside the organisation." },
  { label: "In development", meaning: "Working code exists; interfaces may change." },
  { label: "Experimental", meaning: "Exists and is measured, explicitly not recommended." },
  { label: "Paused", meaning: "Work stopped; the repository says why." },
  { label: "Private", meaning: "Not public, and no public release is authorised." },
  { label: "Planned", meaning: "Specified or scaffolded, not implemented." },
];

export default function Contributing() {
  return (
    <>
      <PageHeader
        eyebrow="Contributing and licence"
        title="Documentation that matches evidence."
        lede="Contributions are welcome where a repository accepts them. The bar is the same everywhere: a status change needs a citation, not an intention."
      />

      <h2>How to contribute</h2>
      <div className="prose">
        <ol>
          <li>Open an issue in the repository that owns the code, not in this documentation site.</li>
          <li>Read that repository's contribution rules and licence before opening a pull request.</li>
          <li>Keep pull requests small enough to review in one sitting.</li>
          <li>
            For this site, edit the record in <code>src/data.ts</code> rather than the page, then run{" "}
            <code>npm run build</code>.
          </li>
        </ol>
      </div>

      <h2>Status vocabulary</h2>
      <p className="muted">
        Six labels. A change to any of them needs evidence: a merged pull request, a passing workflow,
        a released artefact, or a document in the project repository.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Label</th>
              <th>Meaning</th>
            </tr>
          </thead>
          <tbody>
            {vocabulary.map((v) => (
              <tr key={v.label}>
                <td className="name">{v.label}</td>
                <td className="muted">{v.meaning}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Licences</h2>
      <div className="prose">
        <p>
          This documentation is MIT licensed. Projects carry their own licences: Apache-2.0 for the
          framework and runtime work, MIT for teaching material, MPL-2.0 for model development. Check
          the repository before you reuse anything.
        </p>
      </div>

      <h2>Conduct and security</h2>
      <div className="prose">
        <p>
          Participation is covered by the code of conduct in the repository. Report security issues
          privately to <strong>Lunaproductions.soft@gmail.com</strong> rather than in a public issue.
        </p>
      </div>

      <Callout title="One rule">
        If the evidence is a roadmap entry, the status is planned. Documentation that flatters the
        project is worse than no documentation.
      </Callout>
    </>
  );
}
