import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const nav = useNavigate();
  const { signup } = useAuth();

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      await signup(name, email, password);
      nav("/summarize");
    } catch (e) {
      setErr(e?.response?.data?.error || "Signup failed");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-lg mx-auto" style={{ maxWidth: "500px" }}>
        <div className="card-body">
          <h3 className="card-title text-center mb-4">Create Account</h3>
          {err && <div className="alert alert-danger">{err}</div>}

          <form onSubmit={onSubmit}>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input className="form-control" value={name} onChange={(e)=>setName(e.target.value)} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input type="email" className="form-control" value={email} onChange={(e)=>setEmail(e.target.value)} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Password (min 6)</label>
              <input type="password" className="form-control" value={password} onChange={(e)=>setPassword(e.target.value)} required />
            </div>
            <button className="btn btn-dark w-100">Signup</button>
          </form>

          <p className="text-center mt-3">Already have an account? <Link className="text-decoration-none" to="/login">Login</Link></p>
        </div>
      </div>
    </div>
  );
}
