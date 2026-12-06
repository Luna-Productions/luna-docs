import { PageHeader } from "../components";
import { repositories, repoUrl } from "../data";

export default function Repositories() {
  const publicCount = repositories.filter((r) => r.visibility === "public").length;

  return (
    <>
      <PageHeader
        eyebrow="Repositories"
        title="Eight repositories, six of them public."
        lede="The complete list. Private repositories are listed so the boundary of the organisation is visible, not so their contents are."
      />

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Repository</th>
              <th>Visibility</th>
              <th>Language</th>
              <th>Licence</th>
              <th>Kind</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {repositories.map((r) => (
              <tr key={r.name}>
                <td className="name">
                  <a href={repoUrl(r.name)} target="_blank" rel="noreferrer">
                    {r.name}
                  </a>
                </td>
                <td>
                  <span className={`pill ${r.visibility === "public" ? "shipped" : "private"}`}>
                    {r.visibility}
                  </span>
                </td>
                <td>{r.language}</td>
                <td>{r.license}</td>
                <td>{r.kind}</td>
                <td className="muted small">{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Licence policy</h2>
      <div className="prose">
        <p>
          Public repositories use a permissive licence unless there is a reason not to. Apache-2.0 is
          the default for code that may be embedded in other products; MIT is used for documentation
          and teaching material; MPL-2.0 is used where modifications to the licensed files should stay
          open.
        </p>
        <ul>
          <li>
            <strong>Apache-2.0</strong> — AvanT, MoonLn, Luna Script, Neko Code training.
          </li>
          <li>
            <strong>MIT</strong> — Luna Docs and Luna Learn.
          </li>
          <li>
            <strong>MPL-2.0</strong> — Luna 1 model development.
          </li>
        </ul>
      </div>

      <h2>Private work</h2>
      <div className="prose">
        <p>
          Two repositories are private. <code>luna-1</code> holds model development with no weights and
          no public release authorisation. <code>luna-produtions</code> is GitHub's starter repository.
          Neither is a public commitment.
        </p>
        <p className="small muted">
          {repositories.length} repositories listed · {publicCount} public
        </p>
      </div>
    </>
  );
}
