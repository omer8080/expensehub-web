import { NavLink } from "react-router-dom";

/* eslint-disable jsx-a11y/anchor-is-valid */
const Navbar = ({ isAuthenticate, onLogout }) => {
  return (
    <div>
      {isAuthenticate() ? (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
          <div className="container-fluid">
            <a className="navbar-brand">Expense HUB</a>
            <div className="collapse navbar-collapse pt-0 pe-0 pb-0 ps-5">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <NavLink className="nav-link" to="/home" data-testid="navbar-home-link">
                    Home
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/expense-list" data-testid="navbar-expense-link">
                    Expense List
                  </NavLink>
                </li>
              </ul>
              <div className="d-flex">
                <li className="nav-item dropdown">
                  <a className="navbar-text dropdown-toggle" 
                    href="#" id="navbarDropdown" data-testid="navbar-settings"
                    role="button" data-bs-toggle="dropdown" 
                    aria-expanded="false">
                    Settings
                  </a>
                  <ul className="dropdown-menu dropdown-menu-lg-end" aria-labelledby="navbarDropdown">
                    <li className="nav-item dropdown-item">
                      <NavLink className="nav-link" to="/change-password" data-testid="navbar-change-password-link">
                        Change Password
                      </NavLink>
                    </li>
                    <li onClick={onLogout} className="nav-item dropdown-item" data-testid="navbar-logout-link">Logout</li>
                  </ul>
                </li>
              </div>
            </div>
          </div>
        </nav>
      ) : (
        <div></div>
      )}
    </div>
  );
};

export default Navbar;
