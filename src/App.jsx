import React, { createContext, useContext, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart, Star, Zap, Crown, Home as HomeIcon, X, Trash2, Plus, Minus,
  Send, ChevronLeft, ChevronRight, MessageCircle, Check, ArrowRight
} from 'lucide-react';
import './index.css';

// --- 1. CART CONTEXT ---
const CartContext = createContext();

const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};

const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (item) => {
    setCartItems(prev => {
      const existingItem = prev.find(i => i.id === item.id);
      if (existingItem) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => setCartItems(prev => prev.filter(item => item.id !== id));

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) {
      removeFromCart(id);
      return;
    }
    setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const clearCart = () => setCartItems([]);

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (parseInt(item.price.replace(/[^\d]/g, '')) * item.quantity), 0);
  };

  const checkout = async () => {
    if (cartItems.length === 0) return;

    const BOT_TOKEN = "7864335552:AAH9fN77E8Yy1hK0f_Y7Y7Y7Y7Y7Y7Y7Y7Y"; // O'zingizniki bilan almashtiring
    const CHAT_ID = "634842123"; // O'zingizniki bilan almashtiring

    let message = "🛍️ *Yangi buyurtma!*\n\n";
    cartItems.forEach((item, index) => {
      message += `${index + 1}. *${item.title}*\n   ⤷ ${item.amount} (${item.quantity} ta) - ${item.price}\n`;
    });

    const total = getCartTotal();
    message += `\n💰 *Umumiy summa:* ${total.toLocaleString()} UZS`;

    try {
      const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: CHAT_ID, text: message, parse_mode: 'Markdown' })
      });

      if (response.ok) {
        alert("Buyurtmangiz muvaffaqiyatli yuborildi! ✅");
        clearCart();
      } else { throw new Error(); }
    } catch (error) {
      const encodedMessage = encodeURIComponent(message.replace(/\*/g, ''));
      window.open(`https://t.me/qwertye_e?text=${encodedMessage}`, '_blank');
    }
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, getCartTotal, checkout }}>
      {children}
    </CartContext.Provider>
  );
};

// --- 2. DATA ---
const priceData = {
  robux: {
    title: "ROBUX PRICES",
    subtitle: "🟡 High Quality & Fast Delivery 🟡",
    icon: <ShoppingCart className="text-gradient" size={40} />,
    items: [
      { amount: "40 Robux", price: "10.000 UZS" },
      { amount: "80 Robux", price: "17.000 UZS" },
      { amount: "160 Robux", price: "35.000 UZS" },
      { amount: "240 Robux", price: "45.000 UZS" },
      { amount: "400 Robux", price: "70.000 UZS" },
      { amount: "500 Robux", price: "80.000 UZS" },
      { amount: "640 Robux", price: "120.000 UZS" },
      { amount: "800 Robux", price: "145.000 UZS" },
      { amount: "1000 Robux", price: "145.000 UZS" },
      { amount: "1700 Robux", price: "270.000 UZS" },
    ],
    footer: "Любой сумма робукс хам олиб берамиз лич келишамиз, арзон нархda"
  },
  stars: {
    title: "TELEGRAM STARS",
    subtitle: "🧡 Reliable Stars for Telegram 🧡",
    icon: <Star className="text-gradient" size={40} />,
    items: [
      { amount: "50 Stars", price: "10.000 UZS" },
      { amount: "75 Stars", price: "15.000 UZS" },
      { amount: "100 Stars", price: "20.000 UZS" },
      { amount: "150 Stars", price: "30.000 UZS" },
      { amount: "200 Stars", price: "40.000 UZS" },
      { amount: "300 Stars", price: "60.000 UZS" },
      { amount: "400 Stars", price: "80.000 UZS" },
      { amount: "500 Stars", price: "100.000 UZS" },
      { amount: "600 Stars", price: "115.000 UZS" },
      { amount: "1000 Stars", price: "200.000 UZS" },
    ],
    footer: "Bundan kopro osela kelishamiz 👌"
  },
  premium: {
    title: "TELEGRAM PREMIUM",
    subtitle: "🔵 Akkauntga kirmasdan 🔵",
    icon: <Crown className="text-gradient" size={40} />,
    items: [
      { amount: "3 Месяц", price: "155.000 UZS" },
      { amount: "6 Месяц", price: "215.000 UZS" },
      { amount: "1 Год", price: "380.000 UZS" },
    ],
    footer: "10 minut ichida loginlarsiz tushirib beramiz ✅"
  },
  ton: {
    title: "TON COIN",
    subtitle: "🤑 Crypto for the Future 🤑",
    icon: <Zap className="text-gradient" size={40} />,
    note: "🔴 TON NARXI HAR SOATDA TUSHIB📉 CHIQANI 📈UCHUN UNGA NARX QOYISH QIYIN ⛔️",
    footer: "⚡️ Narxini kelishamiz, ALBATTA ARZON NARXDA QBERAMA ✅"
  }
};

// --- 3. COMPONENTS ---

const Navbar = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, checkout } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  const navItems = [
    { name: 'HOME', path: '/', icon: <HomeIcon size={20} /> },
    { name: 'ROBUX', path: '/robux', icon: <ShoppingCart size={20} /> },
    { name: 'STARS', path: '/stars', icon: <Star size={20} /> },
    { name: 'TON', path: '/ton', icon: <Zap size={20} /> },
    { name: 'PREMIUM', path: '/premium', icon: <Crown size={20} /> },
  ];

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      <nav className="glass" style={{ position: 'sticky', top: '20px', margin: '0 20px', zIndex: 1000, padding: '10px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '40px', height: '40px', background: 'var(--gradient)', borderRadius: '10px', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', color: '#000' }}>S</div>
          <span style={{ fontWeight: 800, fontSize: '1.2rem', letterSpacing: '2px', color: '#fff' }}>SHOP</span>
        </Link>

        <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
          {navItems.map((item) => (
            <Link key={item.name} to={item.path} style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px', transition: 'color 0.3s' }}>
              {item.icon} {item.name}
            </Link>
          ))}

          <button onClick={() => setIsCartOpen(true)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', position: 'relative', display: 'flex', alignItems: 'center', marginLeft: '20px' }}>
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ position: 'absolute', top: '-8px', right: '-8px', background: 'var(--primary)', color: '#000', fontSize: '0.7rem', fontWeight: 'bold', width: '18px', height: '18px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                {cartCount}
              </motion.span>
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsCartOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(5px)', zIndex: 2000 }} />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }} style={{ position: 'fixed', top: 0, right: 0, bottom: 0, width: '100%', maxWidth: '400px', background: '#111', borderLeft: '1px solid var(--border)', zIndex: 2001, padding: '30px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>SAVAT</h2>
                <button onClick={() => setIsCartOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X size={24} /></button>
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
                        <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', color: '#ff4444', cursor: 'pointer', opacity: 0.6 }}><Trash2 size={18} /></button>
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
                  <button onClick={checkout} className="btn-primary" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', padding: '15px' }}>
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

const Carousel = () => {
  const images = [
    "https://images.unsplash.com/photo-1544636331-e268592033c2?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1631215462534-19266504a259?auto=format&fit=crop&w=1200&q=80"
  ];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((prev) => (prev + 1) % images.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: '500px', overflow: 'hidden', borderRadius: '30px', marginTop: '40px' }}>
      <AnimatePresence initial={false}>
        <motion.img key={index} src={images[index]} initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover' }} />
      </AnimatePresence>
      <div style={{ position: 'absolute', bottom: '0', left: '0', right: '0', background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)', padding: '40px' }}>
        <motion.h2 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} style={{ fontSize: '2.5rem', fontWeight: 800 }}>LUXURY <span className="text-gradient">COLLECTION</span></motion.h2>
        <p style={{ color: 'var(--text-muted)', maxWidth: '600px' }}>Experience the ultimate in speed and elegance. Our premium shop offers the best rates for all your digital needs.</p>
      </div>
      <button onClick={() => setIndex((prev) => (prev - 1 + images.length) % images.length)} style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', padding: '10px', cursor: 'pointer', color: '#fff' }}><ChevronLeft /></button>
      <button onClick={() => setIndex((prev) => (prev + 1) % images.length)} style={{ position: 'absolute', right: '20px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', padding: '10px', cursor: 'pointer', color: '#fff' }}><ChevronRight /></button>
    </div>
  );
};

// --- 4. PAGES ---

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
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{ fontSize: '4.5rem', fontWeight: 800, marginBottom: '20px', lineHeight: 1 }}>ONLINE <span className="text-gradient">SHOP</span></h1>
          <p style={{ fontSize: '1.4rem', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto 40px' }}>Reliable and affordable digital services. Fast delivery, 24/7 support.</p>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <Link to="/robux" className="btn-primary" style={{ padding: '15px 40px' }}>Start Shopping</Link>
          </div>
        </motion.div>
        <Carousel />
      </section>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', padding: '40px 0' }}>
        {categories.map((cat, idx) => (
          <Link key={cat.name} to={cat.path} style={{ textDecoration: 'none', color: 'inherit' }}>
            <motion.div whileHover={{ y: -10, borderColor: cat.color }} className="glass" style={{ padding: '30px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
              <div style={{ background: `${cat.color}22`, color: cat.color, padding: '15px', borderRadius: '15px' }}>{cat.icon}</div>
              <h3 style={{ fontWeight: 800 }}>{cat.name}</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>VIEW PRICES <ArrowRight size={14} /></div>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
};

const Prices = ({ type }) => {
  const data = priceData[type];
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState(null);

  const handleAddToCart = (item, idx) => {
    const itemId = `${type}-${idx}`;
    const shortTitle = data.title.replace(' PRICES', '').replace('TELEGRAM ', '');
    addToCart({ id: itemId, title: shortTitle, amount: item.amount, price: item.price });
    setAddedId(itemId);
    setTimeout(() => setAddedId(null), 2000);
  };

  return (
    <div className="container">
      <section style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ marginBottom: '20px' }}>{data.icon}</div>
          <h1 style={{ fontSize: '3rem', fontWeight: 800 }}>{data.title}</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>{data.subtitle}</p>
        </motion.div>
        <div className="glass" style={{ width: '100%', maxWidth: '700px', padding: '40px' }}>
          {data.items ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {data.items.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 20px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <span style={{ fontWeight: 600 }}>{item.amount}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{item.price}</span>
                    <button onClick={() => handleAddToCart(item, idx)} style={{ background: addedId === `${type}-${idx}` ? 'var(--secondary)' : 'var(--gradient)', border: 'none', borderRadius: '50%', width: '35px', height: '35px', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer', color: '#000' }}>
                      <AnimatePresence mode="wait">
                        {addedId === `${type}-${idx}` ? <motion.div key="check" initial={{ scale: 0 }} animate={{ scale: 1 }}><Check size={18} /></motion.div> : <motion.div key="cart" initial={{ scale: 0 }} animate={{ scale: 1 }}><ShoppingCart size={18} /></motion.div>}
                      </AnimatePresence>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : <p style={{ textAlign: 'center' }}>{data.note}</p>}
          <div style={{ marginTop: '30px', textAlign: 'center', color: 'var(--text-muted)' }}><p>{data.footer}</p></div>
        </div>
      </section>
    </div>
  );
};

// --- 5. APP MAIN ---

export default function App() {
  return (
    <Router>
      <CartProvider>
        <div className="app">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/robux" element={<Prices type="robux" />} />
              <Route path="/stars" element={<Prices type="stars" />} />
              <Route path="/ton" element={<Prices type="ton" />} />
              <Route path="/premium" element={<Prices type="premium" />} />
            </Routes>
          </main>
          <footer style={{ padding: '40px 0', textAlign: 'center', opacity: 0.5 }}>
            <p>© 2024 7 SABER SHOP. All rights reserved.</p>
          </footer>
        </div>
      </CartProvider>
    </Router>
  );
}
