/**
 * Calculate estimated rewards for Quran reading
 * Based on hadith: Each letter = 10 rewards
 * Average estimate: 50 letters per ayah
 */
export const calculateQuranReward = (fromAyah, toAyah) => {
  const from = parseInt(fromAyah) || 1;
  const to = parseInt(toAyah) || from;
  const ayahsRead = Math.max(0, to - from + 1);
  const averageLettersPerAyah = 50;
  const rewardPerLetter = 10;
  return ayahsRead * averageLettersPerAyah * rewardPerLetter;
};
