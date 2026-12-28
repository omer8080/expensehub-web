import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import ExpenseList from "./components/ExpenseList";
import ProtectedRoute from "./components/ProtectedRoute";
import { useContext } from "react";
import AuthContext from "./components/AuthContext";
import LoginProtectedRoute from "./components/LoginProtectedRoute";
import Login from "./components/Login";
import Register from "./components/Register";
import ChangePassword from "./components/ChangePassword";
import ForgotPassword from "./components/ForgotPassword";
import { ToastContainer } from "react-toastify";

const App = () => {
  const { isAuthenticate, onLogout } = useContext(AuthContext);
  return (
    <div>
      <Navbar isAuthenticate={isAuthenticate} onLogout={onLogout} />
      <Routes>
        <Route
          path="/"
          element={
            isAuthenticate() ? (
              <Navigate to="/home" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/forgot-password"
          element={
              <ForgotPassword />
          }
        ></Route>
        <Route
          path="/register"
          element={
              <Register />
          }
        ></Route>
        <Route
          path="/login"
          element={
            <LoginProtectedRoute isLoggedIn={isAuthenticate()}>
              <Login />
            </LoginProtectedRoute>
          }
        ></Route>
        <Route
          path="/home"
          element={
            <ProtectedRoute isLoggedIn={isAuthenticate()}>
              <Home />
            </ProtectedRoute>
          }
        ></Route>
        <Route
          path="/expense-list"
          element={
            <ProtectedRoute isLoggedIn={isAuthenticate()}>
              <ExpenseList />
            </ProtectedRoute>
          }
        ></Route>
        <Route
          path="/change-password"
          element={
            <ProtectedRoute isLoggedIn={isAuthenticate()}>
              <ChangePassword />
            </ProtectedRoute>
          }
        ></Route>
      </Routes>
      <ToastContainer />
    </div>
  );
};

export default App;
