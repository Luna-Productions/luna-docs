import { useEffect, useMemo, useState } from "react";
import { NavLink, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import Ecosystem from "./pages/Ecosystem";
import Projects from "./pages/Projects";
import Repositories from "./pages/Repositories";
import Learn from "./pages/Learn";
import LunaScript from "./pages/LunaScript";
import Contributing from "./pages/Contributing";

const nav = [
  { group: "Overview", items: [{ to: "/", label: "Company overview", file: "Home.tsx" }] },
  {
    group: "Ecosystem",
    items: [
      { to: "/ecosystem", label: "Divisions and platform", file: "Ecosystem.tsx" },
      { to: "/projects", label: "Projects", file: "Projects.tsx" },
      { to: "/repositories", label: "Repositories", file: "Repositories.tsx" },
    ],
  },
  {
    group: "Products",
    items: [
      { to: "/luna-script", label: "Luna Script", file: "LunaScript.tsx" },
      { to: "/learn", label: "Luna Learn", file: "Learn.tsx" },
    ],
  },
  { group: "Project", items: [{ to: "/contributing", label: "Contributing and licence", file: "Contributing.tsx" }] },
];

const pages = nav.flatMap((group) => group.items);
const logo = `${import.meta.env.BASE_URL}brand/luna-mark.svg`;

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    try {
      const stored = localStorage.getItem("luna-theme");
      if (stored === "light" || stored === "dark") return stored;
    } catch {
      /* storage unavailable */
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("luna-theme", theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme]);

  return [theme, setTheme] as const;
}

function EditLink() {
  const { pathname } = useLocation();
  const page = pages.find((item) => item.to === pathname) ?? pages[0];
  return (
    <p className="edit">
      <a
        href={`https://github.com/Luna-Productions/luna-docs/edit/main/src/pages/${page.file}`}
        target="_blank"
        rel="noreferrer"
      >
        Edit this page on GitHub
      </a>
    </p>
  );
}

function Pager() {
  const { pathname } = useLocation();
  const index = pages.findIndex((page) => page.to === pathname);
  if (index === -1) return null;
  const previous = index > 0 ? pages[index - 1] : null;
  const next = index < pages.length - 1 ? pages[index + 1] : null;
  if (!previous && !next) return null;

  return (
    <nav className="pager" aria-label="Pagination">
      {previous ? (
        <NavLink to={previous.to}>
          <span className="dir">Previous</span>
          {previous.label}
        </NavLink>
      ) : null}
      {next ? (
        <NavLink to={next.to} className="next">
          <span className="dir">Next</span>
          {next.label}
        </NavLink>
      ) : null}
    </nav>
  );
}

export default function App() {
  const [theme, setTheme] = useTheme();
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return nav;
    return nav
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => item.label.toLowerCase().includes(needle)),
      }))
      .filter((group) => group.items.length > 0);
  }, [query]);

  const matches = filtered.reduce((total, group) => total + group.items.length, 0);

  return (
    <div className="app">
      <ScrollToTop />

      <header className="topbar">
        <NavLink to="/" className="home">
          <img src={logo} alt="" width={24} height={24} />
          Luna Productions <span>Documentation</span>
        </NavLink>

        <div className="topbar-actions">
          <label className="search">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <circle cx="7" cy="7" r="4.5" />
              <path d="M10.5 10.5 L14 14" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              value={query}
              placeholder="Search pages"
              aria-label="Search documentation"
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && filtered[0]?.items[0]) {
                  navigate(filtered[0].items[0].to);
                  setQuery("");
                }
                if (event.key === "Escape") setQuery("");
              }}
            />
          </label>

          <a
            className="icon-btn"
            href="https://github.com/Luna-Productions/luna-docs"
            target="_blank"
            rel="noreferrer"
            aria-label="Source on GitHub"
          >
            GitHub
          </a>

          <button
            type="button"
            className="icon-btn"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? "Light" : "Dark"}
          </button>
        </div>
      </header>

      <div className="shell">
        <aside className="sidebar">
          <NavLink to="/" className="brand">
            <img src={logo} alt="" width={26} height={26} />
            <span className="brand-text">
              <strong>Luna Productions</strong>
              <span>Documentation</span>
            </span>
          </NavLink>

          {filtered.map((group) => (
            <div key={group.group}>
              <p className="nav-group">{group.group}</p>
              <nav className="nav">
                {group.items.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) => (isActive ? "active" : undefined)}
                    onClick={() => setQuery("")}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>
          ))}

          {query && matches === 0 ? (
            <p className="sidebar-empty">No page matches “{query}”.</p>
          ) : null}

          <div className="sidebar-foot">
            <a href="https://github.com/Luna-Productions" target="_blank" rel="noreferrer">
              github.com/Luna-Productions
            </a>
            <br />
            <a href="https://luna-learn.pages.dev" target="_blank" rel="noreferrer">
              Luna Learn
            </a>
          </div>
        </aside>

        <div className="main">
          <main className="content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/ecosystem" element={<Ecosystem />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/repositories" element={<Repositories />} />
              <Route path="/luna-script" element={<LunaScript />} />
              <Route path="/learn" element={<Learn />} />
              <Route path="/contributing" element={<Contributing />} />
              <Route path="*" element={<Home />} />
            </Routes>
            <EditLink />
            <Pager />
          </main>

          <footer className="footer">
            <span>© 2026 Luna Productions</span>
            <span>Documentation under MIT</span>
            <a href="https://github.com/Luna-Productions/luna-docs" target="_blank" rel="noreferrer">
              Repository
            </a>
          </footer>
        </div>
      </div>
    </div>
  );
}
