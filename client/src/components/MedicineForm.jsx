import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../api";
import { useAuth } from "../context/AuthContext";
import { Save, ArrowLeft } from "lucide-react";

const today = () => {
  const d = new Date();
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};

export default function MedicineForm({ initial, editing = false }) {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    medicineName: initial?.medicineName || "", dosage: initial?.dosage || "",
    date: initial?.date || today(), time: initial?.time || "09:00",
    notes: initial?.notes || ""
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  function update(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  async function submit(e) {
    e.preventDefault(); setError("");
    if (!form.medicineName.trim() || !form.dosage.trim() || !form.date || !form.time) {
      setError("Please complete all required fields."); return;
    }
    setSaving(true);
    try {
      await apiRequest(editing ? `/medicines/${initial._id}` : "/medicines", {
        method: editing ? "PUT" : "POST", body: form, token
      });
      navigate("/");
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  }

  return (
    <div className="form-page">
      <button className="back-link" onClick={() => navigate(-1)}><ArrowLeft size={16}/> Back to dashboard</button>
      <div className="section-heading"><div><span className="eyebrow">MEDICINE SCHEDULE</span><h1>{editing ? "Edit medicine" : "Add a medicine"}</h1><p>Enter the details for your reminder.</p></div></div>
      <form className="medicine-form card" onSubmit={submit}>
        {error && <div className="alert error">{error}</div>}
        <label>Medicine name <span>*</span><input name="medicineName" value={form.medicineName} onChange={update} placeholder="e.g. Vitamin tablet" maxLength="100" required /></label>
        <label>Dosage <span>*</span><input name="dosage" value={form.dosage} onChange={update} placeholder="e.g. 1 tablet or 5 ml" maxLength="80" required /></label>
        <div className="form-grid">
          <label>Date <span>*</span><input type="date" name="date" value={form.date} onChange={update} required /></label>
          <label>Time <span>*</span><input type="time" name="time" value={form.time} onChange={update} required /></label>
        </div>
        <label>Notes <small>(optional)</small><textarea name="notes" value={form.notes} onChange={update} rows="3" placeholder="e.g. After food" maxLength="500"/></label>
        <div className="form-actions"><button className="primary-btn" disabled={saving}><Save size={17}/>{saving ? "Saving..." : editing ? "Save changes" : "Add reminder"}</button></div>
      </form>
    </div>
  );
}
