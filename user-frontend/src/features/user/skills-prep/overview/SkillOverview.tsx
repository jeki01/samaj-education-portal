import { FEATURES } from "@/config/features";
import useSkillCertificates from "@/hooks/useSkillCertificates";
import useSkillMyLearning from "@/hooks/useSkillMyLearning";
import usePricePlan from "@/hooks/usePricePlan";
import UseProfileDetails from "@/pages/dashboard/profile/hooks/useProfileDetails";
import "@/pages/dashboard/home/home-page.css";
import { Link } from "react-router";
import BundleCard from "../components/BundleCard";
import ContinueRow from "../components/ContinueRow";
import "../skills.css";
import ReferralSection from "./referral/ReferralSection";

function greeting() {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
}

const STEPS = [
    { icon: "🛒", title: "Enroll in a bundle", sub: "Pick a trade bundle — many are free." },
    { icon: "🎬", title: "Learn step by step", sub: "Hindi video lectures, notes and an e-book." },
    { icon: "📝", title: "Take the assessment", sub: "Check what you learned with a final test." },
    { icon: "🏅", title: "Get your certificate", sub: "Download a certificate of completion." },
];

export default function SkillOverview() {
    const { ProfileDetailsData } = UseProfileDetails();
    const name = ProfileDetailsData?.firstName?.trim();
    const { skillPurchasedCourseList: courses, loading, reload } = useSkillMyLearning();
    const { bundleList, loading: bundlesLoading, handleBuyPlan } = usePricePlan();
    const { certificates, loading: certLoading } = useSkillCertificates();

    const completed = courses.filter(c => Number(c?.status) >= 100).length;
    const inProgress = courses.filter(c => Number(c?.status) < 100);
    const next = inProgress[0] || courses[0];

    return (
        <div className="p-4 home-page sx-page">
            <section className="home-hero">
                <div className="home-hero-text">
                    <p className="home-hero-hi">नमस्ते{name ? `, ${name}` : ""}! 🙏 <span>{greeting()}</span></p>
                    <h1 className="home-hero-title">हुनर सीखो,<br /><span>आत्मनिर्भर बनो!</span></h1>
                    <p className="home-hero-sub">Learn practical trades like Welding and Silai Machine with Hindi video lectures, notes, an e-book and a certificate.</p>
                    <div className="home-hero-ctas">
                        {next ? (
                            <Link to={`/my-learning/${next._id}`} className="home-hero-btn home-hero-btn-light">Continue learning →</Link>
                        ) : (
                            <Link to="/explore-bundle" className="home-hero-btn home-hero-btn-light">Explore bundles →</Link>
                        )}
                        <Link to="/certificates" className="home-hero-btn home-hero-btn-ghost">🏅 Certificates</Link>
                    </div>
                </div>
                <div className="home-hero-art" aria-hidden="true">
                    <div className="home-hero-orb home-hero-orb--1" />
                    <div className="home-hero-orb home-hero-orb--2" />
                    <div className="home-hero-badge home-hero-badge--1">🔥 Welding</div>
                    <div className="home-hero-badge home-hero-badge--2">🧵 Silai Machine</div>
                    <div className="home-hero-emoji">🛠️</div>
                </div>
            </section>

            <div className="sx-stats">
                <Link to="/my-learning" className="sx-stat tone-violet"><b>{loading ? "–" : courses.length}</b><span>Enrolled</span></Link>
                <Link to="/my-learning" className="sx-stat tone-teal"><b>{loading ? "–" : completed}</b><span>Completed</span></Link>
                <Link to="/certificates" className="sx-stat tone-amber"><b>{certLoading ? "–" : certificates.length}</b><span>Certificates</span></Link>
            </div>

            {(loading || courses.length > 0) && (
                <section className="sx-section">
                    <div className="sx-section-head">
                        <h2 className="sx-section-title">Continue learning</h2>
                        <Link to="/my-learning" className="sx-link">View all →</Link>
                    </div>
                    <div className="sx-rows">
                        {loading
                            ? [0, 1].map(i => <div key={i} className="sk sx-row-skeleton" />)
                            : (inProgress.length ? inProgress : courses).slice(0, 3).map(c => <ContinueRow key={c._id} course={c} />)}
                    </div>
                </section>
            )}

            <section className="sx-section">
                <div className="sx-section-head">
                    <h2 className="sx-section-title">Skill bundles</h2>
                    <Link to="/explore-bundle" className="sx-link">View all →</Link>
                </div>
                {bundlesLoading ? (
                    <div className="sk sx-bundle-skeleton" />
                ) : bundleList.length === 0 ? (
                    <div className="ml-empty">
                        <div className="ml-empty-icon">🧰</div>
                        <div className="ml-empty-title">New bundles coming soon</div>
                        <div className="ml-empty-sub">We are adding skill courses. Please check back shortly.</div>
                    </div>
                ) : (
                    <div className="sx-bundles">
                        {bundleList.slice(0, 2).map(b => (
                            <BundleCard key={b._id} item={b} compact onBuy={async (p) => { if (await handleBuyPlan(p)) reload(); }} />
                        ))}
                    </div>
                )}
            </section>

            <section className="sx-section">
                <h2 className="sx-section-title">How it works</h2>
                <ol className="sx-how">
                    {STEPS.map((s, i) => (
                        <li key={s.title}>
                            <span className="sx-how-icon">{s.icon}</span>
                            <div>
                                <div className="sx-how-title"><em>{i + 1}.</em> {s.title}</div>
                                <div className="sx-how-sub">{s.sub}</div>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>

            {FEATURES.referEarn && <ReferralSection />}
        </div>
    );
}
