import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'hasanat';

export const useHasanat = () => {
  const [hasanat, setHasanat] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load hasanat from storage
  const loadHasanat = useCallback(async () => {
    try {
      setLoading(true);
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved) {
        setHasanat(JSON.parse(saved));
      }
      setError(null);
    } catch (err) {
      console.error('Error loading hasanat:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Save hasanat to storage
  const saveHasanat = useCallback(async (newHasanat) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newHasanat));
      setHasanat(newHasanat);
      setError(null);
    } catch (err) {
      console.error('Error saving hasanat:', err);
      setError(err.message);
    }
  }, []);

  // Add a new hasanah
  const addHasanah = useCallback((type, details) => {
    const newHasanah = {
      id: Date.now().toString(),
      type,
      details,
      date: new Date().toISOString(),
    };
    const updated = [newHasanah, ...hasanat];
    saveHasanat(updated);
    return newHasanah;
  }, [hasanat, saveHasanat]);

  // Get filtered hasanat by date
  const getFilteredHasanat = useCallback((filter) => {
    const now = new Date();

    switch (filter) {
      case 'today':
        return hasanat.filter(h => {
          const itemDate = new Date(h.date);
          return itemDate.toDateString() === now.toDateString();
        });

      case 'week':
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        return hasanat.filter(h => new Date(h.date) >= weekAgo);

      case 'month':
        const monthAgo = new Date();
        monthAgo.setMonth(monthAgo.getMonth() - 1);
        return hasanat.filter(h => new Date(h.date) >= monthAgo);

      case 'all':
      default:
        return hasanat;
    }
  }, [hasanat]);

  // Get today's count
  const getTodayCount = useCallback(() => {
    return hasanat.filter(h => {
      const today = new Date().toDateString();
      return new Date(h.date).toDateString() === today;
    }).length;
  }, [hasanat]);

  // Get week count
  const getWeekCount = useCallback(() => {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return hasanat.filter(h => new Date(h.date) >= weekAgo).length;
  }, [hasanat]);

  // Load data on mount
  useEffect(() => {
    loadHasanat();
  }, [loadHasanat]);

  return {
    hasanat,
    loading,
    error,
    addHasanah,
    getFilteredHasanat,
    getTodayCount,
    getWeekCount,
    loadHasanat,
  };
};
