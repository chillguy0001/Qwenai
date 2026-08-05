# Step Tracker App - Complete Setup Guide

## Overview
This is a complete cross-platform step tracking application built with:
- **React Native** for Android and iOS mobile apps
- **React** for the web application
- Shared project structure and consistent UI/UX across all platforms

## Project Structure

```
step-tracker-app/
├── mobile/                 # React Native mobile app
│   ├── android/           # Android-specific files
│   ├── ios/               # iOS-specific files
│   ├── src/               # Source code
│   │   ├── components/    # Reusable components
│   │   ├── screens/       # Screen components
│   │   ├── hooks/         # Custom React hooks
│   │   └── utils/         # Utility functions
│   ├── App.js             # Main app component
│   ├── index.js           # Entry point
│   ├── package.json       # Dependencies
│   └── ...config files
│
├── web/                   # React web app
│   ├── public/            # Static assets
│   ├── src/               # Source code
│   │   ├── components/    # Reusable components
│   │   ├── hooks/         # Custom React hooks
│   │   └── utils/         # Utility functions
│   ├── App.js             # Main app component
│   ├── index.js           # Entry point
│   ├── package.json       # Dependencies
│   └── ...config files
│
├── shared/                # Shared code (optional)
├── package.json           # Root package.json
└── README.md              # This file
```

## Features

### All Platforms
- ✅ Step counter display
- ✅ Daily step goal setting (5000, 7500, 10000, 12500, 15000)
- ✅ Progress visualization with progress bar
- ✅ Step history view
- ✅ Goal achievement tracking
- ✅ Responsive design

### Mobile-Specific (Android & iOS)
- Native pedometer integration ready
- React Navigation for screen transitions
- Offline-first architecture
- Push notifications support (can be added)

### Web-Specific
- Progressive Web App (PWA) ready
- Responsive design for all screen sizes
- Service Worker support
- Browser-based step simulation

## Installation & Setup

### Prerequisites
- Node.js v16 or higher
- npm or yarn
- For Mobile Development:
  - Android Studio (for Android)
  - Xcode (for iOS, macOS only)
  - React Native CLI
- For Web Development:
  - Modern web browser

### 1. Install Root Dependencies
```bash
cd /workspace/step-tracker-app
npm install
```

### 2. Setup Mobile App

```bash
cd mobile
npm install
```

**For Android:**
```bash
npm run android
# or
npx react-native run-android
```

**For iOS (macOS only):**
```bash
npm run ios
# or
npx react-native run-ios
```

**Start Metro Bundler:**
```bash
npm start
# or
npx react-native start
```

### 3. Setup Web App

```bash
cd web
npm install
```

**Start Development Server:**
```bash
npm start
# or
npx react-scripts start
```

The web app will open at `http://localhost:3000`

**Build for Production:**
```bash
npm run build
```

## Usage

### Home Screen
- View today's step count
- See progress towards daily goal
- Update steps (simulated in demo)
- Navigate to History or Settings

### History Screen
- View past 7 days of step data
- See which days goals were achieved
- Visual indicators for goal achievement

### Settings Screen
- Choose daily step goal from preset options
- Save preferences

## Real Device Integration

### For Mobile (React Native)
To integrate real pedometer data:

1. Install pedometer package:
```bash
npm install react-native-pedometer
```

2. Add permissions:
   - **iOS**: Add to `Info.plist`:
   ```xml
   <key>NSMotionUsageDescription</key>
   <string>This app uses motion data to count your steps</string>
   ```
   
   - **Android**: Add to `AndroidManifest.xml`:
   ```xml
   <uses-permission android:name="android.permission.ACTIVITY_RECOGNITION" />
   ```

3. Use in code:
```javascript
import Pedometer from 'react-native-pedometer';

// Get step count
Pedometer.getStepCountOffset(startDate, endDate)
  .then(result => console.log(result))
  .catch(error => console.log(error));
```

### For Web
Web browsers have limited access to device sensors. Options include:
- Manual step entry
- Integration with fitness APIs (Google Fit, Apple Health via backend)
- Device Motion API (limited browser support)

## Customization

### Change Colors
Edit the color values in:
- Mobile: `mobile/App.js` styles
- Web: `web/src/App.css`

Primary colors used:
- Green: `#4CAF50` (primary)
- Blue: `#2196F3` (buttons)
- Orange: `#FF9800` (secondary)
- Purple: `#9C27B0` (accent)

### Add New Features
- **Charts**: Install `react-native-chart-kit` (mobile) or `recharts` (web)
- **Authentication**: Add Firebase or Auth0
- **Backend**: Connect to REST API or GraphQL
- **Database**: Use AsyncStorage (mobile) or IndexedDB (web)

## Testing

### Mobile
```bash
cd mobile
npm test
```

### Web
```bash
cd web
npm test
```

## Building for Production

### Android APK
```bash
cd mobile/android
./gradlew assembleRelease
```

### iOS IPA (requires Mac)
```bash
cd ios
xcodebuild -workspace StepTracker.xcworkspace -scheme StepTracker -configuration Release -archivePath StepTracker.xcarchive archive
```

### Web
```bash
cd web
npm run build
```
Deploy the `build/` folder to any static hosting service.

## Troubleshooting

### Common Issues

**Mobile: Metro Bundler not starting**
```bash
npx react-native start --reset-cache
```

**Mobile: Android build fails**
```bash
cd mobile/android
./gradlew clean
cd ..
npm run android
```

**Web: Port already in use**
```bash
PORT=3001 npm start
```

**Dependencies issues**
```bash
rm -rf node_modules package-lock.json
npm install
```

## Next Steps

1. **Add Real Data Integration**
   - Connect to health APIs
   - Implement cloud sync
   - Add user accounts

2. **Enhance UI/UX**
   - Add animations
   - Implement dark mode
   - Add more chart visualizations

3. **Additional Features**
   - Weekly/monthly reports
   - Achievements and badges
   - Social sharing
   - Workout tracking
   - Calorie estimation

## License
MIT

## Support
For issues or questions, please check:
- React Native Documentation: https://reactnative.dev
- React Documentation: https://react.dev
