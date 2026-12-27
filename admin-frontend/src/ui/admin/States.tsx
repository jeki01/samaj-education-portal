import type { ReactNode } from "react";
import Icon from "./Icon";

export function EmptyState({ icon = "layers", title, sub, action }: { icon?: string; title: string; sub?: string; action?: ReactNode }) {
    return (
        <div className="ad-empty">
            <div className="ad-empty-icon"><Icon name={icon} size={24} /></div>
            <div className="ad-empty-title">{title}</div>
            {sub && <div className="ad-empty-sub">{sub}</div>}
            {action && <div className="mt-4 flex justify-center">{action}</div>}
        </div>
    );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
    return (
        <div className="p-4 flex flex-col gap-3">
            {Array.from({ length: rows }, (_, i) => <div key={i} className="ad-skel" style={{ height: 44 }} />)}
        </div>
    );
}

export function YesNo({ ok, title }: { ok: boolean; title?: string }) {
    return <span className={ok ? "ad-dot-yes" : "ad-dot-no"} title={title}><Icon name={ok ? "check" : "x"} size={13} /></span>;
}
