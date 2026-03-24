import { useState } from "react";
import { Link } from "react-router-dom";
import { register } from "../services/authApi";

export default function RegisterPage() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "Tenant",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleRegister(event) {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      await register(form);
      setMessage("Registration request submitted.");
    } catch {
      setError("Registration failed.");
    }
  }

  return (
    <section className="auth-shell">
      <div className="auth-card">
        <p className="eyebrow">Auth Module</p>
        <h1>Register</h1>
        <form className="auth-form" onSubmit={handleRegister}>
          <label>
            <span>Email</span>
            <input
              type="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              required
            />
          </label>
          <label>
            <span>Password</span>
            <input
              type="password"
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              required
            />
          </label>
          <label>
            <span>Role</span>
            <select
              value={form.role}
              onChange={(event) => setForm({ ...form, role: event.target.value })}
            >
              <option value="Tenant">Tenant</option>
              <option value="Manager">Manager</option>
            </select>
          </label>
          {message ? <div className="success-banner">{message}</div> : null}
          {error ? <div className="error-box">{error}</div> : null}
          <button className="btn btn-primary" type="submit">
            Sign up
          </button>
        </form>
        <div className="auth-links">
          <Link to="/auth/login">Return to login</Link>
        </div>
      </div>
    </section>
  );
}
