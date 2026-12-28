import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import AuthContext from "./AuthContext";

const AuthProvider = ({ children }) => {
  const [userInfo, setUserInfo] = useState({});
  const navigate = useNavigate();

  const handleLogin = (obj) => {
    axios
      .post("/api/auth/login", obj)
      .then((response) => {
        setUserInfo(response.data.data);
        sessionStorage.setItem("userInfo", JSON.stringify(response.data.data));
        navigate("/home");
      })
      .catch((error) => {
        console.log("error", error);
        toast.error(error?.response?.data?.message);
      });
  };

  const handleLogout = () => {
    const userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
    const userToken = userInfo?.token;
    axios
      .post("/api/auth/logout", null, {
        headers: {
          Authorization: `${userToken}`,
        },
      })
      .then(() => {
        setUserInfo({});
        sessionStorage.removeItem("userInfo");
        navigate("/login");
      })
      .catch((error) => {
        console.log("error", error);
      });
  };

  const isCorrectUser = () => {
    const userData = JSON.parse(sessionStorage.getItem("userInfo"));
    return userInfo?.token || userData?.token;
  };

  const value = {
    onLogin: handleLogin,
    onLogout: handleLogout,
    isAuthenticate: isCorrectUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
