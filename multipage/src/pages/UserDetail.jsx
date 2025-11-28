import { useParams, useNavigate } from "react-router-dom";
import { users } from "../data/Users";

export default function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = users.find(u => u.id === parseInt(id));

  if (!user) return <p>User not found</p>;

  return (
    <main className="container">
      <div className="detail-card">
        <div className="detail-header">
          <div className="avatar big">{user.name.split(" ").map(n => n[0]).join("")}</div>
          <div className="user-info">
            <h2>{user.name}</h2>
            <p className="muted">{user.class} • Age {user.age}</p>
          </div>
        </div>

        <div className="detail-body">
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Notes:</strong> {user.notes}</p>
        </div>

        <button className="btn" onClick={() => navigate("/users")}>← Back to List</button>
      </div>
    </main>
  );
}