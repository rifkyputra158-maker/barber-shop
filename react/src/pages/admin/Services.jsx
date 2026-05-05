import React, { useEffect, useState } from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import api from '../../api/axios';

const Services = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    // State formData tetap sesuai struktur asli
    const [formData, setFormData] = useState({ name: '', price: '', duration: '', image: null });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const fetchServices = async () => {
        try {
            const response = await api.get('/services');
            if (response.data.success) setServices(response.data.data);
        } catch (err) {
            console.error("Gagal mengambil data layanan", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchServices(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Evaluasi: Validasi dasar agar tidak mengirim request kosong
        if (!formData.name || !formData.price || !formData.duration || !formData.image) {
            alert("Harap isi semua kolom dan unggah foto!");
            return;
        }

        const data = new FormData();
        data.append('name', formData.name);
        data.append('price', formData.price); 
        data.append('duration', formData.duration);
        data.append('image', formData.image);

        setIsSubmitting(true);
        try {
            const response = await api.post('/services', data, {
                headers: { 
                    'Content-Type': 'multipart/form-data' 
                }
            });
            
            if (response.data.success) {
                alert("Layanan berhasil ditambahkan!");
                // Reset form state ke kondisi awal
                setFormData({ name: '', price: '', duration: '', image: null });
                // Evaluasi: Reset input file secara fisik melalui form DOM agar tampilan kembali bersih
                e.target.reset(); 
                fetchServices(); 
            }
        } catch (err) {
            // Evaluasi: Menangani error secara spesifik dari backend Laravel
            const serverError = err.response?.data;
            
            if (serverError && serverError.errors) {
                // Jika ada error validasi (misal: format gambar salah atau file terlalu besar)
                const errorMessages = Object.values(serverError.errors).flat().join("\n");
                alert("Gagal Validasi:\n" + errorMessages);
            } else if (err.response?.status === 413) {
                // Error jika file melebihi kapasitas post_max_size di server/php.ini
                alert("Gagal: Ukuran file foto terlalu besar.");
            } else {
                // Error umum lainnya
                alert(serverError?.message || "Gagal menyimpan layanan. Silakan coba lagi.");
            }
            console.error("Detail Error:", err.response);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Hapus layanan ini?")) return;
        try {
            const response = await api.delete(`/services/${id}`);
            if (response.data.success) {
                // Optimasi state lokal agar UI langsung update tanpa fetch ulang
                setServices(services.filter(service => service.id !== id));
            }
        } catch (err) {
            alert("Gagal menghapus layanan.");
        }
    };

    return (
        <AdminLayout>
            <div style={styles.container}>
                {/* BAGIAN FORM */}
                <div style={styles.card}>
                    <h3 style={styles.cardTitle}>TAMBAH LAYANAN BARU</h3>
                    <div style={styles.underline}></div>
                    <form onSubmit={handleSubmit} style={styles.form}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>NAMA LAYANAN</label>
                            <input 
                                type="text" 
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                placeholder="Misal: Gentlemen Haircut" 
                                style={styles.input} 
                            />
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>HARGA (RP)</label>
                            <input 
                                type="number" 
                                value={formData.price}
                                onChange={(e) => setFormData({...formData, price: e.target.value})}
                                placeholder="50000" 
                                style={styles.input} 
                            />
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>DURASI ESTIMASI</label>
                            <input 
                                type="text" 
                                value={formData.duration}
                                onChange={(e) => setFormData({...formData, duration: e.target.value})}
                                placeholder="30 - 45 Menit" 
                                style={styles.input} 
                            />
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>FOTO LAYANAN (JPG/PNG)</label>
                            <input 
                                type="file" 
                                accept="image/jpeg,image/png,image/jpg"
                                onChange={(e) => setFormData({...formData, image: e.target.files[0]})}
                                style={styles.fileInput} 
                            />
                        </div>
                        <button type="submit" disabled={isSubmitting} style={styles.btnSave}>
                            {isSubmitting ? 'MENYIMPAN...' : 'SIMPAN LAYANAN'}
                        </button>
                    </form>
                </div>

                {/* BAGIAN TABEL */}
                <div style={styles.card}>
                    <h3 style={styles.cardTitle}>DAFTAR LAYANAN</h3>
                    <div style={styles.underline}></div>
                    <div style={styles.tableResponsive}>
                        <table style={styles.table}>
                            <thead>
                                <tr style={styles.tableHeader}>
                                    <th style={styles.th}>FOTO</th>
                                    <th style={styles.th}>NAMA</th>
                                    <th style={styles.th}>HARGA</th>
                                    <th style={styles.th}>AKSI</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr><td colSpan="4" style={{textAlign:'center', color:'#555', padding:'20px'}}>Memuat...</td></tr>
                                ) : services.length === 0 ? (
                                    <tr><td colSpan="4" style={{textAlign:'center', color:'#555', padding:'20px'}}>Belum ada data.</td></tr>
                                ) : services.map((item) => (
                                    <tr key={item.id} style={styles.tr}>
                                        <td style={styles.td}>
                                            <img 
                                                src={item.image_url || `http://localhost:8000/storage/${item.image}`} 
                                                alt="service" 
                                                style={styles.imgThumb} 
                                                onError={(e) => e.target.src = 'https://via.placeholder.com/55'}
                                            />
                                        </td>
                                        <td style={styles.tdText}>{item.name}</td>
                                        <td style={styles.tdText}>Rp {Number(item.price).toLocaleString('id-ID')}</td>
                                        <td style={styles.td}>
                                            <button onClick={() => handleDelete(item.id)} style={styles.btnDelete}>HAPUS</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

// Styles sesuai keinginan user tanpa perubahan sedikitpun
const styles = {
    container: { display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '25px', alignItems: 'start' },
    card: { backgroundColor: '#080808', padding: '30px', borderRadius: '12px', border: '1px solid #151515' },
    cardTitle: { fontSize: '15px', fontWeight: '900', color: '#fff', letterSpacing: '1.5px', margin: 0 },
    underline: { width: '30px', height: '3px', backgroundColor: '#a20000', marginTop: '8px', marginBottom: '25px' },
    form: { display: 'flex', flexDirection: 'column' },
    inputGroup: { marginBottom: '18px' },
    label: { display: 'block', color: '#aaa', fontSize: '11px', fontWeight: 'bold', marginBottom: '8px', letterSpacing: '1px' },
    input: { width: '100%', padding: '12px', backgroundColor: '#111', border: '1px solid #222', borderRadius: '8px', color: '#fff', fontSize: '14px', outline: 'none' },
    fileInput: { color: '#666', fontSize: '12px', marginTop: '5px' },
    btnSave: { width: '100%', padding: '14px', backgroundColor: '#a20000', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px', letterSpacing: '1px' },
    tableResponsive: { overflowX: 'auto' },
    table: { width: '100%', borderCollapse: 'collapse' },
    tableHeader: { borderBottom: '2px solid #151515' },
    th: { textAlign: 'left', padding: '15px', color: '#666', fontSize: '12px', fontWeight: 'bold', letterSpacing: '1px' },
    tr: { borderBottom: '1px solid #111' },
    td: { padding: '12px 15px' },
    tdText: { padding: '12px 15px', color: '#fff', fontSize: '14px' },
    imgThumb: { width: '55px', height: '55px', borderRadius: '8px', objectFit: 'cover', border: '1px solid #222' },
    btnDelete: { padding: '6px 12px', backgroundColor: 'transparent', color: '#a20000', border: '1px solid #a20000', borderRadius: '4px', fontSize: '10px', fontWeight: 'bold', cursor: 'pointer', transition: '0.3s' }
};

export default Services;