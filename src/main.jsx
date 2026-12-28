import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import AuthProvider from "./components/AuthProvider";

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthProvider>
      <App />
    </AuthProvider>
  </BrowserRouter>
)
