import React, { useState, useEffect } from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import { Clock, Ticket, Trash2 } from 'lucide-react'; // Tambah Trash2
import api from '../../api/axios'; 

const Appointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const response = await api.get('/appointments');
            if (response.data && response.data.data) {
                setAppointments(response.data.data);
            }
        } catch (error) {
            console.error("Gagal mengambil data antrean:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateStatus = async (id, currentStatus) => {
        const newStatus = currentStatus === 'pending' ? 'Selesai' : 'pending';
        try {
            await api.patch(`/appointments/${id}/status`, { status: newStatus });
            fetchAppointments(); 
        } catch (error) {
            console.error("Gagal update status:", error);
        }
    };

    // FUNGSI HAPUS BARU
    const handleDelete = async (id) => {
        if (window.confirm("Apakah Anda yakin ingin menghapus antrean ini?")) {
            try {
                await api.delete(`/appointments/${id}`);
                fetchAppointments(); // Refresh data setelah hapus
            } catch (error) {
                console.error("Gagal menghapus antrean:", error);
                alert("Gagal menghapus data");
            }
        }
    };

    const getStatusStyle = (status) => {
        if (status === 'Selesai' || status === 'success') return { bg: '#dcfce7', text: '#22c55e' }; 
        return { bg: '#fef3c7', text: '#f59e0b' }; 
    };

    return (
        <AdminLayout>
            <div style={{ marginBottom: '35px' }}>
                <h1 style={{ margin: 0, color: '#1e293b', fontSize: '28px' }}>Daftar Antrean</h1>
                <p style={{ color: '#64748b', marginTop: '5px' }}>Kelola jadwal dan status janji temu pelanggan hari ini.</p>
            </div>

            <div style={styles.container}>
                <div style={styles.tableHeader}>
                    <h3 style={{ margin: 0 }}>Antrean Hari Ini</h3>
                    <div style={styles.badgeCount}>{appointments.length} Total</div>
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.theadRow}>
                                <th style={styles.th}>Pelanggan</th>
                                <th style={styles.th}>Layanan</th>
                                <th style={styles.th}>Waktu & Kode</th>
                                <th style={styles.th}>Status</th>
                                <th style={styles.th}>Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="5" style={{ textAlign: 'center', padding: '20px' }}>Memuat data...</td></tr>
                            ) : appointments.length === 0 ? (
                                <tr><td colSpan="5" style={{ textAlign: 'center', padding: '20px' }}>Belum ada antrean.</td></tr>
                            ) : (
                                appointments.map((item) => {
                                    const style = getStatusStyle(item.status);
                                    return (
                                        <tr key={item.id} style={styles.tr}>
                                            <td style={styles.td}>
                                                <div style={{ fontWeight: '600', color: '#1e293b' }}>{item.customer_name}</div>
                                            </td>
                                            <td style={styles.td}>{item.service?.name || 'Layanan'}</td>
                                            <td style={styles.td}>
                                                <div style={styles.timeWrapper}>
                                                    <Clock size={14} /> {item.time}
                                                </div>
                                                <div style={{ fontSize: '11px', marginTop: '4px', color: '#ef4444', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                    <Ticket size={12} /> {item.booking_code}
                                                </div>
                                            </td>
                                            <td style={styles.td}>
                                                <span style={{ ...styles.statusBadge, backgroundColor: style.bg, color: style.text }}>
                                                    {item.status === 'pending' ? 'Menunggu' : item.status}
                                                </span>
                                            </td>
                                            <td style={styles.td}>
                                                <div style={{ display: 'flex', gap: '10px' }}>
                                                    <button 
                                                        onClick={() => handleUpdateStatus(item.id, item.status)}
                                                        style={{...styles.actionBtn, color: '#60a5fa'}}
                                                    >
                                                        Ubah Status
                                                    </button>
                                                    <button 
                                                        onClick={() => handleDelete(item.id)}
                                                        style={{...styles.actionBtn, color: '#ef4444'}}
                                                        title="Hapus Antrean"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
};

const styles = {
    container: { backgroundColor: 'white', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', overflow: 'hidden' },
    tableHeader: { padding: '24px', display: 'flex', alignItems: 'center', gap: '15px', borderBottom: '1px solid #f1f5f9' },
    badgeCount: { backgroundColor: '#f1f5f9', color: '#64748b', padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '600' },
    table: { width: '100%', borderCollapse: 'collapse' },
    theadRow: { backgroundColor: '#f8fafc', textAlign: 'left' },
    th: { padding: '16px 24px', fontSize: '13px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' },
    tr: { borderBottom: '1px solid #f1f5f9', transition: '0.2s' },
    td: { padding: '20px 24px', fontSize: '14px', color: '#475569' },
    timeWrapper: { display: 'flex', alignItems: 'center', gap: '8px', color: '#1e293b' },
    statusBadge: { padding: '6px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: '600', display: 'inline-block' },
    actionBtn: { background: 'none', border: 'none', cursor: 'pointer', padding: '5px', borderRadius: '5px', fontWeight: '600', display: 'flex', alignItems: 'center' }
};

export default Appointments;