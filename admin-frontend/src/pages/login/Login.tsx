import AuthShell, { AuthStatus } from "@/ui/admin/AuthShell";
import { useState } from "react";
import useLogin from "./hook/useLogin";

export default function Login() {
  const { login, apiStatus, isLoading } = useLogin();
  const [show, setShow] = useState(false);
  const err = (k: "email" | "password") => (login.touched[k] || login.submitCount > 0) && login.errors[k];

  return (
    <AuthShell title="Welcome back 👋" sub="Sign in to the admin panel. We will email you a one-time code.">
      <form onSubmit={login.handleSubmit} noValidate>
        <div className="au-field">
          <label htmlFor="email" className="au-label">Email address</label>
          <input id="email" name="email" type="email" autoComplete="username" placeholder="admin@example.com"
            className={`au-input ${err("email") ? "err" : ""}`} value={login.values.email} onChange={login.handleChange} onBlur={login.handleBlur} />
          {err("email") && <p className="au-error">{login.errors.email}</p>}
        </div>
        <div className="au-field">
          <label htmlFor="password" className="au-label">Password</label>
          <div className="au-input-wrap">
            <input id="password" name="password" type={show ? "text" : "password"} autoComplete="current-password" placeholder="Enter password"
              className={`au-input ${err("password") ? "err" : ""}`} style={{ paddingRight: 64 }} value={login.values.password} onChange={login.handleChange} onBlur={login.handleBlur} />
            <button type="button" className="au-eye" onClick={() => setShow(s => !s)}>{show ? "Hide" : "Show"}</button>
          </div>
          {err("password") && <p className="au-error">{login.errors.password}</p>}
        </div>
        <button type="submit" className="au-submit" disabled={isLoading}>{isLoading ? "Signing in…" : "Continue"}</button>
        <AuthStatus status={apiStatus} />
      </form>
    </AuthShell>
  );
}
