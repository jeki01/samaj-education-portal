import { Accordion, AccordionItem } from "@heroui/react";

const FAQS = [
    { q: "Are the courses in Hindi?", a: "Yes. The lecture notes and the e-book are in Hindi, and every lecture has a Hindi video." },
    { q: "How do I start a course?", a: "Tap “Enroll free” (or “Buy now”) on the bundle. Its courses then appear under Courses → My Courses, where you can start learning." },
    { q: "How long can I access the course?", a: "Once you enroll you keep lifetime access, so you can learn at your own pace and revise any time." },
    { q: "How do I get the certificate?", a: "Complete the final assessment of a course. The certificate unlocks in the course’s Certificate tab and on the Certificates page, where you can download it as a PDF." },
    { q: "Can I retake the assessment?", a: "Yes. You can retake the assessment from the Assessment tab of the course." },
    { q: "Is this a government (ITI/NCVT) certificate?", a: "No. It is a certificate of completion from Panchal Pragati that shows you finished the course. It is not a government trade certificate." },
    { q: "What do I need to learn?", a: "A phone with internet is enough for the lectures. For hands-on practice, use real tools at a workshop or training centre under the guidance of a trained person, and always follow the safety steps taught in the course." },
];

export default function FAQSection() {
    return (
        <section className="pd-card">
            <h2 className="pd-h2">Frequently asked questions</h2>
            <Accordion showDivider={false} className="px-0">
                {FAQS.map((f, i) => (
                    <AccordionItem key={`faq-${i + 1}`} aria-label={f.q} title={f.q}
                        classNames={{ base: "mb-2", trigger: "bg-[#faf7ff] border border-[#f1eaff] py-3 px-4 rounded-xl", title: "text-[14px] font-semibold text-[#1f1147]", content: "text-[13.5px] text-gray-600 px-4 pt-2 pb-3 leading-relaxed" }}>
                        {f.a}
                    </AccordionItem>
                ))}
            </Accordion>
        </section>
    );
}
