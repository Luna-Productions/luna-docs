export type Status =
  | "shipped"
  | "development"
  | "experimental"
  | "paused"
  | "private"
  | "planned";

export const statusLabel: Record<Status, string> = {
  shipped: "Shipped",
  development: "In development",
  experimental: "Experimental",
  paused: "Paused",
  private: "Private",
  planned: "Planned",
};

export type DivisionId = "neko" | "anvil" | "moon" | "learn" | "company";

export interface Division {
  id: DivisionId;
  name: string;
  role: string;
  summary: string;
  projects: string[];
}

export const divisions: Division[] = [
  {
    id: "neko",
    name: "Neko AI",
    role: "Artificial intelligence",
    summary:
      "Research division. Builds programming intelligence, the training programme behind it, and the compute framework the work runs on.",
    projects: ["avant", "neko-code-training", "luna-1"],
  },
  {
    id: "anvil",
    name: "Anvilluna",
    role: "Tools",
    summary:
      "Tools division. Holds the developer tooling that the rest of the ecosystem depends on.",
    projects: [],
  },
  {
    id: "moon",
    name: "Moon platform",
    role: "Runtime and language",
    summary:
      "The execution foundation: a central runtime, a language designed to sit on top of it, and the application frameworks around both.",
    projects: ["moonln", "lunasc"],
  },
  {
    id: "learn",
    name: "Luna Learn",
    role: "Education",
    summary:
      "Teaching platform for the ecosystem. React front end, .NET API, built in the open.",
    projects: ["luna-learn"],
  },
  {
    id: "company",
    name: "Luna Productions",
    role: "Parent company",
    summary:
      "Owns the divisions, the licences, the release process and the documentation you are reading.",
    projects: ["luna-docs"],
  },
];

export interface Project {
  id: string;
  name: string;
  division: DivisionId;
  repo: string;
  tagline: string;
  description: string;
  language: string;
  license: string;
  status: Status;
  statusNote: string;
  version?: string;
}

export const projects: Project[] = [
  {
    id: "avant",
    name: "AvanT",
    division: "neko",
    repo: "AvanT-framework",
    tagline: "Artificial computational architecture construction framework",
    description:
      "Discovers the CPU and memory capacity that exists, composes software-defined CPUs, GPUs, memory spaces, queues and interconnects over it, and executes workloads through measured backends. C++20, with official Python bindings.",
    language: "C++20",
    license: "Apache-2.0",
    status: "development",
    statusNote:
      "0.3.0. CPU-backed execution, tensor compute engine and workload placement are implemented and tested. Physical GPUs are unavailable by design and reported as zero capacity.",
    version: "0.3.0",
  },
  {
    id: "moonln",
    name: "MoonLn",
    division: "moon",
    repo: "MoonLn-Runtime",
    tagline: "Central runtime of the Moon ecosystem",
    description:
      "Loads compiled modules, manages their memory, schedules their work, mediates access to the outside world through capabilities, and exposes one stable boundary to every host that embeds it. Rust core with a C ABI and a .NET binding.",
    language: "Rust",
    license: "Apache-2.0",
    status: "development",
    statusNote:
      "Phase 2. A host can create a context, load a module and read a result from Rust, C and .NET. The instruction set is eight opcodes; no Luna Script program compiles to it yet.",
  },
  {
    id: "lunasc",
    name: "Luna Script",
    division: "moon",
    repo: "lunasc",
    tagline: "The language designed to work with MoonLn",
    description:
      "A language with first-class, native integration with the Moon runtime. The language is built on the runtime, not inside it.",
    language: "Language",
    license: "Apache-2.0",
    status: "paused",
    statusNote:
      "Construction is paused. The repository contains an architecture proposal only: no compiler, no grammar, no workspace. It will be rebuilt on top of MoonLn.",
  },
  {
    id: "neko-code-training",
    name: "Neko Code — Training",
    division: "neko",
    repo: "neko-code-training",
    tagline: "Training programme for a software engineering model",
    description:
      "The programme's specification and its working scaffolding: training philosophy, learning stages, dataset architecture, language specialisation, evaluation design and the tooling that enforces the data rules.",
    language: "Python",
    license: "Apache-2.0",
    status: "development",
    statusNote:
      "Specification and data tooling only. This repository contains no model, no agent runtime and no user interface.",
  },
  {
    id: "luna-1",
    name: "Neko Code Luna 1",
    division: "neko",
    repo: "luna-1",
    tagline: "Private model development",
    description:
      "The private home of Luna 1 model development: restricted training implementation, private data preparation and internal experiment material.",
    language: "Python",
    license: "MPL-2.0",
    status: "private",
    statusNote:
      "No checkpoint, tokenizer, architecture or evaluation result has been produced. The repository contains no weights, and no public release is authorised.",
  },
  {
    id: "luna-learn",
    name: "Luna Learn",
    division: "learn",
    repo: "Luna-learn-",
    tagline: "Learning platform for the ecosystem",
    description:
      "Courses, lessons and progress tracking, built as a React front end against a .NET API so the teaching material is usable on its own.",
    language: "TypeScript · C#",
    license: "MIT",
    status: "development",
    statusNote:
      "New. The React application and the .NET API build and pass their tests in CI. The catalogue is seeded in memory; there is no database, no learner identity and no progress tracking yet.",
  },
  {
    id: "luna-docs",
    name: "Luna Docs",
    division: "company",
    repo: "luna-docs",
    tagline: "Company and ecosystem documentation",
    description:
      "The site you are reading: the company, its divisions, every project in the organisation, and the status each one reports.",
    language: "TypeScript",
    license: "MIT",
    status: "shipped",
    statusNote: "Published on GitHub Pages from this repository.",
  },
];

export interface Repository {
  name: string;
  visibility: "public" | "private";
  language: string;
  license: string;
  kind: string;
  note: string;
}

export const repositories: Repository[] = [
  {
    name: "AvanT-framework",
    visibility: "public",
    language: "C++",
    license: "Apache-2.0",
    kind: "Framework",
    note: "Artificial computational architecture construction.",
  },
  {
    name: "MoonLn-Runtime",
    visibility: "public",
    language: "Rust",
    license: "Apache-2.0",
    kind: "Runtime",
    note: "Central runtime of the Moon ecosystem.",
  },
  {
    name: "lunasc",
    visibility: "public",
    language: "—",
    license: "Apache-2.0",
    kind: "Language",
    note: "Paused. Architecture proposal only.",
  },
  {
    name: "neko-code-training",
    visibility: "public",
    language: "Python",
    license: "Apache-2.0",
    kind: "Training",
    note: "Neko Code training programme and data tooling.",
  },
  {
    name: "Luna-learn-",
    visibility: "public",
    language: "TypeScript",
    license: "MIT",
    kind: "Education",
    note: "Learning platform. React front end, .NET API.",
  },
  {
    name: "luna-docs",
    visibility: "public",
    language: "TypeScript",
    license: "MIT",
    kind: "Documentation",
    note: "This site.",
  },
  {
    name: "luna-1",
    visibility: "private",
    language: "Python",
    license: "MPL-2.0",
    kind: "Model",
    note: "Private model development. No weights.",
  },
  {
    name: "luna-produtions",
    visibility: "private",
    language: "—",
    license: "—",
    kind: "Demo",
    note: "GitHub's starter repository. Not a product.",
  },
];

export const repoUrl = (repo: string) => `https://github.com/Luna-Productions/${repo}`;
