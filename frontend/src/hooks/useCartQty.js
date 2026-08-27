import { useState, useEffect, useRef, useCallback } from 'react';
import { useCart } from './useCart';

export function useCartQty(itemId, initialQuantity = 1, delay = 400) {
  const { updateQuantity, removeItem } = useCart();
  const [qty, setQty] = useState(initialQuantity);
  const debounceTimerRef = useRef(null);

  // Sync if external item quantity updates
  useEffect(() => {
    setQty(initialQuantity);
  }, [initialQuantity]);

  const scheduleUpdate = useCallback(
    (newQty) => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }

      debounceTimerRef.current = setTimeout(() => {
        if (newQty <= 0) {
          removeItem(itemId);
        } else {
          updateQuantity(itemId, newQty);
        }
      }, delay);
    },
    [itemId, updateQuantity, removeItem, delay]
  );

  const increment = useCallback(() => {
    setQty((prev) => {
      const next = prev + 1;
      scheduleUpdate(next);
      return next;
    });
  }, [scheduleUpdate]);

  const decrement = useCallback(() => {
    setQty((prev) => {
      const next = Math.max(0, prev - 1);
      scheduleUpdate(next);
      return next;
    });
  }, [scheduleUpdate]);

  const setManualQty = useCallback(
    (value) => {
      const parsed = parseInt(value, 10);
      const clean = isNaN(parsed) ? 0 : Math.max(0, parsed);
      setQty(clean);
      scheduleUpdate(clean);
    },
    [scheduleUpdate]
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  return {
    quantity: qty,
    increment,
    decrement,
    setManualQty,
  };
}

export default useCartQty;
