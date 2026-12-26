export default function NoData({ icon = "📭", title = "Nothing here yet", subtitle }: { icon?: string, title?: string, subtitle?: string }) {
    return (
        <div className="cp-empty">
            <div className="cp-empty-icon">{icon}</div>
            <div className="cp-empty-title">{title}</div>
            {subtitle && <div className="cp-empty-sub">{subtitle}</div>}
        </div>
    )
}
