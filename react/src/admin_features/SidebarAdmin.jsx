import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const SidebarAdmin = () => {
  const location = useLocation();
  // State untuk menyimpan menu mana yang sedang di-hover
  const [hoveredPath, setHoveredPath] = useState(null);

  const s = {
    sidebar: {
      width: '250px',
      height: '100vh',
      backgroundColor: '#050505',
      padding: '24px',
      position: 'fixed',
      left: 0,
      top: 0,
      borderRight: '1px solid #1a1a1a',
      zIndex: 1000,
      display: 'flex',
      flexDirection: 'column'
    },
    logo: {
      fontSize: '22px',
      fontWeight: 'bold',
      color: '#fff',
      marginBottom: '40px',
      display: 'flex',
      alignItems: 'center',
      letterSpacing: '1.5px'
    },
    logoRed: { color: '#a20000' },
    navContainer: { display: 'flex', flexDirection: 'column', gap: '12px' },
    
    // Fungsi untuk mendapatkan style link secara dinamis
    getLinkStyle: (path) => {
      const isActive = location.pathname === path;
      const isHovered = hoveredPath === path;

      return {
        display: 'flex',
        alignItems: 'center',
        padding: '12px 16px',
        borderRadius: '8px',
        textDecoration: 'none',
        fontSize: '15px',
        fontWeight: isActive ? 'bold' : 'normal',
        // Transisi halus saat warna berubah
        transition: 'all 0.4s ease',
        // Warna teks: Merah jika aktif/hover, abu-abu jika diam
        color: isActive || isHovered ? '#fff' : '#888',
        // Background: Merah gelap jika aktif, transparan jika diam
        backgroundColor: isActive ? '#a20000' : isHovered ? '#1a0000' : 'transparent',
        // Efek geser sedikit ke kanan saat hover
        transform: isHovered ? 'translateX(8px)' : 'translateX(0)',
        borderLeft: isActive ? '4px solid #fff' : '4px solid transparent'
      };
    }
  };

  const menuItems = [
    { path: '/admin/dashboard', label: 'Dashboard' },
    { path: '/admin/services', label: 'Layanan' },
    { path: '/admin/appointments', label: 'Antrean' },
    { path: '/admin/gallery', label: 'Inspirasi Gaya (New)' },
  ];

  return (
    <div style={s.sidebar}>
      <div style={s.logo}>
        BARBER<span style={s.logoRed}>PRO</span>
      </div>
      
      <div style={s.navContainer}>
        {menuItems.map((item) => (
          <Link 
            key={item.path} 
            to={item.path} 
            style={s.getLinkStyle(item.path)}
            onMouseEnter={() => setHoveredPath(item.path)}
            onMouseLeave={() => setHoveredPath(null)}
          >
            {item.label}
          </Link>
        ))}
      </div>

      <div style={{ marginTop: 'auto', paddingBottom: '20px' }}>
        <Link 
          to="/admin/login" 
          style={{
            ...s.getLinkStyle('/admin/login'),
            backgroundColor: hoveredPath === '/admin/login' ? '#ff0000' : '#a20000',
            color: '#fff',
            textAlign: 'center',
            justifyContent: 'center'
          }}
          onMouseEnter={() => setHoveredPath('/admin/login')}
          onMouseLeave={() => setHoveredPath(null)}
          onClick={() => localStorage.removeItem('token')}
        >
          Keluar Sistem
        </Link>
      </div>
    </div>
  );
};

export default SidebarAdmin;