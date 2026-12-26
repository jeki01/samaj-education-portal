import { useDisclosure } from "@heroui/react";
import { useContext } from "react";
import { SkillLearnContext } from "./context/SkillLearnContext";
import LectureDetailModal from "./LectureDetailModal";

export default function LectureTabSection() {
    const { handleSetLectureDetails, courseDetails } = useContext(SkillLearnContext);
    const { isOpen, onOpen, onOpenChange } = useDisclosure();
    const lectures = courseDetails?.lectures || [];
    const nextIdx = lectures.findIndex(l => !l?.isReadLecture);

    return (
        <div>
            {lectures.length === 0 && <div className="cr-empty">Lectures will be added soon.</div>}
            <div className="skc-lectures">
                {lectures.map((item, i) => {
                    const done = Boolean(item?.isReadLecture);
                    return (
                        <button
                            type="button"
                            key={item?._id || i}
                            className={`skc-lecture ${done ? "done" : ""} ${i === nextIdx ? "next" : ""}`}
                            onClick={() => { handleSetLectureDetails(item); onOpen(); }}
                        >
                            <span className="skc-lecture-num">{done ? "✓" : String(i + 1).padStart(2, "0")}</span>
                            <span className="skc-lecture-body">
                                <span className="skc-lecture-name">{item?.name?.replace(/^\d+\.\s*/, "")}</span>
                                <span className="skc-lecture-meta">
                                    {item?.time && <span>⏱ {item.time}</span>}
                                    {item?.link && <span>▶ Video</span>}
                                    <span>📄 Notes</span>
                                </span>
                            </span>
                            <span className={`skc-lecture-cta ${done ? "outline" : ""}`}>{done ? "Revise" : i === nextIdx ? "Start" : "Open"}</span>
                        </button>
                    )
                })}
            </div>
            <LectureDetailModal isOpen={isOpen} onOpenChange={onOpenChange} />
        </div>
    )
}
