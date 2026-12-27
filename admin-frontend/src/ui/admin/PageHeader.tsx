import type { ReactNode } from "react";

export default function PageHeader({ title, sub, actions }: { title: string; sub?: ReactNode; actions?: ReactNode }) {
    return (
        <div className="ppa-page-head">
            <div>
                <h1 className="ppa-page-title">{title}</h1>
                {sub && <p className="ppa-page-sub">{sub}</p>}
            </div>
            {actions && <div className="ppa-page-actions">{actions}</div>}
        </div>
    );
}
