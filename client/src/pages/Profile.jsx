import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();
  return (
    <div className="page narrow-page">
      <div className="page-heading"><div><small>Account</small><h1>Profile</h1></div></div>
      <section className="detail-panel profile-panel">
        <div className="profile-avatar">{user?.name?.charAt(0).toUpperCase()}</div>
        <dl>
          <div><dt>Name</dt><dd>{user?.name}</dd></div>
          <div><dt>Email</dt><dd>{user?.email}</dd></div>
          <div><dt>Member since</dt><dd>{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Today"}</dd></div>
        </dl>
      </section>
    </div>
  );
}
