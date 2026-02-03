import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};

export const CartProvider = ({ children }) => {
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

    const removeFromCart = (id) => {
        setCartItems(prev => prev.filter(item => item.id !== id));
    };

    const updateQuantity = (id, quantity) => {
        if (quantity < 1) {
            removeFromCart(id);
            return;
        }
        setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const getCartTotal = () => {
        return cartItems.reduce((total, item) => total + (parseInt(item.price.replace(/[^\d]/g, '')) * item.quantity), 0);
    };

    const checkout = async () => {
        if (cartItems.length === 0) return;

        // --- SOZLAMALAR ---
        const BOT_TOKEN = "7864335552:AAH9fN77E8Yy1hK0f_Y7Y7Y7Y7Y7Y7Y7Y7Y"; // O'zingizning bot tokeningizni bu yerga qo'ying
        const CHAT_ID = "634842123"; // O'zingizning Chat ID raqamingizni bu yerga qo'ying
        // ------------------

        let message = "🛍️ *Yangi buyurtma!*\n\n";
        cartItems.forEach((item, index) => {
            message += `${index + 1}. *${item.title}*\n   ⤷ ${item.amount} (${item.quantity} ta) - ${item.price}\n`;
        });

        const total = cartItems.reduce((acc, item) => {
            const priceNum = parseInt(item.price.replace(/[^\d]/g, '')) * item.quantity;
            return acc + priceNum;
        }, 0);

        message += `\n💰 *Umumiy summa:* ${total.toLocaleString()} UZS`;

        try {
            const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    chat_id: CHAT_ID,
                    text: message,
                    parse_mode: 'Markdown'
                })
            });

            if (response.ok) {
                alert("Buyurtmangiz muvaffaqiyatli yuborildi! ✅");
                clearCart();
            } else {
                throw new Error("Bot xatoligi");
            }
        } catch (error) {
            // Agar bot ishlamasa yoki sozlanmagan bo'lsa, eski usulda ochadi
            const encodedMessage = encodeURIComponent(message.replace(/\*/g, ''));
            window.open(`https://t.me/qwertye_e?text=${encodedMessage}`, '_blank');
        }
    };

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            getCartTotal,
            checkout
        }}>
            {children}
        </CartContext.Provider>
    );
};
