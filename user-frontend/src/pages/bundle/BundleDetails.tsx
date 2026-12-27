import { calculateOriginalPrice } from "@/helper/global.helper";
import useBundleDetails from "@/hooks/useBundleDetails";
import parse from "html-react-parser";
import { useState } from "react";
import { Link } from "react-router";
import CertificateSection from "./CertificateSection";
import FAQSection from "./FAQSection";
import "@/features/user/skills-prep/plans/plans.css";
import "./public-detail.css";

export default function BundleDetails() {
    const { bundleDetails: b, loading, handleBuyPlan } = useBundleDetails();
    const [busy, setBusy] = useState(false);
    const price = Number(b?.price) || 0;
    const active = b?.status === "Activated";
    const count = b?.SkillCourseId?.length || 0;

    const buy = async () => {
        if (busy || !b?._id) return;
        setBusy(true);
        try { await handleBuyPlan({ BundleId: b._id, amount: price }); } finally { setBusy(false); }
    };

    const cta = active ? (
        <Link to="/my-learning" className="tp-btn tp-btn-primary pd-cta">Go to my courses →</Link>
    ) : (
        <button type="button" onClick={buy} disabled={busy || loading} className="tp-btn tp-btn-primary pd-cta">
            {busy ? "Please wait…" : b?.status === "Upgrade" ? "Upgrade" : price === 0 ? "Enroll free" : `Buy now · ₹${price}`}
        </button>
    );
    const priceEl = price === 0
        ? <b>Free</b>
        : <><b>₹{price}</b><s>₹{calculateOriginalPrice(price)}</s><small>incl. taxes</small></>;

    return (
        <div className="pd-page">
            <section className="pd-hero">
                <div className="pd-container">
                    <Link to="/explore-bundle" className="pd-back">← All bundles</Link>
                    <span className="pd-kicker">Skill bundle</span>
                    <h1 className="pd-title">{loading ? "\u00a0" : b?.BundleName}</h1>
                    {b?.tagline && <p className="pd-tagline">{b.tagline}</p>}
                    {!loading && (
                        <div className="pd-chips">
                            <span>📚 {count} course{count === 1 ? "" : "s"}</span>
                            {b?.TimeInHours && <span>⏱ {b.TimeInHours}</span>}
                            <span>🗣 Hindi</span>
                            <span>🏅 Certificate</span>
                        </div>
                    )}
                </div>
            </section>

            <div className="pd-container pd-grid">
                <aside className="pd-buy">
                    <div className="pd-buy-card">
                        {b?.BundleImages ? <img src={b.BundleImages} alt="" className="pd-buy-img" /> : <div className="pd-buy-img sk" />}
                        <div className="pd-buy-body">
                            {active && <span className="pd-badge">✓ You are enrolled</span>}
                            <div className="pl-price">{!loading && priceEl}</div>
                            {cta}
                            <ul className="pd-includes">
                                <li>📚 {count} course{count === 1 ? "" : "s"}</li>
                                {b?.TimeInHours && <li>⏱ {b.TimeInHours} of learning</li>}
                                <li>🎬 Video lectures + Hindi notes</li>
                                <li>📘 E-Book (PDF)</li>
                                <li>📝 Final assessment</li>
                                <li>🏅 Course certificate</li>
                                <li>♾️ Lifetime access</li>
                            </ul>
                        </div>
                    </div>
                </aside>

                <main className="pd-main">
                    <section className="pd-card">
                        <h2 className="pd-h2">Courses in this bundle</h2>
                        {loading ? <div className="sk pd-sk-block" /> : (
                            <div className="pd-courses">
                                {b?.SkillCourseId?.map((c) => (
                                    <Link to={`/course/${c?._id}`} key={c?._id} className="pd-course">
                                        {c?.SkillcourseImages ? <img src={c.SkillcourseImages} alt="" /> : <div className="pd-course-ph">🛠️</div>}
                                        <div className="pd-course-body">
                                            <b>{c?.SkillName}</b>
                                            <span>View course →</span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </section>

                    <section className="pd-card">
                        <h2 className="pd-h2">About this bundle</h2>
                        {loading ? <div className="sk pd-sk-block" /> : <div className="pd-rich">{b?.description ? parse(b.description) : "—"}</div>}
                    </section>

                    <CertificateSection />
                    <FAQSection />
                </main>
            </div>

            {!loading && (
                <div className="pd-mobile-bar">
                    <div className="pl-price">{priceEl}</div>
                    {cta}
                </div>
            )}
        </div>
    );
}
