import { useEffect, useState } from "react";
import api from "../api/axios";

export default function History() {
  const [items, setItems] = useState([]);
  const [err, setErr] = useState("");

  const load = async () => {
    try {
      const { data } = await api.get("/summaries");
      setItems(data);
    } catch (e) {
      setErr(e?.response?.data?.error || "Failed to load");
    }
  };

  const del = async (id) => {
    await api.delete("/summaries/" + id);
    setItems(items.filter(x => x._id !== id));
  };

  useEffect(()=>{ load(); }, []);

  return (
    <div className="container mt-5">
      <h3 className="mb-4 fw-semibold">Your Summaries</h3>
      {err && <div className="alert alert-danger">{err}</div>}
      <div className="row g-3">
        {items.map((it) => (
          <div key={it._id} className="col-md-6 col-lg-4">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <div className="text-muted small">{new Date(it.createdAt).toLocaleString()}</div>
                <div className="text-primary fw-semibold mt-1">{it.sourceType.toUpperCase()}</div>
                <div className="small text-break mt-2"><span className="text-muted">Source: </span>{it.source}</div>
                <hr />
                <div>{it.summary}</div>
              </div>
              <div className="card-footer bg-transparent">
                <button onClick={()=>del(it._id)} className="btn btn-outline-danger w-100 btn-sm">Delete</button>
              </div>
            </div>
          </div>
        ))}
        {items.length===0 && <p className="text-center text-muted mt-4">No summaries yet.</p>}
      </div>
    </div>
  );
}
