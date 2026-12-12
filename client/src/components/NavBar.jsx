import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="logo">
        <img src="/femmeworld-logo.png" alt="FemmeWorld" />
      </NavLink>

      <div className="nav-links">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? "active-link" : ""
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/new-post"
          className={({ isActive }) =>
            isActive ? "active-link nav-button" : "nav-button"
          }
        >
          + New Post
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;

