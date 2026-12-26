import { Link } from "react-router";

export default function NotFound() {
    return (
        <div className="nf-page">
            <img src="/brand-logo-wide.png" alt="Panchal Pragati" className="h-[44px] w-auto mb-8" />
            <div className="nf-code">404</div>
            <div className="nf-title">Page not found</div>
            <div className="nf-sub">The page you are looking for doesn’t exist or has been moved.</div>
            <Link to="/home" className="nf-btn">Go to Home</Link>
        </div>
    )
}
