import { Callout, PageHeader } from "../components";
import { projects, repoUrl } from "../data";

const stack = [
  { layer: "Front end", choice: "React 18 + TypeScript, built with Vite" },
  { layer: "API", choice: "ASP.NET Core minimal API on .NET 8" },
  { layer: "Data", choice: "In-memory catalogue today; EF Core + SQLite is the planned next step" },
  { layer: "Contract", choice: "JSON over HTTP, versioned under /api/v1" },
  { layer: "Tests", choice: "Vitest (5 tests) for the front end, xUnit (6 tests) for the API" },
  { layer: "CI", choice: "GitHub Actions: build and test both halves on every push" },
];

export default function Learn() {
  const project = projects.find((p) => p.id === "luna-learn");

  return (
    <>
      <PageHeader
        eyebrow="Luna Learn"
        title="Teaching the ecosystem, one lesson at a time."
        lede="Luna Learn is the education programme: courses, lessons and progress tracking, built as a React front end against a .NET API so the material can be used on its own."
      />

      {project ? (
        <div className="callout">
          <strong>Status</strong>
          <p>{project.statusNote}</p>
        </div>
      ) : null}

      <h2>Why a separate application</h2>
      <div className="prose">
        <p>
          Documentation explains what exists. A learning platform has to explain it in an order, with
          exercises, and with a record of what someone has completed. Those are different shapes of
          content, so they live in different repositories.
        </p>
        <p>
          The front end is a React single-page application. The API is deliberately conventional: a
          small number of resources, JSON, and no framework-specific magic, so the teaching material
          stays readable a year from now.
        </p>
      </div>

      <h2>Stack</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Layer</th>
              <th>Choice</th>
            </tr>
          </thead>
          <tbody>
            {stack.map((s) => (
              <tr key={s.layer}>
                <td className="name">{s.layer}</td>
                <td>{s.choice}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Running it locally</h2>
      <pre>{`# api — http://localhost:5000
cd api/LunaLearn.Api
dotnet run

# web — http://localhost:5173
cd web
npm install
npm run dev`}</pre>

      <Callout tone="warn" title="Early stage">
        The scaffold builds, both test suites pass, and CI runs on every push. The catalogue is seeded
        in memory: there is no database, no accounts and no progress tracking yet, and the documentation
        says so rather than implying otherwise.
      </Callout>

      <p className="small muted">
        Source:{" "}
        <a href={repoUrl("Luna-learn-")} target="_blank" rel="noreferrer">
          Luna-Productions/Luna-learn- ↗
        </a>
      </p>
    </>
  );
}
