import axiosInstance from "@/config/axios-instance"

export const handleGetProfileDetails = () => {
    return axiosInstance.get("/v1/userProfile")
}

export const handleChangePass = (data: ChangePassData) => {
    return axiosInstance.put("/v1/changePassword", data)
}

export interface ChangePassData {
    "password": string,
    "confirmPassword": string
}

export const handleUpdateStudentDetails = (data: StudentDetailsData) => {
    return axiosInstance.put("/v1/updateStudentDetails", data)
}

export interface StudentDetailsData {
    gender?: string,
    dateOfBirth?: string,
    fatherName?: string,
    whatsappNo?: string,
    village?: string,
    currentClass?: string,
    board?: string,
    medium?: string,
    stream?: string,
    schoolName?: string,
    subjects?: string[],
    careerGoal?: string,
}
