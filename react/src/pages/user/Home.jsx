import React, { useEffect, useState } from 'react';
import api from '../../api/axios';

const Home = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [scrolled, setScrolled] = useState(false);

    // STATE UNTUK FITUR BOOKING
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedService, setSelectedService] = useState(null);
    const [bookingData, setBookingData] = useState({
        customer_name: '',
        date: '',
        time: ''
    });

    // Efek untuk mendeteksi scroll agar navbar berubah transparan/solid
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const galleryItems = [
        { id: 1, name: 'Classic Pompadour', img: 'https://images.unsplash.com/photo-1599351431247-f50915d0302b?q=80&w=500' },
        { id: 2, name: 'Modern Textured Fade', img: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=500' },
        { id: 3, name: 'Mullet Taper', img: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=500' },
        { id: 4, name: 'Buzz Cut Design', img: 'https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?q=80&w=500' },
        { id: 5, name: 'Side Part Quiff', img: 'https://images.unsplash.com/photo-1517832606299-7ae9b720a186?q=80&w=500' },
        { id: 6, name: 'Long Slick Back', img: 'https://images.unsplash.com/photo-1592647425447-18256421584b?q=80&w=500' },
    ];

    const reviews = [
        { id: 1, name: "Andi Wijaya", rating: 5, comment: "Potongan paling rapi yang pernah saya dapatkan. Pelayanan bintang 5!", date: "2 hari yang lalu" },
        { id: 2, name: "Budi Santoso", rating: 5, comment: "Tempatnya nyaman dan barbernya sangat profesional. Sangat direkomendasikan!", date: "1 minggu yang lalu" },
        { id: 3, name: "Citra Kirana", rating: 4, comment: "Bawa anak ke sini, hasilnya memuaskan dan pengerjaannya sabar sekali.", date: "3 minggu yang lalu" },
    ];

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const response = await api.get('/services');
                if (response.data && response.data.success) {
                    setServices(response.data.data);
                }
            } catch (err) {
                console.error("Gagal memuat layanan", err);
            } finally {
                setLoading(false);
            }
        };
        fetchServices();
    }, []);

    useEffect(() => {
        if (loading) return; 
        const observerOptions = { threshold: 0.1 };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-visible');
                }
            });
        }, observerOptions);

        const revealElements = document.querySelectorAll('.reveal');
        revealElements.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, [loading, services]);

    // FUNGSI SUBMIT BOOKING DENGAN KODE OTOMATIS
    const handleBookingSubmit = async (e) => {
        e.preventDefault();
        try {
            const formattedTime = bookingData.time.length === 5 ? `${bookingData.time}:00` : bookingData.time;
            const fullDateTime = `${bookingData.date} ${formattedTime}`;

            const response = await api.post('/appointments', {
                customer_name: bookingData.customer_name,
                service_id: selectedService.id,
                time: fullDateTime
            });

            if (response.data.success) {
                // MENGAMBIL KODE BOOKING DARI RESPONSE BACKEND
                const kodeBooking = response.data.data.booking_code;
                
                alert(`BOOKING BERHASIL!\n\nNama: ${bookingData.customer_name}\nKode Booking: ${kodeBooking}\n\nHarap simpan kode ini dan tunjukkan saat datang ke BARBERPRO.`);
                
                setIsModalOpen(false);
                setBookingData({ customer_name: '', date: '', time: '' });
            }
        } catch (err) {
            const errorMsg = err.response?.data?.message || "Gagal memproses booking.";
            alert("Terjadi kesalahan: " + errorMsg);
        }
    };

    return (
        <div style={styles.container}>
            <style>
                {`
                .nav-link { position: relative; padding: 5px 0; transition: color 0.3s ease; }
                .nav-link::after { 
                    content: ''; position: absolute; width: 0; height: 2px; 
                    bottom: 0; left: 0; background-color: #a20000; 
                    transition: width 0.3s ease; 
                }
                .nav-link:hover::after { width: 100%; }
                .nav-link:hover { color: #fff !important; }

                .nav-glow {
                    position: absolute; top: -10px; left: 50%; transform: translateX(-50%);
                    width: 150px; height: 40px; background: rgba(162, 0, 0, 0.2);
                    filter: blur(30px); border-radius: 50%; z-index: -1;
                }

                .reveal { opacity: 0; transform: translateY(40px); transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1); }
                .reveal-visible { opacity: 1; transform: translateY(0); }
                .delay-1 { transition-delay: 0.1s; }
                .delay-2 { transition-delay: 0.2s; }
                .delay-3 { transition-delay: 0.3s; }
                .service-card, .gallery-card, .review-card { transition: all 0.4s ease !important; position: relative; overflow: hidden; border-radius: 12px; }
                .service-card:hover, .gallery-card:hover { transform: translateY(-10px); border-color: #a20000 !important; box-shadow: 0 10px 30px rgba(162, 0, 0, 0.3); }
                .img-zoom { transition: transform 0.6s ease !important; }
                .service-card:hover .img-zoom, .gallery-card:hover .img-zoom { transform: scale(1.1); }
                .btn-animate { transition: all 0.3s ease !important; cursor: pointer; }
                .btn-animate:hover { background-color: #ff0000 !important; transform: scale(1.02); }
                
                .gallery-overlay { 
                    position: absolute; bottom: -100%; left: 0; width: 100%; height: 50%; 
                    background: linear-gradient(to top, rgba(162, 0, 0, 0.9), transparent);
                    display: flex; align-items: flex-end; padding: 20px; transition: 0.4s;
                }
                .gallery-card:hover .gallery-overlay { bottom: 0; }

                .custom-input {
                    width: 100%; padding: 12px; background: #111 !important; border: 1px solid #333 !important;
                    color: #fff !important; border-radius: 5px; outline: none; transition: 0.3s;
                }
                .custom-input:focus { border-color: #a20000 !important; box-shadow: 0 0 10px rgba(162, 0, 0, 0.2); }
                
                .date-input::-webkit-calendar-picker-indicator,
                .time-input::-webkit-calendar-picker-indicator {
                    filter: invert(1); cursor: pointer; opacity: 0.6;
                }

                .modal-overlay {
                    position: fixed; top: 0; left: 0; width: 100%; height: 100%;
                    background: rgba(0,0,0,0.85); display: flex; justify-content: center;
                    align-items: center; z-index: 2000; backdrop-filter: blur(5px);
                }
                .modal-content {
                    background: #080808; padding: 35px; border-radius: 15px;
                    border: 1px solid #a20000; width: 90%; max-width: 450px;
                    box-shadow: 0 0 30px rgba(162, 0, 0, 0.3);
                }
                `}
            </style>

            {/* MODAL BOOKING */}
            {isModalOpen && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3 style={{marginTop: 0, marginBottom: '25px', textAlign: 'center', letterSpacing: '2px'}}>
                            BOOKING: <span style={{color: '#a20000'}}>{selectedService?.name?.toUpperCase()}</span>
                        </h3>
                        <form onSubmit={handleBookingSubmit}>
                            <div style={{marginBottom: '20px'}}>
                                <label style={styles.modalLabel}>NAMA LENGKAP</label>
                                <input 
                                    className="custom-input" type="text" required 
                                    placeholder="Masukkan nama anda"
                                    value={bookingData.customer_name}
                                    onChange={(e) => setBookingData({...bookingData, customer_name: e.target.value})}
                                />
                            </div>
                            
                            <div style={{display: 'flex', gap: '15px', marginBottom: '25px'}}>
                                <div style={{flex: 1}}>
                                    <label style={styles.modalLabel}>TANGGAL</label>
                                    <input 
                                        className="custom-input date-input" type="date" required 
                                        value={bookingData.date}
                                        onChange={(e) => setBookingData({...bookingData, date: e.target.value})}
                                    />
                                </div>
                                <div style={{flex: 1}}>
                                    <label style={styles.modalLabel}>JAM</label>
                                    <input 
                                        className="custom-input time-input" type="time" required 
                                        value={bookingData.time}
                                        onChange={(e) => setBookingData({...bookingData, time: e.target.value})}
                                    />
                                </div>
                            </div>

                            <button type="submit" className="btn-animate" style={{...styles.btnHero, width: '100%', border: 'none', marginBottom: '10px', marginTop: '10px'}}>KONFIRMASI SEKARANG</button>
                            <button type="button" onClick={() => setIsModalOpen(false)} style={{background: 'none', border: 'none', color: '#555', width: '100%', cursor: 'pointer', fontSize: '12px'}}>BATALKAN</button>
                        </form>
                    </div>
                </div>
            )}

            {/* NAVBAR */}
            <nav style={{
                ...styles.navbar,
                backgroundColor: scrolled ? 'rgba(5, 5, 5, 0.95)' : 'transparent',
                backdropFilter: scrolled ? 'blur(10px)' : 'none',
                borderBottom: scrolled ? '1px solid #222' : '1px solid transparent',
            }}>
                <div className="nav-glow"></div>
                <h1 style={styles.logo}>BARBER<span style={{color: '#a20000'}}>PRO</span></h1>
                <div style={styles.navLinks}>
                    <a href="#about" className="nav-link" style={styles.link}>Tentang Kami</a>
                    <a href="#services" className="nav-link" style={styles.link}>Layanan</a>
                    <a href="#lookbook" className="nav-link" style={styles.link}>Inspirasi Gaya</a>
                    <a href="#reviews" className="nav-link" style={styles.link}>Ulasan</a>
                    <a href="#footer" className="nav-link" style={styles.link}>Kontak</a>
                    <button className="btn-animate" style={styles.btnBooking}>Booking Sekarang</button>
                </div>
            </nav>

            {/* HERO */}
            <header style={styles.hero}>
                <div style={styles.heroOverlay}>
                    <h2 style={styles.heroTitle}>Premium Barbershop Experience</h2>
                    <p style={styles.heroSub}>Sentuhan profesional untuk penampilan pria sejati.</p>
                    <a href="#services" className="btn-animate" style={styles.btnHero}>Eksplor Layanan</a>
                </div>
            </header>

            {/* PROFILE SECTION */}
            <section id="about" style={styles.profileSection}>
                <div style={styles.profileContainer} className="reveal">
                    <h4 style={styles.miniTitle}>ESTABLISHED 2016</h4>
                    <h2 style={styles.mainTitle}>LEBIH DARI SEKADAR POTONG RAMBUT</h2>
                    <div style={styles.shortUnderline}></div>
                    <p style={styles.description}>
                        Di <strong>BARBERPRO</strong>, kami bukan sekadar tukang cukur; kami adalah kurator gaya Anda.
                    </p>
                    <div style={styles.statsGrid}>
                        <div className="reveal delay-1" style={styles.statBox}>
                            <span style={styles.statNumber}>10+</span>
                            <span style={styles.statLabel}>Tahun Pengalaman</span>
                        </div>
                        <div className="reveal delay-2" style={styles.statBox}>
                            <span style={styles.statNumber}>5k+</span>
                            <span style={styles.statLabel}>Pelanggan Puas</span>
                        </div>
                        <div className="reveal delay-3" style={styles.statBox}>
                            <span style={styles.statNumber}>100%</span>
                            <span style={styles.statLabel}>Higienis & Steril</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* SERVICES SECTION */}
            <section id="services" style={styles.section}>
                <div style={styles.sectionHeader} className="reveal">
                    <h3 style={styles.sectionTitle}>Layanan Eksklusif</h3>
                    <div style={styles.underline}></div>
                </div>
                <div style={styles.grid}>
                    {loading ? (
                        <p style={{textAlign:'center', width:'100%'}}>Memuat layanan kami...</p>
                    ) : services.map((item, index) => (
                        <div key={item.id} className={`service-card reveal delay-${(index % 3) + 1}`} style={styles.card}>
                            <div style={styles.imageWrapper}>
                                <img 
                                    src={item.image_url} 
                                    alt={item.name} 
                                    className="img-zoom" 
                                    style={styles.cardImg} 
                                    onError={(e) => e.target.src = 'https://via.placeholder.com/500x500?text=Service'}
                                />
                            </div>
                            <div style={styles.cardBody}>
                                <h4 style={styles.serviceName}>{item.name}</h4>
                                <div style={styles.serviceMeta}>
                                    <span style={styles.price}>Rp {Number(item.price).toLocaleString('id-ID')}</span>
                                    <span style={styles.duration}>⏱ {item.duration}</span>
                                </div>
                                <button 
                                    className="btn-animate" 
                                    style={styles.btnOrder}
                                    onClick={() => { setSelectedService(item); setIsModalOpen(true); }}
                                >Pesan Layanan</button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* LOOKBOOK SECTION */}
            <section id="lookbook" style={{...styles.section, backgroundColor: '#050505'}}>
                <div style={styles.sectionHeader} className="reveal">
                    <h4 style={styles.miniTitle}>GALLERY PORTFOLIO</h4>
                    <h3 style={styles.sectionTitle}>Inspirasi Gaya Rambut</h3>
                    <div style={styles.underline}></div>
                </div>
                <div style={styles.galleryGrid}>
                    {galleryItems.map((item, index) => (
                        <div key={item.id} className={`gallery-card reveal delay-${(index % 3) + 1}`}>
                            <img src={item.img} alt={item.name} className="img-zoom" style={styles.galleryImg} />
                            <div className="gallery-overlay">
                                <span style={styles.galleryLabel}>{item.name}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* SECTION RATING/ULASAN */}
            <section id="reviews" style={{...styles.section, backgroundColor: '#000'}}>
                <div style={styles.sectionHeader} className="reveal">
                    <h4 style={styles.miniTitle}>TESTIMONIALS</h4>
                    <h3 style={styles.sectionTitle}>Apa Kata Mereka?</h3>
                    <div style={styles.underline}></div>
                </div>
                <div style={styles.grid}>
                    {reviews.map((rev, index) => (
                        <div key={rev.id} className={`review-card reveal delay-${(index % 3) + 1}`} style={styles.reviewBox}>
                            <div style={{ color: '#FFD700', marginBottom: '10px' }}>
                                {"★".repeat(rev.rating)}{"☆".repeat(5 - rev.rating)}
                            </div>
                            <p style={{ fontStyle: 'italic', color: '#ccc', marginBottom: '20px' }}>"{rev.comment}"</p>
                            <h5 style={{ color: '#fff', margin: 0 }}>{rev.name}</h5>
                            <span style={{ fontSize: '11px', color: '#555' }}>{rev.date}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* FOOTER */}
            <footer id="footer" style={styles.footer}>
                <div style={styles.footerGrid}>
                    <div>
                        <h4 style={styles.footerTitle}>BARBERPRO</h4>
                        <p style={styles.footerText}>Definisi ketampanan pria modern dimulai dari sini.</p>
                    </div>
                    <div>
                        <h4 style={styles.footerTitle}>Kontak</h4>
                        <div style={styles.footerItem}>📍 <span>Jl. Kemewahan No. 88, Jakarta</span></div>
                        <div style={styles.footerItem}>📞 <span>+62 812 9999 000</span></div>
                    </div>
                </div>
                <div style={styles.copyright}>© 2026 BARBERPRO PREMIUM. All Rights Reserved.</div>
            </footer>
        </div>
    );
};

const styles = {
    container: { fontFamily: "'Segoe UI', sans-serif", color: '#fff', scrollBehavior: 'smooth', backgroundColor: '#000', overflowX: 'hidden' },
    navbar: { 
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
        padding: '15px 8%', position: 'fixed', width: '100%', top: 0, 
        left: 0, zIndex: 1000, transition: 'all 0.4s ease' 
    },
    logo: { fontSize: '24px', fontWeight: '900', color: '#fff', letterSpacing: '2px' },
    navLinks: { display: 'flex', gap: '30px', alignItems: 'center' },
    link: { textDecoration: 'none', color: '#ccc', textTransform: 'uppercase', fontSize: '12px' },
    btnBooking: { backgroundColor: '#a20000', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '4px', fontWeight: 'bold' },
    hero: { height: '80vh', backgroundImage: 'url("https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=1474")', backgroundSize: 'cover', backgroundPosition: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' },
    heroOverlay: { backgroundColor: 'rgba(0,0,0,0.75)', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' },
    heroTitle: { fontSize: '50px', fontWeight: '900', textTransform: 'uppercase', color: '#fff' },
    heroSub: { fontSize: '18px', color: '#ddd' },
    btnHero: { alignSelf: 'center', padding: '15px 40px', backgroundColor: '#a20000', color: '#fff', textDecoration: 'none', fontWeight: 'bold', borderRadius: '4px' },
    profileSection: { padding: '100px 8%', backgroundColor: '#050505', textAlign: 'center' },
    profileContainer: { maxWidth: '900px', margin: '0 auto' },
    miniTitle: { color: '#a20000', fontSize: '13px', letterSpacing: '4px' },
    mainTitle: { fontSize: '38px', fontWeight: '900', color: '#fff' },
    shortUnderline: { width: '60px', height: '4px', backgroundColor: '#a20000', margin: '25px auto' },
    description: { color: '#999', fontSize: '18px', marginBottom: '50px' },
    statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '30px', padding: '40px 0', borderTop: '1px solid #1a1a1a', borderBottom: '1px solid #1a1a1a' },
    statBox: { textAlign: 'center' },
    statNumber: { fontSize: '36px', fontWeight: '900', color: '#a20000' },
    statLabel: { fontSize: '11px', color: '#555', textTransform: 'uppercase' },
    section: { padding: '100px 8%', backgroundColor: '#000' },
    sectionHeader: { textAlign: 'center', marginBottom: '60px' },
    sectionTitle: { fontSize: '30px', fontWeight: 'bold', textTransform: 'uppercase' },
    underline: { width: '60px', height: '3px', backgroundColor: '#a20000', margin: '0 auto 20px' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '35px' },
    card: { backgroundColor: '#080808', border: '1px solid #151515', borderRadius: '12px', overflow: 'hidden' },
    imageWrapper: { overflow: 'hidden', height: '240px' },
    cardImg: { width: '100%', height: '100%', objectFit: 'cover' },
    cardBody: { padding: '25px' },
    serviceName: { fontSize: '18px', fontWeight: 'bold', color: '#fff' },
    serviceMeta: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '15px' },
    price: { fontWeight: '900', color: '#a20000', fontSize: '20px' },
    duration: { fontSize: '12px', color: '#666' },
    btnOrder: { width: '100%', padding: '12px', background: 'transparent', border: '1px solid #a20000', color: '#fff', marginTop: '20px' },
    galleryGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' },
    galleryImg: { width: '100%', height: '350px', objectFit: 'cover', display: 'block' },
    galleryLabel: { color: '#fff', fontWeight: 'bold', fontSize: '16px', letterSpacing: '1px' },
    reviewBox: { backgroundColor: '#080808', padding: '30px', border: '1px solid #1a1a1a', textAlign: 'left' },
    footer: { backgroundColor: '#050505', padding: '70px 8% 30px' },
    footerGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px' },
    footerTitle: { color: '#a20000', marginBottom: '25px' },
    footerText: { color: '#555' },
    footerItem: { marginBottom: '15px', color: '#555' },
    copyright: { textAlign: 'center', color: '#333', fontSize: '11px', marginTop: '50px' },
    modalLabel: { display: 'block', fontSize: '11px', color: '#a20000', fontWeight: 'bold', marginBottom: '8px', letterSpacing: '1px' }
};

export default Home;