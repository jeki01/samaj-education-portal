import type { ReactNode } from "react";

export default function PageHeader({ title, sub, actions }: { title: string; sub?: ReactNode; actions?: ReactNode }) {
    return (
        <div className="ad-page-head">
            <div>
                <h1 className="ad-page-title">{title}</h1>
                {sub && <p className="ad-page-sub">{sub}</p>}
            </div>
            {actions && <div className="ad-page-actions">{actions}</div>}
        </div>
    );
}
