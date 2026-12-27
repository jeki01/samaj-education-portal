import { Component, type ReactNode } from "react";

// Shows the error instead of a blank white page, so a crash can be reported.
// A stale build file (after a new deploy) is fixed by one automatic reload.
const RELOAD_KEY = "ppa-chunk-reload";
const isStaleChunk = (msg: string) => /dynamically imported module|Importing a module script failed|Failed to fetch|ChunkLoadError|MIME type/i.test(msg);

export default class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
    state = { error: null as Error | null };

    static getDerivedStateFromError(error: Error) { return { error }; }

    componentDidCatch(error: Error) {
        console.error("Admin crashed:", error);
        if (isStaleChunk(error.message) && !sessionStorage.getItem(RELOAD_KEY)) {
            sessionStorage.setItem(RELOAD_KEY, "1");
            window.location.reload();
        }
    }

    componentDidMount() { setTimeout(() => sessionStorage.removeItem(RELOAD_KEY), 10000); }

    render() {
        const { error } = this.state;
        if (!error) return this.props.children;
        return (
            <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, background: "#f6f4fb", fontFamily: "inherit" }}>
                <div style={{ maxWidth: 480, width: "100%", background: "#fff", border: "1px solid #ebe8f3", borderRadius: 18, padding: 28, textAlign: "center" }}>
                    <div style={{ fontSize: 20, fontWeight: 700, color: "#1d1535", marginBottom: 8 }}>Something went wrong</div>
                    <div style={{ color: "#6b6485", fontSize: 14, marginBottom: 16 }}>The page could not be shown. Please reload. If it keeps happening, send a screenshot of this box.</div>
                    <pre style={{ textAlign: "left", whiteSpace: "pre-wrap", wordBreak: "break-word", background: "#faf7ff", border: "1px solid #ece4ff", borderRadius: 12, padding: 12, fontSize: 12, color: "#5b21b6", maxHeight: 160, overflow: "auto" }}>{error.message}{"\n"}{(error.stack || "").split("\n").slice(1, 4).join("\n")}</pre>
                    <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 16 }}>
                        <button type="button" className="ppa-btn ppa-btn-primary" onClick={() => window.location.reload()}>Reload</button>
                        <button type="button" className="ppa-btn ppa-btn-outline" onClick={() => { window.location.href = "/dashboard"; }}>Go to dashboard</button>
                    </div>
                </div>
            </div>
        );
    }
}
