import { useRef, useEffect } from 'react';
import { Animated } from 'react-native';

export const useAnimation = (dependencies = []) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, dependencies);

  const resetAnimation = () => {
    fadeAnim.setValue(0);
  };

  return { fadeAnim, resetAnimation };
};
