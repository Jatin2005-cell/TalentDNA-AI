import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { JobProvider } from "./context/JobContext";
import { AuthProvider } from "./context/AuthContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <JobProvider>
     <AuthProvider>

    <App />

</AuthProvider>
    </JobProvider>
  </StrictMode>
);
