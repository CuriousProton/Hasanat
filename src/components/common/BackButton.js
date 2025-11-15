import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export const BackButton = ({ onPress, label = 'Back' }) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.icon}>←</Text>
      <Text style={styles.text}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingBottom: 8,
  },
  icon: {
    fontSize: 24,
    marginRight: 8,
    color: '#3b82f6',
  },
  text: {
    fontSize: 18,
    fontWeight: '600',
    color: '#3b82f6',
  },
});
