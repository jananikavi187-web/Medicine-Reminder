import { useEffect, useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import { apiRequest } from "../api";
import { useAuth } from "../context/AuthContext";
import MedicineForm from "../components/MedicineForm";

export default function EditMedicine() {
  const { id } = useParams(); const { token } = useAuth();
  const [medicine, setMedicine] = useState(null); const [error, setError] = useState("");
  useEffect(() => {
    apiRequest(`/medicines/${id}`, { token }).then(data => setMedicine(data.medicine)).catch(err => setError(err.message));
  }, [id, token]);
  if (error) return <div className="alert error">{error}</div>;
  if (!medicine) return <div className="loading-state">Loading medicine...</div>;
  return <MedicineForm initial={medicine} editing />;
}
