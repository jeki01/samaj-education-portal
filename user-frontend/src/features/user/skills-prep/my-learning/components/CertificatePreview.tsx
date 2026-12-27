import { useEffect, useRef, useState } from "react";
import CertificateLayout from "./CertificateLayout";

interface Props {
    name: string;
    date: string;
    course: string;
}

/** Fits the fixed 1152x556 certificate into whatever width its parent has. */
export default function CertificatePreview({ name, date, course }: Props) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [scale, setScale] = useState(0);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;
        const update = () => setScale(el.offsetWidth / 1152);
        update();
        const ro = new ResizeObserver(update);
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    return (
        <div
            ref={containerRef}
            className="w-full max-w-[1152px] mx-auto"
            style={{ aspectRatio: "1152 / 556", overflow: "hidden", minHeight: 0, position: "relative" }}
        >
            <div style={{ position: "absolute", top: 0, left: 0, transform: `scale(${scale})`, transformOrigin: "top left", width: 1152, height: 556, visibility: scale ? "visible" : "hidden" }}>
                <CertificateLayout name={name} date={date} course={course} />
            </div>
        </div>
    );
}
