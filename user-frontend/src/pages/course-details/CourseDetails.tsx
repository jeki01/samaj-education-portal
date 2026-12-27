import useCourseDetails from "@/hooks/useCourseDetails";
import parse from "html-react-parser";
import { Link, useNavigate } from "react-router";
import CertificateSection from "../bundle/CertificateSection";
import FAQSection from "../bundle/FAQSection";
import "../bundle/public-detail.css";
import CourseOffer from "./CourseOffer";

export default function CourseDetails() {
    const { courseDetails: c, loading } = useCourseDetails();
    const lectures = c?.lectures || [];
    const navigate = useNavigate();

    const cta = (
        <>
            <Link to="/explore-bundle" className="tp-btn tp-btn-primary pd-cta">See bundles to enroll</Link>
            <Link to="/my-learning" className="tp-btn tp-btn-ghost pd-cta">Already enrolled? My courses</Link>
        </>
    );

    return (
        <div className="pd-page">
            <section className="pd-hero">
                <div className="pd-container">
                    <button type="button" onClick={() => (window.history.length > 1 ? navigate(-1) : navigate("/explore-bundle"))} className="pd-back">← Back</button>
                    <span className="pd-kicker">Skill course</span>
                    <h1 className="pd-title">{loading ? "\u00a0" : c?.SkillName}</h1>
                    {c?.tagline && <p className="pd-tagline">{c.tagline}</p>}
                    {!loading && (
                        <div className="pd-chips">
                            <span>🎬 {lectures.length} lectures</span>
                            {c?.TimeInHours && <span>⏱ {c.TimeInHours}</span>}
                            <span>🗣 Hindi</span>
                            <span>🏅 Certificate</span>
                        </div>
                    )}
                </div>
            </section>

            <div className="pd-container pd-grid">
                <aside className="pd-buy">
                    <div className="pd-buy-card">
                        {c?.SkillcourseImages ? <img src={c.SkillcourseImages} alt="" className="pd-buy-img" /> : <div className="pd-buy-img sk" />}
                        <div className="pd-buy-body">
                            <p className="pd-note">This course is part of a skill bundle. Enroll in the bundle to start learning.</p>
                            {cta}
                            <ul className="pd-includes">
                                <li>🎬 {lectures.length} video lectures</li>
                                {c?.TimeInHours && <li>⏱ {c.TimeInHours} of learning</li>}
                                <li>📝 Hindi notes with every lecture</li>
                                <li>📘 E-Book (PDF)</li>
                                <li>🏅 Assessment + certificate</li>
                                <li>♾️ Lifetime access</li>
                            </ul>
                        </div>
                    </div>
                </aside>

                <main className="pd-main">
                    <section className="pd-card">
                        <h2 className="pd-h2">About this course</h2>
                        {loading ? <div className="sk pd-sk-block" /> : <div className="pd-rich">{c?.About ? parse(c.About) : "—"}</div>}
                    </section>

                    <section className="pd-card">
                        <div className="pd-h2-row">
                            <h2 className="pd-h2">Course content</h2>
                            <span className="pd-muted">{lectures.length} lectures</span>
                        </div>
                        {loading ? <div className="sk pd-sk-block" /> : (
                            <ol className="pd-lectures">
                                {lectures.map((l, i) => (
                                    <li key={l?._id || i}><span>{i + 1}</span>{(l?.name || "").replace(/^\s*\d+\s*[.)]\s*/, "")}</li>
                                ))}
                            </ol>
                        )}
                    </section>

                    <CourseOffer />
                    <CertificateSection />
                    <FAQSection />
                </main>
            </div>
        </div>
    );
}
