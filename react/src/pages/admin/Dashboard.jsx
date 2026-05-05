import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { 
    Users, Scissors, Calendar 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SidebarAdmin from '../../admin_features/SidebarAdmin';

const Dashboard = () => {
    const [stats, setStats] = useState({ 
        total_pelanggan: 0, 
        layanan_aktif: 0, 
        janji_temu: 0 
    });

    const fetchData = async () => {
        try {
            const resStats = await api.get('/dashboard-stats');
            if (resStats.data && resStats.data.success) {
                setStats(resStats.data.data);
            }
        } catch (err) { 
            console.error(err); 
        }
    };

    useEffect(() => { 
        fetchData(); 
    }, []);

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#000' }}>
            {/* SIDEBAR MENGGUNAKAN KOMPONEN SidebarAdmin */}
            <SidebarAdmin />

            {/* CONTENT */}
            <div style={{ flex: 1, marginLeft: '250px', padding: '40px' }}>
                <h2 style={{ color: '#fff', marginBottom: '30px', fontWeight: 'bold' }}>
                    DASHBOARD <span style={{ color: '#a20000' }}>UTAMA</span>
                </h2>

                <div style={s.statsGrid}>
                    {/* KOTAK PELANGGAN */}
                    <Link to="/admin/customers-detail" style={{ textDecoration: 'none' }}>
                        <div style={s.cardClickable}>
                            <div>
                                <p style={s.cardLabel}>PELANGGAN</p>
                                <h2 style={s.cardValue}>{stats.total_pelanggan}</h2>
                            </div>
                            <Users size={32} color="#a20000" />
                        </div>
                    </Link>

                    {/* KOTAK LAYANAN */}
                    <Link to="/admin/services-detail" style={{ textDecoration: 'none' }}>
                        <div style={s.cardClickable}>
                            <div>
                                <p style={s.cardLabel}>LAYANAN</p>
                                <h2 style={s.cardValue}>{stats.layanan_aktif}</h2>
                            </div>
                            <Scissors size={32} color="#a20000" />
                        </div>
                    </Link>

                    {/* KOTAK JANJI TEMU */}
                    <Link to="/admin/appointments-detail" style={{ textDecoration: 'none' }}>
                        <div style={s.cardClickable}>
                            <div>
                                <p style={s.cardLabel}>JANJI TEMU</p>
                                <h2 style={s.cardValue}>{stats.janji_temu}</h2>
                            </div>
                            <Calendar size={32} color="#a20000" />
                        </div>
                    </Link>
                </div>

                <div style={s.section}>
                    <h3 style={{ color: '#fff', marginBottom: '10px' }}>Selamat Datang, Admin</h3>
                    <p style={{ color: '#555', fontSize: '14px' }}>
                        Pantau aktivitas BarberPro Anda melalui ringkasan statistik di atas. 
                        Pilih kartu statistik untuk melihat detail data lebih lanjut.
                    </p>
                </div>
            </div>
        </div>
    );
};

const s = {
    statsGrid: { 
        display: 'grid', 
        gridTemplateColumns: 'repeat(3, 1fr)', 
        gap: '20px', 
        marginBottom: '40px' 
    },
    cardClickable: { 
        backgroundColor: '#0a0a0a', 
        padding: '25px', 
        borderRadius: '12px', 
        border: '1px solid #1a1a1a', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        cursor: 'pointer',
        transition: '0.3s ease'
    },
    cardLabel: { fontSize: '11px', color: '#555', fontWeight: 'bold' },
    cardValue: { fontSize: '32px', fontWeight: 'bold', color: '#fff' },
    section: { 
        backgroundColor: '#0a0a0a', 
        padding: '25px', 
        borderRadius: '12px', 
        border: '1px solid #1a1a1a' 
    }
};

export default Dashboard;