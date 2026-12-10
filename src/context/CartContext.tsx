import React, { createContext, useContext, useState, useEffect } from 'react';
import { Book, BookFormat, CartItem, PromoCode } from '../types';
import { PROMO_CODES } from '../data/books';

interface CartContextType {
  items: CartItem[];
  addToCart: (book: Book, format?: BookFormat, quantity?: number) => void;
  removeFromCart: (bookId: string, format: BookFormat) => void;
  updateQuantity: (bookId: string, format: BookFormat, quantity: number) => void;
  clearCart: () => void;
  appliedPromo: PromoCode | null;
  applyPromoCode: (code: string) => { success: boolean; message: string };
  removePromoCode: () => void;
  itemCount: number;
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  taxAmount: number;
  total: number;
  freeShippingThreshold: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'bookverse_cart_v1';
const PROMO_STORAGE_KEY = 'bookverse_promo_v1';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(() => {
    try {
      const saved = localStorage.getItem(PROMO_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore localStorage quota errors
    }
  }, [items]);

  useEffect(() => {
    try {
      if (appliedPromo) {
        localStorage.setItem(PROMO_STORAGE_KEY, JSON.stringify(appliedPromo));
      } else {
        localStorage.removeItem(PROMO_STORAGE_KEY);
      }
    } catch {
      // ignore
    }
  }, [appliedPromo]);

  const addToCart = (book: Book, format?: BookFormat, quantity: number = 1) => {
    const selectedFormat = format || (book.formats[0]?.format ?? 'Paperback');
    const matchedFormat = book.formats.find((f) => f.format === selectedFormat);
    const price = matchedFormat ? matchedFormat.price : book.price;

    setItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => item.book.id === book.id && item.format === selectedFormat
      );

      if (existingIndex > -1) {
        const next = [...prevItems];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity,
        };
        return next;
      }

      return [...prevItems, { book, format: selectedFormat, price, quantity }];
    });
  };

  const removeFromCart = (bookId: string, format: BookFormat) => {
    setItems((prev) => prev.filter((item) => !(item.book.id === bookId && item.format === format)));
  };

  const updateQuantity = (bookId: string, format: BookFormat, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(bookId, format);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.book.id === bookId && item.format === format ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    setAppliedPromo(null);
  };

  const applyPromoCode = (codeText: string): { success: boolean; message: string } => {
    const cleanCode = codeText.trim().toUpperCase();
    const found = PROMO_CODES.find((p) => p.code === cleanCode);

    if (!found) {
      return { success: false, message: 'Invalid promo code. Try BOOKWORM20 or READMORE10' };
    }

    const currentSubtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    if (found.minSpend && currentSubtotal < found.minSpend) {
      return {
        success: false,
        message: `This coupon requires a minimum subtotal of $${found.minSpend.toFixed(2)}`,
      };
    }

    setAppliedPromo(found);
    return { success: true, message: `Promo code ${found.code} applied successfully!` };
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
  };

  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  let discountAmount = 0;
  if (appliedPromo) {
    if (appliedPromo.discountType === 'percentage') {
      discountAmount = (subtotal * appliedPromo.discountValue) / 100;
    } else {
      discountAmount = Math.min(appliedPromo.discountValue, subtotal);
    }
  }

  const freeShippingThreshold = 35;
  const shippingFee = subtotal === 0 || subtotal >= freeShippingThreshold ? 0 : 4.99;
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const taxAmount = taxableAmount > 0 ? taxableAmount * 0.065 : 0; // 6.5% standard tax
  const total = Math.max(0, taxableAmount + shippingFee + taxAmount);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        appliedPromo,
        applyPromoCode,
        removePromoCode,
        itemCount,
        subtotal,
        discountAmount,
        shippingFee,
        taxAmount,
        total,
        freeShippingThreshold,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
