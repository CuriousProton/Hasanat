import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet, Animated } from 'react-native';
import { dhikrPhrases } from '../../data/dhikr';
import { dhikrHadiths } from '../../data/hadiths';
import { HeaderCard, HadithCard, PrimaryButton, SecondaryButton } from '../common';
import { useAnimation } from '../../hooks';
import { useApp } from '../../context';

export const DhikrScreen = ({ onAddHasanah }) => {
  const [selectedDhikr, setSelectedDhikr] = useState(null);
  const [counter, setCounter] = useState(0);
  const [target, setTarget] = useState(0);
  const { fadeAnim, resetAnimation } = useAnimation([selectedDhikr]);
  const { showEncouragement } = useApp();

  const handleRecordDhikr = () => {
    if (counter === 0) {
      Alert.alert('Add some dhikr first!');
      return;
    }
    onAddHasanah('dhikr', {
      phrase: selectedDhikr.transliteration,
      count: counter,
    });
    showEncouragement('dhikr');
  };

  const handleBackToDhikr = () => {
    resetAnimation();
    setSelectedDhikr(null);
    setCounter(0);
    setTarget(0);
  };

  if (selectedDhikr) {
    return (
      <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
        <View style={styles.dhikrSelectedCard}>
          <Text style={styles.dhikrSelectedArabic}>{selectedDhikr.arabic}</Text>
          <Text style={styles.dhikrSelectedTranslit}>{selectedDhikr.transliteration}</Text>
          <Text style={styles.dhikrSelectedMeaning}>{selectedDhikr.meaning}</Text>
        </View>

        <View style={styles.counterCard}>
          <Text style={styles.counterNumber}>{counter}</Text>
          <Text style={styles.counterLabel}>/ {target} times</Text>

          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${Math.min((counter / target) * 100, 100)}%` }
              ]}
            />
          </View>

          {counter >= target && (
            <View style={styles.completionBadge}>
              <Text style={styles.completionText}>🎉 Target Completed! MashaAllah!</Text>
            </View>
          )}

          <View style={styles.counterButtons}>
            <TouchableOpacity
              style={styles.incrementButton}
              onPress={() => setCounter(counter + 1)}
            >
              <Text style={styles.incrementButtonText}>+1</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.resetButton}
              onPress={() => setCounter(0)}
            >
              <Text style={styles.resetButtonText}>Reset</Text>
            </TouchableOpacity>
          </View>
        </View>

        <PrimaryButton onPress={handleRecordDhikr}>
          ✓ Save Progress
        </PrimaryButton>

        <SecondaryButton onPress={handleBackToDhikr}>
          Choose Different Dhikr
        </SecondaryButton>
      </Animated.View>
    );
  }

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <HeaderCard
        icon="✨"
        title="Dhikr Counter"
        subtitle="Remember Allah often"
      />

      {dhikrHadiths.map((item, index) => (
        <HadithCard
          key={index}
          title={item.title}
          hadith={item.hadith}
          quantified={item.quantified}
          reference={item.reference}
        />
      ))}

      <Text style={styles.sectionTitle}>Select Dhikr</Text>

      {dhikrPhrases.map((dhikr, index) => (
        <TouchableOpacity
          key={index}
          style={styles.dhikrCard}
          onPress={() => {
            resetAnimation();
            setSelectedDhikr(dhikr);
            setTarget(dhikr.count);
            setCounter(0);
          }}
        >
          <Text style={styles.dhikrArabic}>{dhikr.arabic}</Text>
          <Text style={styles.dhikrTranslit}>{dhikr.transliteration}</Text>
          <Text style={styles.dhikrMeaning}>{dhikr.meaning}</Text>
          <Text style={styles.dhikrCount}>Recommended: {dhikr.count}×</Text>
        </TouchableOpacity>
      ))}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#1f2937',
  },
  dhikrSelectedCard: {
    backgroundColor: '#fce7f3',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    alignItems: 'center',
  },
  dhikrSelectedArabic: {
    fontSize: 40,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  dhikrSelectedTranslit: {
    fontSize: 20,
    fontWeight: '600',
    color: '#be185d',
    marginBottom: 8,
  },
  dhikrSelectedMeaning: {
    fontSize: 14,
    color: '#9f1239',
  },
  counterCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#ec4899',
  },
  counterNumber: {
    fontSize: 72,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#ec4899',
    marginBottom: 8,
  },
  counterLabel: {
    fontSize: 16,
    textAlign: 'center',
    color: '#6b7280',
    marginBottom: 20,
  },
  progressBar: {
    height: 12,
    backgroundColor: '#f3f4f6',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 20,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#ec4899',
    borderRadius: 6,
  },
  completionBadge: {
    backgroundColor: '#d1fae5',
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
  },
  completionText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#065f46',
    textAlign: 'center',
  },
  counterButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  incrementButton: {
    flex: 2,
    backgroundColor: '#ec4899',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  incrementButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 24,
  },
  resetButton: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  resetButtonText: {
    color: '#4b5563',
    fontWeight: 'bold',
    fontSize: 16,
  },
  dhikrCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#f3f4f6',
  },
  dhikrArabic: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  dhikrTranslit: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    color: '#ec4899',
    marginBottom: 4,
  },
  dhikrMeaning: {
    fontSize: 13,
    textAlign: 'center',
    color: '#6b7280',
    marginBottom: 8,
  },
  dhikrCount: {
    fontSize: 12,
    textAlign: 'center',
    color: '#10b981',
    fontWeight: '600',
  },
});
