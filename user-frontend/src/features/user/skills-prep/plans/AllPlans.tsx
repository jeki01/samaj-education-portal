import { calculateOriginalPrice } from "@/helper/global.helper"
import usePricePlan, { type BundleList } from "@/hooks/usePricePlan"
import { Link } from "react-router"
import "./plans.css"

export default function AllPlans() {
    const { bundleList, handleBuyPlan } = usePricePlan();
    return (
        <div className="pl-page">
            <div className="course-list-head">
                <div>
                    <div className="course-list-title">Explore Bundles</div>
                    <div className="course-list-subtitle">Learn a trade with video lectures, notes, assessment and a certificate</div>
                </div>
            </div>
            {bundleList.length === 0 ? (
                <div className="ml-empty">
                    <div className="ml-empty-icon">🧰</div>
                    <div className="ml-empty-title">New bundles coming soon</div>
                    <div className="ml-empty-sub">We are adding skill courses. Please check back shortly.</div>
                </div>
            ) : (
                <div className="pl-grid">
                    {bundleList.map((item) => <PriceCard key={item._id} item={item} onBuy={handleBuyPlan} />)}
                </div>
            )}
        </div>
    )
}

function PriceCard({ item, onBuy }: { item: BundleList, onBuy: ReturnType<typeof usePricePlan>["handleBuyPlan"] }) {
    const price = Number(item?.price) || 0;
    const active = item?.status === "Activated";
    const features = [
        { icon: "📚", text: `${item?.SkillCourseId?.length || 0} course${item?.SkillCourseId?.length === 1 ? "" : "s"}${item?.names ? ` · ${item.names}` : ""}` },
        ...(item?.TimeInHours ? [{ icon: "⏱", text: `${item.TimeInHours} of learning` }] : []),
        { icon: "🎬", text: "Video lectures + Hindi notes" },
        { icon: "📘", text: "E-Book (PDF)" },
        { icon: "📝", text: "Final assessment" },
        { icon: "🏅", text: "Course certificate" },
        { icon: "♾️", text: "Lifetime access" },
    ];
    return (
        <article className={`pl-card ${active ? "pl-card-active" : ""}`}>
            <div className="pl-media">
                {item?.BundleImages ? <img src={item.BundleImages} alt="" /> : <div className="pl-media-ph">🧰</div>}
                {active && <span className="pl-badge">✓ Activated</span>}
            </div>
            <div className="pl-body">
                <h3 className="pl-name">{item?.BundleName}</h3>
                {item?.tagline && <p className="pl-tagline">{item.tagline}</p>}
                <div className="pl-price">
                    {price === 0 ? <b>Free</b> : <><b>₹{price}</b><s>₹{calculateOriginalPrice(price)}</s><small>incl. taxes</small></>}
                </div>
                <ul className="pl-features">
                    {features.map(f => <li key={f.text}><span>{f.icon}</span>{f.text}</li>)}
                </ul>
                <div className="pl-actions">
                    <Link to={`/bundle/${item?._id}`} className="tp-btn tp-btn-ghost">View details</Link>
                    {active ? (
                        <Link to="/my-learning" className="tp-btn tp-btn-primary">Go to courses →</Link>
                    ) : (
                        <button type="button" className="tp-btn tp-btn-primary" onClick={() => onBuy({ BundleId: item?._id, amount: price })}>
                            {item?.status === "Upgrade" ? "Upgrade" : price === 0 ? "Enroll free" : "Buy now"}
                        </button>
                    )}
                </div>
            </div>
        </article>
    )
}
