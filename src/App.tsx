import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Persons from "./pages/Persons";
import MealAuthorizations from "./pages/MealAuthorizations";
import UploadExcel from "./pages/UploadExcel";
import ProtectedRoute from "./routes/ProtectedRoute";
import AdminLayout from "./layouts/AdminLayout";

function App() {
  return (
    <Routes>
      {/* Login fuera del layout */}
      <Route path="/" element={<Login />} />
      {/* Rutas protegidas */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/upload" element={<UploadExcel />} />
          <Route path="/persons" element={<Persons />} />
          <Route path="/authorizations" element={<MealAuthorizations />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;