#!/bin/bash

# Notes App - APK Build Script
# This script builds the release APK for Android

echo "================================"
echo "Notes App - Building Release APK"
echo "================================"
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this script from the NotesApp directory."
    exit 1
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Failed to install dependencies"
        exit 1
    fi
    echo "✅ Dependencies installed"
    echo ""
fi

# Check if Java is available
if ! command -v java &> /dev/null; then
    echo "❌ Error: Java is not installed or not in PATH"
    echo "Please install JDK 17 from: https://adoptium.net/"
    exit 1
fi

echo "☕ Java version:"
java -version
echo ""

# Navigate to android directory and build
echo "🔨 Building release APK..."
cd android

# Clean previous builds
echo "🧹 Cleaning previous builds..."
./gradlew clean

# Build release APK
./gradlew assembleRelease

if [ $? -eq 0 ]; then
    echo ""
    echo "================================"
    echo "✅ Build Successful!"
    echo "================================"
    echo ""
    echo "📱 APK Location:"
    echo "   android/app/build/outputs/apk/release/app-release.apk"
    echo ""
    echo "📋 Next Steps:"
    echo "   1. Transfer the APK to your Android device"
    echo "   2. Enable 'Install from Unknown Sources' in device settings"
    echo "   3. Install the APK"
    echo ""
else
    echo ""
    echo "================================"
    echo "❌ Build Failed"
    echo "================================"
    echo ""
    echo "Please check the error messages above."
    echo "Common issues:"
    echo "  - JAVA_HOME not set correctly"
    echo "  - Android SDK not found (create android/local.properties)"
    echo "  - Network issues downloading dependencies"
    echo ""
    exit 1
fi
