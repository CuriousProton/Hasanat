import { useMemo } from 'react';
import { achievementMessages } from '../data/quotes';

export const useAchievements = (hasanat) => {
  const achievement = useMemo(() => {
    const total = hasanat.length;
    const todayCount = hasanat.filter(h => {
      const today = new Date().toDateString();
      return new Date(h.date).toDateString() === today;
    }).length;

    if (total === 1) return achievementMessages.first;
    if (total >= 100) return achievementMessages.total100;
    if (total >= 50) return achievementMessages.total50;
    if (total >= 10) return achievementMessages.total10;
    if (todayCount >= 5) return achievementMessages.daily5;

    return null;
  }, [hasanat]);

  return achievement;
};
