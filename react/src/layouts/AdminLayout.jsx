import React from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Scissors, 
  CalendarDays, 
  LogOut, 
  UserCircle,
  ChevronRight
} from 'lucide-react';

const AdminLayout = ({ children }) => {
    const navigate = useNavigate();
    const location = useLocation();
    
    const user = (() => {
        try {
            const userData = localStorage.getItem('user');
            if (userData && userData !== "undefined") {
                return JSON.parse(userData);
            }
        } catch (error) {
            console.error("Gagal membaca data user", error);
        }
        return null;
    })();

    const handleLogout = () => {
        localStorage.clear();
        navigate('/admin/login');
    };

    const menuItems = [
        { name: 'Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard size={20} /> },
        { name: 'Layanan', path: '/admin/services', icon: <Scissors size={20} /> },
        { name: 'Antrean', path: '/admin/appointments', icon: <CalendarDays size={20} /> },
    ];

    return (
        <div style={styles.container}>
            {/* SIDEBAR - DEEP BLACK THEME */}
            <aside style={styles.sidebar}>
                <div style={styles.logoContainer}>
                    <div style={styles.logoIcon}>B</div>
                    <h2 style={styles.logoText}>BARBER<span style={{color: '#a20000'}}>PRO</span></h2>
                </div>

                <nav style={styles.nav}>
                    {menuItems.map((item) => {
                        const active = location.pathname === item.path;
                        return (
                            <Link 
                                key={item.path} 
                                to={item.path} 
                                style={{
                                    ...styles.navLink,
                                    backgroundColor: active ? 'rgba(162, 0, 0, 0.15)' : 'transparent',
                                    color: active ? '#fff' : '#94a3b8',
                                    borderLeft: active ? '4px solid #a20000' : '4px solid transparent'
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    {React.cloneElement(item.icon, { color: active ? '#a20000' : '#64748b' })}
                                    <span style={{fontSize: '14px', fontWeight: active ? '700' : '500'}}>{item.name}</span>
                                </div>
                                {active && <ChevronRight size={16} color="#a20000" />}
                            </Link>
                        );
                    })}
                </nav>

                <div style={styles.sidebarFooter}>
                    <button onClick={handleLogout} style={styles.logoutBtn}>
                        <LogOut size={18} />
                        <span>Keluar Sistem</span>
                    </button>
                </div>
            </aside>

            {/* MAIN CONTENT AREA */}
            <div style={styles.main}>
                <header style={styles.header}>
                    <div style={styles.breadcrumb}>
                        <span style={{color: '#666'}}>PANEL ADMIN</span>
                        <span style={{color: '#444', margin: '0 8px'}}>/</span>
                        <span style={{color: '#fff', fontWeight: '700'}}>
                            {menuItems.find(i => i.path === location.pathname)?.name.toUpperCase() || 'CONTROL'}
                        </span>
                    </div>
                    
                    <div style={styles.userInfo}>
                        <div style={{textAlign: 'right'}}>
                            <div style={styles.userName}>{user?.name || 'Admin Barbershop'}</div>
                            <div style={styles.userRole}>SUPER ADMIN</div>
                        </div>
                        <div style={styles.avatar}>
                            <UserCircle size={32} color="#a20000" />
                        </div>
                    </div>
                </header>

                <main style={styles.content}>
                    {children}
                </main>
            </div>
        </div>
    );
};

const styles = {
    container: { display: 'flex', height: '100vh', width: '100vw', backgroundColor: '#000', overflow: 'hidden' },
    sidebar: { width: '260px', backgroundColor: '#050505', display: 'flex', flexDirection: 'column', borderRight: '1px solid #111' },
    logoContainer: { padding: '30px 24px', display: 'flex', alignItems: 'center', gap: '12px' },
    logoIcon: { backgroundColor: '#a20000', width: '32px', height: '32px', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: '#fff' },
    logoText: { fontSize: '18px', fontWeight: '900', margin: 0, letterSpacing: '1px', color: '#fff' },
    nav: { flex: 1, padding: '10px 0' },
    navLink: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', textDecoration: 'none', marginBottom: '4px', transition: '0.2s' },
    sidebarFooter: { padding: '20px' },
    logoutBtn: { width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '12px', backgroundColor: '#a20000', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '700', fontSize: '13px' },
    main: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' },
    header: { height: '70px', backgroundColor: '#050505', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 30px', borderBottom: '1px solid #111' },
    breadcrumb: { fontSize: '11px', letterSpacing: '1px', fontWeight: 'bold' },
    userInfo: { display: 'flex', alignItems: 'center', gap: '15px' },
    userName: { fontSize: '14px', fontWeight: '700', color: '#fff' },
    userRole: { fontSize: '10px', color: '#a20000', fontWeight: 'bold', letterSpacing: '1px' },
    avatar: { width: '35px', height: '35px', borderRadius: '50%', backgroundColor: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center' },
    content: { flex: 1, padding: '30px', overflowY: 'auto', backgroundColor: '#000' }
};

export default AdminLayout;