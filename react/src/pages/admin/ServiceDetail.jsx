import React, { useState, useEffect } from 'react';
import SidebarAdmin from "../../admin_features/SidebarAdmin";
import api from '../../api/axios';

const ServiceDetail = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Mengambil data dari tabel services
        api.get('/services')
            .then(res => {
                if (res.data && res.data.success) {
                    setServices(res.data.data);
                }
                setLoading(false);
            })
            .catch(e => {
                console.error(e);
                setLoading(false);
            });
    }, []);

    return (
        <div style={{ display: 'flex', backgroundColor: '#000', minHeight: '100vh' }}>
            <SidebarAdmin />
            <div style={{ flex: 1, marginLeft: '260px', padding: '40px', color: 'white' }}>
                <h2 style={{ color: '#a20000', marginBottom: '20px', fontWeight: 'bold' }}>STATISTIK LAYANAN</h2>
                
                <div style={{ backgroundColor: '#0a0a0a', padding: '30px', borderRadius: '12px', border: '1px solid #1a1a1a' }}>
                    <h3 style={{ fontSize: '18px' }}>
                        Total Layanan Aktif: <span style={{ color: '#a20000' }}>{loading ? "..." : services.length}</span>
                    </h3>
                    <p style={{ color: '#555', marginTop: '10px' }}>Daftar semua kategori cukur yang tersedia di sistem.</p>
                </div>

                <div style={{ marginTop: '30px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px' }}>
                    {services.map((s, i) => (
                        <div key={i} style={{ backgroundColor: '#111', padding: '20px', borderRadius: '8px', border: '1px solid #222' }}>
                            <p style={{ color: '#888', fontSize: '12px' }}>NAMA LAYANAN</p>
                            <p style={{ fontWeight: 'bold', fontSize: '16px', color: '#fff' }}>{s.name || s.nama_layanan}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ServiceDetail;