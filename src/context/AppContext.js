import React, { createContext, useContext, useState } from 'react';
import { Alert } from 'react-native';
import { encouragements } from '../data/quotes';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [view, setView] = useState('home');
  const [dateFilter, setDateFilter] = useState('all');

  // Show encouragement alert
  const showEncouragement = (type) => {
    const typeEncouragements = encouragements[type];
    if (typeEncouragements && typeEncouragements.length > 0) {
      const randomEncouragement =
        typeEncouragements[Math.floor(Math.random() * typeEncouragements.length)];

      Alert.alert(
        '🎉 Hasanah Recorded!',
        randomEncouragement,
        [{ text: 'Alhamdulillah! ✨', style: 'default' }]
      );
    }
  };

  const value = {
    view,
    setView,
    dateFilter,
    setDateFilter,
    showEncouragement,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
