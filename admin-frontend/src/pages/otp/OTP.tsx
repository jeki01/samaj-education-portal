import AuthShell, { AuthStatus } from "@/ui/admin/AuthShell";
import { Link, Navigate } from "react-router";
import useLogin from "../login/hook/useLogin";

export default function OTP() {
    const { otp, apiStatus, isLoading } = useLogin();
    const email = sessionStorage.getItem("uid-ba");
    if (!email) return <Navigate to="/" replace />;
    const err = (otp.touched.otp || otp.submitCount > 0) && otp.errors.otp;

    return (
        <AuthShell title="Enter the code" sub={`We sent a one-time code to ${email}.`}>
            <form onSubmit={otp.handleSubmit} noValidate>
                <div className="au-field">
                    <label htmlFor="otp" className="au-label">One-time code</label>
                    <input id="otp" name="otp" inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="••••" autoFocus
                        className={`au-input otp ${err ? "err" : ""}`} value={otp.values.otp}
                        onChange={(e) => otp.setFieldValue("otp", e.target.value.replace(/\D/g, "").slice(0, 6))} onBlur={otp.handleBlur} />
                    {err && <p className="au-error">{otp.errors.otp}</p>}
                </div>
                <button type="submit" className="au-submit" disabled={isLoading}>{isLoading ? "Verifying…" : "Verify & sign in"}</button>
                <AuthStatus status={apiStatus} />
                <p className="au-hint">Didn't get it? Check spam, or go back and sign in again.</p>
                <Link to="/" className="au-back">← Back to login</Link>
            </form>
        </AuthShell>
    );
}
