import CertificatePreview from "@/features/user/skills-prep/my-learning/components/CertificatePreview";

const STEPS = [
    { t: "Enroll", s: "Join the bundle — the courses appear in My Courses." },
    { t: "Learn", s: "Watch the Hindi video lectures, read the notes and the e-book." },
    { t: "Take the test", s: "Attempt the final assessment of the course." },
    { t: "Get certificate", s: "Download your certificate of completion as a PDF." },
];

export default function CertificateSection() {
    return (
        <section className="pd-card pd-cert">
            <div className="pd-cert-text">
                <h2 className="pd-h2">Earn a certificate of completion</h2>
                <ol className="pd-steps">
                    {STEPS.map((x, i) => (
                        <li key={x.t}><span>{i + 1}</span><div><b>{x.t}</b><p>{x.s}</p></div></li>
                    ))}
                </ol>
            </div>
            <div className="pd-cert-img" aria-label="Sample certificate">
                <CertificatePreview name="Your Name" course="Welding" date="—" />
            </div>
        </section>
    );
}
