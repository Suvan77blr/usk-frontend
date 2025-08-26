import { Outlet, Link, NavLink } from "react-router-dom";
import { useState } from "react";

export default function Layout() {
  const [isAuthenticated, setIsAuthenticated] = useState(true); // replace later with Django auth
  const [apiStatus, setApiStatus] = useState(true);

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            <i className="bi bi-graph-up"></i> USK BROKERING
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto">
              {isAuthenticated && (
                <>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/dashboard">
                      <i className="bi bi-speedometer2"></i> Dashboard
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/market">
                      <i className="bi bi-graph-up"></i> Market
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/orders">
                      <i className="bi bi-list-check"></i> Orders
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/positions">
                      <i className="bi bi-briefcase"></i> Positions
                    </NavLink>
                  </li>
                </>
              )}
            </ul>

            <ul className="navbar-nav">
              {isAuthenticated ? (
                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle"
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                  >
                    <i className="bi bi-person-circle"></i> user@email.com
                  </a>
                  <ul className="dropdown-menu">
                    <li>
                      <Link className="dropdown-item" to="/logout">
                        <i className="bi bi-box-arrow-right"></i> Logout
                      </Link>
                    </li>
                  </ul>
                </li>
              ) : (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/login">
                      <i className="bi bi-box-arrow-in-right"></i> Login
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/register">
                      <i className="bi bi-person-plus"></i> Register
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>

      {/* API Status */}
      <div className="api-status position-fixed top-0 end-0 m-3">
        {apiStatus ? (
          <div className="alert alert-success">
            <i className="bi bi-check-circle"></i> API Connected
          </div>
        ) : (
          <div className="alert alert-danger">
            <i className="bi bi-x-circle"></i> API Disconnected
          </div>
        )}
      </div>

      <div className="container-fluid">
        <div className="row">
          {/* Sidebar */}
          {isAuthenticated && (
            <nav className="col-md-3 col-lg-2 d-md-block sidebar collapse bg-dark text-white">
              <ul className="nav flex-column pt-3">
                <li className="nav-item">
                  <NavLink className="nav-link text-white" to="/">
                    <i className="bi bi-house"></i> Home
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link text-white" to="/dashboard">
                    <i className="bi bi-speedometer2"></i> Dashboard
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link text-white" to="/market">
                    <i className="bi bi-graph-up"></i> Market
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link text-white" to="/orders">
                    <i className="bi bi-list-check"></i> Orders
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link text-white" to="/positions">
                    <i className="bi bi-briefcase"></i> Positions
                  </NavLink>
                </li>
              </ul>
            </nav>
          )}

          {/* Main Content */}
          <main
            className={
              isAuthenticated
                ? "col-md-9 ms-sm-auto col-lg-10 px-md-4 main-content with-sidebar"
                : "col-12 main-content"
            }
          >
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
}
