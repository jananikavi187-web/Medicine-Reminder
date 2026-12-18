import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Pill, Clock3, CheckCircle2, AlertCircle, CalendarDays, Pencil, Trash2, Check } from "lucide-react";
import { apiRequest } from "../api";
import { useAuth } from "../context/AuthContext";

function localDate(d = new Date()) {
  const adjusted = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return adjusted.toISOString().slice(0, 10);
}
function reminderState(item, now) {
  if (item.status === "Taken") return "Taken";
  const scheduled = new Date(`${item.date}T${item.time}:00`);
  const current = new Date(now);
  if (item.date < localDate(current) || (item.date === localDate(current) && scheduled < current && current - scheduled >= 60000)) return "Missed";
  if (item.date === localDate(current)) {
    const diff = scheduled - current;
    if (diff <= 0 && diff > -60000) return "Due Now";
    if (diff < -60000) return "Missed";
  }
  return "Upcoming";
}
function formatTime(time) {
  const [h, m] = time.split(":").map(Number);
  return new Date(2000, 0, 1, h, m).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

export default function Dashboard() {
  const { token, user } = useAuth();
  const [medicines, setMedicines] = useState([]); const [now, setNow] = useState(new Date());
  const [error, setError] = useState(""); const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState("");
  const today = localDate(now);

  const loadMedicines = useCallback(async () => {
    try { setError(""); const data = await apiRequest(`/medicines?date=${today}`, { token }); setMedicines(data.medicines); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }, [token, today]);

  useEffect(() => { loadMedicines(); }, [loadMedicines]);
  useEffect(() => { const timer = setInterval(() => setNow(new Date()), 15000); return () => clearInterval(timer); }, []);

  const items = useMemo(() => medicines.map(m => ({ ...m, reminder: reminderState(m, now) })).sort((a,b) => a.time.localeCompare(b.time)), [medicines, now]);
  const counts = { total: items.length, due: items.filter(x => x.reminder === "Due Now").length, upcoming: items.filter(x => x.reminder === "Upcoming").length, taken: items.filter(x => x.reminder === "Taken").length, missed: items.filter(x => x.reminder === "Missed").length };

  async function markTaken(id) {
    setBusyId(id);
    try { await apiRequest(`/medicines/${id}/taken`, { method: "PATCH", token }); await loadMedicines(); }
    catch (err) { setError(err.message); } finally { setBusyId(""); }
  }
  async function removeMedicine(id) {
    if (!window.confirm("Delete this medicine reminder?")) return;
    setBusyId(id);
    try { await apiRequest(`/medicines/${id}`, { method: "DELETE", token }); await loadMedicines(); }
    catch (err) { setError(err.message); } finally { setBusyId(""); }
  }

  return <div className="dashboard">
    <div className="welcome-row"><div><span className="eyebrow">YOUR DAILY OVERVIEW</span><h1>Good day, {user?.name?.split(" ")[0] || "there"} <span className="wave">✦</span></h1><p>Here’s your medicine schedule for today.</p></div><Link to="/medicines/new" className="primary-btn"><Plus size={18}/> Add medicine</Link></div>
    <div className="date-banner"><div className="date-icon"><CalendarDays size={19}/></div><div><strong>{now.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}</strong><small>Today's schedule</small></div><div className="live-time">{now.toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"})}</div></div>
    <div className="stats-grid">
      <Stat icon={<Pill/>} label="Scheduled" value={counts.total} tone="blue"/>
      <Stat icon={<AlertCircle/>} label="Due now" value={counts.due} tone="orange"/>
      <Stat icon={<Clock3/>} label="Upcoming" value={counts.upcoming} tone="purple"/>
      <Stat icon={<CheckCircle2/>} label="Taken" value={counts.taken} tone="green"/>
    </div>
    {error && <div className="alert error">{error}</div>}
    <div className="list-heading"><div><h2>Today's medicines</h2><p>Your reminders, arranged by time</p></div><span className="count-pill">{items.length} {items.length === 1 ? "item" : "items"}</span></div>
    {loading ? <div className="loading-state">Loading your schedule...</div> : items.length === 0 ? <div className="empty-state card"><div className="empty-icon"><Pill size={26}/></div><h3>No medicines scheduled today</h3><p>Add a medicine to see it in your daily schedule.</p><Link to="/medicines/new" className="primary-btn"><Plus size={17}/> Add first medicine</Link></div> :
      <div className="medicine-list">{items.map(item => <MedicineCard key={item._id} item={item} onTaken={markTaken} onDelete={removeMedicine} busy={busyId === item._id}/>)}</div>}
    <div className="disclaimer"><strong>Learning project only.</strong> This app is not a medical product. Always follow instructions from a qualified healthcare professional.</div>
  </div>;
}

function Stat({ icon, label, value, tone }) {
  return <div className="stat-card card"><div className={`stat-icon ${tone}`}>{icon}</div><div><strong>{value}</strong><span>{label}</span></div></div>;
}
function MedicineCard({ item, onTaken, onDelete, busy }) {
  const tone = item.reminder === "Due Now" ? "due" : item.reminder === "Missed" ? "missed" : item.reminder === "Taken" ? "taken" : "upcoming";
  return <article className={`medicine-card card ${tone === "due" ? "is-due" : ""}`}>
    <div className="medicine-time"><strong>{formatTime(item.time)}</strong><span>{item.date}</span></div>
    <div className="medicine-symbol"><Pill size={21}/></div>
    <div className="medicine-details"><h3>{item.medicineName}</h3><p>{item.dosage}{item.notes ? ` · ${item.notes}` : ""}</p></div>
    <span className={`status-badge ${tone}`}>{item.reminder === "Due Now" && <span className="pulse-dot"/>}{item.reminder}</span>
    <div className="medicine-actions">
      {item.status !== "Taken" && <button className="icon-action take-action" title="Mark as taken" onClick={() => onTaken(item._id)} disabled={busy}><Check size={17}/></button>}
      <Link className="icon-action" title="Edit medicine" to={`/medicines/${item._id}/edit`}><Pencil size={16}/></Link>
      <button className="icon-action delete-action" title="Delete medicine" onClick={() => onDelete(item._id)} disabled={busy}><Trash2 size={16}/></button>
    </div>
  </article>;
}
