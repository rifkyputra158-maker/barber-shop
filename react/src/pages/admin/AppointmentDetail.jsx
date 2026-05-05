import React, { useState, useEffect } from 'react';
import SidebarAdmin from "../../admin_features/SidebarAdmin";
import api from '../../api/axios';

const AppointmentDetail = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/appointments')
            .then(res => {
                if (res.data && res.data.success) {
                    setAppointments(res.data.data);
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
                <h2 style={{ color: '#a20000', marginBottom: '20px', fontWeight: 'bold' }}>LAPORAN JANJI TEMU</h2>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    {loading ? (
                        <p style={{ color: '#555' }}>Memuat data...</p>
                    ) : appointments.length > 0 ? (
                        appointments.map((a, i) => (
                            <div key={i} style={{ 
                                backgroundColor: '#0a0a0a', 
                                padding: '20px', 
                                borderRadius: '12px', 
                                border: '1px solid #1a1a1a',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }}>
                                <div>
                                    <h4 style={{ margin: 0, color: '#fff' }}>{a.customer_name}</h4>
                                    <p style={{ margin: '5px 0 0', color: '#555', fontSize: '13px' }}>
                                        Waktu: {a.time}
                                    </p>
                                </div>
                                <span style={{ 
                                    color: a.status === 'Selesai' ? '#00a22d' : '#a20000',
                                    fontSize: '14px',
                                    fontWeight: 'bold',
                                    textTransform: 'capitalize'
                                }}>
                                    {a.status}
                                </span>
                            </div>
                        ))
                    ) : (
                        <p style={{ color: '#555' }}>Belum ada laporan janji temu.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AppointmentDetail;