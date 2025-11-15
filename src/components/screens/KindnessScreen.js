import React, { useState } from 'react';
import { View, Alert, StyleSheet, Animated } from 'react-native';
import { kindnessHadiths } from '../../data/hadiths';
import { HeaderCard, HadithCard, InputCard, PrimaryButton } from '../common';
import { useAnimation } from '../../hooks';
import { useApp } from '../../context';

export const KindnessScreen = ({ onAddHasanah }) => {
  const [kindnessDeed, setKindnessDeed] = useState('');
  const [kindnessRecipient, setKindnessRecipient] = useState('');
  const { fadeAnim } = useAnimation([]);
  const { showEncouragement } = useApp();

  const handleRecordKindness = () => {
    if (!kindnessDeed.trim()) {
      Alert.alert('Please describe your act of kindness');
      return;
    }
    onAddHasanah('kindness', { deed: kindnessDeed, recipient: kindnessRecipient });
    showEncouragement('kindness');
    setKindnessDeed('');
    setKindnessRecipient('');
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <HeaderCard
        icon="👥"
        title="Acts of Kindness"
        subtitle="Every smile is charity"
      />

      {kindnessHadiths.map((item, index) => (
        <HadithCard
          key={index}
          title={item.title}
          hadith={item.hadith}
          quantified={item.quantified}
          reference={item.reference}
        />
      ))}

      <InputCard
        label="What did you do?"
        value={kindnessDeed}
        onChangeText={setKindnessDeed}
        placeholder="Helped someone, smiled, gave advice, removed harm..."
        multiline
        numberOfLines={4}
      />

      <InputCard
        label="Who did you help? (optional)"
        value={kindnessRecipient}
        onChangeText={setKindnessRecipient}
        placeholder="Family, friend, stranger, animal..."
      />

      <PrimaryButton onPress={handleRecordKindness}>
        ✓ Record Kindness
      </PrimaryButton>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
