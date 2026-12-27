import type { ReactNode } from "react";
import "./auth.css";

export default function AuthShell({ title, sub, children }: { title: string; sub: string; children: ReactNode }) {
    return (
        <div className="au">
            <div className="au-art" aria-hidden="true">
                <div className="au-art-inner">
                    <img src="/brand-icon.png" alt="" className="au-art-logo" />
                    <h2>Panchal Pragati<br /><span>Admin Panel</span></h2>
                    <p>Manage courses, competitions, skill bundles and students — all in one place.</p>
                    <ul>
                        <li>📚 Exam & school courses</li>
                        <li>🏆 Live competitions</li>
                        <li>🛠️ Skill courses & certificates</li>
                    </ul>
                </div>
            </div>
            <div className="au-form-side">
                <div className="au-card">
                    <img src="/brand-logo-wide.png" alt="Panchal Pragati" className="au-logo" />
                    <h1 className="au-title">{title}</h1>
                    <p className="au-sub">{sub}</p>
                    {children}
                </div>
                <p className="au-foot">© {new Date().getFullYear()} Panchal Pragati · Panchal Samaj</p>
            </div>
        </div>
    );
}

export function AuthStatus({ status }: { status: { success: boolean | null; message: string | null } }) {
    if (!status?.message) return null;
    return <p className={`au-status ${status.success ? "ok" : "err"}`} role="status">{status.message}</p>;
}
