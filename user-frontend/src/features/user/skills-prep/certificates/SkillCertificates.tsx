import useSkillCertificates, { formatCertificateDate, type SkillCertificateI } from "@/hooks/useSkillCertificates";
import useSkillMyLearning from "@/hooks/useSkillMyLearning";
import UseProfileDetails from "@/pages/dashboard/profile/hooks/useProfileDetails";
import { Modal, ModalBody, ModalContent, ModalHeader } from "@heroui/modal";
import { useState } from "react";
import { Link } from "react-router";
import ContinueRow from "../components/ContinueRow";
import CertificateMain from "../my-learning/components/CertificateMain";
import "../skills.css";

export default function SkillCertificates() {
    const { fullName, certificates, loading } = useSkillCertificates();
    const { skillPurchasedCourseList: courses, loading: coursesLoading } = useSkillMyLearning();
    const { ProfileDetailsData } = UseProfileDetails();
    const [open, setOpen] = useState<SkillCertificateI | null>(null);

    const name = fullName || [ProfileDetailsData?.firstName, ProfileDetailsData?.lastName].filter(Boolean).join(" ") || "Student";
    const earnedIds = new Set(certificates.map(c => c.courseId));
    const pending = courses.filter(c => !earnedIds.has(c._id));
    const busy = loading || coursesLoading;

    return (
        <div className="p-4">
            <div className="course-list-base sx-page">
                <div className="course-list-head">
                    <div>
                        <div className="course-list-title">My Certificates</div>
                        <div className="course-list-subtitle">
                            {busy ? "\u00a0" : `${certificates.length} certificate${certificates.length === 1 ? "" : "s"} earned`}
                        </div>
                    </div>
                </div>

                {busy && <div className="sx-certs">{[0, 1].map(i => <div key={i} className="sk sx-cert-card-skeleton" />)}</div>}

                {!busy && certificates.length === 0 && courses.length === 0 && (
                    <div className="ml-empty">
                        <div className="ml-empty-icon">🏅</div>
                        <div className="ml-empty-title">No certificates yet</div>
                        <div className="ml-empty-sub">Enroll in a skill bundle, finish the course and pass the assessment to earn a certificate.</div>
                        <Link to="/explore-bundle" className="ml-empty-btn">Explore bundles</Link>
                    </div>
                )}

                {!busy && certificates.length > 0 && (
                    <div className="sx-certs">
                        {certificates.map(c => (
                            <article key={c.courseId} className="sx-cert-card">
                                <div className="sx-cert-top">
                                    <span className="sx-cert-medal">🏅</span>
                                    <span className="sx-cert-kicker">Certificate of Completion</span>
                                </div>
                                <div className="sx-cert-body">
                                    <h3 className="sx-cert-name">{c.courseName}</h3>
                                    <div className="sx-cert-date">Completed on {formatCertificateDate(c.date)}</div>
                                    <div className="sx-cert-actions">
                                        <Link to={`/my-learning/${c.courseId}`} className="tp-btn tp-btn-ghost">Open course</Link>
                                        <button type="button" className="tp-btn tp-btn-primary" onClick={() => setOpen(c)}>View &amp; download</button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}

                {!busy && pending.length > 0 && (
                    <section className="sx-section">
                        <div className="sx-section-head">
                            <h2 className="sx-section-title">In progress</h2>
                        </div>
                        <p className="sx-hint">Complete the assessment of these courses to unlock their certificates.</p>
                        <div className="sx-rows">
                            {pending.map(c => <ContinueRow key={c._id} course={c} />)}
                        </div>
                    </section>
                )}
            </div>

            <Modal isOpen={Boolean(open)} onOpenChange={(v) => { if (!v) setOpen(null); }} size="5xl" placement="center" scrollBehavior="inside"
                classNames={{ base: "max-h-[92vh] m-2 sm:m-0", body: "px-3 sm:px-6 pb-5" }}>
                <ModalContent>
                    <ModalHeader className="flex flex-col gap-0.5 border-b border-[#efe7ff] pr-12">
                        <span className="text-[12px] font-semibold text-[#7c3aed]">Certificate of Completion</span>
                        <span className="text-[16px] font-bold leading-snug">{open?.courseName}</span>
                    </ModalHeader>
                    <ModalBody>
                        {open && <CertificateMain name={name} course={open.courseName} date={formatCertificateDate(open.date)} />}
                    </ModalBody>
                </ModalContent>
            </Modal>
        </div>
    );
}
