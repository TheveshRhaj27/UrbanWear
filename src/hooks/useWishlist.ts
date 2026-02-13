import { useState, useEffect } from 'react';

const WISHLIST_STORAGE_KEY = 'urbanwear_wishlist';

export const useWishlist = () => {
  const [items, setItems] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (stored) {
      try {
        setItems(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse wishlist:', e);
      }
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(items));
    }
  }, [items, isLoading]);

  const addItem = (productId: string) => {
    setItems(prev => {
      if (prev.includes(productId)) return prev;
      return [...prev, productId];
    });
  };

  const removeItem = (productId: string) => {
    setItems(prev => prev.filter(id => id !== productId));
  };

  const toggleItem = (productId: string) => {
    if (items.includes(productId)) {
      removeItem(productId);
    } else {
      addItem(productId);
    }
  };

  const isInWishlist = (productId: string) => items.includes(productId);

  return {
    items,
    isLoading,
    addItem,
    removeItem,
    toggleItem,
    isInWishlist,
    totalItems: items.length,
  };
};
