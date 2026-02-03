import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Star, Zap, Crown, MessageCircle, Plus, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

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

const Prices = ({ type }) => {
    const data = priceData[type];
    const { addToCart } = useCart();
    const [addedId, setAddedId] = useState(null);

    const handleAddToCart = (item, idx) => {
        const itemId = `${type}-${idx}`;
        const shortTitle = data.title.replace(' PRICES', '').replace('TELEGRAM ', '');
        addToCart({
            id: itemId,
            title: shortTitle,
            amount: item.amount,
            price: item.price
        });
        setAddedId(itemId);
        setTimeout(() => setAddedId(null), 2000);
    };

    return (
        <div className="container">
            <section style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    style={{ textAlign: 'center', marginBottom: '40px' }}
                >
                    <div style={{ marginBottom: '20px' }}>{data.icon}</div>
                    <h1 style={{ fontSize: '3rem', fontWeight: 800 }}>{data.title}</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>{data.subtitle}</p>
                </motion.div>

                <div className="glass" style={{
                    width: '100%',
                    maxWidth: '700px',
                    padding: '40px',
                    position: 'relative'
                }}>
                    {data.items ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            {data.items.map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        padding: '15px 20px',
                                        background: 'rgba(255,255,255,0.02)',
                                        borderRadius: '12px',
                                        border: '1px solid rgba(255,255,255,0.05)'
                                    }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                        <span style={{ fontWeight: 600 }}>{item.amount}</span>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                        <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{item.price}</span>
                                        <button
                                            onClick={() => handleAddToCart(item, idx)}
                                            style={{
                                                background: addedId === `${type}-${idx}` ? 'var(--secondary)' : 'var(--gradient)',
                                                border: 'none',
                                                borderRadius: '50%',
                                                width: '35px',
                                                height: '35px',
                                                display: 'flex',
                                                justifyContent: 'center',
                                                alignItems: 'center',
                                                cursor: 'pointer',
                                                color: '#000',
                                                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                                            }}
                                        >
                                            <AnimatePresence mode="wait">
                                                {addedId === `${type}-${idx}` ? (
                                                    <motion.div
                                                        key="check"
                                                        initial={{ scale: 0, rotate: -45 }}
                                                        animate={{ scale: 1, rotate: 0 }}
                                                        exit={{ scale: 0 }}
                                                    >
                                                        <Check size={18} />
                                                    </motion.div>
                                                ) : (
                                                    <motion.div
                                                        key="plus"
                                                        initial={{ scale: 0 }}
                                                        animate={{ scale: 1 }}
                                                        exit={{ scale: 0 }}
                                                    >
                                                        <ShoppingCart size={18} />
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '40px' }}>
                            <p style={{ fontSize: '1.1rem', marginBottom: '20px' }}>{data.note}</p>
                        </div>
                    )}

                    <div style={{ marginTop: '30px', textAlign: 'center', color: 'var(--text-muted)' }}>
                        <p>{data.footer}</p>
                    </div>

                    <div style={{ marginTop: '40px', borderTop: '1px solid var(--border)', paddingTop: '30px' }}>
                        <h4 style={{ marginBottom: '20px' }}>Buyurma berish uchun:</h4>
                        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <a href="https://t.me/firka_11" target="_blank" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <MessageCircle size={18} /> @firka_11
                            </a>
                            <a href="https://t.me/qwertye_e" target="_blank" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <MessageCircle size={18} /> @qwertye_e
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Prices;
