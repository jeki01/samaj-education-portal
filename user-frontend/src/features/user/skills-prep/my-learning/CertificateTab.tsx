import useSkillCertificates, { formatCertificateDate } from "@/hooks/useSkillCertificates";
import UseProfileDetails from "@/pages/dashboard/profile/hooks/useProfileDetails";
import { useContext } from "react";
import CertificateMain from "./components/CertificateMain";
import { SkillLearnContext } from "./context/SkillLearnContext";
import "../skills.css";

export default function CertificateTab() {
    const { assessmentScore, handleChangeCourseTab, courseDetails } = useContext(SkillLearnContext);
    const { fullName, certificates, loading } = useSkillCertificates();
    const { ProfileDetailsData } = UseProfileDetails();
    const unlocked = assessmentScore?.percentage != null;

    if (!unlocked) {
        const lectures = courseDetails?.lectures || [];
        const done = lectures.filter(l => l?.isReadLecture).length;
        const steps = [
            { label: "Read the E-Book", done: Boolean(courseDetails?.isReadEbook) },
            { label: `Watch the lectures (${done}/${lectures.length})`, done: lectures.length > 0 && done === lectures.length },
            { label: "Complete the final assessment", done: false },
        ];
        return (
            <div className="sx-lock">
                <div className="sx-lock-icon">🔒</div>
                <div className="sx-lock-title">Unlock your certificate</div>
                <p className="sx-lock-sub">Finish the course and complete the final assessment to get your certificate of completion.</p>
                <ul className="sx-steps">
                    {steps.map(s => (
                        <li key={s.label} className={s.done ? "done" : ""}><span>{s.done ? "✓" : ""}</span>{s.label}</li>
                    ))}
                </ul>
                <button type="button" onClick={() => handleChangeCourseTab("assessment")} className="tp-btn tp-btn-primary sx-lock-btn">
                    Go to assessment →
                </button>
            </div>
        );
    }

    if (loading) return <div className="sk sx-cert-skeleton" />;

    const profileName = [ProfileDetailsData?.firstName, ProfileDetailsData?.lastName].filter(Boolean).join(" ");
    const cert = certificates.find(c => c.courseId === courseDetails?._id);
    return (
        <CertificateMain
            name={fullName || profileName || "Student"}
            course={courseDetails?.SkillName || ""}
            date={formatCertificateDate(cert?.date)}
        />
    );
}
