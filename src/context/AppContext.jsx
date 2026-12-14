import { createContext, useContext, useState, useEffect } from 'react';
import {
  subscribeCollection, addItem, updateItem, deleteItem,
  addOrder, seedCollection, seedSettings, subscribeSettings, saveSettings
} from '../firebaseService';

import initialFarmers    from '../data/farmers.json';
import initialProducts   from '../data/products.json';
import initialOrders     from '../data/orders.json';
import initialBuyers     from '../data/buyers.json';
import initialArticles   from '../data/articles.json';
import initialNews       from '../data/news.json';
import initialCategories from '../data/categories.json';
import initialSettings   from '../data/settings.json';

const AppContext = createContext();

const DEFAULT_SETTINGS = {
  siteName:  initialSettings.siteName  || 'AgriConnect',
  tagline:   initialSettings.tagline   || 'Smart Agriculture Marketplace',
  email:     initialSettings.email     || '',
  phone:     initialSettings.phone     || '',
  address:   initialSettings.address   || '',
  facebook:  initialSettings.socialMedia?.facebook || '',
  telegram:  initialSettings.socialMedia?.telegram || '',
  twitter:   initialSettings.socialMedia?.twitter  || '',
  language:  initialSettings.language  || 'en',
  theme:     initialSettings.theme     || 'light',
};

async function seedAll() {
  await Promise.all([
    seedCollection('farmers',    initialFarmers),
    seedCollection('products',   initialProducts),
    seedCollection('orders',     initialOrders),
    seedCollection('buyers',     initialBuyers),
    seedCollection('articles',   initialArticles),
    seedCollection('news',       initialNews),
    seedCollection('categories', initialCategories),
    seedSettings(DEFAULT_SETTINGS),
  ]);
}

export function AppProvider({ children }) {
  const [theme, setTheme]       = useState(() => localStorage.getItem('theme') || 'light');
  const [language, setLanguage] = useState(() => localStorage.getItem('language') || 'en');
  const [cart, setCart]         = useState(() => JSON.parse(localStorage.getItem('cart') || '[]'));
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem('wishlist') || '[]'));
  const [notification, setNotification] = useState(null);
  const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem('isAdmin') === 'true');

  // Firestore-backed collections
  const [farmers,    setFarmers]    = useState([]);
  const [products,   setProducts]   = useState([]);
  const [orders,     setOrders]     = useState([]);
  const [buyers,     setBuyers]     = useState([]);
  const [articles,   setArticles]   = useState([]);
  const [news,       setNews]       = useState([]);
  const [categories, setCategories] = useState([]);
  const [settings,   setSettings]   = useState(DEFAULT_SETTINGS);
  const [users,      setUsers]      = useState([]); // registered buyers & farmers
  const [dbReady,    setDbReady]    = useState(false);

  // Seed then subscribe
  useEffect(() => {
    seedAll()
      .catch(err => console.error('Firestore seed error:', err))
      .finally(() => setDbReady(true));
  }, []);

  useEffect(() => {
    if (!dbReady) return;
    const unsubs = [
      subscribeCollection('farmers',    setFarmers),
      subscribeCollection('products',   setProducts),
      subscribeCollection('orders',     setOrders, 'date'),
      subscribeCollection('buyers',     setBuyers),
      subscribeCollection('articles',   setArticles),
      subscribeCollection('news',       setNews),
      subscribeCollection('categories', setCategories),
      subscribeSettings(setSettings),
      subscribeCollection('users', setUsers),
    ];
    return () => unsubs.forEach(u => u());
  }, [dbReady]);

  // Theme driven by settings (admin can change default)
  useEffect(() => {
    const t = settings.theme || theme;
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem('theme', t);
  }, [settings.theme]);

  useEffect(() => { localStorage.setItem('language', language); }, [language]);
  useEffect(() => { localStorage.setItem('cart',     JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('wishlist', JSON.stringify(wishlist)); }, [wishlist]);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  };

  // ── Cart ──────────────────────────────────────────────────────
  const addToCart = (product, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { ...product, qty }];
    });
    showNotification(`${product.name} added to cart`);
  };
  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const updateQty = (id, qty) => {
    if (qty < 1) return removeFromCart(id);
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
  };
  const clearCart  = () => setCart([]);
  const cartTotal  = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cartCount  = cart.reduce((sum, i) => sum + i.qty, 0);

  // ── Wishlist ──────────────────────────────────────────────────
  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) {
        showNotification(`${product.name} removed from wishlist`, 'info');
        return prev.filter(i => i.id !== product.id);
      }
      showNotification(`${product.name} added to wishlist`);
      return [...prev, product];
    });
  };
  const isWishlisted = (id) => wishlist.some(i => i.id === id);

  // ── Buyer self-registration ───────────────────────────────────
  const registerBuyer = async (formData) => {
    const newUser = {
      id:          Date.now(),
      name:        formData.name,
      email:       formData.email,
      phone:       formData.phone,
      username:    formData.username,
      password:    formData.password,
      role:        'buyer',
      joinedDate:  new Date().toISOString().split('T')[0],
    };
    // Save to users collection (for login)
    await addItem('users', newUser);
    // Also save to buyers collection (for admin dashboard)
    await addItem('buyers', {
      ...newUser,
      region:      '',
      totalOrders: 0,
    });
    showNotification('Account created! You can now log in.');
    return newUser;
  };
  const registerFarmer = async (formData) => {
    const newFarmer = {
      id:         Date.now(),
      name:       formData.name,
      farmName:   formData.farmName,
      region:     formData.region,
      contact:    formData.phone,
      email:      formData.email,
      username:   formData.username,
      password:   formData.password,
      bio:        '',
      experience: 0,
      verified:   false,
      products:   [],
      rating:     0,
      farmPhotos: formData.farmPhotos || [],
      photo:      formData.photo ||
                  `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name)}&background=4caf50&color=fff`,
      joinedDate: new Date().toISOString().split('T')[0],
      status:     'pending',
    };
    await addItem('farmers', newFarmer);
    showNotification('Registration submitted! Admin will review your profile.');
    return newFarmer;
  };

  // ── Place order ───────────────────────────────────────────────
  const placeOrder = async (formData) => {
    const trackingNumber = 'AGR-' + Math.random().toString(36).toUpperCase().slice(2, 8);
    const newOrder = {
      id:             Date.now(),
      trackingNumber,
      buyerName:      formData.name,
      phone:          formData.phone,
      address:        formData.address,
      region:         formData.region,
      paymentMethod:  formData.payment,
      note:           formData.note || '',
      items:          cart.map(i => ({ id: i.id, name: i.name, qty: i.qty, price: i.price })),
      total:          cartTotal,
      status:         'pending',
      date:           new Date().toISOString(),
      receipt:        formData.receipt || null,
    };
    await addOrder(newOrder);
    clearCart();
    showNotification('Order placed successfully!');
    return newOrder;
  };

  // ── Admin settings save ───────────────────────────────────────
  const updateSettings = async (newSettings) => {
    await saveSettings(newSettings);
    setSettings(newSettings);
    showNotification('Settings saved successfully!');
  };

  // ── Firestore-synced setters ──────────────────────────────────
  function makeFirestoreSetter(collectionName, localSetter) {
    const getKey = (item) => String(item.id ?? item._docId);
    const getDocId = (item) => String(item._docId || item.id);
    const handleWriteError = (err) => {
      console.error(`Firestore sync error (${collectionName}):`, err);
      showNotification('Failed to save changes to database', 'error');
    };

    return (updaterOrArray) => {
      localSetter(prev => {
        const next = typeof updaterOrArray === 'function' ? updaterOrArray(prev) : updaterOrArray;
        const prevByKey = new Map(prev.map(i => [getKey(i), i]));
        const nextKeys = new Set(next.map(getKey));
        for (const item of next) {
          const key = getKey(item);
          const clean = Object.fromEntries(Object.entries(item).filter(([k]) => k !== '_docId'));
          const prevItem = prevByKey.get(key);
          if (!prevItem) {
            addItem(collectionName, clean).catch(handleWriteError);
          } else if (JSON.stringify(prevItem) !== JSON.stringify(item)) {
            const docId = getDocId(prevItem) || getDocId(item);
            updateItem(collectionName, clean, docId).catch(handleWriteError);
          }
        }
        for (const [key, prevItem] of prevByKey.entries()) {
          if (!nextKeys.has(key)) {
            deleteItem(collectionName, key, getDocId(prevItem)).catch(handleWriteError);
          }
        }
        return next;
      });
    };
  }

  // ── Admin auth ────────────────────────────────────────────────
  const adminLogin = (username, password) => {
    if (username === 'admin' && password === 'admin123') {
      localStorage.setItem('isAdmin', 'true');
      setIsAdmin(true);
      return true;
    }
    return false;
  };
  const adminLogout = () => {
    localStorage.removeItem('isAdmin');
    setIsAdmin(false);
  };

  // ── Farmer login ──────────────────────────────────────────────
  const [currentFarmer, setCurrentFarmer] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem('currentFarmer') || 'null'); } catch { return null; }
  });

  const farmerLogin = (username, password) => {
    // Check farmers
    const farmer = farmers.find(f => f.username === username && f.password === password);
    if (farmer) {
      sessionStorage.setItem('currentFarmer', JSON.stringify(farmer));
      setCurrentFarmer(farmer);
      return farmer;
    }
    // Check registered buyers/users
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      sessionStorage.setItem('currentFarmer', JSON.stringify(user));
      setCurrentFarmer(user);
      return user;
    }
    return null;
  };

  const farmerLogout = () => {
    sessionStorage.removeItem('currentFarmer');
    setCurrentFarmer(null);
  };

  return (
    <AppContext.Provider value={{
      theme, toggleTheme,
      language, setLanguage,
      cart, addToCart, removeFromCart, updateQty, clearCart, cartTotal, cartCount,
      wishlist, toggleWishlist, isWishlisted,
      notification, showNotification,
      isAdmin, adminLogin, adminLogout,
      currentFarmer, farmerLogin, farmerLogout,
      dbReady,
      settings, updateSettings,
      farmers,    setFarmers:    makeFirestoreSetter('farmers',    setFarmers),
      products,   setProducts:   makeFirestoreSetter('products',   setProducts),
      orders,     setOrders:     makeFirestoreSetter('orders',     setOrders),
      buyers,     setBuyers:     makeFirestoreSetter('buyers',     setBuyers),
      articles,   setArticles:   makeFirestoreSetter('articles',   setArticles),
      news,       setNews:       makeFirestoreSetter('news',       setNews),
      categories, setCategories: makeFirestoreSetter('categories', setCategories),
      placeOrder,
      registerFarmer,
      registerBuyer,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
