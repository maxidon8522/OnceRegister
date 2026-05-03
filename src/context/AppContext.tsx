import { createContext, useContext, useMemo, useState, ReactNode } from 'react';

export type Currency = '円' | '元' | 'ドル';

export interface Config {
  storeName: string;
  currency: Currency;
  eventName: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface TransactionItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Transaction {
  id: string;
  items: TransactionItem[];
  total: number;
  timestamp: number;
}

export interface ProductStats {
  productId: string;
  name: string;
  unitsSold: number;
  revenue: number;
  stock: number;
}

interface ActionResult {
  ok: boolean;
  error?: string;
}

interface AppState {
  config: Config;
  products: Product[];
  cart: CartItem[];
  transactions: Transaction[];
  setConfig: (config: Config) => void;
  createProduct: (name: string, price: number, stock: number) => ActionResult;
  updateProduct: (productId: string, name: string, price: number, stock: number) => ActionResult;
  deleteProduct: (productId: string) => void;
  addItem: (productId: string) => ActionResult;
  updateItemQuantity: (productId: string, quantity: number) => ActionResult;
  removeItem: (productId: string) => void;
  calculateTotal: () => number;
  completeTransaction: (cartItems?: CartItem[]) => ActionResult;
  getTransactions: () => Transaction[];
  updateTransaction: (transactionId: string, newItems: TransactionItem[]) => ActionResult;
  getProductStats: () => ProductStats[];
  clearCart: () => void;
  formatCurrency: (amount: number) => string;
}

const initialConfig: Config = {
  storeName: '山田屋台',
  eventName: '春の地域マルシェ',
  currency: '円',
};

const initialProducts: Product[] = [
  { id: 'p-1', name: '焼きそば', price: 500, stock: 30 },
  { id: 'p-2', name: 'フランクフルト', price: 300, stock: 20 },
  { id: 'p-3', name: 'ラムネ', price: 200, stock: 50 },
  { id: 'p-4', name: 'かき氷', price: 250, stock: 15 },
  { id: 'p-5', name: 'からあげ', price: 400, stock: 25 },
];

const sampleTimestamp = (hour: number, minute: number) => {
  const date = new Date();
  date.setHours(hour, minute, 0, 0);
  return date.getTime();
};

const initialTransactions: Transaction[] = [
  {
    id: 't-1',
    timestamp: sampleTimestamp(10, 5),
    items: [
      { productId: 'p-1', name: '焼きそば', price: 500, quantity: 2 },
      { productId: 'p-3', name: 'ラムネ', price: 200, quantity: 1 },
    ],
    total: 1200,
  },
  {
    id: 't-2',
    timestamp: sampleTimestamp(10, 12),
    items: [
      { productId: 'p-2', name: 'フランクフルト', price: 300, quantity: 1 },
      { productId: 'p-5', name: 'からあげ', price: 400, quantity: 1 },
    ],
    total: 700,
  },
  {
    id: 't-3',
    timestamp: sampleTimestamp(10, 20),
    items: [{ productId: 'p-4', name: 'かき氷', price: 250, quantity: 2 }],
    total: 500,
  },
];

const AppContext = createContext<AppState | undefined>(undefined);

const isValidInteger = (value: number) => Number.isInteger(value) && value >= 0;

const validateProductInput = (name: string, price: number, stock: number): string | null => {
  if (!name.trim()) return '商品名を入力してください。';
  if (!isValidInteger(price)) return '価格は0以上の整数で入力してください。';
  if (!isValidInteger(stock)) return '在庫数は0以上の整数で入力してください。';
  return null;
};

const sumItems = (items: TransactionItem[]) =>
  items.reduce((sum, item) => sum + item.price * item.quantity, 0);

export function AppProvider({ children }: { children: ReactNode }) {
  const [config, setConfigState] = useState<Config>(initialConfig);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);

  const productById = useMemo(
    () => new Map(products.map((product) => [product.id, product])),
    [products]
  );

  const formatCurrency = (amount: number) => {
    const value = amount.toLocaleString();
    return config.currency === 'ドル' ? `$${value}` : `${value}${config.currency}`;
  };

  const setConfig = (nextConfig: Config) => {
    setConfigState({
      storeName: nextConfig.storeName,
      eventName: nextConfig.eventName,
      currency: nextConfig.currency,
    });
  };

  const createProduct = (name: string, price: number, stock: number): ActionResult => {
    const error = validateProductInput(name, price, stock);
    if (error) return { ok: false, error };

    setProducts((prev) => [
      ...prev,
      {
        id: `p-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: name.trim(),
        price,
        stock,
      },
    ]);
    return { ok: true };
  };

  const updateProduct = (
    productId: string,
    name: string,
    price: number,
    stock: number
  ): ActionResult => {
    const error = validateProductInput(name, price, stock);
    if (error) return { ok: false, error };

    setProducts((prev) =>
      prev.map((product) =>
        product.id === productId ? { ...product, name: name.trim(), price, stock } : product
      )
    );
    return { ok: true };
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((product) => product.id !== productId));
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const addItem = (productId: string): ActionResult => {
    const product = productById.get(productId);
    if (!product) return { ok: false, error: '商品が見つかりません。' };
    if (product.stock <= 0) return { ok: false, error: '在庫がありません。' };

    const currentQuantity = cart.find((item) => item.productId === productId)?.quantity ?? 0;
    if (currentQuantity + 1 > product.stock) {
      return { ok: false, error: `${product.name}の在庫が不足しています。` };
    }

    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { productId, quantity: 1 }];
    });
    return { ok: true };
  };

  const updateItemQuantity = (productId: string, quantity: number): ActionResult => {
    if (quantity <= 0) {
      removeItem(productId);
      return { ok: true };
    }

    const product = productById.get(productId);
    if (!product) return { ok: false, error: '商品が見つかりません。' };
    if (!Number.isInteger(quantity)) return { ok: false, error: '数量は整数で入力してください。' };
    if (quantity > product.stock) return { ok: false, error: `${product.name}の在庫が不足しています。` };

    setCart((prev) =>
      prev.map((item) => (item.productId === productId ? { ...item, quantity } : item))
    );
    return { ok: true };
  };

  const removeItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const calculateTotal = () =>
    cart.reduce((sum, item) => {
      const product = productById.get(item.productId);
      return product ? sum + product.price * item.quantity : sum;
    }, 0);

  const completeTransaction = (cartItems = cart): ActionResult => {
    if (cartItems.length === 0) return { ok: false, error: 'カートが空です。' };

    for (const item of cartItems) {
      const product = productById.get(item.productId);
      if (!product) return { ok: false, error: '商品が見つかりません。' };
      if (item.quantity > product.stock) {
        return { ok: false, error: `${product.name}の在庫が不足しています。` };
      }
    }

    const items: TransactionItem[] = cartItems.map((item) => {
      const product = productById.get(item.productId)!;
      return {
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
      };
    });

    setTransactions((prev) => [
      {
        id: `t-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        items,
        total: sumItems(items),
        timestamp: Date.now(),
      },
      ...prev,
    ]);

    setProducts((prev) =>
      prev.map((product) => {
        const cartItem = cartItems.find((item) => item.productId === product.id);
        return cartItem ? { ...product, stock: product.stock - cartItem.quantity } : product;
      })
    );
    setCart([]);
    return { ok: true };
  };

  const getTransactions = () => transactions;

  const updateTransaction = (transactionId: string, newItems: TransactionItem[]): ActionResult => {
    const target = transactions.find((transaction) => transaction.id === transactionId);
    if (!target) return { ok: false, error: '売上履歴が見つかりません。' };

    const normalizedItems = newItems
      .filter((item) => item.quantity > 0)
      .map((item) => ({ ...item, quantity: Math.floor(item.quantity) }));

    if (normalizedItems.length === 0) return { ok: false, error: '商品を1つ以上残してください。' };
    if (normalizedItems.some((item) => !Number.isInteger(item.quantity) || item.quantity < 0)) {
      return { ok: false, error: '数量は0以上の整数で入力してください。' };
    }

    const restoredStock = new Map<string, number>(
      products.map((product) => [product.id, product.stock])
    );
    for (const item of target.items) {
      if (restoredStock.has(item.productId)) {
        restoredStock.set(item.productId, restoredStock.get(item.productId)! + item.quantity);
      }
    }

    for (const item of normalizedItems) {
      if (!restoredStock.has(item.productId)) continue;
      const nextStock = restoredStock.get(item.productId)! - item.quantity;
      if (nextStock < 0) return { ok: false, error: `${item.name}の在庫が不足しています。` };
      restoredStock.set(item.productId, nextStock);
    }

    setProducts((prev) =>
      prev.map((product) => ({ ...product, stock: restoredStock.get(product.id) ?? product.stock }))
    );
    setTransactions((prev) =>
      prev.map((transaction) =>
        transaction.id === transactionId
          ? { ...transaction, items: normalizedItems, total: sumItems(normalizedItems) }
          : transaction
      )
    );
    return { ok: true };
  };

  const getProductStats = () => {
    const stats = new Map<string, ProductStats>();

    products.forEach((product) => {
      stats.set(product.id, {
        productId: product.id,
        name: product.name,
        unitsSold: 0,
        revenue: 0,
        stock: product.stock,
      });
    });

    transactions.forEach((transaction) => {
      transaction.items.forEach((item) => {
        const current = stats.get(item.productId) ?? {
          productId: item.productId,
          name: item.name,
          unitsSold: 0,
          revenue: 0,
          stock: 0,
        };
        stats.set(item.productId, {
          ...current,
          unitsSold: current.unitsSold + item.quantity,
          revenue: current.revenue + item.price * item.quantity,
        });
      });
    });

    return Array.from(stats.values()).sort((a, b) => b.revenue - a.revenue);
  };

  return (
    <AppContext.Provider
      value={{
        config,
        products,
        cart,
        transactions,
        setConfig,
        createProduct,
        updateProduct,
        deleteProduct,
        addItem,
        updateItemQuantity,
        removeItem,
        calculateTotal,
        completeTransaction,
        getTransactions,
        updateTransaction,
        getProductStats,
        clearCart,
        formatCurrency,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
