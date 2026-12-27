import "../plans/plans.css";
import { calculateOriginalPrice } from "@/helper/global.helper";
import type { BundleList } from "@/hooks/usePricePlan";
import type { bundleBuyPayload } from "@/services/bundle.service";
import { useState } from "react";
import { Link } from "react-router";

interface Props {
    item: BundleList;
    onBuy: (p: bundleBuyPayload) => Promise<unknown> | void;
    /** overview: shorter card with chips instead of the full feature list */
    compact?: boolean;
}

export default function BundleCard({ item, onBuy, compact }: Props) {
    const [busy, setBusy] = useState(false);
    const price = Number(item?.price) || 0;
    const active = item?.status === "Activated";
    const count = item?.SkillCourseId?.length || 0;
    const features = [
        { icon: "📚", text: `${count} course${count === 1 ? "" : "s"}${item?.names ? ` · ${item.names}` : ""}` },
        ...(item?.TimeInHours ? [{ icon: "⏱", text: `${item.TimeInHours} of learning` }] : []),
        { icon: "🎬", text: "Video lectures + Hindi notes" },
        { icon: "📘", text: "E-Book (PDF)" },
        { icon: "📝", text: "Final assessment" },
        { icon: "🏅", text: "Course certificate" },
        { icon: "♾️", text: "Lifetime access" },
    ];
    const buy = async () => {
        if (busy) return;
        setBusy(true);
        try { await onBuy({ BundleId: item?._id, amount: price }); } finally { setBusy(false); }
    };

    return (
        <article className={`pl-card ${active ? "pl-card-active" : ""} ${compact ? "pl-card-compact" : ""}`}>
            <div className="pl-media">
                {item?.BundleImages ? <img src={item.BundleImages} alt="" /> : <div className="pl-media-ph">🧰</div>}
                {active && <span className="pl-badge">✓ Enrolled</span>}
            </div>
            <div className="pl-body">
                <h3 className="pl-name">{item?.BundleName}</h3>
                {item?.tagline && <p className="pl-tagline">{item.tagline}</p>}
                <div className="pl-price">
                    {price === 0 ? <b>Free</b> : <><b>₹{price}</b><s>₹{calculateOriginalPrice(price)}</s><small>incl. taxes</small></>}
                </div>
                {compact ? (
                    <div className="pl-chips">
                        <span>📚 {count} course{count === 1 ? "" : "s"}</span>
                        {item?.TimeInHours && <span>⏱ {item.TimeInHours}</span>}
                        <span>🏅 Certificate</span>
                    </div>
                ) : (
                    <ul className="pl-features">
                        {features.map(f => <li key={f.text}><span>{f.icon}</span>{f.text}</li>)}
                    </ul>
                )}
                <div className="pl-actions">
                    <Link to={`/bundle/${item?._id}`} className="tp-btn tp-btn-ghost">View details</Link>
                    {active ? (
                        <Link to="/my-learning" className="tp-btn tp-btn-primary">Go to courses →</Link>
                    ) : (
                        <button type="button" className="tp-btn tp-btn-primary" disabled={busy} onClick={buy}>
                            {busy ? "Please wait…" : item?.status === "Upgrade" ? "Upgrade" : price === 0 ? "Enroll free" : "Buy now"}
                        </button>
                    )}
                </div>
            </div>
        </article>
    );
}
