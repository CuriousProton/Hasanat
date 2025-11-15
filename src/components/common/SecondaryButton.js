import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export const SecondaryButton = ({ onPress, children, style, textStyle }) => {
  return (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={[styles.text, textStyle]}>{children}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#f3f4f6',
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
  },
  text: {
    color: '#4b5563',
    fontSize: 16,
    fontWeight: '600',
  },
});
