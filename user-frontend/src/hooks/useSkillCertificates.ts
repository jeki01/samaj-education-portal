import type { ErrResp } from "@/config/axios-instance";
import { checkAuthUserHelper } from "@/helper/auth.helper";
import { getSkillCertificates } from "@/services/my-learning.service";
import { useEffect, useState } from "react";

export interface SkillCertificateI {
    courseId: string;
    courseName: string;
    /** date of the first completed assessment, YYYY-MM-DD */
    date: string;
}

interface CertificateResp {
    fullName?: string;
    courses?: { courseId: { _id: string; SkillName: string } | null; createdAt: string }[];
}

/** "2026-12-27" -> "27 December, 2026" */
export function formatCertificateDate(iso?: string) {
    const d = iso ? new Date(iso) : new Date();
    if (Number.isNaN(d.getTime())) return "";
    const day = d.getDate();
    const month = d.toLocaleString("en-IN", { month: "long" });
    return `${day} ${month}, ${d.getFullYear()}`;
}

export default function useSkillCertificates() {
    const [fullName, setFullName] = useState("");
    const [certificates, setCertificates] = useState<SkillCertificateI[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let alive = true;
        (async () => {
            try {
                const resp = await getSkillCertificates();
                const data: CertificateResp = resp?.data?.data || {};
                // results come newest first: keep the earliest attempt per course
                const byCourse = new Map<string, SkillCertificateI>();
                for (const r of data.courses || []) {
                    if (!r?.courseId?._id) continue;
                    byCourse.set(r.courseId._id, { courseId: r.courseId._id, courseName: r.courseId.SkillName, date: r.createdAt });
                }
                if (!alive) return;
                setFullName((data.fullName || "").replace(/\s+/g, " ").trim());
                setCertificates(Array.from(byCourse.values()).reverse());
            } catch (error) {
                checkAuthUserHelper(error as ErrResp);
            } finally {
                if (alive) setLoading(false);
            }
        })();
        return () => { alive = false; };
    }, []);

    return { fullName, certificates, loading };
}
