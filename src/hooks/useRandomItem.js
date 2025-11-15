import { useState, useEffect } from 'react';

export const useRandomItem = (items) => {
  const [item, setItem] = useState(null);

  const selectRandom = () => {
    if (items && items.length > 0) {
      const randomIndex = Math.floor(Math.random() * items.length);
      setItem(items[randomIndex]);
    }
  };

  useEffect(() => {
    selectRandom();
  }, []);

  return { item, selectRandom };
};
