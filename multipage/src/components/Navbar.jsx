import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <header className="site-header">
      <div className="nav-wrap container">
        <div className="brand">SUNRISE KINDERGARTEN</div>
        <ul className="nav-list">
          <li><Link to="/" className="active">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/users">Children</Link></li>
        </ul>
      </div>
    </header>
  );
}