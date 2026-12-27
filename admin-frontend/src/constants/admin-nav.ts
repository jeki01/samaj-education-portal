export interface AdminNavItem { to: string; label: string; icon: string; title?: string }

export const ADMIN_NAV: { group: string; items: AdminNavItem[] }[] = [
    { group: "Overview", items: [
        { to: "/dashboard", label: "Dashboard", icon: "dashboard" },
        { to: "/users", label: "Users", icon: "users" },
    ] },
    { group: "Exam & School", items: [
        { to: "/course", label: "Categories", icon: "layers", title: "Categories & sub-categories" },
        { to: "/subject-types", label: "Subjects", icon: "tag" },
        { to: "/gov-exam", label: "Courses", icon: "book", title: "Exam & school courses" },
        { to: "/competition-exam", label: "Competitions", icon: "trophy" },
    ] },
    { group: "Skills", items: [
        { to: "/skill-course", label: "Skill courses", icon: "tool" },
        { to: "/skill-bundle", label: "Skill bundles", icon: "package" },
    ] },
];

/** Title for the top bar: the longest nav path that prefixes the current path. */
export function titleFor(pathname: string) {
    const all = ADMIN_NAV.flatMap(g => g.items);
    const hit = all.filter(i => pathname === i.to || pathname.startsWith(i.to + "/")).sort((a, b) => b.to.length - a.to.length)[0];
    if (!hit) return "Admin";
    if (/\/report\//.test(pathname)) return "Competition report";
    if (/create-course/.test(pathname)) return `New ${hit.label.replace(/s$/, "").toLowerCase()}`;
    if (pathname !== hit.to) return `Edit ${hit.label.replace(/s$/, "").toLowerCase()}`;
    return hit.title || hit.label;
}
