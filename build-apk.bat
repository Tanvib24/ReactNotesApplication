@echo off
REM Notes App - APK Build Script for Windows
REM This script builds the release APK for Android

echo ================================
echo Notes App - Building Release APK
echo ================================
echo.

REM Check if we're in the right directory
if not exist "package.json" (
    echo Error: package.json not found. Please run this script from the NotesApp directory.
    exit /b 1
)

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo Failed to install dependencies
        exit /b 1
    )
    echo Dependencies installed
    echo.
)

REM Check if Java is available
where java >nul 2>nul
if errorlevel 1 (
    echo Error: Java is not installed or not in PATH
    echo Please install JDK 17 from: https://adoptium.net/
    echo After installation, set JAVA_HOME environment variable
    exit /b 1
)

echo Java version:
java -version
echo.

REM Navigate to android directory and build
echo Building release APK...
cd android

REM Clean previous builds
echo Cleaning previous builds...
call gradlew.bat clean

REM Build release APK
call gradlew.bat assembleRelease

if errorlevel 0 (
    echo.
    echo ================================
    echo Build Successful!
    echo ================================
    echo.
    echo APK Location:
    echo    android\app\build\outputs\apk\release\app-release.apk
    echo.
    echo Next Steps:
    echo    1. Transfer the APK to your Android device
    echo    2. Enable 'Install from Unknown Sources' in device settings
    echo    3. Install the APK
    echo.
) else (
    echo.
    echo ================================
    echo Build Failed
    echo ================================
    echo.
    echo Please check the error messages above.
    echo Common issues:
    echo   - JAVA_HOME not set correctly
    echo   - Android SDK not found (create android\local.properties)
    echo   - Network issues downloading dependencies
    echo.
    exit /b 1
)
