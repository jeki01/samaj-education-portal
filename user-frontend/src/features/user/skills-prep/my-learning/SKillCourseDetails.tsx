import PdfViewer from "@/ui/PdfViewer";
import { Tab, Tabs } from "@heroui/react";
import { useContext } from "react";
import { Link } from "react-router";
import AssessmentTab from "./AssessmentTab";
import CertificateTab from "./CertificateTab";
import LectureTabSection from "./LectureTabSection";
import { SkillLearnContext } from "./context/SkillLearnContext";
import "./skill-course.css";

export default function SKillCourseDetails() {
    const { handleChangeCourseTab, courseTab, courseDetails, handleMarkAsRead, assessmentScore } = useContext(SkillLearnContext);
    const lectures = courseDetails?.lectures || [];
    const done = lectures.filter(l => l?.isReadLecture).length;
    const steps = [courseDetails?.isReadEbook, ...lectures.map(l => l?.isReadLecture), assessmentScore?.percentage != null];
    const progress = steps.length ? Math.round((steps.filter(Boolean).length / steps.length) * 100) : 0;

    return (
        <div className="skc-page">
            <div className="mlc-breadcrumb">
                <Link to="/my-learning" className="shrink-0 whitespace-nowrap hover:text-[#7c3aed]">My Courses</Link>
                <span className="mx-1.5 text-gray-300">/</span>
                <span className="truncate text-gray-700">{courseDetails?.SkillName}</span>
            </div>

            <section className="skc-hero">
                {courseDetails?.SkillcourseImages && <img src={courseDetails.SkillcourseImages} alt="" className="skc-hero-img" />}
                <div className="skc-hero-body">
                    {courseDetails?.bundle?.bundleName && <span className="mlc-chip">{courseDetails.bundle.bundleName}</span>}
                    <h1 className="skc-title">{courseDetails?.SkillName || "\u00a0"}</h1>
                    <div className="skc-stats">
                        <div><b>{lectures.length}</b><span>Lectures</span></div>
                        <div><b>{done}</b><span>Completed</span></div>
                        <div><b>{courseDetails?.assessment?.length || 0}</b><span>Questions</span></div>
                    </div>
                    <div className="skc-progress">
                        <div className="flex justify-between text-xs font-semibold text-gray-600"><span>Your progress</span><span className="text-[#7c3aed]">{progress}%</span></div>
                        <div className="tp-q-progress"><div style={{ width: `${progress}%` }} /></div>
                    </div>
                </div>
            </section>

            <Tabs
                aria-label="course sections"
                variant="solid"
                selectedKey={courseTab}
                onSelectionChange={(k) => handleChangeCourseTab(String(k))}
                classNames={{ base: "w-full", tabList: "skc-tabs", tab: "skc-tab", cursor: "skc-tab-cursor", tabContent: "skc-tab-content", panel: "px-0 pt-4" }}
            >
                <Tab key="e-book" title="📘 E-Book">
                    <div className="skc-panel">
                        {courseDetails?.ebook
                            ? <PdfViewer fileUrl={courseDetails?.ebook} markAsRead={handleMarkAsRead} isRead={courseDetails?.isReadEbook} />
                            : <div className="cr-empty">E-Book will be available soon.</div>}
                    </div>
                </Tab>
                <Tab key="lecture" title={`🎬 Lectures (${lectures.length})`}><LectureTabSection /></Tab>
                <Tab key="assessment" title="📝 Assessment"><AssessmentTab /></Tab>
                <Tab key="certificate" title="🏅 Certificate"><div className="skc-panel"><CertificateTab /></div></Tab>
            </Tabs>
        </div>
    )
}
