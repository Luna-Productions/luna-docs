import { Callout, PageHeader } from "../components";
import { pages } from "../nav";

const locales = [
  { code: "en", name: "English", status: "Source language", complete: true },
];

export default function Translations() {
  const translated = locales.filter((locale) => locale.complete).length;

  return (
    <>
      <PageHeader
        eyebrow="Organizational documentation"
        title="Translations"
        lede="Which parts of the documentation exist in which language, and what adding a language would take."
      />

      <Callout tone="warn" title="English is the only language today">
        No page has been translated. There is no language switch, and no machine translation is
        published anywhere on this site. A translation appears here only once a person has written it
        and keeps it current.
      </Callout>

      <h2>Current coverage</h2>
      <div className="prose">
        <p>
          {pages.length} pages, {translated} language. The table lists every page so that a new
          language shows its gaps rather than an overall percentage that hides them.
        </p>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Page</th>
              {locales.map((locale) => (
                <th key={locale.code}>{locale.name}</th>
              ))}
              <th>Other languages</th>
            </tr>
          </thead>
          <tbody>
            {pages.map((page) => (
              <tr key={page.to}>
                <td className="name">{page.label}</td>
                {locales.map((locale) => (
                  <td key={locale.code}>{locale.complete ? "Complete" : "Not started"}</td>
                ))}
                <td className="muted">None</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>What a translation covers</h2>
      <div className="prose">
        <p>
          The prose: headings, explanations, callouts and the sentences that state a project's status.
          Those are the part a reader needs in their own language, and the part where a mistranslation
          changes a decision.
        </p>
        <p>
          Not translated: code identifiers, commands, file paths, repository names and error strings.
          They are quoted exactly as they appear in the software, because a translated command does not
          run.
        </p>
        <p>
          Lessons are separate. Luna Learn keeps its own content in{" "}
          <a href="https://github.com/Luna-Productions/Luna-learn">its own repository</a>, so its
          translations are tracked there, not here.
        </p>
      </div>

      <h2>What adding a language would take</h2>
      <div className="prose">
        <p>
          The mechanism is not built yet, so treat this as the plan rather than a description of the
          site. Today every page is one React component in <code>src/pages/</code>.
        </p>
        <ol>
          <li>
            A locale prefix in the route, for example <code>/es/luna-script</code>, so a translated page
            has its own address and can be linked and indexed.
          </li>
          <li>
            One component per page per locale, next to the English one, so a missing translation is a
            missing file rather than a paragraph that silently falls back.
          </li>
          <li>
            A language switch in the sidebar that appears only when a second locale exists.
          </li>
          <li>
            The locale added to the table above, with the pages that are actually done.
          </li>
        </ol>
      </div>

      <Callout tone="info" title="A stale translation is worse than none">
        A page that describes a paused project as active is more damaging in a second language,
        because fewer people can check it. A language is listed here when someone commits to keeping
        it current, and removed when nobody does.
      </Callout>

      <p className="small muted">
        To offer a translation, open an issue on{" "}
        <a href="https://github.com/Luna-Productions/luna-docs/issues">luna-docs</a> naming the
        language and the pages you will keep current.
      </p>
    </>
  );
}
