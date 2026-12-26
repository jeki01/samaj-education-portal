import { useContext } from "react";
import { SkillLearnContext } from "./context/SkillLearnContext";

export default function AssessmentTab() {
    const { handleTakeAssessment, assessmentScore, courseDetails } = useContext(SkillLearnContext);
    const attempted = assessmentScore?.percentage !== null && assessmentScore?.percentage !== undefined;
    const pct = Math.round(Number(assessmentScore?.percentage) || 0);
    const total = courseDetails?.assessment?.length || 0;
    return (
        <div className="skc-panel skc-assess">
            <div className="skc-assess-head">
                <div>
                    <div className="skc-assess-title">Final assessment</div>
                    <div className="skc-assess-sub">Answer {total} questions to test what you learnt. Score well to unlock your certificate.</div>
                </div>
                <span className={`cr-badge ${attempted ? "cr-badge-ok" : "cr-badge-skip"}`}>{attempted ? "Attempted" : "Not attempted"}</span>
            </div>
            <div className="tr-stats" style={{ marginTop: 16 }}>
                <div className="tr-stat tr-stat-violet"><span>{total}</span>Questions</div>
                <div className="tr-stat tr-stat-gray"><span>30</span>Minutes</div>
                <div className={`tr-stat ${attempted ? (pct >= 50 ? "tr-stat-green" : "tr-stat-red") : "tr-stat-gray"}`}><span>{attempted ? `${pct}%` : "–"}</span>Your score</div>
                <div className="tr-stat tr-stat-gray"><span>No</span>Negative marks</div>
            </div>
            <button type="button" disabled={total === 0} onClick={handleTakeAssessment} className="tp-btn tp-btn-primary tp-btn-submit" style={{ marginTop: 18 }}>
                {attempted ? "Retake assessment" : "Start assessment →"}
            </button>
        </div>
    )
}
