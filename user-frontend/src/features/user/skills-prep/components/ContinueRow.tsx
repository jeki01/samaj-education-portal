import type { SkillPurchasedCoursesI } from "@/hooks/useSkillMyLearning";
import { Link } from "react-router";

export default function ContinueRow({ course }: { course: SkillPurchasedCoursesI }) {
    const pct = Math.min(100, Math.max(0, Number(course?.status) || 0));
    const total = course?.lecturesTotal;
    return (
        <Link to={`/my-learning/${course._id}`} className="sx-row">
            {course?.SkillcourseImages ? <img src={course.SkillcourseImages} alt="" className="sx-row-img" /> : <div className="sx-row-img sx-row-ph">🛠️</div>}
            <div className="sx-row-body">
                <div className="sx-row-name">{course?.SkillName}</div>
                <div className="sx-row-meta">
                    {typeof total === "number" && total > 0 && <span>🎬 {course?.lecturesDone || 0}/{total} lectures</span>}
                    <span className={pct >= 100 ? "sx-done" : ""}>{pct >= 100 ? "✓ Completed" : `${pct}% done`}</span>
                </div>
                <div className="sx-bar"><i style={{ width: `${pct}%` }} /></div>
            </div>
            <span className="sx-row-go" aria-hidden="true">›</span>
        </Link>
    );
}
