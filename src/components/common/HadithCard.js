import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const HadithCard = ({ title, hadith, quantified, reference }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📿 {title}</Text>
      <Text style={styles.quantified}>{quantified}</Text>
      <Text style={styles.reference}>{reference}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#6366f1',
  },
  title: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 6,
  },
  quantified: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#6366f1',
    marginBottom: 4,
  },
  reference: {
    fontSize: 10,
    color: '#6b7280',
    fontStyle: 'italic',
  },
});
