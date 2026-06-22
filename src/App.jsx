import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";



import Footer from "./components/Footer";

import MenuPreview from "./pages/MenuPreview";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Reservation from "./pages/Reservation";

import AdminLogin from "./pages/AdminLogin";
import PublicLayout from "./components/PublicLayout";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import MenuManager from "./pages/MenuManager";

import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./pages/AdminLayout";
import Orders from "./pages/Orders";


function App() {
  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  return (
    <BrowserRouter>
      <Routes>
        
        {/* PUBLIC ROUTES */}
        
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<MenuPreview />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/reservation" element={<Reservation />} />

        {/* LOGIN */}
        <Route
          path="/login"
          element={<AdminLogin setToken={setToken} />}
        />

        {/* ADMIN (WITH SIDEBAR LAYOUT) */}
        <Route
          element={
            <ProtectedRoute token={token}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/menu-manager" element={<MenuManager />} />
          <Route path="/orders" element={<Orders />} />
        </Route>

      </Routes>
       
    </BrowserRouter>
  );
}

export default App;