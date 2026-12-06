import { Callout, PageHeader } from "../components";
import { repoUrl } from "../data";

const documents = [
  { doc: "Architecture overview", answers: "What the pipeline is, which stages it has, which invariants hold" },
  { doc: "Subsystem specifications", answers: "For each of the sixteen subsystems: responsibility, inputs, outputs, boundaries" },
  { doc: "Rust workspace proposal", answers: "Which crates, why, with which dependencies and tests" },
  { doc: "IR strategy", answers: "Whether a Luna IR is necessary, and how it relates to the AST and MoIR" },
  { doc: "Derivative architecture", answers: "How specialised languages reuse infrastructure without sharing every rule" },
  { doc: "MoonLn integration", answers: "What is verified today, what is planned, what the backend may assume" },
  { doc: "AppMoon boundary", answers: "How external ecosystems integrate later without coupling the compiler" },
  { doc: "Testing strategy", answers: "Unit, integration, conformance, negative, regression and backend compatibility testing" },
  { doc: "ADR drafts", answers: "Eight proposed decisions, each with alternatives and consequences" },
  { doc: "Unresolved decisions", answers: "What only the language owner can decide" },
];

const related = [
  { name: "MoonLn", relation: "The runtime the language targets. Eight opcodes today; no Luna Script program compiles to them yet." },
  { name: ".NetMoon", relation: "How .NET reaches the same runtime, through the C ABI." },
  { name: "AvanT", relation: "The construction framework the wider ecosystem builds on. Not a Luna Script dependency." },
  { name: "AppMoon", relation: "The planned boundary through which external ecosystems integrate." },
];

export default function LunaScript() {
  return (
    <>
      <PageHeader
        eyebrow="Language"
        title="Luna Script, the language of the Moon platform."
        lede="A language designed with first-class integration with MoonLn. It is built on the runtime, not inside it, and it is a separate project from the runtime that executes its output."
      />

      <Callout tone="stop" title="It is not ready yet">
        Construction is paused. The repository holds a compiler architecture proposal: ten design
        documents, eight ADR drafts and a list of open decisions. There is no compiler, no grammar and
        no Cargo workspace, and nothing here can be installed or run.
      </Callout>

      <h2>What it is meant to be</h2>
      <div className="prose">
        <p>
          Luna Script is the language of the Moon platform. Its distinguishing property is the
          boundary it targets: it compiles to MoIR modules that MoonLn verifies and executes, the same
          boundary Rust, C and .NET already use. The language therefore evolves without reopening the
          runtime, and the runtime stays small enough to reason about.
        </p>
        <p>
          It is not a scripting layer embedded in MoonLn, it is not a .NET language, and it is not the
          compute framework. Those distinctions are the point: each one keeps a different boundary
          intact.
        </p>
      </div>

      <h2>What exists today</h2>
      <div className="prose">
        <p>
          Ten architecture documents, and nothing that executes. The documents record a pipeline, the
          responsibilities of sixteen subsystems, a proposed Rust workspace, an IR strategy, a testing
          strategy and the decisions that remain open. They exist so that the design can be reviewed
          before code makes the questions expensive to answer.
        </p>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Document</th>
              <th>Answers</th>
            </tr>
          </thead>
          <tbody>
            {documents.map((row) => (
              <tr key={row.doc}>
                <td className="name">{row.doc}</td>
                <td>{row.answers}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>The limit that matters most</h2>
      <div className="prose">
        <p>
          MoIR v0 is eight opcodes over <code>i64</code> values, with no calls, no memory, no
          aggregates and no imports. A finished front end still could not compile a useful program to
          that instruction set. The runtime slice is real; the language is not there. The compiler plan
          is written around the day the opcode set widens, not as though it already had.
        </p>
      </div>

      <h2>How it relates to the rest of the ecosystem</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Project</th>
              <th>Relationship</th>
            </tr>
          </thead>
          <tbody>
            {related.map((row) => (
              <tr key={row.name}>
                <td className="name">{row.name}</td>
                <td>{row.relation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Reading the proposal</h2>
      <div className="prose">
        <p>
          Start with the proposal index, which states the reading order and, just as importantly, what
          the documents do and do not establish. Review comments are welcome through issues; code
          contributions are not being accepted while the project is paused.
        </p>
        <p>
          The lessons on Luna Learn follow the same material in order, from what the language is for to
          the boundary it will use:{" "}
          <a href="https://luna-learn.pages.dev/#/luna-script" target="_blank" rel="noreferrer">
            Luna Script, the language ↗
          </a>
        </p>
      </div>

      <p className="small muted">
        Source:{" "}
        <a href={repoUrl("lunasc")} target="_blank" rel="noreferrer">
          Luna-Productions/lunasc ↗
        </a>
      </p>
    </>
  );
}
