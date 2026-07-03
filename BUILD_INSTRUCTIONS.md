# Notes App - Build Instructions

## Prerequisites

Before building the APK, ensure you have the following installed:

### 1. Node.js
- Download and install from: https://nodejs.org/
- Recommended version: 18.x or higher

### 2. Java Development Kit (JDK)
- Download JDK 17 from: https://adoptium.net/
- After installation, set JAVA_HOME environment variable:
  - Windows: Add `JAVA_HOME` pointing to JDK installation directory (e.g., `C:\Program Files\Eclipse Adoptium\jdk-17.0.x`)
  - Add `%JAVA_HOME%\bin` to your PATH

### 3. Android Studio (Optional but Recommended)
- Download from: https://developer.android.com/studio
- Install Android SDK (API Level 34 or higher)
- Set ANDROID_HOME environment variable pointing to SDK location

## Quick Build (If Prerequisites are Met)

```bash
# Navigate to the project directory
cd NotesApp

# Install dependencies (if not already done)
npm install

# Build the release APK
cd android
./gradlew assembleRelease
```

The APK will be generated at:
`android/app/build/outputs/apk/release/app-release.apk`

## Alternative: Build Debug APK (Faster)

```bash
cd android
./gradlew assembleDebug
```

Debug APK location:
`android/app/build/outputs/apk/debug/app-debug.apk`

## Testing the App

### On Physical Device:
1. Enable "Developer Options" on your Android device
2. Enable "USB Debugging"
3. Connect device via USB
4. Run: `npx react-native run-android`

### On Emulator:
1. Open Android Studio
2. Create/start an Android Virtual Device (AVD)
3. Run: `npx react-native run-android`

## Troubleshooting

### "JAVA_HOME is not set"
- Ensure JDK is installed
- Set JAVA_HOME environment variable
- Restart terminal/command prompt

### "SDK location not found"
- Create `android/local.properties` file
- Add: `sdk.dir=C:\\Users\\YourUsername\\AppData\\Local\\Android\\Sdk`
- Adjust path to your actual Android SDK location

### Build fails with "Could not resolve dependencies"
- Run: `cd android && ./gradlew clean`
- Then try building again

## App Features

✅ **Offline-first**: All notes stored locally using AsyncStorage
✅ **Create notes**: Add new notes with title and body
✅ **Edit notes**: Modify existing notes
✅ **Delete notes**: Remove notes with confirmation dialog
✅ **Persistent storage**: Notes survive app restarts
✅ **Clean UI**: Modern, readable interface with proper spacing and typography

## Project Structure

```
NotesApp/
├── src/
│   ├── navigation/
│   │   └── AppNavigator.tsx      # Navigation setup
│   ├── screens/
│   │   ├── NotesListScreen.tsx   # Main notes list
│   │   └── EditNoteScreen.tsx    # Create/edit note screen
│   ├── services/
│   │   └── StorageService.ts     # AsyncStorage wrapper
│   ├── styles/
│   │   ├── colors.ts             # Color palette
│   │   └── typography.ts         # Text styles
│   ├── types/
│   │   └── Note.ts               # TypeScript interfaces
│   └── utils/
│       └── formatDate.ts         # Date formatting utilities
├── android/                       # Android native code
└── App.tsx                        # App entry point
```

## Technical Decisions

### Storage: AsyncStorage
- **Why**: Built-in React Native solution for key-value storage
- **Benefit**: Simple API, reliable, no external dependencies
- **Persistence**: Data survives app restarts and device reboots

### Navigation: React Navigation
- **Why**: Industry standard for React Native navigation
- **Benefit**: Smooth transitions, TypeScript support, well-documented

### State Management: React Hooks
- **Why**: Built-in React solution, no external state library needed
- **Benefit**: Simple, performant, easy to understand

### UI Design Philosophy
- **Clean and minimal**: Focus on content, not decoration
- **Consistent spacing**: 16px base unit for padding/margins
- **Readable typography**: Clear hierarchy with different font sizes/weights
- **Subtle shadows**: Depth without distraction
- **Accessible colors**: Good contrast ratios for readability

### No External UI Library
- **Why**: Custom styles give full control and reduce bundle size
- **Benefit**: Faster load times, no learning curve for library-specific components
