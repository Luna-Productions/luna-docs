export interface NavItem {
  to: string;
  label: string;
  file: string;
}

export interface NavGroup {
  group: string;
  items: NavItem[];
}

export const navGroups: NavGroup[] = [
  {
    group: "Overview",
    items: [{ to: "/", label: "Company overview", file: "Home.tsx" }],
  },
  {
    group: "Ecosystem",
    items: [
      { to: "/ecosystem", label: "Divisions and platform", file: "Ecosystem.tsx" },
      { to: "/projects", label: "Projects", file: "Projects.tsx" },
      { to: "/repositories", label: "Repositories", file: "Repositories.tsx" },
    ],
  },
  {
    group: "Organizational documentation",
    items: [
      { to: "/luna-docs", label: "Luna Docs", file: "LunaDocs.tsx" },
      { to: "/learn", label: "Luna Learn", file: "Learn.tsx" },
      { to: "/translations", label: "Translations", file: "Translations.tsx" },
    ],
  },
  {
    group: "Products",
    items: [{ to: "/luna-script", label: "Luna Script", file: "LunaScript.tsx" }],
  },
  {
    group: "Project",
    items: [{ to: "/contributing", label: "Contributing and licence", file: "Contributing.tsx" }],
  },
];

export const pages: NavItem[] = navGroups.flatMap((group) => group.items);
