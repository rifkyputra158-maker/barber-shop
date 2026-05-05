import React, { useState, useEffect } from 'react';
import SidebarAdmin from "../../admin_features/SidebarAdmin";
import api from '../../api/axios';

const CustomerDetail = () => {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Ganti endpoint ke '/customers' jika backend kamu menyediakannya. 
        // Jika datanya memang diambil dari riwayat antrean, gunakan '/appointments'.
        api.get('/appointments') 
            .then(res => {
                if (res.data && res.data.success) {
                    setCustomers(res.data.data);
                }
                setLoading(false);
            })
            .catch(e => {
                console.error("Gagal mengambil data:", e);
                setLoading(false);
            });
    }, []);

    return (
        <div style={{ display: 'flex', backgroundColor: '#000', minHeight: '100vh' }}>
            <SidebarAdmin />
            <div style={{ flex: 1, marginLeft: '250px', padding: '40px', color: 'white' }}>
                <h2 style={{ color: '#a20000', marginBottom: '10px', fontWeight: 'bold' }}>DATA PELANGGAN</h2>
                <p style={{ color: '#888', marginBottom: '20px' }}>Daftar riwayat pelanggan yang melakukan pemesanan.</p>

                <div style={{ backgroundColor: '#0a0a0a', borderRadius: '12px', border: '1px solid #222', overflow: 'hidden' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#111', color: '#fff', textAlign: 'left' }}>
                                <th style={{ padding: '15px', borderBottom: '2px solid #a20000' }}>NAMA PELANGGAN</th>
                                <th style={{ padding: '15px', borderBottom: '2px solid #a20000' }}>KODE TERAKHIR</th>
                            </tr>
                        </thead>
                       
                  <tbody>
                        {loading ? (
                             <tr>
                               <td colSpan="2" style={{ padding: '30px', textAlign: 'center', color: '#555' }}>Memuat data...</td>
                            </tr>
                ) : customers.length > 0 ? (
                     customers.map((c, i) => (
                             <tr key={i} style={{ borderBottom: '1px solid #111' }}>
                {/* customer_name sesuai kolom di phpMyAdmin */}
                <td style={{ padding: '15px', color: '#ccc' }}>
                    {c.customer_name} 
                </td>
                {/* booking_code sesuai kolom di phpMyAdmin */}
                <td style={{ padding: '15px', color: '#a20000', fontWeight: 'bold' }}>
                    {c.booking_code || "NULL"}
                </td>
            </tr>
        ))
    ) : (
        <tr>
            <td colSpan="2" style={{ padding: '30px', textAlign: 'center', color: '#555' }}>Tidak ada data pelanggan.</td>
        </tr>
    )}
</tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default CustomerDetail;