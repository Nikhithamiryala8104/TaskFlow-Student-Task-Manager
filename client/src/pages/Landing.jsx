import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Landing() {
  const { user } = useAuth();
  return (
    <main className="landing">
      <nav className="landing-nav">
        <Link className="brand" to="/">
          <span className="brand-mark">T</span><span>TaskFlow</span>
        </Link>
        <div>
          {user ? <Link className="primary-button" to="/dashboard">Open Dashboard</Link> : (
            <>
              <Link className="text-button" to="/login">Sign in</Link>
              <Link className="primary-button" to="/register">Get started</Link>
            </>
          )}
        </div>
      </nav>
      <section className="hero-section">
        <div>
          <span className="eyebrow">STUDENT PRODUCTIVITY, SIMPLIFIED</span>
          <h1>Turn busy semesters into clear progress.</h1>
          <p>Capture assignments, track task status, and keep every deadline visible in a calm, focused workspace.</p>
          <Link className="primary-button hero-button" to={user ? "/dashboard" : "/register"}>
            {user ? "Go to Dashboard" : "Start organizing"}
          </Link>
        </div>
        <div className="hero-preview">
          <div className="preview-header"><span /><span /><span /></div>
          <div className="preview-row"><b>Database project</b><em>In Progress</em></div>
          <div className="preview-row"><b>Physics revision</b><em className="green">Completed</em></div>
          <div className="preview-row"><b>Literature essay</b><em className="orange">Due soon</em></div>
        </div>
      </section>
    </main>
  );
}
