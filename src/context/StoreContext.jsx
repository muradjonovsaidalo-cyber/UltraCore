import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react';
import {
  fetchLiveCatalog,
  fetchCurrencyRates,
  CPU_REFERENCE_LIST,
} from '../services/api';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  products: 'ultracore_products_v5',
  favorites: 'ultracore_favorites_v2',
  cart: 'ultracore_cart_v2',
  compare: 'ultracore_compare_v1',
  orders: 'ultracore_orders_v1',
  theme: 'ultracore_theme_v1',
};

const CURRENCY_META = {
  USD: { symbol: '$', label: 'USD' },
  UZS: { symbol: 'сум', label: 'UZS' },
  RUB: { symbol: '₽', label: 'RUB' },
  EUR: { symbol: '€', label: 'EUR' },
};

const EXTRA_BENCHMARKS = [
  { match: 'exynos 8895', singleCore: 510, multiCore: 1480 },
  { match: 'dimensity 800u', singleCore: 685, multiCore: 1850 },
  { match: 'snapdragon 712', singleCore: 384, multiCore: 1420 },
  { match: 'snapdragon 662', singleCore: 311, multiCore: 1397 },
  { match: 'exynos 9820', singleCore: 1008, multiCore: 2710 },
  { match: 'a11 bionic', singleCore: 1093, multiCore: 1828 },
  { match: 'a15 bionic', singleCore: 2332, multiCore: 5661 },
  { match: '8 gen 1', singleCore: 1720, multiCore: 4300 },
  { match: 'i7-8550u', singleCore: 1296, multiCore: 3419 },
  { match: 'i7-1065g7', singleCore: 1564, multiCore: 4410 },
  { match: 'i7-1360p', singleCore: 2463, multiCore: 10125 },
  { match: 'i9-12900h', singleCore: 2426, multiCore: 11894 },
  { match: 'm1 pro', singleCore: 2409, multiCore: 12440 },
];

export function resolveProductBenchmark(product) {
  if (product?.benchmark?.multiCore && product?.benchmark?.singleCore) {
    return product.benchmark;
  }

  const cpuLower = (product?.specs?.cpu || '').toLowerCase();

  const fromRef = CPU_REFERENCE_LIST.find((item) =>
    item.match.some((alias) => cpuLower.includes(alias))
  );
  if (fromRef) {
    return { singleCore: fromRef.singleCore, multiCore: fromRef.multiCore };
  }

  const fromExtra = EXTRA_BENCHMARKS.find((item) =>
    cpuLower.includes(item.match)
  );
  if (fromExtra) {
    return { singleCore: fromExtra.singleCore, multiCore: fromExtra.multiCore };
  }

  const score = Number(product?.cpuScore) || 5.0;
  return {
    singleCore: Math.round(score * 260),
    multiCore: Math.round(score * 1000),
  };
}

function readJsonStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [rates, setRates] = useState({
    USD: 1,
    UZS: 12800,
    RUB: 90,
    EUR: 0.92,
    updatedAt: '',
  });
  const [ratesStatus, setRatesStatus] = useState('loading');
  const [toasts, setToasts] = useState([]);

  const [theme, setTheme] = useState(
    () => localStorage.getItem(STORAGE_KEYS.theme) || 'dark'
  );
  const [favorites, setFavorites] = useState(() =>
    readJsonStorage(STORAGE_KEYS.favorites, [])
  );
  const [cart, setCart] = useState(() =>
    readJsonStorage(STORAGE_KEYS.cart, [])
  );
  const [compareIds, setCompareIds] = useState(() =>
    readJsonStorage(STORAGE_KEYS.compare, [])
  );
  const [orders, setOrders] = useState(() =>
    readJsonStorage(STORAGE_KEYS.orders, [])
  );

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = 'info') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
      setTimeout(() => {
        dismissToast(id);
      }, 2800);
    },
    [dismissToast]
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const loadFromApi = useCallback(async (forceRefresh = false) => {
    setLoading(true);
    setApiError('');
    try {
      if (!forceRefresh) {
        const parsed = readJsonStorage(STORAGE_KEYS.products, null);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProducts(parsed);
          setLoading(false);
          return;
        }
      }
      const liveItems = await fetchLiveCatalog();
      setProducts(liveItems);
      localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(liveItems));
    } catch (err) {
      setApiError(err.message || 'Ошибка загрузки данных');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFromApi(false);
  }, [loadFromApi]);

  useEffect(() => {
    let active = true;
    setRatesStatus('loading');
    fetchCurrencyRates()
      .then((data) => {
        if (active) {
          setRates(data);
          setRatesStatus('ready');
        }
      })
      .catch(() => {
        if (active) {
          setRatesStatus('error');
        }
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.compare, JSON.stringify(compareIds));
  }, [compareIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    if (products.length > 0) {
      localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
    }
  }, [products]);

  const convertPrice = useCallback(
    (priceUsd) => Math.round(priceUsd * (rates[currency] || 1)),
    [currency, rates]
  );

  const formatPrice = useCallback(
    (priceUsd) => {
      const formatted = convertPrice(priceUsd).toLocaleString('ru-RU');
      if (currency === 'USD') return `$${formatted}`;
      if (currency === 'EUR') return `€${formatted}`;
      return `${formatted} ${CURRENCY_META[currency].symbol}`;
    },
    [currency, convertPrice]
  );

  const toggleFavorite = (productId) => {
    setFavorites((prev) => {
      const exists = prev.includes(productId);
      showToast(
        exists ? 'Убрано из избранного' : 'Добавлено в избранное',
        exists ? 'info' : 'success'
      );
      return exists
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
    });
  };

  const toggleCompare = (productId) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        showToast('Убрано из сравнения', 'info');
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 3) {
        showToast('Можно сравнивать максимум 3 устройства', 'warn');
        return prev;
      }
      showToast('Добавлено к сравнению', 'success');
      return [...prev, productId];
    });
  };

  const clearCompare = () => {
    setCompareIds([]);
    showToast('Список сравнения очищен', 'info');
  };

  const addToCart = (product, colorName = 'Чёрный') => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === product.id && item.colorName === colorName
      );
      if (idx !== -1) {
        return prev.map((item, i) =>
          i === idx ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          image: product.image,
          priceUsd: product.priceUsd,
          colorName,
          quantity: 1,
        },
      ];
    });
    showToast(`${product.name} добавлен в корзину`, 'success');
  };

  const updateCartQuantity = (productId, colorName, nextQty) => {
    if (nextQty <= 0) {
      removeCartItem(productId, colorName);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.colorName === colorName
          ? { ...item, quantity: nextQty }
          : item
      )
    );
  };

  const removeCartItem = (productId, colorName) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(item.productId === productId && item.colorName === colorName)
      )
    );
    showToast('Товар удалён из корзины', 'info');
  };

  const clearCart = () => setCart([]);

  const placeOrder = ({ fullName, phone, address }) => {
    const totalUsd = cart.reduce(
      (sum, item) => sum + item.priceUsd * item.quantity,
      0
    );
    const order = {
      id: `UC-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      customer: fullName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      items: cart,
      totalUsd,
    };
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    showToast(`Заказ ${order.id} успешно оформлен`, 'success');
    return order;
  };

  const createProduct = (data) => {
    const newItem = {
      id: `custom-${Date.now()}`,
      name: data.name.trim(),
      brand: data.brand?.trim() || 'Custom',
      category: data.category,
      priceUsd: Number(data.priceUsd) || 0,
      rating: 5.0,
      image:
        data.image?.trim() ||
        'https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/thumbnail.webp',
      images: [
        data.image?.trim() ||
          'https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/thumbnail.webp',
      ],
      description: data.description.trim(),
      specs: {
        cpu: data.cpu.trim(),
        architecture: data.architecture,
        ram: data.ram.trim(),
        storage: data.storage.trim(),
      },
      cpuScore: Number(data.cpuScore) || 8.0,
      thermalRating: {
        label: data.thermalLabel || 'Хороший',
        level:
          data.thermalLabel === 'Отличный'
            ? 'excellent'
            : data.thermalLabel === 'Средний'
            ? 'medium'
            : 'good',
        percent:
          data.thermalLabel === 'Отличный'
            ? 90
            : data.thermalLabel === 'Средний'
            ? 62
            : 78,
      },
      colors: [
        { name: 'Чёрный', hex: '#18181b' },
        { name: 'Серебристый', hex: '#d4d4d8' },
      ],
      source: 'custom',
    };
    setProducts((prev) => [newItem, ...prev]);
    showToast(`«${newItem.name}» добавлен в каталог`, 'success');
  };

  const updateProduct = (id, data) => {
    setProducts((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        return {
          ...item,
          name: data.name.trim(),
          brand: data.brand?.trim() || item.brand,
          category: data.category,
          priceUsd: Number(data.priceUsd) || item.priceUsd,
          image: data.image?.trim() || item.image,
          images: [data.image?.trim() || item.image],
          description: data.description.trim(),
          specs: {
            cpu: data.cpu.trim(),
            architecture: data.architecture,
            ram: data.ram.trim(),
            storage: data.storage.trim(),
          },
          cpuScore: Number(data.cpuScore) || item.cpuScore,
          thermalRating: {
            label: data.thermalLabel || item.thermalRating.label,
            level:
              data.thermalLabel === 'Отличный'
                ? 'excellent'
                : data.thermalLabel === 'Средний'
                ? 'medium'
                : 'good',
            percent:
              data.thermalLabel === 'Отличный'
                ? 90
                : data.thermalLabel === 'Средний'
                ? 62
                : 78,
          },
        };
      })
    );
    showToast('Изменения сохранены', 'success');
  };

  const deleteProduct = (id) => {
    setProducts((prev) => {
      const next = prev.filter((item) => item.id !== id);
      localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(next));
      return next;
    });
    setFavorites((prev) => prev.filter((favId) => favId !== id));
    setCart((prev) => prev.filter((item) => item.productId !== id));
    setCompareIds((prev) => prev.filter((cmpId) => cmpId !== id));
    showToast('Устройство удалено из каталога', 'info');
  };

  const resetCatalogFromApi = async () => {
    localStorage.removeItem(STORAGE_KEYS.products);
    await loadFromApi(true);
    showToast('Каталог обновлён из API', 'success');
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        products,
        loading,
        apiError,
        currency,
        setCurrency,
        rates,
        ratesStatus,
        convertPrice,
        formatPrice,
        theme,
        toggleTheme,
        favorites,
        toggleFavorite,
        compareIds,
        toggleCompare,
        clearCompare,
        cart,
        totalCartCount,
        addToCart,
        updateCartQuantity,
        removeCartItem,
        clearCart,
        orders,
        placeOrder,
        createProduct,
        updateProduct,
        deleteProduct,
        resetCatalogFromApi,
        toasts,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
  