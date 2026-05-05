import React, { useState, useEffect } from 'react';
import api from '../api/axios'; 
import SidebarAdmin from '../admin_features/SidebarAdmin';

const ManageGallery = () => {
    const [gallery, setGallery] = useState([]);
    const [name, setName] = useState('');
    const [imageFile, setImageFile] = useState(null);

    const fetchGallery = async () => {
        try {
            const res = await api.get('/gallery');
            if (res.data.success) setGallery(res.data.data);
        } catch (err) { console.error(err); }
    };

    useEffect(() => { fetchGallery(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('name', name);
        formData.append('image', imageFile); 

        try {
            await api.post('/gallery', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setName('');
            setImageFile(null);
            e.target.reset();
            fetchGallery();
            alert("Berhasil mengunggah foto!");
        } catch (err) { alert("Gagal mengunggah foto."); }
    };

    const handleDelete = async (id) => {
        if(window.confirm("Hapus foto ini?")) {
            try {
                await api.delete(`/gallery/${id}`);
                fetchGallery();
            } catch (err) { alert("Gagal menghapus."); }
        }
    };

    return (
        <div style={{ display: 'flex', backgroundColor: '#000', minHeight: '100vh' }}>
            <SidebarAdmin />
            <div style={{ marginLeft: '250px', padding: '40px', width: '100%', color: '#fff' }}>
                <h2 style={{ borderLeft: '5px solid #a20000', paddingLeft: '15px' }}>MANAJEMEN LOOKBOOK</h2>
                
                <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', margin: '30px 0' }}>
                    <input style={s.input} placeholder="Nama Gaya" value={name} onChange={e => setName(e.target.value)} required />
                    <input type="file" style={s.input} onChange={e => setImageFile(e.target.files[0])} required />
                    <button style={s.btn}>UNGGAH</button>
                </form>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
                    {gallery.map(item => (
                        <div key={item.id} style={{ background: '#111', borderRadius: '8px', overflow: 'hidden', position: 'relative' }}>
                            <img src={`http://localhost:8000/storage/${item.image_url}`} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
                            <div style={{ padding: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '13px' }}>{item.name}</span>
                                <button onClick={() => handleDelete(item.id)} style={{ background: 'none', border: 'none', color: '#a20000', cursor: 'pointer' }}>Hapus</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const s = {
    input: { flex: 1, padding: '12px', background: '#111', border: '1px solid #333', color: '#fff', borderRadius: '4px' },
    btn: { background: '#a20000', color: '#fff', border: 'none', padding: '0 25px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }
};

export default ManageGallery;