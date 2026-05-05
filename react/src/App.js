import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';

function App() {
    return (
        <Router>
            <Routes>
                {/* Halaman Login Polos */}
                <Route path="/" element={<Login />} />

                {/* Halaman Dashboard dengan Layout terpasang di dalamnya */}
                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </Router>
    );
}

export default App;