import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login/Login";
import Home from "./pages/Home/Home";
import Resumen from "./pages/Resumen/Resumen";
import type { ReactNode } from "react";

// 🔹 Componente de protección de rutas
function PrivateRoute({ children }: { children: ReactNode }) {
  const user = localStorage.getItem("user");
  return user ? children : <Navigate to="/" replace />;
}

export default function App() {
  return (
    <Routes>
      {/* Login */}
      <Route path="/" element={<Login />} />

      {/* Home (solo accesible si hay usuario) */}
      <Route
        path="/home"
        element={
          <PrivateRoute>
            <Home />
          </PrivateRoute>
        }
      />

      {/* Resumen (solo accesible si hay usuario) */}
      <Route
        path="/resumen"
        element={
          <PrivateRoute>
            <Resumen />
          </PrivateRoute>
        }
      />

      {/* Ruta por defecto */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
