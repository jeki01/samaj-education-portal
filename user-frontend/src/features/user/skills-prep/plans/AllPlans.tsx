import usePricePlan from "@/hooks/usePricePlan";
import BundleCard from "../components/BundleCard";
import "./plans.css";

export default function AllPlans() {
    const { bundleList, loading, handleBuyPlan } = usePricePlan();
    return (
        <div className="pl-page">
            <div className="course-list-head">
                <div>
                    <div className="course-list-title">Explore Bundles</div>
                    <div className="course-list-subtitle">Learn a trade with video lectures, notes, assessment and a certificate</div>
                </div>
            </div>
            {loading ? (
                <div className="pl-grid">{[0, 1].map(i => <div key={i} className="sk pl-skeleton" />)}</div>
            ) : bundleList.length === 0 ? (
                <div className="ml-empty">
                    <div className="ml-empty-icon">🧰</div>
                    <div className="ml-empty-title">New bundles coming soon</div>
                    <div className="ml-empty-sub">We are adding skill courses. Please check back shortly.</div>
                </div>
            ) : (
                <div className="pl-grid">
                    {bundleList.map((item) => <BundleCard key={item._id} item={item} onBuy={handleBuyPlan} />)}
                </div>
            )}
        </div>
    );
}
