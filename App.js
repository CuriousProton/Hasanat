import React, { useEffect } from 'react';
import { ScrollView, BackHandler, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppProvider, useApp } from './src/context';
import { useHasanat } from './src/hooks';
import { BackButton } from './src/components/common';
import {
  HomeScreen,
  HistoryScreen,
  SalahScreen,
  QuranScreen,
  CharityScreen,
  DhikrScreen,
  FastingScreen,
  KindnessScreen,
} from './src/components/screens';

const AppContent = () => {
  const { view, setView } = useApp();
  const { hasanat, addHasanah, getTodayCount, getWeekCount } = useHasanat();

  // Handle Android back button
  useEffect(() => {
    const backAction = () => {
      if (view !== 'home') {
        setView('home');
        return true;
      }
      return false;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, [view, setView]);

  const handleNavigate = (screen) => {
    setView(screen);
  };

  const handleBackPress = () => {
    setView('home');
  };

  const handleAddHasanah = (type, details) => {
    addHasanah(type, details);
    setView('home');
  };

  const renderBackButton = () => {
    if (view === 'home') return null;
    return <BackButton onPress={handleBackPress} label={view === 'history' ? 'Home' : 'Home'} />;
  };

  const renderScreen = () => {
    const todayCount = getTodayCount();
    const weekCount = getWeekCount();

    switch (view) {
      case 'home':
        return (
          <HomeScreen
            hasanat={hasanat}
            todayCount={todayCount}
            weekCount={weekCount}
            onNavigate={handleNavigate}
          />
        );

      case 'history':
        return <HistoryScreen hasanat={hasanat} />;

      case 'salah':
        return <SalahScreen onAddHasanah={handleAddHasanah} />;

      case 'quran':
        return <QuranScreen onAddHasanah={handleAddHasanah} />;

      case 'charity':
        return <CharityScreen onAddHasanah={handleAddHasanah} />;

      case 'dhikr':
        return <DhikrScreen onAddHasanah={handleAddHasanah} />;

      case 'fasting':
        return <FastingScreen onAddHasanah={handleAddHasanah} />;

      case 'kindness':
        return <KindnessScreen onAddHasanah={handleAddHasanah} />;

      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {renderBackButton()}
      {view === 'home' ? (
        renderScreen()
      ) : (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {renderScreen()}
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
});
