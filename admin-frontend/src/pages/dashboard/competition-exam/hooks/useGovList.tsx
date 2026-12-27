import type { ErrResp } from "@/config/axios-instance";
import { checkAuthUserHelper } from "@/helper/global.helper";
import { handleDeleteCompetitionCourse, handleFilterGovList, handleGetCompetitionCourse, handleToggleExamStatus } from "@/services/gov-exam.service";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import type { TestSeriesI } from "../../competition-exam/gov-exam.types";

export interface GOVLISTINITVALI {
    category: string,
    subcategory: string,
    subsubcategory: string,
    categoryType: string
}

export default function useGovList() {
    const [GovListData, setGovListData] = useState<ListDetails[]>([]);
    const [deleteId, setdeleteId] = useState("");
    const [loading, setLoading] = useState(true);


    const createCourseForm = useFormik<GOVLISTINITVALI>({
        initialValues: {
            category: "",
            subcategory: "",
            subsubcategory: "",
            categoryType: ""
        },
        onSubmit: handleCreateCourse
    })

    async function handleCreateCourse(val: GOVLISTINITVALI) {
        try {
            const resp = await handleFilterGovList(val);
            setGovListData(resp?.data?.data)
        } catch (error) {
            console.log(error);
            const err = error as ErrResp;
            toast.error(err?.response?.data?.message);
            checkAuthUserHelper(err)
        } finally {
            setLoading(false);
        }
    }

    // get list
    async function getGovList() {
        try {
            const resp = await handleGetCompetitionCourse();
            setGovListData(resp?.data?.data)
        } catch (error) {
            console.log(error);
            const err = error as ErrResp;
            toast.error(err?.response?.data?.message);
            checkAuthUserHelper(err)
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getGovList()
    }, [])


    // delet
    async function deleteGovItem() {
        try {
            await handleDeleteCompetitionCourse(deleteId);
            getGovList();
            setdeleteId("")
        } catch (error) {
            console.log(error);
            const err = error as ErrResp;
            toast.error(err?.response?.data?.message);
            checkAuthUserHelper(err)
        }
    }

    async function toggleStatus(id: string) {
        try {
            await handleToggleExamStatus(id);
            getGovList();
        } catch (error) {
            const err = error as ErrResp;
            toast.error(err?.response?.data?.message);
        }
    }

    return {
        GovListData,
        loading,
        deleteGovItem,
        setdeleteId,
        createCourseForm,
        getGovList,
        toggleStatus
    }
}


interface ListDetails {
    "_id": string,
    "category": string,
    "subcategory": string,
    "subsubcategory": string,
    "courseImages": string,
    "ebook": string,
    "courseName": string,
    "courseDescription": string,
    "courseValidity": number,
    "coursePrice": number,
    "studyNotes": [],
    "videoLectures": [],
    "testSeries": TestSeriesI[],
    "status": string,
    "createdBy": string,
    "createdAt": string,
    "updatedAt": string,
    "__v": number,
    "topicQuizzes": [],
    examName: string,
    examPrice: string,
    "marksPerQuestion": string,
    "negativeMarkings": string,
    "scheduleDate": string,
    "scheduleTime": string,
    "scheduleEndDate": string,
    "scheduleEndTime": string,
    "totalExamTime": string,
}
// import type { ErrResp } from "@/config/axios-instance";
// import { checkAuthUserHelper } from "@/helper/global.helper";
// import { handleDeleteGovCourse, handleFilterGovList, handleGetGovCourse } from "@/services/gov-exam.service";
// import { useFormik } from "formik";
// import { useEffect, useState } from "react";
// import { toast } from "react-toastify";

// export interface GOVLISTINITVALI {
//     category: string,
//     subcategory: string,
//     subsubcategory: string,
//     categoryType: string
// }

// export default function useGovList() {
//     const [GovListData, setGovListData] = useState<ListDetails[]>([]);
//     const [deleteId, setdeleteId] = useState("");


//     const createCourseForm = useFormik<GOVLISTINITVALI>({
//         initialValues: {
//             category: "",
//             subcategory: "",
//             subsubcategory: "",
//             categoryType: ""
//         },
//         onSubmit: handleCreateCourse
//     })

//     async function handleCreateCourse(val: GOVLISTINITVALI) {
//         try {
//             const resp = await handleFilterGovList(val);
//             setGovListData(resp?.data?.data)
//         } catch (error) {
//             console.log(error);
//             const err = error as ErrResp;
//             toast.error(err?.response?.data?.message);
//             checkAuthUserHelper(err)
//         }
//     }

//     // get list
//     async function getGovList() {
//         try {
//             const resp = await handleGetGovCourse();
//             setGovListData(resp?.data?.data)
//         } catch (error) {
//             console.log(error);
//             const err = error as ErrResp;
//             toast.error(err?.response?.data?.message);
//             checkAuthUserHelper(err)
//         }
//     }

//     useEffect(() => {
//         getGovList()
//     }, [])


//     // delet
//     async function deleteGovItem() {
//         try {
//             await handleDeleteGovCourse(deleteId);
//             getGovList();
//             setdeleteId("")
//         } catch (error) {
//             console.log(error);
//             const err = error as ErrResp;
//             toast.error(err?.response?.data?.message);
//             checkAuthUserHelper(err)
//         }
//     }

//     return {
//         GovListData,
//         deleteGovItem,
//         setdeleteId,
//         createCourseForm,
//         getGovList
//     }
// }


// interface ListDetails {
//     "_id": string,
//     "category": string,
//     "subcategory": string,
//     "subsubcategory": string,
//     "courseImages": string,
//     "ebook": string,
//     "courseName": string,
//     "courseDescription": string,
//     "courseValidity": number,
//     "coursePrice": number,
//     "studyNotes": [],
//     "videoLectures": [],
//     "testSeries": [],
//     "status": string,
//     "createdBy": string,
//     "createdAt": string,
//     "updatedAt": string,
//     "__v": number,
//     "topicQuizzes": []
// }