import Carousel from '../components/Carousel';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star, Zap, Crown, ArrowRight } from 'lucide-react';

const Home = () => {
    const categories = [
        { name: 'ROBUX', path: '/robux', icon: <ShoppingCart size={24} />, color: '#FFD700' },
        { name: 'STARS', path: '/stars', icon: <Star size={24} />, color: '#FF8800' },
        { name: 'TON', path: '/ton', icon: <Zap size={24} />, color: '#0088FF' },
        { name: 'PREMIUM', path: '/premium', icon: <Crown size={24} />, color: '#FF00FF' },
    ];

    return (
        <div className="container" style={{ paddingTop: '40px' }}>
            <section style={{ padding: '40px 0' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: 'center', marginBottom: '60px' }}
                >
                    <h1 style={{ fontSize: '4.5rem', fontWeight: 800, marginBottom: '20px', lineHeight: 1 }}>
                        ONLINE <span className="text-gradient">SHOP</span>
                    </h1>
                    <p style={{ fontSize: '1.4rem', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto 40px' }}>
                        The most reliable and affordable shop for digital services. Fast delivery, 24/7 support.
                    </p>
                    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
                        <Link to="/robux" className="btn-primary" style={{ padding: '15px 40px', fontSize: '1.1rem' }}>
                            Start Shopping
                        </Link>
                        <Link to="/premium" style={{
                            padding: '15px 40px',
                            fontSize: '1.1rem',
                            textDecoration: 'none',
                            color: '#fff',
                            border: '1px solid var(--border)',
                            borderRadius: '12px',
                            fontWeight: 600,
                            background: 'rgba(255,255,255,0.05)'
                        }}>
                            View Premium
                        </Link>
                    </div>
                </motion.div>

                <Carousel />
            </section>

            <section style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '20px',
                padding: '40px 0'
            }}>
                {categories.map((cat, idx) => (
                    <Link key={cat.name} to={cat.path} style={{ textDecoration: 'none', color: 'inherit' }}>
                        <motion.div
                            whileHover={{ y: -10, borderColor: cat.color }}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="glass"
                            style={{
                                padding: '30px',
                                textAlign: 'center',
                                transition: 'all 0.3s ease',
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: '15px'
                            }}
                        >
                            <div style={{
                                background: `${cat.color}22`,
                                color: cat.color,
                                padding: '15px',
                                borderRadius: '15px'
                            }}>
                                {cat.icon}
                            </div>
                            <h3 style={{ fontWeight: 800 }}>{cat.name}</h3>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                VIEW PRICES <ArrowRight size={14} />
                            </div>
                        </motion.div>
                    </Link>
                ))}
            </section>

            <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', paddingBottom: '100px' }}>
                <div className="glass" style={{ padding: '40px', textAlign: 'center' }}>
                    <h3 style={{ marginBottom: '15px', color: 'var(--primary)' }}>Fast Delivery</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Get your orders within 10-15 minutes after payment.</p>
                </div>
                <div className="glass" style={{ padding: '40px', textAlign: 'center' }}>
                    <h3 style={{ marginBottom: '15px', color: 'var(--primary)' }}>Support 24/7</h3>
                    <p style={{ color: 'var(--text-muted)' }}>Our support team is always ready to help you.</p>
                </div>
                <div className="glass" style={{ padding: '40px', textAlign: 'center' }}>
                    <h3 style={{ marginBottom: '15px', color: 'var(--primary)' }}>Secure Payment</h3>
                    <p style={{ color: 'var(--text-muted)' }}>100% safe and secure transactions guaranteed.</p>
                </div>
            </section>
        </div>
    );
};

export default Home;
