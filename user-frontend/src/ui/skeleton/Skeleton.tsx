/** Shimmer placeholders shown while data loads, so pages never flash an empty state. */
export function CardSkeleton({ count = 4 }: { count?: number }) {
    return (
        <>
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="sk-card" aria-hidden="true">
                    <div className="sk sk-media" />
                    <div className="sk-body">
                        <div className="sk sk-line" style={{ width: "85%" }} />
                        <div className="sk sk-line" style={{ width: "55%" }} />
                        <div className="sk sk-btn" />
                    </div>
                </div>
            ))}
        </>
    );
}

export function RowSkeleton({ count = 3 }: { count?: number }) {
    return (
        <>
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="sk-row" aria-hidden="true">
                    <div className="sk sk-line" style={{ width: "35%" }} />
                    <div className="sk sk-line" style={{ width: "75%", height: 16 }} />
                    <div className="sk sk-line" style={{ width: "50%" }} />
                    <div className="sk sk-btn" />
                </div>
            ))}
        </>
    );
}
