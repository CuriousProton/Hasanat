# Hasanat Tracker - Architecture Documentation

## Overview
This document describes the refactored architecture of the Hasanat Tracker application. The codebase has been completely restructured from a monolithic 2,254-line single file to a modular, maintainable architecture.

## Improvements Summary

### Before Refactoring
- **Single File**: 2,254 lines in App.js
- **No Separation of Concerns**: Mixed UI, logic, data, and styles
- **Hard to Maintain**: Difficult to find and modify code
- **No Reusability**: Duplicated code throughout
- **Testing**: Impossible to test individual components

### After Refactoring
- **Main App**: 136 lines (94% reduction)
- **Modular Structure**: 30+ organized files
- **Separation of Concerns**: Clear boundaries between layers
- **Reusable Components**: DRY principle applied
- **Testable**: Each module can be tested independently

## Project Structure

```
hasanattracker/
├── App.js                          # Main app entry (136 lines)
├── App.old.js                      # Original backup (2,254 lines)
├── index.js                        # Root component registration
├── package.json                    # Dependencies
│
└── src/
    ├── components/
    │   ├── common/                 # Reusable UI components
    │   │   ├── BackButton.js
    │   │   ├── HadithCard.js
    │   │   ├── HeaderCard.js
    │   │   ├── InputCard.js
    │   │   ├── PrimaryButton.js
    │   │   ├── SecondaryButton.js
    │   │   └── index.js
    │   │
    │   └── screens/                # Screen components
    │       ├── HomeScreen.js
    │       ├── HistoryScreen.js
    │       ├── SalahScreen.js
    │       ├── QuranScreen.js
    │       ├── CharityScreen.js
    │       ├── DhikrScreen.js
    │       ├── FastingScreen.js
    │       ├── KindnessScreen.js
    │       └── index.js
    │
    ├── context/                    # Global state management
    │   ├── AppContext.js
    │   └── index.js
    │
    ├── hooks/                      # Custom React hooks
    │   ├── useHasanat.js          # Data persistence & management
    │   ├── useAnimation.js        # Fade animations
    │   ├── useRandomItem.js       # Random quote/reminder selection
    │   ├── useAchievements.js     # Achievement calculation
    │   └── index.js
    │
    ├── data/                       # Static data & content
    │   ├── categories.js          # Category definitions
    │   ├── prayers.js             # Prayer data
    │   ├── surahs.js              # Quran surahs
    │   ├── hadiths.js             # Hadith references
    │   ├── dhikr.js               # Dhikr phrases
    │   └── quotes.js              # Motivational quotes
    │
    ├── utils/                      # Utility functions
    │   ├── dateUtils.js           # Date formatting & filtering
    │   └── rewardCalculator.js    # Reward calculation logic
    │
    └── styles/                     # (Future: Shared styles)
        └── theme.js                # (Future: Theme configuration)
```

## Architecture Layers

### 1. Presentation Layer (`src/components/`)
**Purpose**: UI components and screens

#### Common Components
- `PrimaryButton`: Main action buttons
- `SecondaryButton`: Secondary action buttons
- `HeaderCard`: Page headers with icon, title, subtitle
- `HadithCard`: Display hadith with references
- `InputCard`: Form input with label
- `BackButton`: Navigation back button

#### Screen Components
Each category has its own screen component:
- `HomeScreen`: Dashboard with stats and categories
- `HistoryScreen`: View recorded deeds
- `SalahScreen`: Prayer tracking
- `QuranScreen`: Quran reading tracker
- `CharityScreen`: Charity/sadaqah recording
- `DhikrScreen`: Dhikr counter
- `FastingScreen`: Fasting tracker
- `KindnessScreen`: Acts of kindness

### 2. State Management Layer (`src/context/`)
**Purpose**: Global application state

#### AppContext
- Current view/screen
- Date filter state
- Encouragement messages
- Shared UI state

### 3. Business Logic Layer (`src/hooks/`)
**Purpose**: Reusable business logic

#### useHasanat
- Load/save hasanat from AsyncStorage
- Add new hasanah
- Filter by date (today, week, month, all)
- Get statistics (today count, week count)

#### useAnimation
- Fade-in/out animations
- Reset animation on view changes

#### useAchievements
- Calculate achievements based on hasanat count
- Return appropriate achievement message

#### useRandomItem
- Select random motivational quote
- Select random intention reminder

### 4. Data Layer (`src/data/`)
**Purpose**: Static application data

All Islamic content, categories, and reference data are organized by type:
- **prayers.js**: 5 daily prayers with hadiths and rewards
- **surahs.js**: All 114 Quran surahs with metadata
- **hadiths.js**: Categorized hadith collections
- **dhikr.js**: 14 dhikr phrases with Arabic & transliteration
- **quotes.js**: Motivational quotes and achievements
- **categories.js**: App categories and fasting types

### 5. Utility Layer (`src/utils/`)
**Purpose**: Helper functions

- **dateUtils.js**: Date formatting, filtering, comparisons
- **rewardCalculator.js**: Quran reward estimation

## Data Flow

```
User Interaction
      ↓
Screen Component
      ↓
Hook (useHasanat)
      ↓
AsyncStorage
      ↓
Context (AppContext)
      ↓
Re-render Components
```

## Key Design Patterns

### 1. Component Composition
Each screen is composed of smaller, reusable components:
```jsx
<CharityScreen>
  <HeaderCard />
  <HadithCard />
  <InputCard />
  <PrimaryButton />
</CharityScreen>
```

### 2. Custom Hooks Pattern
Business logic extracted into reusable hooks:
```javascript
const { hasanat, addHasanah, getTodayCount } = useHasanat();
const { fadeAnim } = useAnimation([dependency]);
const { item } = useRandomItem(quotes);
```

### 3. Context API for Global State
Shared state managed with React Context:
```javascript
const { view, setView, dateFilter } = useApp();
```

### 4. Container/Presentational Pattern
Screens handle logic, common components handle presentation.

## Benefits of Refactoring

### ✅ Maintainability
- **Easy to Find Code**: Clear folder structure
- **Easy to Modify**: Change one file without affecting others
- **Easy to Debug**: Isolated modules

### ✅ Reusability
- Common components used across screens
- Hooks shared between components
- Data centralized and importable

### ✅ Testability
- Each hook can be unit tested
- Each component can be tested in isolation
- Mock data easily injectable

### ✅ Scalability
- Add new categories by creating new screen
- Add new features without touching existing code
- Easy to add new common components

### ✅ Performance
- Code splitting potential
- Lazy loading screens
- Memoization opportunities

### ✅ Developer Experience
- Better IDE autocomplete
- Easier onboarding for new developers
- Clear separation of concerns

## Migration Notes

### Original File Preserved
- `App.old.js` contains the original 2,254-line version
- Can be used for reference or rollback if needed

### Breaking Changes
- None! The app functionality remains identical
- Data format unchanged
- AsyncStorage keys unchanged
- UI/UX identical

### Future Improvements

1. **TypeScript Migration**
   - Add type safety
   - Better IDE support
   - Catch errors at compile time

2. **Testing**
   - Jest setup
   - Unit tests for hooks
   - Component tests
   - Integration tests

3. **Navigation Library**
   - React Navigation
   - Proper stack navigation
   - Deep linking support

4. **Shared Styles**
   - Theme system (src/styles/theme.js)
   - Shared style constants
   - Dark mode support

5. **Performance Optimization**
   - FlatList for long lists (114 surahs)
   - useMemo for expensive calculations
   - React.memo for components

6. **Data Management**
   - UUID for IDs instead of timestamps
   - Data validation with Zod/Yup
   - Export/import functionality
   - Cloud sync (optional)

## Code Metrics

| Metric | Before | After | Improvement |
|--------|--------|-------|-------------|
| Main File Lines | 2,254 | 136 | 94% reduction |
| Number of Files | 1 | 30+ | Better organization |
| Largest File | 2,254 | ~250 | More manageable |
| Reusable Components | 0 | 14 | DRY principle |
| Custom Hooks | 0 | 4 | Logic separation |
| Data Files | 0 | 6 | Content organization |

## Conclusion

This refactoring transforms the Hasanat Tracker from a monolithic application into a well-architected, maintainable, and scalable codebase. While maintaining 100% feature parity, the new structure provides a solid foundation for future enhancements and makes the codebase accessible to new contributors.

The 94% reduction in the main App.js file demonstrates the power of proper separation of concerns and modular architecture in React Native applications.
