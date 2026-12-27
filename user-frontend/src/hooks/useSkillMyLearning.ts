import type { ErrResp } from "@/config/axios-instance";
import { checkAuthUserHelper } from "@/helper/auth.helper";
import { getPurchasedCourses } from "@/services/my-learning.service";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function useSkillMyLearning() {
    const [skillPurchasedCourseList, setSkillPurchasedCourseList] = useState<SkillPurchasedCoursesI[]>([]);
    const [loading, setLoading] = useState(true);

    async function handleGetPurchasedCourses() {
        try {
            const resp = await getPurchasedCourses();
            setSkillPurchasedCourseList(resp?.data?.data || []);
        } catch (error) {
            const err = error as ErrResp;
            // the API answers 404 when the user has no bundle yet: that is an empty list, not an error
            if (err?.response?.status === 404) {
                setSkillPurchasedCourseList([]);
            } else {
                toast.error(err?.response?.data?.message);
                checkAuthUserHelper(err);
            }
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        handleGetPurchasedCourses()
    }, [])


    return {
        skillPurchasedCourseList,
        loading,
        reload: handleGetPurchasedCourses
    }
}

export interface SkillPurchasedCoursesI {
    _id: string;
    SkillcourseImages: string;
    SkillName: string;
    status?: number;
    lecturesTotal?: number;
    lecturesDone?: number;
    assessmentPercentage?: number | null;
    bundle: {
        bundleId: string;
        bundleName: string;
    }
}