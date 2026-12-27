import "@/pages/dashboard/my-learning/components/purchased-courses/purchased-courses.css";
import useSkillMyLearning from "@/hooks/useSkillMyLearning";
import { CardSkeleton } from "@/ui/skeleton/Skeleton";
import { Link } from "react-router";
import CourseCard from "./CourseCard";

export default function SkillMyLearning() {
    const { skillPurchasedCourseList, loading } = useSkillMyLearning();
    const count = skillPurchasedCourseList.length;
    return (
        <div className="course-list-base">
            <div className="ml-head">
                <div>
                    <div className="course-list-title">My Courses</div>
                    <div className="course-list-subtitle">{loading ? "\u00a0" : `${count} skill course${count === 1 ? "" : "s"}`}</div>
                </div>
                <Link to="/explore-bundle" className="ml-filter-toggle ml-explore">+ Explore bundles</Link>
            </div>
            <div className="my-learn-list-box">
                {loading && <CardSkeleton count={3} />}
                {!loading && count === 0 && (
                    <div className="ml-empty">
                        <div className="ml-empty-icon">🛠️</div>
                        <div className="ml-empty-title">No skill course yet</div>
                        <div className="ml-empty-sub">Pick a bundle like Welding or Silai Machine and start learning today.</div>
                        <Link to="/explore-bundle" className="ml-empty-btn">Explore bundles</Link>
                    </div>
                )}
                {!loading && skillPurchasedCourseList.map((course, i) => (
                    <Link to={`/my-learning/${course?._id}`} key={course?._id || i} className="learning-course-card-base">
                        <CourseCard
                            name={course?.SkillName}
                            validity={12}
                            subjectType={course?.bundle?.bundleName}
                            coursePercentage={Number(course?.status) || 0}
                            courseImage={course?.SkillcourseImages}
                        />
                    </Link>
                ))}
            </div>
        </div>
    )
}
