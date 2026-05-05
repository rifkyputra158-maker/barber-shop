import React, { useState } from 'react';
import api from '../../api/axios'; 
import { useNavigate } from 'react-router-dom';

const Login = () => {
    // Default sesuai permintaan Anda
    const [email, setEmail] = useState('admin@gmail.com');
    const [password, setPassword] = useState('admin123'); // SESUAIKAN dengan password di AdminSeeder (admin123)
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        // Bersihkan data lama untuk mencegah konflik token
        localStorage.removeItem('token');
        localStorage.removeItem('user');

        try {
            // 1. Kirim request ke endpoint login
            const response = await api.post('/login', { email, password });
            
            console.log("Response Server:", response.data);

            // 2. Cek apakah token ada dalam response (Laravel Sanctum/Passport)
            if (response.data.token) {
                // Simpan token ke localStorage
                localStorage.setItem('token', response.data.token);
                
                // Simpan data user jika ada
                if (response.data.user) {
                    localStorage.setItem('user', JSON.stringify(response.data.user));
                }

                alert('Login Berhasil!');
                navigate('/admin/dashboard');
            } else {
                setError('Login gagal: Token tidak ditemukan dalam respons server.');
            }
        } catch (err) {
            console.error("Login Error Detail:", err.response?.data);
            
            // Tangani pesan error spesifik dari backend
            if (err.response?.status === 401) {
                setError('Email atau Password salah (Unauthorized).');
            } else if (err.response?.status === 422) {
                setError('Data yang dimasukkan tidak valid.');
            } else {
                setError(err.response?.data?.message || 'Gagal terhubung ke server. Pastikan Backend jalan.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <form onSubmit={handleLogin} style={styles.card}>
                <h2 style={styles.title}>ADMIN PANEL</h2>
                <p style={styles.subtitle}>Barbershop Management System</p>
                
                {error && <div style={styles.errorBox}>{error}</div>}
                
                <div style={styles.inputGroup}>
                    <label style={styles.label}>Email Address</label>
                    <input 
                        type="email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        required 
                        style={styles.input} 
                        placeholder="admin@gmail.com" 
                    />
                </div>

                <div style={styles.inputGroup}>
                    <label style={styles.label}>Password</label>
                    <input 
                        type="password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        required 
                        style={styles.input} 
                        placeholder="••••••••" 
                    />
                </div>

                <button 
                    type="submit" 
                    style={loading ? {...styles.button, opacity: 0.7, cursor: 'not-allowed'} : styles.button}
                    disabled={loading}
                >
                    {loading ? 'AUTHENTICATING...' : 'SIGN IN'}
                </button>
            </form>
        </div>
    );
};

// --- STYLES (Tetap menggunakan desain asli Anda) ---
const styles = {
    container: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#0f172a' },
    card: { padding: '40px', borderRadius: '16px', backgroundColor: 'white', width: '100%', maxWidth: '400px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' },
    title: { textAlign: 'center', color: '#1e293b', fontWeight: '800', margin: 0 },
    subtitle: { textAlign: 'center', color: '#64748b', marginBottom: '32px', fontSize: '14px' },
    inputGroup: { marginBottom: '20px' },
    label: { fontSize: '14px', fontWeight: '600', color: '#334155', display: 'block', marginBottom: '8px' },
    input: { width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid #e2e8f0', boxSizing: 'border-box', outline: 'none', fontSize: '14px', backgroundColor: '#f8fafc' },
    button: { width: '100%', padding: '14px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '15px', marginTop: '10px', boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.4)' },
    errorBox: { color: '#b91c1c', backgroundColor: '#fef2f2', padding: '12px', borderRadius: '8px', marginBottom: '24px', textAlign: 'center', fontSize: '13px', border: '1px solid #fee2e2', fontWeight: '500' }
};

export default Login;