import axiosInstance from "@/config/axios-instance";
import { ENDPOINTS } from "@/constants/endpoints";

export const getAllUsers = (page: number, limit: number, search: string, examType = "") => {
    const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
        ...(search ? { search } : {}),
        ...(examType ? { examType } : {}),
    });
    return axiosInstance.get(`${ENDPOINTS.getAllUsers}?${params.toString()}`);
};

export const getUserById = (id: string) => {
    return axiosInstance.get(ENDPOINTS.getUserById(id));
};

export const getAdminStats = () => {
    return axiosInstance.get("/admin/stats");
}
