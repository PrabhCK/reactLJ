import { Link } from "react-router-dom";

export default function ForgotPasswordPage() {
  return (
    <section className="auth-shell">
      <div className="auth-card">
        <p className="eyebrow">Auth Module</p>
        <h1>Password recovery</h1>
        <p className="auth-copy">
          The Angular project has a placeholder form for this route. The same is carried over here.
        </p>
        <form className="auth-form" onSubmit={(event) => event.preventDefault()}>
          <label>
            <span>Email</span>
            <input type="email" placeholder="Enter email address" />
          </label>
          <button className="btn btn-primary" type="submit">
            Reset Password
          </button>
        </form>
        <div className="auth-links">
          <Link to="/auth/login">Return to login</Link>
          <Link to="/auth/register">Need an account?</Link>
        </div>
      </div>
    </section>
  );
}
