import { useEffect } from "react";
import { NavLink, Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Ecosystem from "./pages/Ecosystem";
import Projects from "./pages/Projects";
import Repositories from "./pages/Repositories";
import Learn from "./pages/Learn";
import Contributing from "./pages/Contributing";

const nav = [
  { group: "Overview", items: [{ to: "/", label: "Company overview" }] },
  {
    group: "Ecosystem",
    items: [
      { to: "/ecosystem", label: "Divisions and platform" },
      { to: "/projects", label: "Projects" },
      { to: "/repositories", label: "Repositories" },
    ],
  },
  { group: "Products", items: [{ to: "/learn", label: "Luna Learn" }] },
  { group: "Project", items: [{ to: "/contributing", label: "Contributing and licence" }] },
];

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="shell">
      <ScrollToTop />
      <aside className="sidebar">
        <NavLink to="/" className="brand">
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-text">
            <strong>Luna Productions</strong>
            <span>Documentation</span>
          </span>
        </NavLink>

        {nav.map((group) => (
          <div key={group.group}>
            <p className="nav-group">{group.group}</p>
            <nav className="nav">
              {group.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) => (isActive ? "active" : undefined)}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        ))}

        <div className="sidebar-foot">
          <a href="https://github.com/Luna-Productions" target="_blank" rel="noreferrer">
            github.com/Luna-Productions ↗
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
            <Route path="/learn" element={<Learn />} />
            <Route path="/contributing" element={<Contributing />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        <footer className="footer">
          <span>© 2026 Luna Productions</span>
          <span>Documentation under MIT</span>
          <a href="https://github.com/Luna-Productions/luna-docs" target="_blank" rel="noreferrer">
            Edit this site on GitHub ↗
          </a>
        </footer>
      </div>
    </div>
  );
}
