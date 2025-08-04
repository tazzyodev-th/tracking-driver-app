# เครื่องมือที่ต้องใช้สำหรับการพัฒนา BOLT Driver App

## เครื่องมือหลัก

### 1. Node.js
- **เวอร์ชัน**: 16.0.0 หรือใหม่กว่า
- **ดาวน์โหลด**: https://nodejs.org/
- **การตรวจสอบ**: `node --version`

### 2. npm หรือ yarn
- **npm**: มาพร้อมกับ Node.js
- **yarn**: `npm install -g yarn`
- **การตรวจสอบ**: `npm --version` หรือ `yarn --version`

### 3. Expo CLI
```bash
npm install -g @expo/cli
```

### 4. Git
- **ดาวน์โหลด**: https://git-scm.com/
- **การตรวจสอบ**: `git --version`

## IDE และ Editor

### 1. Visual Studio Code (แนะนำ)
- **ดาวน์โหลด**: https://code.visualstudio.com/
- **Extensions ที่แนะนำ**:
  - React Native Tools
  - TypeScript and JavaScript Language Features
  - Prettier - Code formatter
  - ESLint
  - Auto Rename Tag

### 2. WebStorm (ทางเลือก)
- **ดาวน์โหลด**: https://www.jetbrains.com/webstorm/
- มี React Native support ในตัว

## เครื่องมือสำหรับ Mobile Development

### 1. Android Studio (สำหรับ Android)
- **ดาวน์โหลด**: https://developer.android.com/studio
- **ใช้สำหรับ**: Android Emulator, Debugging

### 2. Xcode (สำหรับ iOS - macOS เท่านั้น)
- **ดาวน์โหลด**: App Store
- **ใช้สำหรับ**: iOS Simulator, iOS Development

### 3. Expo Go App
- **Android**: Google Play Store
- **iOS**: App Store
- **ใช้สำหรับ**: ทดสอบแอปพลิเคชันบน Device จริง

## เครื่องมือสำหรับ Testing

### 1. Jest
```bash
npm install --save-dev jest
```

### 2. React Native Testing Library
```bash
npm install --save-dev @testing-library/react-native
```

### 3. Detox (สำหรับ E2E Testing)
```bash
npm install --save-dev detox
```

## เครื่องมือสำหรับ Debugging

### 1. React Native Debugger
- **ดาวน์โหลด**: https://github.com/jhen0409/react-native-debugger
- **ใช้สำหรับ**: Debug React Native apps

### 2. Flipper
- **ดาวน์โหลด**: https://fbflipper.com/
- **ใช้สำหรับ**: Debug, Network inspection

### 3. Chrome DevTools
- ใช้สำหรับ debug web version

## เครื่องมือสำหรับ Performance

### 1. React DevTools
```bash
npm install --save-dev react-devtools
```

### 2. Flipper Performance Plugin
- ใช้สำหรับ monitor performance

## เครื่องมือสำหรับ Deployment

### 1. Expo Application Services (EAS)
```bash
npm install -g @expo/eas-cli
```

### 2. Fastlane (สำหรับ Automation)
```bash
gem install fastlane
```

## เครื่องมือสำหรับ Monitoring

### 1. Sentry
```bash
npm install @sentry/react-native
```

### 2. Firebase
```bash
npm install firebase
```

## การตั้งค่า Environment

### 1. Environment Variables
สร้างไฟล์ `.env`:
```env
EXPO_PUBLIC_API_URL=https://api.boltdriver.app
EXPO_PUBLIC_APP_VERSION=1.0.0
```

### 2. TypeScript Configuration
ไฟล์ `tsconfig.json` ควรมี:
```json
{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true
  }
}
```

## การตั้งค่า Git Hooks

### 1. Husky
```bash
npm install --save-dev husky lint-staged
```

### 2. Pre-commit Hook
```json
{
  "husky": {
    "hooks": {
      "pre-commit": "lint-staged"
    }
  },
  "lint-staged": {
    "*.{js,jsx,ts,tsx}": [
      "eslint --fix",
      "prettier --write"
    ]
  }
}
```

## เครื่องมือสำหรับ Documentation

### 1. Storybook
```bash
npx storybook@latest init
```

### 2. JSDoc
```bash
npm install --save-dev jsdoc
```

## การตั้งค่า CI/CD

### 1. GitHub Actions
สร้างไฟล์ `.github/workflows/ci.yml`:
```yaml
name: CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm test
```

### 2. Expo EAS Build
```bash
eas build --platform all
```

## เครื่องมือสำหรับ Security

### 1. npm audit
```bash
npm audit
npm audit fix
```

### 2. Snyk
```bash
npm install --save-dev snyk
```

## การตั้งค่า Development Environment

### 1. สร้างโปรเจค
```bash
npx create-expo-app@latest BoltDriverApp --template blank-typescript
cd BoltDriverApp
```

### 2. ติดตั้ง Dependencies
```bash
npm install
```

### 3. รันแอปพลิเคชัน
```bash
npm start
```

## การแก้ไขปัญหา

### ปัญหาที่พบบ่อย

1. **Metro bundler error**
   ```bash
   npx expo start --clear
   ```

2. **iOS build error**
   ```bash
   cd ios && pod install
   ```

3. **Android build error**
   ```bash
   cd android && ./gradlew clean
   ```

## ข้อมูลเพิ่มเติม

- **Expo Documentation**: https://docs.expo.dev/
- **React Native Documentation**: https://reactnative.dev/
- **TypeScript Documentation**: https://www.typescriptlang.org/ 