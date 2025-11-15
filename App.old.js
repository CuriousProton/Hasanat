import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Alert,
  Dimensions,
  BackHandler,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');

export default function HasanatTracker() {
  // ALL STATE DECLARATIONS AT THE TOP - DO NOT MOVE THESE
  const [view, setView] = useState('home');
  const [hasanat, setHasanat] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);
  const [dailyMotivation, setDailyMotivation] = useState(null);
  const [fadeAnim] = useState(new Animated.Value(0));
  
  // Date filter state
  const [dateFilter, setDateFilter] = useState('all'); // 'all', 'today', 'week', 'month', 'custom'
  const [showStats, setShowStats] = useState(true);
  const [currentIntentionReminder, setCurrentIntentionReminder] = useState(null);
  
  // Salah state
  const [selectedPrayer, setSelectedPrayer] = useState(null);
  
  // Quran state
  const [selectedSurah, setSelectedSurah] = useState(null);
  const [fromAyah, setFromAyah] = useState('');
  const [toAyah, setToAyah] = useState('');
  
  // Charity state
  const [charityAmount, setCharityAmount] = useState('');
  const [charityDescription, setCharityDescription] = useState('');
  
  // Dhikr state
  const [selectedDhikr, setSelectedDhikr] = useState(null);
  const [counter, setCounter] = useState(0);
  const [target, setTarget] = useState(0);
  
  // Fasting state
  const [fastingType, setFastingType] = useState('');
  const [fastingNotes, setFastingNotes] = useState('');
  
  // Kindness state
  const [kindnessDeed, setKindnessDeed] = useState('');
  const [kindnessRecipient, setKindnessRecipient] = useState('');

  const cards = [
    { id: 'salah', title: 'Salah', icon: '🌙', color: '#3b82f6' },
    { id: 'quran', title: 'Quran', icon: '📖', color: '#10b981' },
    { id: 'charity', title: 'Charity', icon: '💰', color: '#f59e0b' },
    { id: 'dhikr', title: 'Dhikr', icon: '✨', color: '#ec4899' },
    { id: 'fasting', title: 'Fasting', icon: '☀️', color: '#8b5cf6' },
    { id: 'kindness', title: 'Kindness', icon: '👥', color: '#06b6d4' }
  ];

  const prayers = [
    { 
      name: 'Fajr', 
      icon: '🌅', 
      time: 'Before Sunrise',
      reward: 'Worth more than the entire world',
      hadith: '"The two rak\'ahs before Fajr are better than this world and everything in it."',
      reference: 'Sahih Muslim 725',
      quantified: 'Better than the world',
    },
    { 
      name: 'Dhuhr', 
      icon: '☀️', 
      time: 'After Noon',
      reward: 'House in Paradise',
      hadith: '"Whoever prays 12 rak\'ahs daily, a house in Paradise."',
      reference: 'Sahih Muslim 728',
      quantified: '1 House in Jannah',
    },
    { 
      name: 'Asr', 
      icon: '🌤️', 
      time: 'Late Afternoon',
      reward: 'Protection from Hellfire',
      hadith: '"Whoever prays before the sun sets will not enter the Fire."',
      reference: 'Sahih Muslim 634',
      quantified: 'Protection from Hell',
    },
    { 
      name: 'Maghrib', 
      icon: '🌆', 
      time: 'After Sunset',
      reward: 'Additional good deeds',
      hadith: '"Between every two calls to prayer there is a prayer."',
      reference: 'Sahih al-Bukhari 627',
      quantified: 'Extra rewards',
    },
    { 
      name: 'Isha', 
      icon: '🌙', 
      time: 'After Twilight',
      reward: 'Half the night in prayer',
      hadith: '"Isha in congregation = half night. Fajr in congregation = full night."',
      reference: 'Sahih Muslim 656',
      quantified: 'Half night reward',
    }
  ];

  const quranHadiths = [
    {
      title: 'Every Letter = 10 Rewards',
      hadith: '"Whoever recites a letter from the Book of Allah will receive one hasanah, and one hasanah is multiplied by ten."',
      reference: 'Sunan al-Tirmidhi 2910',
      quantified: '10 hasanat per letter',
    },
    {
      title: 'Surah Al-Ikhlas',
      hadith: '"Say: He is Allah, the One - is equivalent to one-third of the Quran."',
      reference: 'Sahih al-Bukhari 5013',
      quantified: '1/3 Quran reward',
    },
    {
      title: 'Ayat al-Kursi',
      hadith: '"Whoever recites Ayat al-Kursi after every obligatory prayer, nothing prevents him from entering Paradise except death."',
      reference: 'Sunan al-Nasa\'i 9928',
      quantified: 'Guaranteed Jannah',
    },
  ];

  const charityHadiths = [
    {
      title: '700x Multiplication',
      hadith: '"The example of those who spend in the way of Allah is like a seed that grows seven ears; in each ear is a hundred grains."',
      reference: 'Quran 2:261',
      quantified: '700x minimum',
    },
    {
      title: 'Your Smile is Charity',
      hadith: '"Your smile for your brother is a charity."',
      reference: 'Sunan al-Tirmidhi 1956',
      quantified: '1 charity',
    },
    {
      title: 'Shade on Day of Judgment',
      hadith: '"The believer\'s shade on the Day of Resurrection will be his charity."',
      reference: 'Sunan al-Tirmidhi 2616',
      quantified: 'Shade on Judgment Day',
    },
  ];

  const dhikrHadiths = [
    {
      title: 'SubhanAllah 100 Times',
      hadith: '"Whoever says SubhanAllah 100 times, a thousand good deeds are recorded for him and a thousand bad deeds are wiped away."',
      reference: 'Sahih Muslim 2073',
      quantified: '1,000 hasanat + 1,000 sins erased',
    },
    {
      title: 'After Every Prayer',
      hadith: '"Whoever glorifies Allah 33 times, praises Him 33 times, and magnifies Him 33 times after every prayer, then completes 100 by saying La ilaha illallah - his sins will be forgiven even if they are like the foam of the sea."',
      reference: 'Sahih Muslim 597',
      quantified: 'Complete forgiveness',
    },
    {
      title: 'Treasure of Paradise',
      hadith: '"Whoever says \'La hawla wa la quwwata illa billah\' - it is a treasure from the treasures of Paradise."',
      reference: 'Sahih al-Bukhari 4205',
      quantified: 'Treasure in Jannah',
    },
  ];

  const fastingHadiths = [
    {
      title: 'One Day of Fasting',
      hadith: '"Whoever fasts one day for the sake of Allah, Allah will distance his face from the Fire by seventy years."',
      reference: 'Sahih al-Bukhari 2840',
      quantified: '70 years from Fire',
    },
    {
      title: 'Day of Arafah',
      hadith: '"Fasting the Day of Arafah expiates the sins of two years: the past year and the coming year."',
      reference: 'Sahih Muslim 1162',
      quantified: '2 years sins forgiven',
    },
    {
      title: 'Six Days of Shawwal',
      hadith: '"Whoever fasts six days of Shawwal after Ramadan, it will be as if he fasted for the entire year."',
      reference: 'Sahih Muslim 1164',
      quantified: 'Entire year reward',
    },
  ];

  const kindnessHadiths = [
    {
      title: 'Helping Animals',
      hadith: '"A man gave water to a thirsty dog. So Allah appreciated his action and forgave him." They said, "Will we have a reward for animals?" He said, "In every living being there is reward."',
      reference: 'Sahih al-Bukhari 2466',
      quantified: 'Complete forgiveness',
    },
    {
      title: 'Relieving Hardship',
      hadith: '"Whoever relieves a Muslim of a burden from the burdens of the world, Allah will relieve him of a burden on the Day of Resurrection."',
      reference: 'Sahih Muslim 2699',
      quantified: 'Relief on Judgment Day',
    },
    {
      title: 'Every Joint = Charity',
      hadith: '"Every joint must perform a charity each day: judging justly, helping with a mount, a good word, every step towards prayer, removing harmful objects from the road."',
      reference: 'Sahih al-Bukhari 2989',
      quantified: '360 charities daily',
    },
  ];

  const surahs = [
    { number: 1, name: 'Al-Fatihah', arabic: 'الفاتحة', ayahs: 7 },
    { number: 2, name: 'Al-Baqarah', arabic: 'البقرة', ayahs: 286 },
    { number: 3, name: 'Ali Imran', arabic: 'آل عمران', ayahs: 200 },
    { number: 4, name: 'An-Nisa', arabic: 'النساء', ayahs: 176 },
    { number: 5, name: 'Al-Maidah', arabic: 'المائدة', ayahs: 120 },
    { number: 6, name: 'Al-Anam', arabic: 'الأنعام', ayahs: 165 },
    { number: 7, name: 'Al-Araf', arabic: 'الأعراف', ayahs: 206 },
    { number: 8, name: 'Al-Anfal', arabic: 'الأنفال', ayahs: 75 },
    { number: 9, name: 'At-Tawbah', arabic: 'التوبة', ayahs: 129 },
    { number: 10, name: 'Yunus', arabic: 'يونس', ayahs: 109 },
    { number: 11, name: 'Hud', arabic: 'هود', ayahs: 123 },
    { number: 12, name: 'Yusuf', arabic: 'يوسف', ayahs: 111 },
    { number: 13, name: 'Ar-Rad', arabic: 'الرعد', ayahs: 43 },
    { number: 14, name: 'Ibrahim', arabic: 'إبراهيم', ayahs: 52 },
    { number: 15, name: 'Al-Hijr', arabic: 'الحجر', ayahs: 99 },
    { number: 16, name: 'An-Nahl', arabic: 'النحل', ayahs: 128 },
    { number: 17, name: 'Al-Isra', arabic: 'الإسراء', ayahs: 111 },
    { number: 18, name: 'Al-Kahf', arabic: 'الكهف', ayahs: 110 },
    { number: 19, name: 'Maryam', arabic: 'مريم', ayahs: 98 },
    { number: 20, name: 'Ta-Ha', arabic: 'طه', ayahs: 135 },
    { number: 21, name: 'Al-Anbiya', arabic: 'الأنبياء', ayahs: 112 },
    { number: 22, name: 'Al-Hajj', arabic: 'الحج', ayahs: 78 },
    { number: 23, name: 'Al-Muminun', arabic: 'المؤمنون', ayahs: 118 },
    { number: 24, name: 'An-Nur', arabic: 'النور', ayahs: 64 },
    { number: 25, name: 'Al-Furqan', arabic: 'الفرقان', ayahs: 77 },
    { number: 26, name: 'Ash-Shuara', arabic: 'الشعراء', ayahs: 227 },
    { number: 27, name: 'An-Naml', arabic: 'النمل', ayahs: 93 },
    { number: 28, name: 'Al-Qasas', arabic: 'القصص', ayahs: 88 },
    { number: 29, name: 'Al-Ankabut', arabic: 'العنكبوت', ayahs: 69 },
    { number: 30, name: 'Ar-Rum', arabic: 'الروم', ayahs: 60 },
    { number: 31, name: 'Luqman', arabic: 'لقمان', ayahs: 34 },
    { number: 32, name: 'As-Sajdah', arabic: 'السجدة', ayahs: 30 },
    { number: 33, name: 'Al-Ahzab', arabic: 'الأحزاب', ayahs: 73 },
    { number: 34, name: 'Saba', arabic: 'سبأ', ayahs: 54 },
    { number: 35, name: 'Fatir', arabic: 'فاطر', ayahs: 45 },
    { number: 36, name: 'Ya-Sin', arabic: 'يس', ayahs: 83 },
    { number: 37, name: 'As-Saffat', arabic: 'الصافات', ayahs: 182 },
    { number: 38, name: 'Sad', arabic: 'ص', ayahs: 88 },
    { number: 39, name: 'Az-Zumar', arabic: 'الزمر', ayahs: 75 },
    { number: 40, name: 'Ghafir', arabic: 'غافر', ayahs: 85 },
    { number: 41, name: 'Fussilat', arabic: 'فصلت', ayahs: 54 },
    { number: 42, name: 'Ash-Shura', arabic: 'الشورى', ayahs: 53 },
    { number: 43, name: 'Az-Zukhruf', arabic: 'الزخرف', ayahs: 89 },
    { number: 44, name: 'Ad-Dukhan', arabic: 'الدخان', ayahs: 59 },
    { number: 45, name: 'Al-Jathiyah', arabic: 'الجاثية', ayahs: 37 },
    { number: 46, name: 'Al-Ahqaf', arabic: 'الأحقاف', ayahs: 35 },
    { number: 47, name: 'Muhammad', arabic: 'محمد', ayahs: 38 },
    { number: 48, name: 'Al-Fath', arabic: 'الفتح', ayahs: 29 },
    { number: 49, name: 'Al-Hujurat', arabic: 'الحجرات', ayahs: 18 },
    { number: 50, name: 'Qaf', arabic: 'ق', ayahs: 45 },
    { number: 51, name: 'Adh-Dhariyat', arabic: 'الذاريات', ayahs: 60 },
    { number: 52, name: 'At-Tur', arabic: 'الطور', ayahs: 49 },
    { number: 53, name: 'An-Najm', arabic: 'النجم', ayahs: 62 },
    { number: 54, name: 'Al-Qamar', arabic: 'القمر', ayahs: 55 },
    { number: 55, name: 'Ar-Rahman', arabic: 'الرحمن', ayahs: 78 },
    { number: 56, name: 'Al-Waqiah', arabic: 'الواقعة', ayahs: 96 },
    { number: 57, name: 'Al-Hadid', arabic: 'الحديد', ayahs: 29 },
    { number: 58, name: 'Al-Mujadila', arabic: 'المجادلة', ayahs: 22 },
    { number: 59, name: 'Al-Hashr', arabic: 'الحشر', ayahs: 24 },
    { number: 60, name: 'Al-Mumtahanah', arabic: 'الممتحنة', ayahs: 13 },
    { number: 61, name: 'As-Saf', arabic: 'الصف', ayahs: 14 },
    { number: 62, name: 'Al-Jumuah', arabic: 'الجمعة', ayahs: 11 },
    { number: 63, name: 'Al-Munafiqun', arabic: 'المنافقون', ayahs: 11 },
    { number: 64, name: 'At-Taghabun', arabic: 'التغابن', ayahs: 18 },
    { number: 65, name: 'At-Talaq', arabic: 'الطلاق', ayahs: 12 },
    { number: 66, name: 'At-Tahrim', arabic: 'التحريم', ayahs: 12 },
    { number: 67, name: 'Al-Mulk', arabic: 'الملك', ayahs: 30 },
    { number: 68, name: 'Al-Qalam', arabic: 'القلم', ayahs: 52 },
    { number: 69, name: 'Al-Haqqah', arabic: 'الحاقة', ayahs: 52 },
    { number: 70, name: 'Al-Maarij', arabic: 'المعارج', ayahs: 44 },
    { number: 71, name: 'Nuh', arabic: 'نوح', ayahs: 28 },
    { number: 72, name: 'Al-Jinn', arabic: 'الجن', ayahs: 28 },
    { number: 73, name: 'Al-Muzzammil', arabic: 'المزمل', ayahs: 20 },
    { number: 74, name: 'Al-Muddaththir', arabic: 'المدثر', ayahs: 56 },
    { number: 75, name: 'Al-Qiyamah', arabic: 'القيامة', ayahs: 40 },
    { number: 76, name: 'Al-Insan', arabic: 'الإنسان', ayahs: 31 },
    { number: 77, name: 'Al-Mursalat', arabic: 'المرسلات', ayahs: 50 },
    { number: 78, name: 'An-Naba', arabic: 'النبأ', ayahs: 40 },
    { number: 79, name: 'An-Naziat', arabic: 'النازعات', ayahs: 46 },
    { number: 80, name: 'Abasa', arabic: 'عبس', ayahs: 42 },
    { number: 81, name: 'At-Takwir', arabic: 'التكوير', ayahs: 29 },
    { number: 82, name: 'Al-Infitar', arabic: 'الإنفطار', ayahs: 19 },
    { number: 83, name: 'Al-Mutaffifin', arabic: 'المطففين', ayahs: 36 },
    { number: 84, name: 'Al-Inshiqaq', arabic: 'الإنشقاق', ayahs: 25 },
    { number: 85, name: 'Al-Buruj', arabic: 'البروج', ayahs: 22 },
    { number: 86, name: 'At-Tariq', arabic: 'الطارق', ayahs: 17 },
    { number: 87, name: 'Al-Ala', arabic: 'الأعلى', ayahs: 19 },
    { number: 88, name: 'Al-Ghashiyah', arabic: 'الغاشية', ayahs: 26 },
    { number: 89, name: 'Al-Fajr', arabic: 'الفجر', ayahs: 30 },
    { number: 90, name: 'Al-Balad', arabic: 'البلد', ayahs: 20 },
    { number: 91, name: 'Ash-Shams', arabic: 'الشمس', ayahs: 15 },
    { number: 92, name: 'Al-Layl', arabic: 'الليل', ayahs: 21 },
    { number: 93, name: 'Ad-Duha', arabic: 'الضحى', ayahs: 11 },
    { number: 94, name: 'Ash-Sharh', arabic: 'الشرح', ayahs: 8 },
    { number: 95, name: 'At-Tin', arabic: 'التين', ayahs: 8 },
    { number: 96, name: 'Al-Alaq', arabic: 'العلق', ayahs: 19 },
    { number: 97, name: 'Al-Qadr', arabic: 'القدر', ayahs: 5 },
    { number: 98, name: 'Al-Bayyinah', arabic: 'البينة', ayahs: 8 },
    { number: 99, name: 'Az-Zalzalah', arabic: 'الزلزلة', ayahs: 8 },
    { number: 100, name: 'Al-Adiyat', arabic: 'العاديات', ayahs: 11 },
    { number: 101, name: 'Al-Qariah', arabic: 'القارعة', ayahs: 11 },
    { number: 102, name: 'At-Takathur', arabic: 'التكاثر', ayahs: 8 },
    { number: 103, name: 'Al-Asr', arabic: 'العصر', ayahs: 3 },
    { number: 104, name: 'Al-Humazah', arabic: 'الهمزة', ayahs: 9 },
    { number: 105, name: 'Al-Fil', arabic: 'الفيل', ayahs: 5 },
    { number: 106, name: 'Quraysh', arabic: 'قريش', ayahs: 4 },
    { number: 107, name: 'Al-Maun', arabic: 'الماعون', ayahs: 7 },
    { number: 108, name: 'Al-Kawthar', arabic: 'الكوثر', ayahs: 3 },
    { number: 109, name: 'Al-Kafirun', arabic: 'الكافرون', ayahs: 6 },
    { number: 110, name: 'An-Nasr', arabic: 'النصر', ayahs: 3 },
    { number: 111, name: 'Al-Masad', arabic: 'المسد', ayahs: 5 },
    { number: 112, name: 'Al-Ikhlas', arabic: 'الإخلاص', ayahs: 4 },
    { number: 113, name: 'Al-Falaq', arabic: 'الفلق', ayahs: 5 },
    { number: 114, name: 'An-Nas', arabic: 'الناس', ayahs: 6 }
  ];

  const dhikrPhrases = [
    { arabic: "سُبْحَانَ اللهِ", transliteration: "SubhanAllah", meaning: "Glory be to Allah", count: 100 },
    { arabic: "الْحَمْدُ لِلَّهِ", transliteration: "Alhamdulillah", meaning: "All praise to Allah", count: 100 },
    { arabic: "اللهُ أَكْبَرُ", transliteration: "Allahu Akbar", meaning: "Allah is Greatest", count: 100 },
    { arabic: "لَا إِلَهَ إِلَّا اللهُ", transliteration: "La ilaha illallah", meaning: "No god but Allah", count: 100 },
    { arabic: "سُبْحَانَ اللهِ وَبِحَمْدِهِ", transliteration: "SubhanAllahi wa bihamdihi", meaning: "Glory and praise to Allah", count: 100 },
    { arabic: "أَسْتَغْفِرُ اللهَ", transliteration: "Astaghfirullah", meaning: "I seek forgiveness", count: 100 },
    { arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ", transliteration: "La hawla wa la quwwata illa billah", meaning: "No power except with Allah", count: 50 },
    { arabic: "حَسْبِيَ اللهُ وَنِعْمَ الْوَكِيلُ", transliteration: "Hasbiyallahu wa ni'mal wakeel", meaning: "Allah is sufficient", count: 50 },
    { arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ", transliteration: "Allahumma salli ala Muhammad", meaning: "Blessings on Muhammad", count: 100 },
    { arabic: "رَبِّ اغْفِرْ لِي", transliteration: "Rabbighfir li", meaning: "My Lord forgive me", count: 100 },
    { arabic: "يَا حَيُّ يَا قَيُّومُ", transliteration: "Ya Hayyu Ya Qayyum", meaning: "O Ever-Living Sustainer", count: 10 },
    { arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً", transliteration: "Rabbana atina", meaning: "Give us good in this world", count: 10 },
    { arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ", transliteration: "As'alukal jannah", meaning: "I ask for Paradise", count: 3 },
    { arabic: "اللَّهُمَّ أَجِرْنِي مِنَ النَّارِ", transliteration: "Ajirni minan nar", meaning: "Protect from Fire", count: 3 }
  ];

  const motivationalQuotes = [
    { text: "Every small deed counts! 🌟", subtext: "Your effort is seen by Allah" },
    { text: "Keep going, you're doing amazing! 💪", subtext: "Consistency is the key" },
    { text: "Your good deeds are piling up! 📈", subtext: "May Allah multiply your rewards" },
    { text: "Paradise is built one deed at a time 🏗️", subtext: "You're building yours today!" },
    { text: "Allah loves the consistent deeds! ❤️", subtext: "Even if they're small" },
    { text: "You're on the right path! 🌙", subtext: "Keep striving for excellence" },
    { text: "Your hasanat are shining! ✨", subtext: "May they weigh heavy on the scale" },
    { text: "Never underestimate a good deed! 🎯", subtext: "You never know which one will save you" },
    { text: "The race to Jannah starts now! 🏃", subtext: "Every deed brings you closer" },
    { text: "Plant seeds for the Hereafter 🌱", subtext: "Harvest them in Paradise" },
    { text: "Your book of deeds is open! 📝", subtext: "Fill it with goodness today" },
    { text: "Angels are recording! 👼", subtext: "Make them write beautiful things" },
  ];

  // Intention and Sincerity Reminders
  const intentionReminders = [
    {
      hadith: "Actions are by intentions, and every person will have what they intended.",
      reference: "Sahih al-Bukhari 1",
      reminder: "Purify your intention - seek only Allah's pleasure"
    },
    {
      hadith: "Verily, Allah does not look at your appearance or wealth, but rather He looks at your hearts and actions.",
      reference: "Sahih Muslim 2564",
      reminder: "Sincerity is what matters, not the number"
    },
    {
      hadith: "The most beloved deed to Allah is the most regular and constant even if it is small.",
      reference: "Sahih al-Bukhari 6465",
      reminder: "Quality and consistency over quantity"
    },
    {
      hadith: "Whoever shows off, Allah will expose him, and whoever does things for reputation, Allah will disgrace him.",
      reference: "Sahih al-Bukhari 6499",
      reminder: "This tracker is between you and Allah alone"
    }
  ];

  // Gamification messages (removed streak messages)
  const achievementMessages = {
    first: "🎉 First Step! Your journey to Jannah begins!",
    total10: "💫 10 Good Deeds! Every single one counts!",
    total50: "🌟 50 Good Deeds! Your scales are getting heavier!",
    total100: "👑 100 Good Deeds! What an achievement!",
    daily5: "🎯 5 Deeds Today! Productivity at its best!",
  };

  const encouragements = {
    salah: [
      "MashaAllah! Prayer is the pillar of faith! 🕌",
      "Your salah brings you closer to Allah! 🌟",
      "Keep praying, you're building Paradise! 🏰",
    ],
    quran: [
      "Beautiful! Each letter has 10 rewards! 📖✨",
      "The Quran will intercede for you! 🌙",
      "You're nourishing your soul! 💎",
    ],
    charity: [
      "Your wealth is purified through giving! 💰✨",
      "Charity extinguishes sins! 🔥➡️💧",
      "The best investment - returns 700x! 📈",
    ],
    dhikr: [
      "Your tongue is remembering Allah! 🌟",
      "SubhanAllah! Light in the scales! ⚖️✨",
      "Dhikr polishes the heart! 💖",
    ],
    fasting: [
      "Incredible patience and devotion! ☀️",
      "Fasting is a shield from the Fire! 🛡️",
      "Paradise has a gate just for you! 🚪✨",
    ],
    kindness: [
      "Kindness is never wasted! 🤝💕",
      "You're spreading light in the world! 🌟",
      "Every smile is charity! 😊✨",
    ],
  };

  // Handle Android back button
  useEffect(() => {
    const backAction = () => {
      if (view !== 'home') {
        handleBackPress();
        return true;
      }
      return false;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, [view, selectedCard, selectedPrayer, selectedSurah, selectedDhikr]);

  // Reset state when changing views
  useEffect(() => {
    if (view === 'home') {
      setSelectedPrayer(null);
      setSelectedSurah(null);
      setSelectedDhikr(null);
    }
    setFromAyah('');
    setToAyah('');
    setCharityAmount('');
    setCharityDescription('');
    setCounter(0);
    setTarget(0);
    setFastingType('');
    setFastingNotes('');
    setKindnessDeed('');
    setKindnessRecipient('');
  }, [view]);

  // Fade in animation
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [view, selectedCard, selectedPrayer, selectedSurah, selectedDhikr]);

  // Load data
  useEffect(() => {
    loadData();
    setRandomMotivation();
    setRandomIntentionReminder();
  }, []);

  const setRandomMotivation = () => {
    const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
    setDailyMotivation(randomQuote);
  };

  const setRandomIntentionReminder = () => {
    const randomReminder = intentionReminders[Math.floor(Math.random() * intentionReminders.length)];
    setCurrentIntentionReminder(randomReminder);
  };

  // Filter hasanat based on date filter
  const getFilteredHasanat = () => {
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
  };

  // Get achievement to show (removed streak achievements)
  const getAchievement = () => {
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
  };

  const handleBackPress = () => {
    fadeAnim.setValue(0);
    if (selectedPrayer) {
      setSelectedPrayer(null);
    } else if (selectedSurah) {
      setSelectedSurah(null);
    } else if (selectedDhikr) {
      setSelectedDhikr(null);
    } else if (view !== 'home') {
      setView('home');
    }
  };

  const loadData = async () => {
    try {
      const saved = await AsyncStorage.getItem('hasanat');
      if (saved) {
        setHasanat(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const saveData = async (newHasanat) => {
    try {
      await AsyncStorage.setItem('hasanat', JSON.stringify(newHasanat));
      setHasanat(newHasanat);
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

  const addHasanah = (type, details) => {
    const encouragement = encouragements[type];
    const randomEncouragement = encouragement[Math.floor(Math.random() * encouragement.length)];
    
    Alert.alert(
      '🎉 Hasanah Recorded!',
      randomEncouragement,
      [{ text: 'Alhamdulillah! ✨', style: 'default' }]
    );

    const newHasanah = {
      id: Date.now().toString(),
      type,
      details,
      date: new Date().toISOString(),
    };

    const updated = [newHasanah, ...hasanat];
    saveData(updated);
    handleBackPress();
  };

  const renderBackButton = () => {
    if (view === 'home' && !selectedCard && !selectedPrayer && !selectedSurah && !selectedDhikr) return null;

    return (
      <TouchableOpacity 
        style={styles.backButton}
        onPress={handleBackPress}
      >
        <Text style={styles.backButtonIcon}>←</Text>
        <Text style={styles.backButtonText}>
          {(selectedPrayer || selectedSurah || selectedDhikr) ? 'Back' : 'Home'}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderHome = () => {
    const filteredHasanat = getFilteredHasanat();
    const todayCount = hasanat.filter(h => {
      const today = new Date().toDateString();
      return new Date(h.date).toDateString() === today;
    }).length;
    const weekCount = hasanat.filter(h => {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return new Date(h.date) >= weekAgo;
    }).length;
    const achievement = getAchievement();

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

          {/* Compact Intention Reminder */}
          {currentIntentionReminder && (
            <View style={styles.intentionCardCompact}>
              <Text style={styles.intentionReminderCompact}>💭 {currentIntentionReminder.reminder}</Text>
              <Text style={styles.intentionHadithCompact}>"{currentIntentionReminder.hadith}" — {currentIntentionReminder.reference}</Text>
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
              <TouchableOpacity 
                style={[styles.filterButton, dateFilter === 'today' && styles.filterButtonActive]}
                onPress={() => setDateFilter('today')}
              >
                <Text style={[styles.filterButtonText, dateFilter === 'today' && styles.filterButtonTextActive]}>
                  Today
                </Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.filterButton, dateFilter === 'week' && styles.filterButtonActive]}
                onPress={() => setDateFilter('week')}
              >
                <Text style={[styles.filterButtonText, dateFilter === 'week' && styles.filterButtonTextActive]}>
                  Week
                </Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.filterButton, dateFilter === 'month' && styles.filterButtonActive]}
                onPress={() => setDateFilter('month')}
              >
                <Text style={[styles.filterButtonText, dateFilter === 'month' && styles.filterButtonTextActive]}>
                  Month
                </Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.filterButton, dateFilter === 'all' && styles.filterButtonActive]}
                onPress={() => setDateFilter('all')}
              >
                <Text style={[styles.filterButtonText, dateFilter === 'all' && styles.filterButtonTextActive]}>
                  All
                </Text>
              </TouchableOpacity>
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

          {/* Category Cards with Progress */}
          <View style={styles.cardsGrid}>
            {cards.map((card) => {
              const cardDeeds = filteredHasanat.filter(h => h.type === card.id);
              const todayCardDeeds = hasanat.filter(h => {
                const today = new Date().toDateString();
                return new Date(h.date).toDateString() === today && h.type === card.id;
              });
              
              return (
                <TouchableOpacity
                  key={card.id}
                  style={[styles.card, { borderLeftColor: card.color }]}
                  onPress={() => {
                    setView(card.id);
                    fadeAnim.setValue(0);
                  }}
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
            onPress={() => {
              setView('history');
              fadeAnim.setValue(0);
            }}
          >
            <Text style={styles.historyButtonText}>📜 View All History</Text>
          </TouchableOpacity>

          {/* Bottom spacing */}
          <View style={{ height: 20 }} />
        </Animated.View>
      </ScrollView>
    );
  };

  const renderSalah = () => {
    if (selectedPrayer) {
      return (
        <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
          <View style={styles.selectedPrayerCard}>
            <Text style={styles.selectedPrayerIcon}>{selectedPrayer.icon}</Text>
            <Text style={styles.selectedPrayerName}>{selectedPrayer.name}</Text>
            <Text style={styles.selectedPrayerTime}>{selectedPrayer.time}</Text>
          </View>

          {/* Quantified Reward Badge */}
          <View style={styles.quantifiedRewardCard}>
            <Text style={styles.quantifiedLabel}>🎁 Reward</Text>
            <Text style={styles.quantifiedValue}>{selectedPrayer.quantified}</Text>
          </View>

          {/* Hadith Card */}
          <View style={styles.hadithCard}>
            <Text style={styles.hadithIcon}>📿</Text>
            <Text style={styles.hadithText}>{selectedPrayer.hadith}</Text>
            <Text style={styles.hadithReference}>— {selectedPrayer.reference}</Text>
          </View>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => {
              addHasanah('salah', { prayer: selectedPrayer.name });
            }}
          >
            <Text style={styles.primaryButtonText}>✓ Mark as Prayed</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => {
              setSelectedPrayer(null);
              fadeAnim.setValue(0);
            }}
          >
            <Text style={styles.secondaryButtonText}>Choose Different Prayer</Text>
          </TouchableOpacity>
        </Animated.View>
      );
    }

    return (
      <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
        <View style={styles.headerCard}>
          <Text style={styles.headerIcon}>🕌</Text>
          <Text style={styles.headerTitle}>Daily Prayers</Text>
          <Text style={styles.headerSubtitle}>Select the prayer you completed</Text>
        </View>

        {/* Congregation Reward */}
        <View style={styles.bonusRewardCard}>
          <Text style={styles.bonusRewardText}>⭐ In congregation = 27x reward</Text>
          <Text style={styles.bonusRewardRef}>Sahih al-Bukhari 645</Text>
        </View>

        {prayers.map((prayer) => (
          <TouchableOpacity
            key={prayer.name}
            style={styles.prayerCard}
            onPress={() => {
              setSelectedPrayer(prayer);
              fadeAnim.setValue(0);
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

  const renderQuran = () => {
    if (selectedSurah) {
      const calculateReward = () => {
        const from = parseInt(fromAyah) || 1;
        const to = parseInt(toAyah) || from;
        const ayahsRead = Math.max(0, to - from + 1);
        const letters = ayahsRead * 50;
        return letters * 10;
      };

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
            <Text style={styles.rewardNumber}>{calculateReward().toLocaleString()}</Text>
            <Text style={styles.rewardSubtext}>hasanat minimum (10 per letter)</Text>
          </View>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => {
              const from = parseInt(fromAyah) || 1;
              const to = parseInt(toAyah) || selectedSurah.ayahs;
              addHasanah('quran', {
                surah: selectedSurah.name,
                fromAyah: from,
                toAyah: to,
                estimatedRewards: calculateReward(),
              });
            }}
          >
            <Text style={styles.primaryButtonText}>✓ Record Reading</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => {
              setSelectedSurah(null);
              fadeAnim.setValue(0);
            }}
          >
            <Text style={styles.secondaryButtonText}>Choose Different Surah</Text>
          </TouchableOpacity>
        </Animated.View>
      );
    }

    return (
      <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
        <View style={styles.headerCard}>
          <Text style={styles.headerIcon}>📖</Text>
          <Text style={styles.headerTitle}>Quran Reading</Text>
          <Text style={styles.headerSubtitle}>Select the surah you read</Text>
        </View>

        {/* Quran Hadiths */}
        {quranHadiths.map((item, index) => (
          <View key={index} style={styles.smallHadithCard}>
            <Text style={styles.smallHadithTitle}>📿 {item.title}</Text>
            <Text style={styles.smallHadithQuantified}>{item.quantified}</Text>
            <Text style={styles.smallHadithRef}>{item.reference}</Text>
          </View>
        ))}

        <Text style={styles.sectionTitle}>Select Surah</Text>

        <ScrollView style={styles.surahList}>
          {surahs.map((surah) => (
            <TouchableOpacity
              key={surah.number}
              style={styles.surahCard}
              onPress={() => {
                setSelectedSurah(surah);
                fadeAnim.setValue(0);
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

  const renderCharity = () => {
    return (
      <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
        <View style={styles.headerCard}>
          <Text style={styles.headerIcon}>💰</Text>
          <Text style={styles.headerTitle}>Charity & Sadaqah</Text>
          <Text style={styles.headerSubtitle}>Your wealth purified through giving</Text>
        </View>

        {/* Charity Hadiths */}
        {charityHadiths.map((item, index) => (
          <View key={index} style={styles.smallHadithCard}>
            <Text style={styles.smallHadithTitle}>📿 {item.title}</Text>
            <Text style={styles.smallHadithQuantified}>{item.quantified}</Text>
            <Text style={styles.smallHadithRef}>{item.reference}</Text>
          </View>
        ))}

        <View style={styles.inputCard}>
          <Text style={styles.inputLabel}>Amount (optional)</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            placeholder="Enter amount"
            value={charityAmount}
            onChangeText={setCharityAmount}
          />
        </View>

        <View style={styles.inputCard}>
          <Text style={styles.inputLabel}>What did you give?</Text>
          <TextInput
            style={styles.textArea}
            multiline
            numberOfLines={4}
            placeholder="Money, food, clothes, smile, help, time..."
            value={charityDescription}
            onChangeText={setCharityDescription}
          />
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => {
            if (!charityDescription.trim()) {
              Alert.alert('Please describe your charity');
              return;
            }
            addHasanah('charity', { amount: charityAmount, description: charityDescription });
          }}
        >
          <Text style={styles.primaryButtonText}>✓ Record Charity</Text>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const renderDhikr = () => {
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

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => {
              if (counter === 0) {
                Alert.alert('Add some dhikr first!');
                return;
              }
              addHasanah('dhikr', {
                phrase: selectedDhikr.transliteration,
                count: counter,
              });
            }}
          >
            <Text style={styles.primaryButtonText}>✓ Save Progress</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => {
              setSelectedDhikr(null);
              fadeAnim.setValue(0);
            }}
          >
            <Text style={styles.secondaryButtonText}>Choose Different Dhikr</Text>
          </TouchableOpacity>
        </Animated.View>
      );
    }

    return (
      <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
        <View style={styles.headerCard}>
          <Text style={styles.headerIcon}>✨</Text>
          <Text style={styles.headerTitle}>Dhikr Counter</Text>
          <Text style={styles.headerSubtitle}>Remember Allah often</Text>
        </View>

        {/* Dhikr Hadiths */}
        {dhikrHadiths.map((item, index) => (
          <View key={index} style={styles.smallHadithCard}>
            <Text style={styles.smallHadithTitle}>📿 {item.title}</Text>
            <Text style={styles.smallHadithQuantified}>{item.quantified}</Text>
            <Text style={styles.smallHadithRef}>{item.reference}</Text>
          </View>
        ))}

        <Text style={styles.sectionTitle}>Select Dhikr</Text>

        {dhikrPhrases.map((dhikr, index) => (
          <TouchableOpacity
            key={index}
            style={styles.dhikrCard}
            onPress={() => {
              setSelectedDhikr(dhikr);
              setTarget(dhikr.count);
              setCounter(0);
              fadeAnim.setValue(0);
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

  const renderFasting = () => {
    const fastingTypes = [
      { value: 'monday', label: 'Monday', icon: '📅' },
      { value: 'thursday', label: 'Thursday', icon: '📅' },
      { value: 'white-days', label: 'White Days (13,14,15)', icon: '🌕' },
      { value: 'arafah', label: 'Day of Arafah', icon: '⛰️' },
      { value: 'ashura', label: 'Day of Ashura', icon: '📿' },
      { value: 'shawwal', label: 'Six of Shawwal', icon: '🌙' },
      { value: 'other', label: 'Other Voluntary', icon: '✨' },
    ];

    return (
      <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
        <View style={styles.headerCard}>
          <Text style={styles.headerIcon}>☀️</Text>
          <Text style={styles.headerTitle}>Fasting Tracker</Text>
          <Text style={styles.headerSubtitle}>A shield from the Fire</Text>
        </View>

        {/* Fasting Hadiths */}
        {fastingHadiths.map((item, index) => (
          <View key={index} style={styles.smallHadithCard}>
            <Text style={styles.smallHadithTitle}>📿 {item.title}</Text>
            <Text style={styles.smallHadithQuantified}>{item.quantified}</Text>
            <Text style={styles.smallHadithRef}>{item.reference}</Text>
          </View>
        ))}

        <View style={styles.inputCard}>
          <Text style={styles.inputLabel}>Type of Fast</Text>
          {fastingTypes.map((type) => (
            <TouchableOpacity
              key={type.value}
              style={[
                styles.optionButton,
                fastingType === type.value && styles.optionButtonSelected
              ]}
              onPress={() => setFastingType(type.value)}
            >
              <Text style={styles.optionIcon}>{type.icon}</Text>
              <Text style={[
                styles.optionText,
                fastingType === type.value && styles.optionTextSelected
              ]}>
                {type.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.inputCard}>
          <Text style={styles.inputLabel}>Notes (optional)</Text>
          <TextInput
            style={styles.textArea}
            multiline
            numberOfLines={3}
            placeholder="How was your experience?"
            value={fastingNotes}
            onChangeText={setFastingNotes}
          />
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => {
            if (!fastingType) {
              Alert.alert('Please select the type of fast');
              return;
            }
            addHasanah('fasting', { type: fastingType, notes: fastingNotes });
          }}
        >
          <Text style={styles.primaryButtonText}>✓ Record Fast</Text>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const renderKindness = () => {
    return (
      <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
        <View style={styles.headerCard}>
          <Text style={styles.headerIcon}>👥</Text>
          <Text style={styles.headerTitle}>Acts of Kindness</Text>
          <Text style={styles.headerSubtitle}>Every smile is charity</Text>
        </View>

        {/* Kindness Hadiths */}
        {kindnessHadiths.map((item, index) => (
          <View key={index} style={styles.smallHadithCard}>
            <Text style={styles.smallHadithTitle}>📿 {item.title}</Text>
            <Text style={styles.smallHadithQuantified}>{item.quantified}</Text>
            <Text style={styles.smallHadithRef}>{item.reference}</Text>
          </View>
        ))}

        <View style={styles.inputCard}>
          <Text style={styles.inputLabel}>What did you do?</Text>
          <TextInput
            style={styles.textArea}
            multiline
            numberOfLines={4}
            placeholder="Helped someone, smiled, gave advice, removed harm..."
            value={kindnessDeed}
            onChangeText={setKindnessDeed}
          />
        </View>

        <View style={styles.inputCard}>
          <Text style={styles.inputLabel}>Who did you help? (optional)</Text>
          <TextInput
            style={styles.input}
            placeholder="Family, friend, stranger, animal..."
            value={kindnessRecipient}
            onChangeText={setKindnessRecipient}
          />
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => {
            if (!kindnessDeed.trim()) {
              Alert.alert('Please describe your act of kindness');
              return;
            }
            addHasanah('kindness', { deed: kindnessDeed, recipient: kindnessRecipient });
          }}
        >
          <Text style={styles.primaryButtonText}>✓ Record Kindness</Text>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const renderHistory = () => {
    const filteredHasanat = getFilteredHasanat();
    
    return (
      <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
        <View style={styles.headerCard}>
          <Text style={styles.headerIcon}>📜</Text>
          <Text style={styles.headerTitle}>Your Journey</Text>
          <Text style={styles.headerSubtitle}>{hasanat.length} total good deeds</Text>
        </View>

        {/* Date Filter */}
        <View style={styles.filterButtons}>
          <TouchableOpacity 
            style={[styles.filterButton, dateFilter === 'today' && styles.filterButtonActive]}
            onPress={() => setDateFilter('today')}
          >
            <Text style={[styles.filterButtonText, dateFilter === 'today' && styles.filterButtonTextActive]}>
              Today
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.filterButton, dateFilter === 'week' && styles.filterButtonActive]}
            onPress={() => setDateFilter('week')}
          >
            <Text style={[styles.filterButtonText, dateFilter === 'week' && styles.filterButtonTextActive]}>
              Week
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.filterButton, dateFilter === 'month' && styles.filterButtonActive]}
            onPress={() => setDateFilter('month')}
          >
            <Text style={[styles.filterButtonText, dateFilter === 'month' && styles.filterButtonTextActive]}>
              Month
            </Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.filterButton, dateFilter === 'all' && styles.filterButtonActive]}
            onPress={() => setDateFilter('all')}
          >
            <Text style={[styles.filterButtonText, dateFilter === 'all' && styles.filterButtonTextActive]}>
              All
            </Text>
          </TouchableOpacity>
        </View>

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
                const card = cards.find(c => c.id === item.type);
                // Skip if card not found (data integrity issue)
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
                        {new Date(item.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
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

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {renderBackButton()}
      {view === 'home' && renderHome()}
      {view !== 'home' && (
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
          {view === 'salah' && renderSalah()}
          {view === 'quran' && renderQuran()}
          {view === 'charity' && renderCharity()}
          {view === 'dhikr' && renderDhikr()}
          {view === 'fasting' && renderFasting()}
          {view === 'kindness' && renderKindness()}
          {view === 'history' && renderHistory()}
        </ScrollView>
      )}
    </SafeAreaView>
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
  container: {
    flex: 1,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingBottom: 8,
  },
  backButtonIcon: {
    fontSize: 24,
    marginRight: 8,
    color: '#3b82f6',
  },
  backButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#3b82f6',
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
  statsCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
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
  headerCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  headerIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6b7280',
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
  smallHadithCard: {
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#6366f1',
  },
  smallHadithTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 6,
  },
  smallHadithQuantified: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#6366f1',
    marginBottom: 4,
  },
  smallHadithRef: {
    fontSize: 10,
    color: '#6b7280',
    fontStyle: 'italic',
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
  primaryButton: {
    backgroundColor: '#3b82f6',
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: '#f3f4f6',
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#4b5563',
    fontSize: 16,
    fontWeight: '600',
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
  input: {
    backgroundColor: '#f9fafb',
    borderWidth: 2,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
  },
  textArea: {
    backgroundColor: '#f9fafb',
    borderWidth: 2,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: 'top',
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
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#e5e7eb',
  },
  optionButtonSelected: {
    backgroundColor: '#ede9fe',
    borderColor: '#8b5cf6',
  },
  optionIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  optionText: {
    fontSize: 16,
    color: '#4b5563',
  },
  optionTextSelected: {
    color: '#6d28d9',
    fontWeight: '600',
  },
  historyList: {
    flex: 1,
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