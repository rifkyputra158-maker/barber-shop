import React, { useState, useEffect, useRef } from 'react';
import SidebarAdmin from '../../admin_features/SidebarAdmin';
import api from '../../api/axios';

const Lookbook = () => {
  const [galleries, setGalleries] = useState([]);
  const [name, setName] = useState('');
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchGalleries();
  }, []);

  const fetchGalleries = async () => {
    try {
      const response = await api.get('/gallery');
      const data = response.data.data || response.data;
      setGalleries(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Gagal mengambil data gallery:', error);
    }
  };

  const handleUpload = async () => {
    if (!name || !image) {
      alert('Isi nama dan pilih foto!');
      return;
    }

    const formData = new FormData();
    formData.append('name', name);
    formData.append('image', image);

    setLoading(true);
    try {
      await api.post('/gallery', formData);
      alert('Berhasil diunggah!');
      setName('');
      setImage(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      fetchGalleries();
    } catch (error) {
      alert('Gagal unggah: ' + (error.response?.data?.message || 'Error server'));
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Hapus gambar ini?')) {
      try {
        await api.delete(`/gallery/${id}`);
        fetchGalleries();
      } catch (error) {
        alert('Gagal menghapus.');
      }
    }
  };

  // Fix link pecah: Pastikan URL mengarah ke port 8000
  const fixImageUrl = (url) => {
    if (!url) return 'https://via.placeholder.com/250';
    // Tambahkan timestamp agar browser tidak mengambil gambar lama dari cache
    const timestamp = `?t=${new Date().getTime()}`;
    return url.replace('localhost', '127.0.0.1') + timestamp;
  };

  return (
    <div style={{ display: 'flex', backgroundColor: '#000', minHeight: '100vh' }}>
      <SidebarAdmin />
      <div style={{ flex: 1, marginLeft: '260px', padding: '40px', color: 'white' }}>
        <h2 style={{ color: '#a20000', marginBottom: '30px' }}>MANAJEMEN LOOKBOOK</h2>
        
        <div style={{ backgroundColor: '#0a0a0a', padding: '30px', borderRadius: '15px', border: '1px solid #1a1a1a' }}>
            <div style={{ display: 'flex', gap: '15px' }}>
                <input 
                  type="text" value={name} onChange={(e) => setName(e.target.value)}
                  placeholder="Nama Gaya" 
                  style={{ flex: 1, padding: '12px', backgroundColor: '#111', color: '#fff', border: '1px solid #222' }} 
                />
                <input type="file" ref={fileInputRef} onChange={(e) => setImage(e.target.files[0])} style={{ display: 'none' }} />
                <button onClick={() => fileInputRef.current.click()} style={{ padding: '10px', backgroundColor: '#333', color: '#fff' }}>
                    {image ? 'Foto Siap' : 'Pilih Foto'}
                </button>
                <button onClick={handleUpload} disabled={loading} style={{ padding: '10px 30px', backgroundColor: '#a20000', color: '#fff' }}>
                    {loading ? 'PROSES...' : 'UNGGAH'}
                </button>
            </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px', marginTop: '30px' }}>
            {galleries.map((item) => (
                <div key={item.id} style={{ backgroundColor: '#111', padding: '10px', borderRadius: '10px' }}>
                    <img 
                      src={fixImageUrl(item.image_url)} 
                      style={{ width: '100%', height: '200px', objectFit: 'cover' }} 
                      onError={(e) => e.target.src = 'https://via.placeholder.com/250?text=Format+Salah'}
                    />
                    <p style={{ textAlign: 'center', marginTop: '10px' }}>{item.name}</p>
                    <button onClick={() => handleDelete(item.id)} style={{ width: '100%', color: 'red', background: 'none', border: '1px solid red', cursor: 'pointer' }}>Hapus</button>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Lookbook;