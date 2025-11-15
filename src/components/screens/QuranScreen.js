import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, ScrollView, StyleSheet, Animated } from 'react-native';
import { surahs } from '../../data/surahs';
import { quranHadiths } from '../../data/hadiths';
import { HeaderCard, HadithCard, PrimaryButton, SecondaryButton } from '../common';
import { useAnimation } from '../../hooks';
import { useApp } from '../../context';
import { calculateQuranReward } from '../../utils/rewardCalculator';

export const QuranScreen = ({ onAddHasanah }) => {
  const [selectedSurah, setSelectedSurah] = useState(null);
  const [fromAyah, setFromAyah] = useState('');
  const [toAyah, setToAyah] = useState('');
  const { fadeAnim, resetAnimation } = useAnimation([selectedSurah]);
  const { showEncouragement } = useApp();

  const handleRecordReading = () => {
    const from = parseInt(fromAyah) || 1;
    const to = parseInt(toAyah) || selectedSurah.ayahs;
    const estimatedRewards = calculateQuranReward(from, to);

    onAddHasanah('quran', {
      surah: selectedSurah.name,
      fromAyah: from,
      toAyah: to,
      estimatedRewards,
    });
    showEncouragement('quran');
  };

  const handleBackToSurahs = () => {
    resetAnimation();
    setSelectedSurah(null);
    setFromAyah('');
    setToAyah('');
  };

  if (selectedSurah) {
    const estimatedReward = calculateQuranReward(fromAyah, toAyah || selectedSurah.ayahs);

    return (
      <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
        <View style={styles.selectedSurahCard}>
          <Text style={styles.selectedSurahArabic}>{selectedSurah.arabic}</Text>
          <Text style={styles.selectedSurahName}>{selectedSurah.name}</Text>
          <Text style={styles.selectedSurahInfo}>
            Surah {selectedSurah.number} • {selectedSurah.ayahs} Ayahs
          </Text>
        </View>

        <View style={styles.inputCard}>
          <Text style={styles.inputLabel}>Which ayahs did you read?</Text>
          <View style={styles.ayahInputRow}>
            <View style={styles.ayahInputWrapper}>
              <Text style={styles.ayahInputLabel}>From</Text>
              <TextInput
                style={styles.ayahInput}
                keyboardType="number-pad"
                placeholder="1"
                value={fromAyah}
                onChangeText={setFromAyah}
              />
            </View>
            <Text style={styles.ayahSeparator}>→</Text>
            <View style={styles.ayahInputWrapper}>
              <Text style={styles.ayahInputLabel}>To</Text>
              <TextInput
                style={styles.ayahInput}
                keyboardType="number-pad"
                placeholder={selectedSurah.ayahs.toString()}
                value={toAyah}
                onChangeText={setToAyah}
              />
            </View>
          </View>
        </View>

        <View style={styles.rewardCard}>
          <Text style={styles.rewardLabel}>✨ Estimated Rewards</Text>
          <Text style={styles.rewardNumber}>{estimatedReward.toLocaleString()}</Text>
          <Text style={styles.rewardSubtext}>hasanat minimum (10 per letter)</Text>
        </View>

        <PrimaryButton onPress={handleRecordReading}>
          ✓ Record Reading
        </PrimaryButton>

        <SecondaryButton onPress={handleBackToSurahs}>
          Choose Different Surah
        </SecondaryButton>
      </Animated.View>
    );
  }

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <HeaderCard
        icon="📖"
        title="Quran Reading"
        subtitle="Select the surah you read"
      />

      {quranHadiths.map((item, index) => (
        <HadithCard
          key={index}
          title={item.title}
          hadith={item.hadith}
          quantified={item.quantified}
          reference={item.reference}
        />
      ))}

      <Text style={styles.sectionTitle}>Select Surah</Text>

      <ScrollView style={styles.surahList}>
        {surahs.map((surah) => (
          <TouchableOpacity
            key={surah.number}
            style={styles.surahCard}
            onPress={() => {
              resetAnimation();
              setSelectedSurah(surah);
            }}
          >
            <View style={styles.surahNumber}>
              <Text style={styles.surahNumberText}>{surah.number}</Text>
            </View>
            <View style={styles.surahInfo}>
              <Text style={styles.surahArabic}>{surah.arabic}</Text>
              <Text style={styles.surahName}>{surah.name} • {surah.ayahs} ayahs</Text>
            </View>
            <Text style={styles.surahArrow}>→</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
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
  selectedSurahCard: {
    backgroundColor: '#dcfce7',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    alignItems: 'center',
  },
  selectedSurahArabic: {
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  selectedSurahName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#166534',
    marginBottom: 4,
  },
  selectedSurahInfo: {
    fontSize: 14,
    color: '#16a34a',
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
  ayahInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  ayahInputWrapper: {
    flex: 1,
  },
  ayahInputLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 6,
  },
  ayahInput: {
    backgroundColor: '#f9fafb',
    borderWidth: 2,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 14,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  ayahSeparator: {
    fontSize: 24,
    color: '#9ca3af',
    marginTop: 20,
  },
  rewardCard: {
    backgroundColor: '#fef3c7',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
  },
  rewardLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#78350f',
    marginBottom: 8,
  },
  rewardNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#d97706',
    marginBottom: 4,
  },
  rewardSubtext: {
    fontSize: 12,
    color: '#92400e',
  },
  surahList: {
    flex: 1,
  },
  surahCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  surahNumber: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#dbeafe',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  surahNumberText: {
    fontWeight: 'bold',
    color: '#2563eb',
  },
  surahInfo: {
    flex: 1,
  },
  surahArabic: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  surahName: {
    fontSize: 12,
    color: '#6b7280',
  },
  surahArrow: {
    fontSize: 20,
    color: '#9ca3af',
  },
});
