import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      {/* Clickable homepage logo */}
      <NavLink to="/" className="logo" end>
        <img
          src="/femmeworld-logo.png"
          alt="FemmeWorld"
        />
      </NavLink>

      <div className="nav-links">

        {/* Create a post */}
        <NavLink
          to="/new-post"
          className={({ isActive }) =>
            isActive
              ? "active-link nav-button"
              : "nav-button"
          }
        >
          <span className="button-sparkle">✧</span>
          + New Post
        </NavLink>

        {/* Community dashboard */}
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive
              ? "account-icon active-link"
              : "account-icon"
          }
          aria-label="Community dashboard"
          title="Community dashboard"
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="9" r="3" />
            <path d="M5.5 19c0-4 13-4 13 0" />
          </svg>
        </NavLink>

      </div>
    </nav>
  );
}

export default Navbar;