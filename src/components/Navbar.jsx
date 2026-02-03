import { Link } from 'react-router-dom';
import { ShoppingCart, Star, Zap, Crown, Home, X, Trash2, Plus, Minus, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

const Navbar = () => {
    const { cartItems, removeFromCart, updateQuantity, getCartTotal, checkout } = useCart();
    const [isCartOpen, setIsCartOpen] = useState(false);

    const navItems = [
        { name: 'HOME', path: '/', icon: <Home size={20} /> },
        { name: 'ROBUX', path: '/robux', icon: <ShoppingCart size={20} /> },
        { name: 'STARS', path: '/stars', icon: <Star size={20} /> },
        { name: 'TON', path: '/ton', icon: <Zap size={20} /> },
        { name: 'PREMIUM', path: '/premium', icon: <Crown size={20} /> },
    ];

    const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <>
            <nav className="glass" style={{
                position: 'sticky',
                top: '20px',
                margin: '0 20px',
                zIndex: 1000,
                padding: '10px 40px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: '20px'
            }}>
                <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        background: 'var(--gradient)',
                        borderRadius: '10px',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        fontWeight: 'bold',
                        color: '#000'
                    }}>S</div>
                    <span style={{ fontWeight: 800, fontSize: '1.2rem', letterSpacing: '2px', color: '#fff' }}>SHOP</span>
                </Link>

                <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            to={item.path}
                            style={{
                                textDecoration: 'none',
                                color: 'var(--text-muted)',
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                transition: 'color 0.3s'
                            }}
                            onMouseOver={(e) => e.target.style.color = '#fff'}
                            onMouseOut={(e) => e.target.style.color = 'var(--text-muted)'}
                        >
                            {item.icon}
                            {item.name}
                        </Link>
                    ))}

                    <button
                        onClick={() => setIsCartOpen(true)}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: '#fff',
                            cursor: 'pointer',
                            position: 'relative',
                            display: 'flex',
                            alignItems: 'center',
                            marginLeft: '20px'
                        }}
                    >
                        <ShoppingCart size={24} />
                        {cartCount > 0 && (
                            <motion.span
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                style={{
                                    position: 'absolute',
                                    top: '-8px',
                                    right: '-8px',
                                    background: 'var(--primary)',
                                    color: '#000',
                                    fontSize: '0.7rem',
                                    fontWeight: 'bold',
                                    width: '18px',
                                    height: '18px',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center'
                                }}
                            >
                                {cartCount}
                            </motion.span>
                        )}
                    </button>
                </div>
            </nav>

            <AnimatePresence>
                {isCartOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsCartOpen(false)}
                            style={{
                                position: 'fixed',
                                inset: 0,
                                background: 'rgba(0,0,0,0.8)',
                                backdropFilter: 'blur(5px)',
                                zIndex: 2000
                            }}
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            style={{
                                position: 'fixed',
                                top: 0,
                                right: 0,
                                bottom: 0,
                                width: '100%',
                                maxWidth: '400px',
                                background: '#111',
                                borderLeft: '1px solid var(--border)',
                                zIndex: 2001,
                                padding: '30px',
                                display: 'flex',
                                flexDirection: 'column'
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                                <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>SAVAT</h2>
                                <button onClick={() => setIsCartOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                                    <X size={24} />
                                </button>
                            </div>

                            <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                {cartItems.length === 0 ? (
                                    <div style={{ textAlign: 'center', marginTop: '50px', color: 'var(--text-muted)' }}>
                                        <ShoppingCart size={48} style={{ marginBottom: '20px', opacity: 0.2 }} />
                                        <p>Savatingiz bo'sh</p>
                                    </div>
                                ) : (
                                    cartItems.map((item) => (
                                        <div key={item.id} className="glass" style={{ padding: '15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                                <div>
                                                    <h4 style={{ fontSize: '0.9rem', color: 'var(--primary)' }}>{item.title}</h4>
                                                    <p style={{ fontSize: '1.1rem', fontWeight: 700 }}>{item.amount}</p>
                                                </div>
                                                <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', color: '#ff4444', cursor: 'pointer', opacity: 0.6 }}>
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', padding: '5px 10px' }}>
                                                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}><Minus size={14} /></button>
                                                    <span style={{ fontWeight: 600, minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                                                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}><Plus size={14} /></button>
                                                </div>
                                                <span style={{ fontWeight: 700 }}>{item.price}</span>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>

                            {cartItems.length > 0 && (
                                <div style={{ marginTop: '30px', borderTop: '1px solid var(--border)', paddingTop: '20px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                                        <span style={{ color: 'var(--text-muted)' }}>Umumiy summa:</span>
                                        <span style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--primary)' }}>{getCartTotal().toLocaleString()} UZS</span>
                                    </div>
                                    <button
                                        onClick={checkout}
                                        className="btn-primary"
                                        style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', padding: '15px' }}
                                    >
                                        <Send size={18} /> BUYURTMA BERISH
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
