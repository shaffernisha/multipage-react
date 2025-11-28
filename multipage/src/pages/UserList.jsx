import { Link } from "react-router-dom";
import { users } from "../data/Users";

export default function UsersList() {
  return (
    <main className="container">
      <h1>Our Kids</h1>

      <ul className="user-list">
        {users.map((user) => (
          <li key={user.id} className="user-item">
            <Link to={`/users/${user.id}`} className="user-link">
              <div className="avatar">{user.name.split(" ").map(n => n[0]).join("")}</div>
              <div>
                <div className="user-name">{user.name}</div>
                <div className="user-email">{user.class} • Age {user.age}</div>
              </div>
              <span className="chev">›</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}