import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { LogIn } from "lucide-react";
import { apiRequest } from "../api";
import { useAuth } from "../context/AuthContext";
import { AuthScreen } from "./Register";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(""); const [loading, setLoading] = useState(false);
  const { token, login } = useAuth(); const navigate = useNavigate();
  if (token) return <Navigate to="/" replace />;
  function update(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  async function submit(e) {
    e.preventDefault(); setError(""); setLoading(true);
    try { const data = await apiRequest("/auth/login", { method: "POST", body: form }); login(data); navigate("/"); }
    catch (err) { setError(err.message); } finally { setLoading(false); }
  }
  return <AuthScreen title="Welcome back" subtitle="Sign in to view your medicine schedule." icon={<LogIn size={22}/>}>
    <form onSubmit={submit} className="auth-form">
      {error && <div className="alert error">{error}</div>}
      <label>Email address<input type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" required /></label>
      <label>Password<input type="password" name="password" value={form.password} onChange={update} placeholder="Your password" required /></label>
      <button className="primary-btn full-btn" disabled={loading}>{loading ? "Signing in..." : "Sign in"}</button>
    </form>
    <p className="auth-switch">New to MediTrack? <Link to="/register">Create an account</Link></p>
  </AuthScreen>;
}
