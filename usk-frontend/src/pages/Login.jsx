import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState([]);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);

    try {
      const res = await axios.post("http://localhost:8000/api/auth/login/", {
        email,
        password,
        remember,
      });

      if (res.data?.token) {
        localStorage.setItem("authToken", res.data.token);
        navigate("/orders"); // redirect to Orders page
      }
    } catch (err) {
      if (err.response?.data?.errors) {
        setErrors(err.response.data.errors);
      } else {
        setErrors(["Invalid login credentials"]);
      }
    }
  };

  return (
    <div className="container">
      <div className="row justify-content-center min-vh-100 align-items-center">
        <div className="col-md-6 col-lg-4">
          <div className="card shadow-lg border-0">
            <div className="card-header bg-gradient-primary text-white text-center py-4">
              <h3 className="mb-0">
                <i className="bi bi-box-arrow-in-right"></i> Welcome Back
              </h3>
              <p className="mb-0 mt-2">
                Sign in to your USK BROKERING account
              </p>
            </div>
            <div className="card-body p-5">
              {errors.length > 0 && (
                <div className="alert alert-danger" role="alert">
                  <i className="bi bi-exclamation-triangle"></i>{" "}
                  <strong>Login Error:</strong>
                  <ul className="mb-0 mt-2">
                    {errors.map((err, idx) => (
                      <li key={idx}>{err}</li>
                    ))}
                  </ul>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">
                    <i className="bi bi-envelope"></i> Email Address
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    <i className="bi bi-lock"></i> Password
                  </label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3 form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />
                  <label className="form-check-label">Remember me</label>
                </div>

                <div className="d-grid gap-2">
                  <button className="btn btn-primary btn-lg" type="submit">
                    <i className="bi bi-box-arrow-in-right"></i> Sign In
                  </button>
                </div>
              </form>

              <div className="text-center mt-4">
                <p className="mb-2">
                  <a href="/forgot-password" className="text-decoration-none">
                    <i className="bi bi-question-circle"></i> Forgot your
                    password?
                  </a>
                </p>
                <p className="mb-0">
                  Don’t have an account?{" "}
                  <a href="/signup" className="text-decoration-none fw-bold">
                    Sign up here
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scoped CSS - copy from your Django template */}
      <style>{`
        body {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
        }
        .bg-gradient-primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        .card {
          border-radius: 1.5rem;
          overflow: hidden;
          box-shadow: 0 1rem 3rem rgba(0,0,0,.175);
          backdrop-filter: blur(10px);
          background: rgba(255, 255, 255, 0.95);
        }
        .form-control {
          border-radius: 0.75rem;
          padding: 0.875rem 1.25rem;
          border: 2px solid #e9ecef;
          transition: all 0.3s ease;
          font-size: 1rem;
        }
        .form-control:focus {
          border-color: #667eea;
          box-shadow: 0 0 0 0.25rem rgba(102, 126, 234, 0.15);
          transform: translateY(-1px);
        }
        .btn-primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border: none;
          border-radius: 0.75rem;
          padding: 0.875rem 2rem;
          font-weight: 600;
          font-size: 1.1rem;
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 0.75rem 1.5rem rgba(102, 126, 234, 0.4);
        }
        .alert-danger {
          background: linear-gradient(135deg, #f8d7da 0%, #f5c6cb 100%);
          color: #721c24;
          border-left: 4px solid #dc3545;
        }
      `}</style>
    </div>
  );
}
