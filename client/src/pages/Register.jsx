import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Activity, UserPlus } from "lucide-react";
import { apiRequest } from "../api";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState(""); const [loading, setLoading] = useState(false);
  const { token, login } = useAuth(); const navigate = useNavigate();
  if (token) return <Navigate to="/" replace />;
  function update(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  async function submit(e) {
    e.preventDefault(); setError("");
    if (form.password.length < 8) return setError("Password must be at least 8 characters.");
    setLoading(true);
    try { const data = await apiRequest("/auth/register", { method: "POST", body: form }); login(data); navigate("/"); }
    catch (err) { setError(err.message); } finally { setLoading(false); }
  }
  return <AuthScreen title="Create your account" subtitle="Start organizing your medicine schedule." icon={<UserPlus size={22}/>} >
    <form onSubmit={submit} className="auth-form">
      {error && <div className="alert error">{error}</div>}
      <label>Full name<input name="name" value={form.name} onChange={update} placeholder="Your name" minLength="2" required /></label>
      <label>Email address<input type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" required /></label>
      <label>Password<input type="password" name="password" value={form.password} onChange={update} placeholder="At least 8 characters" minLength="8" required /></label>
      <button className="primary-btn full-btn" disabled={loading}>{loading ? "Creating account..." : "Create account"}</button>
    </form>
    <p className="auth-switch">Already registered? <Link to="/login">Sign in</Link></p>
  </AuthScreen>;
}

export function AuthScreen({ children, title, subtitle, icon }) {
  return <div className="auth-page"><div className="auth-brand"><span className="brand-icon"><Activity size={22}/></span> MediTrack</div><div className="auth-card"><div className="auth-icon">{icon}</div><h1>{title}</h1><p className="auth-subtitle">{subtitle}</p>{children}</div><p className="auth-foot">A simple reminder companion for your daily routine.</p></div>;
}
