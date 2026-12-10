import React, { createContext, useContext, useState, useEffect } from 'react';
import { Book, WishlistItem } from '../types';

interface WishlistContextType {
  wishlist: WishlistItem[];
  toggleWishlist: (book: Book) => boolean; // returns true if added, false if removed
  isInWishlist: (bookId: string) => boolean;
  clearWishlist: () => void;
  count: number;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

const WISHLIST_STORAGE_KEY = 'bookverse_wishlist_v1';

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wishlist, setWishlist] = useState<WishlistItem[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  const isInWishlist = (bookId: string) => {
    return wishlist.some((item) => item.book.id === bookId);
  };

  const toggleWishlist = (book: Book): boolean => {
    let wasAdded = false;
    setWishlist((prev) => {
      const exists = prev.some((item) => item.book.id === book.id);
      if (exists) {
        wasAdded = false;
        return prev.filter((item) => item.book.id !== book.id);
      } else {
        wasAdded = true;
        return [...prev, { book, addedAt: new Date().toISOString() }];
      }
    });
    return wasAdded;
  };

  const clearWishlist = () => {
    setWishlist([]);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        toggleWishlist,
        isInWishlist,
        clearWishlist,
        count: wishlist.length,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
