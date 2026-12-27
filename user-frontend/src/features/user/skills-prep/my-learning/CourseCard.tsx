import CalenderGreyIcon from "@/svg/CalenderGreyIcon";
import { Progress } from "@heroui/react";

export default function CourseCard({ name, subjectType, coursePercentage, courseImage }: CourseCardProp) {
    return (
        <>
            <div className="learning-course-card">
                <img src={courseImage ? courseImage : "/course-img-dummy.png"} alt="course-img" className="learning-course-card-img" />
                <div className="learning-course-card-box">
                    <div className="learning-course-card-title line-clamp-2" title={name}>{name}</div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 w-full min-w-0 min-h-[25px]">
                        <div className="learning-course-card-content shrink-0">
                            <div className="txn-validity"><CalenderGreyIcon /> Validity Lifetime</div>
                        </div>
                        {
                            subjectType &&
                            <span className="course-type block max-w-full truncate" title={subjectType}>{subjectType}</span>
                        }
                    </div>
                </div>
                <div className="progress-bar-base">
                    <Progress aria-label="Loading..." size="sm" value={coursePercentage} classNames={{ indicator: "bg-[#7634DC]" }} />
                    <div className="progress-text">{Math.round(coursePercentage || 0)}% Completed</div>
                </div>
            </div>
        </>
    )
}



interface CourseCardProp {
    name: string,
    validity: number,
    subjectType: string,
    coursePercentage: number;
    courseImage: string;
}