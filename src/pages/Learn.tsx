import { Callout, PageHeader } from "../components";
import { projects, repoUrl } from "../data";

const stack = [
  { layer: "Front end", choice: "React 18 + TypeScript, built with Vite" },
  { layer: "API", choice: "ASP.NET Core minimal API on .NET 8" },
  { layer: "Data service", choice: "PHP 8.2+, which organises and filters the catalogue over the same JSON contract" },
  { layer: "Data", choice: "JSON catalogue embedded in the API assembly; EF Core + SQLite is the planned next step" },
  { layer: "Contract", choice: "JSON over HTTP, versioned under /api/v1" },
  { layer: "Tests", choice: "Vitest (21) for the front end, xUnit (10) for the API, plain PHP (16) for the data service" },
  { layer: "Deployment", choice: "Cloudflare Pages, rebuilt from the repository on every push to main" },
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
        <p>
          The catalogue has two interchangeable backends: the ASP.NET Core API and a PHP data service.
          PHP does the organising and filtering and nothing else — no templates, no rendering. The
          interface stays React and TypeScript, and both backends answer the same JSON, so switching
          between them is a base URL. The deployed static build uses neither and filters in the
          browser.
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

      <h2>The first three courses</h2>
      <div className="prose">
        <p>
          Nine lessons are written, each grounded in the repository documentation it teaches. Every
          lesson ends with a question or an exercise, because a claim you cannot check is not a lesson.
        </p>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Course</th>
              <th>Level</th>
              <th>Lessons</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="name">Getting started with the Luna ecosystem</td>
              <td>Introductory</td>
              <td>
                The shape of the ecosystem · Reading project status honestly · Your first build
              </td>
            </tr>
            <tr>
              <td className="name">Reading AvanT capability reports</td>
              <td>Intermediate</td>
              <td>
                The doctor report · Fabric, devices and the construction compiler · Reading execution
                evidence
              </td>
            </tr>
            <tr>
              <td className="name">Inside the MoonLn runtime</td>
              <td>Advanced</td>
              <td>One stable boundary · The C ABI and .NetMoon · MoIR v0 and its limits</td>
            </tr>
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
        Four courses and thirteen lessons exist, both test suites pass, and CI runs on every push. The
        site has full-text search, a configuration panel and reading progress that survives a reload.
        There is no database and there are no accounts: progress lives in the browser. The lesson text
        ships inside the API assembly, so editing a lesson needs a build and a deploy.
      </Callout>

      <p className="small muted">
        Source:{" "}
        <a href={repoUrl("Luna-learn")} target="_blank" rel="noreferrer">
          Luna-Productions/Luna-learn ↗
        </a>
      </p>
    </>
  );
}
