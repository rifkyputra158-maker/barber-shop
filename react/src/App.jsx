import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import Services from './pages/admin/Services';
import Appointments from './pages/admin/Appointments';
import Home from './pages/user/Home';
import ManageGallery from './admin_features/ManageGallery';
import Lookbook from './pages/admin/Lookbook';

// Import Halaman Detail Baru (Akan dibuat di langkah selanjutnya)
import CustomerDetail from "./pages/admin/CustomerDetail";
import ServiceDetail from "./pages/admin/ServiceDetail";
import AppointmentDetail from "./pages/admin/AppointmentDetail";

const PrivateRoute = ({ children }) => {
    const token = localStorage.getItem('token');
    return token ? children : <Navigate to="/admin/login" />;
};

function App() {
    return (
        <Router>
            <Routes>
                {/* PUBLIC ROUTE (USER) */}
                <Route path="/" element={<Home />} />

                {/* ADMIN ROUTE */}
                <Route path="/admin/login" element={<Login />} />
                <Route path="/admin/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
                <Route path="/admin/services" element={<PrivateRoute><Services /></PrivateRoute>} />
                <Route path="/admin/appointments" element={<PrivateRoute><Appointments /></PrivateRoute>} />
                <Route path="/admin/gallery" element={<ManageGallery />} />

                {/* NEW DETAIL ROUTES (Untuk fitur kotak Dashboard) */}
                <Route path="/admin/customers-detail" element={<PrivateRoute><CustomerDetail /></PrivateRoute>} />
                <Route path="/admin/services-detail" element={<PrivateRoute><ServiceDetail /></PrivateRoute>} />
                <Route path="/admin/appointments-detail" element={<PrivateRoute><AppointmentDetail /></PrivateRoute>} />

                 {/* Route Lookbook */}
                <Route path="/admin/lookbook" element={<Lookbook />} />

                {/* Catch All */}
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </Router>
    );
}

export default App;