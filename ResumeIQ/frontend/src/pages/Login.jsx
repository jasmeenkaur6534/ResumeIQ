import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { LogoMark } from "../components/Logo.jsx";

const PERKS = [
  "Save every check and see your score improve",
  "Keep your history on any device",
  "Free, with no card needed",
];

export default function Login() {
  const { user, login, signup } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [params, setParams] = useSearchParams();

  const mode = params.get("mode") === "signup" ? "signup" : "login";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/checker" replace />;

  function switchMode(next) {
    setError("");
    setParams(next === "signup" ? { mode: "signup" } : {});
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (mode === "signup" && name.trim().length < 2) return setError("Enter your name.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return setError("Enter a valid email address.");
    if (password.length < 8) return setError("Password must be at least 8 characters.");

    setBusy(true);
    try {
      if (mode === "signup") await signup(name.trim(), email.trim(), password);
      else await login(email.trim(), password);
      navigate(location.state?.from || "/checker", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  const isSignup = mode === "signup";

  return (
    <div className="auth-split">
        <aside className="auth-side">
          <LogoMark size={56} />
          <h1>{isSignup ? "Create your free account" : "Welcome back"}</h1>
          <p className="lead">
            {isSignup
              ? "Save your resume checks and track how your score improves."
              : "Log in to see your saved checks and keep improving your resume."}
          </p>
          <ul className="ticks">
            {PERKS.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </aside>

        <div className="auth-main">
        <div className="panel auth-card">
          <div className="tabs" role="tablist" aria-label="Account">
            <button role="tab" aria-selected={!isSignup} className={!isSignup ? "active" : ""} onClick={() => switchMode("login")}>
              Log in
            </button>
            <button role="tab" aria-selected={isSignup} className={isSignup ? "active" : ""} onClick={() => switchMode("signup")}>
              Sign up
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            {isSignup && (
              <label>
                <span>Full name</span>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
              </label>
            )}

            <label>
              <span>Email</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
            </label>

            <label>
              <span>Password</span>
              <div className="pw-row">
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete={isSignup ? "new-password" : "current-password"}
                />
                <button type="button" className="link-btn" onClick={() => setShowPw((v) => !v)}>
                  {showPw ? "Hide" : "Show"}
                </button>
              </div>
              {isSignup && <small className="hint">At least 8 characters.</small>}
            </label>

            {error && <p className="field-error" role="alert">{error}</p>}

            <button className="btn block" type="submit" disabled={busy}>
              {busy ? "Please wait..." : isSignup ? "Create account" : "Log in"}
            </button>
          </form>

          <p className="auth-switch">
            {isSignup ? "Already have an account?" : "New to ResumeIQ?"}{" "}
            <button type="button" className="link-btn" onClick={() => switchMode(isSignup ? "login" : "signup")}>
              {isSignup ? "Log in" : "Create an account"}
            </button>
          </p>
          <p className="hint">
            You can also use the <Link to="/checker">Resume Checker</Link> without an account.
          </p>
        </div>
        </div>
    </div>
  );
}
