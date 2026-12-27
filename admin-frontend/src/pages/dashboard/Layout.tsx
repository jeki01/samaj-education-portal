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
        <div className="ad-shell">
            <aside className={`ad-side ${open ? "open" : ""}`} aria-label="Admin navigation">
                <div className="ad-side-brand">
                    <img src="/brand-logo-wide.png" alt="Panchal Pragati" />
                    <button type="button" className="ad-side-close" onClick={() => setOpen(false)} aria-label="Close menu"><Icon name="close" /></button>
                </div>
                <nav className="ad-nav">
                    {ADMIN_NAV.map(g => (
                        <div key={g.group}>
                            <div className="ad-nav-group">{g.group}</div>
                            {g.items.map(i => (
                                <NavLink key={i.to} to={i.to} className={({ isActive }) => `ad-nav-link ${isActive ? "active" : ""}`}>
                                    <Icon name={i.icon} />{i.label}
                                </NavLink>
                            ))}
                        </div>
                    ))}
                </nav>
                <div className="ad-side-foot">
                    <button type="button" onClick={logout} className="ad-nav-link"><Icon name="logout" />Logout</button>
                </div>
            </aside>
            {open && <div className="ad-backdrop" onClick={() => setOpen(false)} />}

            <div className="ad-main">
                <header className="ad-top">
                    <button type="button" className="ad-top-menu" onClick={() => setOpen(true)} aria-label="Open menu"><Icon name="menu" /></button>
                    <div className="ad-top-title">{titleFor(pathname)}</div>
                    <div className="ad-top-actions">
                        <a href={SITE_URL} target="_blank" rel="noopener noreferrer" className="ad-btn ad-btn-outline ad-btn-sm ad-hide-sm">
                            <Icon name="external" size={15} />Open website
                        </a>
                        <div className="ad-chip-admin"><span>A</span><b>Admin</b></div>
                    </div>
                </header>
                <main className="ad-content">
                    <div key={pathname} className="ad-fade"><ErrorBoundary><Outlet /></ErrorBoundary></div>
                </main>
            </div>
            <ToastContainer position="top-right" autoClose={2500} />
        </div>
    );
}
