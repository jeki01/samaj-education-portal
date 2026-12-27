import type { ErrResp } from "@/config/axios-instance";
import { checkAuthUserHelper } from "@/helper/global.helper";
import { getAllUsers, getUserById } from "@/services/user.service";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";

export interface UserItem {
    _id: string;
    firstName?: string;
    middleName?: string;
    lastName?: string;
    email?: string;
    mobileNo?: string;
    studentType?: string;
    examType?: string;
    isMobileVerified: boolean;
    isEmailVerified: boolean;
    country?: string;
    state?: string;
    city?: string;
    pincode?: string;
    earning?: number;
    showWelcomeMessage?: boolean;
    category?: { name?: string } | string;
    createdAt?: string;
    gender?: string;
    dateOfBirth?: string;
    fatherName?: string;
    whatsappNo?: string;
    village?: string;
    currentClass?: string;
    board?: string;
    medium?: string;
    stream?: string;
    schoolName?: string;
    subjects?: string[];
    careerGoal?: string;
}

export interface Pagination {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

export type ModeFilter = "" | "exam" | "skills";
const PAGE_LIMIT = 15;

export default function useUsers() {
    const [users, setUsers] = useState<UserItem[]>([]);
    const [pagination, setPagination] = useState<Pagination>({ total: 0, page: 1, limit: PAGE_LIMIT, totalPages: 1 });
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [mode, setMode] = useState<ModeFilter>("");
    const [selectedUser, setSelectedUser] = useState<UserItem | null>(null);
    const [detailLoading, setDetailLoading] = useState(false);
    const searchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const reqId = useRef(0);

    async function fetchUsers(page: number, q: string, m: ModeFilter = mode) {
        const id = ++reqId.current;
        setLoading(true);
        try {
            const resp = await getAllUsers(page, PAGE_LIMIT, q, m);
            if (id !== reqId.current) return; // a newer search already started
            setUsers(resp.data?.data || []);
            setPagination(resp.data?.pagination || { total: 0, page: 1, limit: PAGE_LIMIT, totalPages: 1 });
        } catch (error) {
            const err = error as ErrResp;
            toast.error(err?.response?.data?.message || "Failed to load users");
            checkAuthUserHelper(err);
        } finally {
            if (id === reqId.current) setLoading(false);
        }
    }

    async function fetchUserDetail(id: string) {
        setSelectedUser(null);
        setDetailLoading(true);
        try {
            const resp = await getUserById(id);
            setSelectedUser(resp.data.data);
        } catch (error) {
            const err = error as ErrResp;
            toast.error(err?.response?.data?.message || "Failed to load user details");
            checkAuthUserHelper(err);
        } finally {
            setDetailLoading(false);
        }
    }

    function handleSearchChange(value: string) {
        setSearch(value);
        if (searchTimer.current) clearTimeout(searchTimer.current);
        searchTimer.current = setTimeout(() => fetchUsers(1, value), 400);
    }

    function changeMode(m: ModeFilter) {
        setMode(m);
        fetchUsers(1, search, m);
    }

    function goToPage(page: number) {
        fetchUsers(page, search);
    }

    /** All users that match the current search/filter (for export). */
    async function fetchAllForExport() {
        const all: UserItem[] = [];
        for (let page = 1; page <= 50; page++) {
            const resp = await getAllUsers(page, 500, search, mode);
            const rows: UserItem[] = resp.data?.data || [];
            all.push(...rows);
            if (rows.length < 500) break;
        }
        return all;
    }

    useEffect(() => {
        fetchUsers(1, "", "");
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return {
        users, pagination, loading, search, mode, handleSearchChange, changeMode, goToPage,
        selectedUser, fetchUserDetail, detailLoading, fetchAllForExport,
    };
}
