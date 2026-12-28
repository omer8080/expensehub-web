import { Navigate } from "react-router-dom";

const LoginProtectedRoute = ({ isLoggedIn, children }) => {
  if (isLoggedIn) {
    return <Navigate to="/home" replace />;
  }
  return children;
};

export default LoginProtectedRoute;
