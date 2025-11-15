import React from 'react';
import { View, Text, ScrollView, StyleSheet, Animated } from 'react-native';
import { categories } from '../../data/categories';
import { HeaderCard } from '../common';
import { useAnimation } from '../../hooks';
import { useApp } from '../../context';
import { formatDate } from '../../utils/dateUtils';

export const HistoryScreen = ({ hasanat }) => {
  const { fadeAnim } = useAnimation([]);
  const { dateFilter } = useApp();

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
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <HeaderCard
        icon="📜"
        title="Your Journey"
        subtitle={`${hasanat.length} total good deeds`}
      />

      {filteredHasanat.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateIcon}>🌟</Text>
          <Text style={styles.emptyStateText}>
            {dateFilter === 'all'
              ? 'Start your journey today!'
              : `No deeds recorded ${dateFilter === 'today' ? 'today' : `this ${dateFilter}`}`}
          </Text>
          <Text style={styles.emptyStateSubtext}>Every good deed counts</Text>
        </View>
      ) : (
        <>
          <View style={styles.historyStats}>
            <Text style={styles.historyStatsText}>
              Showing {filteredHasanat.length} deed{filteredHasanat.length !== 1 ? 's' : ''}
              {dateFilter === 'today' ? ' today' :
                dateFilter === 'week' ? ' this week' :
                  dateFilter === 'month' ? ' this month' : ''}
            </Text>
          </View>

          <ScrollView style={styles.historyList}>
            {filteredHasanat.map((item) => {
              const card = categories.find(c => c.id === item.type);
              if (!card) return null;

              return (
                <View key={item.id} style={styles.historyCard}>
                  <View style={[styles.historyIconCircle, { backgroundColor: card.color + '20' }]}>
                    <Text style={styles.historyIcon}>{card.icon}</Text>
                  </View>
                  <View style={styles.historyContent}>
                    <Text style={styles.historyTitle}>{card.title}</Text>
                    <Text style={styles.historyDetails}>
                      {JSON.stringify(item.details, null, 2)
                        .replace(/[{}"]/g, '')
                        .replace(/,/g, ' • ')
                        .replace(/:/g, ': ')}
                    </Text>
                    <Text style={styles.historyDate}>
                      {formatDate(item.date)}
                    </Text>
                  </View>
                </View>
              );
            })}
          </ScrollView>
        </>
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  historyStats: {
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    alignItems: 'center',
  },
  historyStatsText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4b5563',
  },
  historyList: {
    flex: 1,
  },
  historyCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  historyIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  historyIcon: {
    fontSize: 24,
  },
  historyContent: {
    flex: 1,
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  historyDetails: {
    fontSize: 13,
    color: '#6b7280',
    marginBottom: 6,
  },
  historyDate: {
    fontSize: 11,
    color: '#9ca3af',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyStateText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#6b7280',
  },
});
