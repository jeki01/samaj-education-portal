import VideoEmbed from "@/ui/VideoEmbed";
import { Modal, ModalBody, ModalContent, ModalHeader } from "@heroui/modal";
import parse from "html-react-parser";
import { useContext } from "react";
import { SkillLearnContext } from "./context/SkillLearnContext";

export default function LectureDetailModal({ isOpen, onOpenChange }: LectureDetailModalProp) {
    const { courseDetails, lectureDetails, handleMarkAsRead } = useContext(SkillLearnContext);
    const live = courseDetails?.lectures?.find(l => l?._id === lectureDetails?._id);
    const done = Boolean(live?.isReadLecture ?? lectureDetails?.isReadLecture);
    return (
        <Modal isOpen={isOpen} onOpenChange={onOpenChange} size="4xl" scrollBehavior="inside" placement="center"
            classNames={{ base: "max-h-[92vh] m-2 sm:m-0", body: "px-4 sm:px-6 pb-4" }}>
            <ModalContent>
                {(onClose) => (
                    <>
                        <ModalHeader className="flex flex-col gap-0.5 border-b border-[#efe7ff] pr-12">
                            <span className="text-xs font-semibold text-[#7c3aed] truncate">{courseDetails?.SkillName}</span>
                            <span className="text-[17px] font-extrabold text-[#1f1147] leading-snug">{lectureDetails?.name}</span>
                        </ModalHeader>
                        <ModalBody>
                            {lectureDetails?.link && (
                                <div className="skc-video"><VideoEmbed url={lectureDetails.link} /></div>
                            )}
                            <div className="skc-notes">
                                {lectureDetails?.about ? parse(lectureDetails.about) : <p>Notes will be added soon.</p>}
                            </div>
                            <div className="skc-modal-actions">
                                <button type="button" onClick={onClose} className="tp-btn tp-btn-ghost">Close</button>
                                <button type="button" disabled={done} onClick={() => handleMarkAsRead("lecture")} className="tp-btn tp-btn-primary">
                                    {done ? "✓ Completed" : "Mark as completed"}
                                </button>
                            </div>
                        </ModalBody>
                    </>
                )}
            </ModalContent>
        </Modal>
    )
}

interface LectureDetailModalProp {
    isOpen: boolean;
    onOpenChange: () => void;
}
