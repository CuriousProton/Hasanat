import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Animated } from 'react-native';
import { prayers } from '../../data/prayers';
import { HeaderCard, PrimaryButton, SecondaryButton } from '../common';
import { useAnimation } from '../../hooks';
import { useApp } from '../../context';

export const SalahScreen = ({ onAddHasanah }) => {
  const [selectedPrayer, setSelectedPrayer] = useState(null);
  const { fadeAnim, resetAnimation } = useAnimation([selectedPrayer]);
  const { showEncouragement } = useApp();

  const handleRecordPrayer = () => {
    onAddHasanah('salah', { prayer: selectedPrayer.name });
    showEncouragement('salah');
  };

  const handleBackToPrayers = () => {
    resetAnimation();
    setSelectedPrayer(null);
  };

  if (selectedPrayer) {
    return (
      <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
        <View style={styles.selectedPrayerCard}>
          <Text style={styles.selectedPrayerIcon}>{selectedPrayer.icon}</Text>
          <Text style={styles.selectedPrayerName}>{selectedPrayer.name}</Text>
          <Text style={styles.selectedPrayerTime}>{selectedPrayer.time}</Text>
        </View>

        <View style={styles.quantifiedRewardCard}>
          <Text style={styles.quantifiedLabel}>🎁 Reward</Text>
          <Text style={styles.quantifiedValue}>{selectedPrayer.quantified}</Text>
        </View>

        <View style={styles.hadithCard}>
          <Text style={styles.hadithIcon}>📿</Text>
          <Text style={styles.hadithText}>{selectedPrayer.hadith}</Text>
          <Text style={styles.hadithReference}>— {selectedPrayer.reference}</Text>
        </View>

        <PrimaryButton onPress={handleRecordPrayer}>
          ✓ Mark as Prayed
        </PrimaryButton>

        <SecondaryButton onPress={handleBackToPrayers}>
          Choose Different Prayer
        </SecondaryButton>
      </Animated.View>
    );
  }

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <HeaderCard
        icon="🕌"
        title="Daily Prayers"
        subtitle="Select the prayer you completed"
      />

      <View style={styles.bonusRewardCard}>
        <Text style={styles.bonusRewardText}>⭐ In congregation = 27x reward</Text>
        <Text style={styles.bonusRewardRef}>Sahih al-Bukhari 645</Text>
      </View>

      {prayers.map((prayer) => (
        <TouchableOpacity
          key={prayer.name}
          style={styles.prayerCard}
          onPress={() => {
            resetAnimation();
            setSelectedPrayer(prayer);
          }}
        >
          <View style={styles.prayerIconCircle}>
            <Text style={styles.prayerIcon}>{prayer.icon}</Text>
          </View>
          <View style={styles.prayerInfo}>
            <Text style={styles.prayerName}>{prayer.name}</Text>
            <Text style={styles.prayerReward}>🎁 {prayer.reward}</Text>
          </View>
          <Text style={styles.prayerArrow}>→</Text>
        </TouchableOpacity>
      ))}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  selectedPrayerCard: {
    backgroundColor: '#dbeafe',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    alignItems: 'center',
  },
  selectedPrayerIcon: {
    fontSize: 64,
    marginBottom: 12,
  },
  selectedPrayerName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 8,
  },
  selectedPrayerTime: {
    fontSize: 16,
    color: '#3b82f6',
  },
  quantifiedRewardCard: {
    backgroundColor: '#d1fae5',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
  },
  quantifiedLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#065f46',
    marginBottom: 8,
  },
  quantifiedValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#10b981',
  },
  hadithCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#8b5cf6',
  },
  hadithIcon: {
    fontSize: 24,
    marginBottom: 12,
    textAlign: 'center',
  },
  hadithText: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#4b5563',
    lineHeight: 22,
    marginBottom: 12,
  },
  hadithReference: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '600',
    textAlign: 'right',
  },
  bonusRewardCard: {
    backgroundColor: '#fef3c7',
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#f59e0b',
  },
  bonusRewardText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#78350f',
    marginBottom: 4,
  },
  bonusRewardRef: {
    fontSize: 11,
    color: '#92400e',
    fontStyle: 'italic',
  },
  prayerCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  prayerIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#dbeafe',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  prayerIcon: {
    fontSize: 28,
  },
  prayerInfo: {
    flex: 1,
  },
  prayerName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  prayerReward: {
    fontSize: 13,
    color: '#10b981',
    fontWeight: '600',
  },
  prayerArrow: {
    fontSize: 20,
    color: '#9ca3af',
  },
});
