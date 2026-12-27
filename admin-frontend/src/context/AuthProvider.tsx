import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { checkAuthUser } from "@/services/admin.service";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [isAuthenticated, setAuthenticated] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        verify()
    }, [])

    async function verify() {
        try {
            const resp = await checkAuthUser();
            setAuthenticated(resp.data?.status === "yes");
        } catch {
            // 401 / network / server error: treat as logged out instead of spinning forever
            setAuthenticated(false);
        } finally {
            setLoading(false);
        }
    }
    return (
        <AuthContext.Provider value={{ isAuthenticated, setAuthenticated, loading }}>
            {children}
        </AuthContext.Provider>
    )
}