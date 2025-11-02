import { useState } from "react";
import api from "../api/axios";

export default function Summarize() {
  const [mode, setMode] = useState("text");
  const [input, setInput] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr(""); setSummary(""); setLoading(true);
    try {
      const { data } = await api.post("/summaries", { sourceType: mode, source: input });
      setSummary(data.summary);
    } catch (e) {
      setErr(e?.response?.data?.error || "Failed to summarize");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-lg">
        <div className="card-body">
          <h3 className="card-title mb-3">Summarize Content</h3>

          <div className="btn-group mb-3">
            <button className={`btn ${mode === "url" ? "btn-dark" : "btn-outline-dark"}`} onClick={() => setMode("url")}>URL</button>
            <button className={`btn ${mode === "text" ? "btn-dark" : "btn-outline-dark"}`} onClick={() => setMode("text")}>Text</button>
          </div>

          <form onSubmit={onSubmit}>
            {mode === "url" ? (
              <input type="text" className="form-control mb-3" placeholder="Paste article URL..." value={input} onChange={(e) => setInput(e.target.value)} />
            ) : (
              <textarea rows="6" className="form-control mb-3" placeholder="Paste text to summarize..." value={input} onChange={(e) => setInput(e.target.value)}></textarea>
            )}
            <button className="btn btn-primary w-100" disabled={loading}>
              {loading ? "Summarizing..." : "Summarize"}
            </button>
          </form>

          {err && <div className="alert alert-danger mt-3">{err}</div>}
          {summary && (
            <div className="mt-4 p-3 border rounded bg-light">
              <h5>Summary</h5>
              <p className="mb-0" style={{ whiteSpace: "pre-wrap" }}>{summary}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
