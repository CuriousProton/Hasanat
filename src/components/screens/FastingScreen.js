import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet, Animated } from 'react-native';
import { fastingTypes } from '../../data/categories';
import { fastingHadiths } from '../../data/hadiths';
import { HeaderCard, HadithCard, InputCard, PrimaryButton } from '../common';
import { useAnimation } from '../../hooks';
import { useApp } from '../../context';

export const FastingScreen = ({ onAddHasanah }) => {
  const [fastingType, setFastingType] = useState('');
  const [fastingNotes, setFastingNotes] = useState('');
  const { fadeAnim } = useAnimation([]);
  const { showEncouragement } = useApp();

  const handleRecordFast = () => {
    if (!fastingType) {
      Alert.alert('Please select the type of fast');
      return;
    }
    onAddHasanah('fasting', { type: fastingType, notes: fastingNotes });
    showEncouragement('fasting');
    setFastingType('');
    setFastingNotes('');
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <HeaderCard
        icon="☀️"
        title="Fasting Tracker"
        subtitle="A shield from the Fire"
      />

      {fastingHadiths.map((item, index) => (
        <HadithCard
          key={index}
          title={item.title}
          hadith={item.hadith}
          quantified={item.quantified}
          reference={item.reference}
        />
      ))}

      <View style={styles.inputCard}>
        <Text style={styles.inputLabel}>Type of Fast</Text>
        {fastingTypes.map((type) => (
          <TouchableOpacity
            key={type.value}
            style={[
              styles.optionButton,
              fastingType === type.value && styles.optionButtonSelected
            ]}
            onPress={() => setFastingType(type.value)}
          >
            <Text style={styles.optionIcon}>{type.icon}</Text>
            <Text style={[
              styles.optionText,
              fastingType === type.value && styles.optionTextSelected
            ]}>
              {type.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <InputCard
        label="Notes (optional)"
        value={fastingNotes}
        onChangeText={setFastingNotes}
        placeholder="How was your experience?"
        multiline
        numberOfLines={3}
      />

      <PrimaryButton onPress={handleRecordFast}>
        ✓ Record Fast
      </PrimaryButton>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inputCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: '#1f2937',
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#e5e7eb',
  },
  optionButtonSelected: {
    backgroundColor: '#ede9fe',
    borderColor: '#8b5cf6',
  },
  optionIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  optionText: {
    fontSize: 16,
    color: '#4b5563',
  },
  optionTextSelected: {
    color: '#6d28d9',
    fontWeight: '600',
  },
});
