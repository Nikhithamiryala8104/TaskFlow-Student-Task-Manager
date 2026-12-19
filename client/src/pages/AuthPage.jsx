import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const navigate = useNavigate();
  const { login, register, loading } = useAuth();
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const update = (event) =>
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    if (isRegister && values.name.trim().length < 2) {
      setError("Name must be at least 2 characters.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      setError("Enter a valid email address.");
      return;
    }
    if (values.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    try {
      if (isRegister) await register(values);
      else await login({ email: values.email, password: values.password });
      navigate("/dashboard");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to authenticate.");
    }
  };

  return (
    <main className="auth-shell">
      <section className="auth-intro">
        <Link className="brand auth-brand" to="/">
          <span className="brand-mark">T</span><span>TaskFlow</span>
        </Link>
        <h1>{isRegister ? "Build better study habits." : "Welcome back."}</h1>
        <p>Organize assignments, deadlines, and personal study goals in one focused workspace.</p>
      </section>
      <section className="auth-card-wrap">
        <form className="auth-card" onSubmit={submit}>
          <h2>{isRegister ? "Create your account" : "Sign in"}</h2>
          {error && <div className="inline-alert error-state">{error}</div>}
          {isRegister && (
            <label>Name<input name="name" value={values.name} onChange={update} autoComplete="name" /></label>
          )}
          <label>Email<input name="email" type="email" value={values.email} onChange={update} autoComplete="email" /></label>
          <label>Password<input name="password" type="password" value={values.password} onChange={update} autoComplete={isRegister ? "new-password" : "current-password"} /></label>
          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? "Please wait..." : isRegister ? "Create account" : "Sign in"}
          </button>
          <p className="auth-switch">
            {isRegister ? "Already have an account?" : "New to TaskFlow?"}{" "}
            <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Sign in" : "Create account"}</Link>
          </p>
        </form>
      </section>
    </main>
  );
}
