import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useRef, useState } from "react";
import CertificatePreview from "./CertificatePreview";
import CertificatePrint from "./CertificatePrint";

interface Props {
    name: string;
    course: string;
    date: string;
}

export default function CertificateMain({ name, course, date }: Props) {
    const printRef = useRef<HTMLDivElement>(null);
    const [busy, setBusy] = useState(false);

    const handleDownload = async () => {
        if (!printRef.current || busy) return;
        setBusy(true);
        try {
            await document.fonts.ready;
            const canvas = await html2canvas(printRef.current, { scale: 3, useCORS: true, backgroundColor: "#ffffff" });
            const pdf = new jsPDF({ orientation: "landscape", unit: "px", format: [1152, 556] });
            pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0, 1152, 556);
            const slug = course.replace(/\(.*?\)/g, "").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase() || "course";
            pdf.save(`certificate-${slug}.pdf`);
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="sx-cert-view">
            <div className="sx-cert-frame">
                <CertificatePreview name={name} date={date} course={course} />
            </div>
            <CertificatePrint ref={printRef} name={name} date={date} course={course} />
            <button type="button" onClick={handleDownload} disabled={busy} className="tp-btn tp-btn-primary sx-cert-download">
                {busy ? "Preparing PDF…" : "⬇ Download certificate (PDF)"}
            </button>
        </div>
    );
}
