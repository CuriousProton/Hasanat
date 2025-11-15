import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Animated } from 'react-native';
import { categories } from '../../data/categories';
import { useAnimation, useAchievements } from '../../hooks';
import { useApp } from '../../context';
import { useRandomItem } from '../../hooks';
import { intentionReminders } from '../../data/hadiths';

export const HomeScreen = ({ hasanat, todayCount, weekCount, onNavigate }) => {
  const { fadeAnim } = useAnimation([]);
  const { dateFilter, setDateFilter } = useApp();
  const achievement = useAchievements(hasanat);
  const { item: currentIntentionReminder } = useRandomItem(intentionReminders);

  const filteredHasanat = React.useMemo(() => {
    const now = new Date();
    switch (dateFilter) {
      case 'today':
        return hasanat.filter(h => {
          const itemDate = new Date(h.date);
          return itemDate.toDateString() === now.toDateString();
        });
      case 'week':
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        return hasanat.filter(h => new Date(h.date) >= weekAgo);
      case 'month':
        const monthAgo = new Date();
        monthAgo.setMonth(monthAgo.getMonth() - 1);
        return hasanat.filter(h => new Date(h.date) >= monthAgo);
      case 'all':
      default:
        return hasanat;
    }
  }, [hasanat, dateFilter]);

  return (
    <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
      <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
        {/* App Logo & Header */}
        <View style={styles.appHeader}>
          <View style={styles.logoContainer}>
            <View style={styles.logoCircle}>
              <Text style={styles.logoStar}>✨</Text>
            </View>
            <View style={styles.logoTextContainer}>
              <Text style={styles.logoTitle}>Hasanat</Text>
              <Text style={styles.logoTagline}>Building Good Deeds for Akhirah</Text>
            </View>
          </View>
        </View>

        {/* Intention Reminder */}
        {currentIntentionReminder && (
          <View style={styles.intentionCardCompact}>
            <Text style={styles.intentionReminderCompact}>
              💭 {currentIntentionReminder.reminder}
            </Text>
            <Text style={styles.intentionHadithCompact}>
              "{currentIntentionReminder.hadith}" — {currentIntentionReminder.reference}
            </Text>
          </View>
        )}

        {/* Achievement Badge */}
        {achievement && (
          <View style={styles.achievementBadge}>
            <Text style={styles.achievementText}>{achievement}</Text>
          </View>
        )}

        {/* Stats with Date Filter */}
        <View style={styles.statsContainer}>
          <View style={styles.filterButtons}>
            {['today', 'week', 'month', 'all'].map((filter) => (
              <TouchableOpacity
                key={filter}
                style={[styles.filterButton, dateFilter === filter && styles.filterButtonActive]}
                onPress={() => setDateFilter(filter)}
              >
                <Text
                  style={[
                    styles.filterButtonText,
                    dateFilter === filter && styles.filterButtonTextActive
                  ]}
                >
                  {filter.charAt(0).toUpperCase() + filter.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.statsCard}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{filteredHasanat.length}</Text>
              <Text style={styles.statLabel}>
                {dateFilter === 'today' ? 'Today' :
                  dateFilter === 'week' ? 'This Week' :
                    dateFilter === 'month' ? 'This Month' : 'Total'}
              </Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{todayCount}</Text>
              <Text style={styles.statLabel}>Today</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{weekCount}</Text>
              <Text style={styles.statLabel}>This Week</Text>
            </View>
          </View>
        </View>

        {/* Reminder Cards */}
        {todayCount === 0 && (
          <View style={styles.reminderCardCompact}>
            <Text style={styles.reminderTextCompact}>💫 Start your day with a good deed!</Text>
          </View>
        )}

        {todayCount > 0 && todayCount < 3 && (
          <View style={styles.reminderCardCompact}>
            <Text style={styles.reminderTextCompact}>🌟 You're doing great! Can you add one more?</Text>
          </View>
        )}

        <Text style={styles.sectionTitle}>Track Your Hasanat</Text>

        {/* Category Cards */}
        <View style={styles.cardsGrid}>
          {categories.map((card) => {
            const cardDeeds = filteredHasanat.filter(h => h.type === card.id);
            const todayCardDeeds = hasanat.filter(h => {
              const today = new Date().toDateString();
              return new Date(h.date).toDateString() === today && h.type === card.id;
            });

            return (
              <TouchableOpacity
                key={card.id}
                style={[styles.card, { borderLeftColor: card.color }]}
                onPress={() => onNavigate(card.id)}
              >
                <View style={[styles.cardIconContainer, { backgroundColor: card.color + '20' }]}>
                  <Text style={styles.cardIcon}>{card.icon}</Text>
                </View>
                <Text style={styles.cardTitle}>{card.title}</Text>
                <Text style={styles.cardCount}>
                  {cardDeeds.length} {dateFilter === 'all' ? 'total' : dateFilter}
                </Text>
                {todayCardDeeds.length > 0 && (
                  <View style={[styles.todayBadge, { backgroundColor: card.color }]}>
                    <Text style={styles.todayBadgeText}>+{todayCardDeeds.length} today</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* View History Button */}
        <TouchableOpacity
          style={styles.historyButton}
          onPress={() => onNavigate('history')}
        >
          <Text style={styles.historyButtonText}>📜 View All History</Text>
        </TouchableOpacity>

        <View style={{ height: 20 }} />
      </Animated.View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 16,
  },
  appHeader: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#f0fdf4',
    borderWidth: 3,
    borderColor: '#10b981',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  logoStar: {
    fontSize: 36,
  },
  logoTextContainer: {
    flex: 1,
  },
  logoTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#10b981',
    marginBottom: 4,
  },
  logoTagline: {
    fontSize: 13,
    color: '#065f46',
    fontStyle: 'italic',
  },
  intentionCardCompact: {
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#8b5cf6',
  },
  intentionReminderCompact: {
    fontSize: 13,
    fontWeight: '600',
    color: '#5b21b6',
    marginBottom: 6,
  },
  intentionHadithCompact: {
    fontSize: 11,
    fontStyle: 'italic',
    color: '#6b7280',
    lineHeight: 16,
  },
  achievementBadge: {
    backgroundColor: '#fbbf24',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#f59e0b',
  },
  achievementText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#78350f',
    textAlign: 'center',
  },
  statsContainer: {
    marginBottom: 20,
  },
  filterButtons: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  filterButton: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  filterButtonActive: {
    backgroundColor: '#3b82f6',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  filterButtonTextActive: {
    color: 'white',
  },
  statsCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#3b82f6',
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    backgroundColor: '#e5e7eb',
  },
  reminderCardCompact: {
    backgroundColor: '#f0fdf4',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#10b981',
  },
  reminderTextCompact: {
    fontSize: 13,
    fontWeight: '600',
    color: '#065f46',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#1f2937',
  },
  cardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  card: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardIcon: {
    fontSize: 28,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#1f2937',
  },
  cardCount: {
    fontSize: 12,
    color: '#6b7280',
  },
  todayBadge: {
    marginTop: 8,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  todayBadgeText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: 'white',
  },
  historyButton: {
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  historyButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4b5563',
  },
});
