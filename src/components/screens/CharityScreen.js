import React, { useState } from 'react';
import { View, Alert, StyleSheet, Animated } from 'react-native';
import { charityHadiths } from '../../data/hadiths';
import { HeaderCard, HadithCard, InputCard, PrimaryButton } from '../common';
import { useAnimation } from '../../hooks';
import { useApp } from '../../context';

export const CharityScreen = ({ onAddHasanah }) => {
  const [charityAmount, setCharityAmount] = useState('');
  const [charityDescription, setCharityDescription] = useState('');
  const { fadeAnim } = useAnimation([]);
  const { showEncouragement } = useApp();

  const handleRecordCharity = () => {
    if (!charityDescription.trim()) {
      Alert.alert('Please describe your charity');
      return;
    }
    onAddHasanah('charity', { amount: charityAmount, description: charityDescription });
    showEncouragement('charity');
    setCharityAmount('');
    setCharityDescription('');
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <HeaderCard
        icon="💰"
        title="Charity & Sadaqah"
        subtitle="Your wealth purified through giving"
      />

      {charityHadiths.map((item, index) => (
        <HadithCard
          key={index}
          title={item.title}
          hadith={item.hadith}
          quantified={item.quantified}
          reference={item.reference}
        />
      ))}

      <InputCard
        label="Amount (optional)"
        value={charityAmount}
        onChangeText={setCharityAmount}
        placeholder="Enter amount"
        keyboardType="numeric"
      />

      <InputCard
        label="What did you give?"
        value={charityDescription}
        onChangeText={setCharityDescription}
        placeholder="Money, food, clothes, smile, help, time..."
        multiline
        numberOfLines={4}
      />

      <PrimaryButton onPress={handleRecordCharity}>
        ✓ Record Charity
      </PrimaryButton>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
