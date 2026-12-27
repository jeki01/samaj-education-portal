import ErrorBoundary from "@/ui/admin/ErrorBoundary";
import { ADMIN_NAV, titleFor } from "@/constants/admin-nav";
import Icon from "@/ui/admin/Icon";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router";
import { ToastContainer } from "react-toastify";

const SITE_URL = "https://pragati.panchalsamaj.online";

export default function Layout() {
    const { pathname } = useLocation();
    const [open, setOpen] = useState(false);

    useEffect(() => { setOpen(false); }, [pathname]);
    useEffect(() => { document.title = `${titleFor(pathname)} · Panchal Pragati Admin`; }, [pathname]);

    const logout = () => {
        Cookies.remove("bauid");
        window.location.href = "/";
    };

    return (
        <div className="ppa-shell">
            <aside className={`ppa-side ${open ? "open" : ""}`} aria-label="Admin navigation">
                <div className="ppa-side-brand">
                    <img src="/brand-logo-wide.png" alt="Panchal Pragati" />
                    <button type="button" className="ppa-side-close" onClick={() => setOpen(false)} aria-label="Close menu"><Icon name="close" /></button>
                </div>
                <nav className="ppa-nav">
                    {ADMIN_NAV.map(g => (
                        <div key={g.group}>
                            <div className="ppa-nav-group">{g.group}</div>
                            {g.items.map(i => (
                                <NavLink key={i.to} to={i.to} className={({ isActive }) => `ppa-nav-link ${isActive ? "active" : ""}`}>
                                    <Icon name={i.icon} />{i.label}
                                </NavLink>
                            ))}
                        </div>
                    ))}
                </nav>
                <div className="ppa-side-foot">
                    <button type="button" onClick={logout} className="ppa-nav-link"><Icon name="logout" />Logout</button>
                </div>
            </aside>
            {open && <div className="ppa-backdrop" onClick={() => setOpen(false)} />}

            <div className="ppa-main">
                <header className="ppa-top">
                    <button type="button" className="ppa-top-menu" onClick={() => setOpen(true)} aria-label="Open menu"><Icon name="menu" /></button>
                    <div className="ppa-top-title">{titleFor(pathname)}</div>
                    <div className="ppa-top-actions">
                        <a href={SITE_URL} target="_blank" rel="noopener noreferrer" className="ppa-btn ppa-btn-outline ppa-btn-sm ppa-hide-sm">
                            <Icon name="external" size={15} />Open website
                        </a>
                        <div className="ppa-chip-admin"><span>A</span><b>Admin</b></div>
                    </div>
                </header>
                <main className="ppa-content">
                    <div key={pathname} className="ppa-fade"><ErrorBoundary><Outlet /></ErrorBoundary></div>
                </main>
            </div>
            <ToastContainer position="top-right" autoClose={2500} />
        </div>
    );
}
