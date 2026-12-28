import { useContext, useState } from "react";
import { ToastContainer } from "react-toastify";
import AuthContext from "./AuthContext";
import { Link } from "react-router-dom";

const Login = () => {
  const [userObj, setUserObj] = useState({ email: "", password: "" });

  const { onLogin } = useContext(AuthContext);

  const onHandleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setUserObj((data) => ({ ...data, [name]: value }));
  };

  const handleLogin = (obj) => {
    onLogin(obj);
  };

  return (
    <div className="card mt-5 col-md-4 offset-4">
      <div className="card-body">
        <form>
          <div className="mb-3 text-center">
            <h3>Expense HUB <i className="fa fa-money" aria-hidden="true"></i></h3>
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-bold">
              Email
            </label>
            <input
              type="text"
              className="form-control"
              id="email"
              name="email"
              onChange={(e) => onHandleChange(e)}
              data-testid="login-email"
            />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-bold">
              Password
            </label>
            <input
              type="password"
              className="form-control"
              id="password"
              name="password"
              onChange={(e) => onHandleChange(e)}
              data-testid="login-password"
            />
          </div>
          <div className="mb-3 text-center">
            <Link to="/forgot-password" className="alert-link mt-2"
              data-testid="login-forgot-password-link">
              Forgot Password?
            </Link>
          </div>
          <div className="mb-3 text-center">
            <Link to="/register" className="alert-link mt-2"
              data-testid="register-user-link">
              Register User
            </Link>
          </div>
          <div className="mb-3 text-center d-grid">
            <button
              onClick={() => handleLogin(userObj)}
              type="button"
              className="btn btn-primary mt-2"
              data-testid="login-btn"
            >
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
