# คู่มือการ Deploy BOLT Driver App

## การเตรียมตัวก่อน Deploy

### 1. สร้างบัญชี Expo
```bash
npx expo login
```

### 2. สร้างบัญชีสำหรับ App Store และ Google Play
- **App Store Connect**: สำหรับ iOS
- **Google Play Console**: สำหรับ Android

## การ Deploy สำหรับ Android

### 1. สร้าง Keystore
```bash
expo build:android --generate-keystore
```

### 2. สร้าง APK หรือ AAB
```bash
# สำหรับ APK
expo build:android -t apk

# สำหรับ AAB (แนะนำสำหรับ Google Play)
expo build:android -t app-bundle
```

### 3. อัปโหลดไปยัง Google Play Console
1. เข้าไปที่ [Google Play Console](https://play.google.com/console)
2. สร้างแอปพลิเคชันใหม่
3. อัปโหลดไฟล์ AAB
4. กรอกข้อมูลแอปพลิเคชัน
5. ส่งไปตรวจสอบ

## การ Deploy สำหรับ iOS

### 1. สร้าง IPA
```bash
expo build:ios
```

### 2. อัปโหลดไปยัง App Store Connect
1. เข้าไปที่ [App Store Connect](https://appstoreconnect.apple.com)
2. สร้างแอปพลิเคชันใหม่
3. อัปโหลดไฟล์ IPA
4. กรอกข้อมูลแอปพลิเคชัน
5. ส่งไปตรวจสอบ

## การตั้งค่า app.json

### สำหรับ Android
```json
{
  "expo": {
    "android": {
      "package": "com.boltdriver.app",
      "versionCode": 1,
      "permissions": []
    }
  }
}
```

### สำหรับ iOS
```json
{
  "expo": {
    "ios": {
      "bundleIdentifier": "com.boltdriver.app",
      "buildNumber": "1.0.0"
    }
  }
}
```

## การอัปเดตเวอร์ชัน

### 1. อัปเดต version ใน app.json
```json
{
  "expo": {
    "version": "1.0.1"
  }
}
```

### 2. อัปเดต versionCode (Android)
```json
{
  "expo": {
    "android": {
      "versionCode": 2
    }
  }
}
```

### 3. อัปเดต buildNumber (iOS)
```json
{
  "expo": {
    "ios": {
      "buildNumber": "1.0.1"
    }
  }
}
```

## การทดสอบก่อน Deploy

### 1. ทดสอบบน Device จริง
```bash
# Android
expo start --android

# iOS
expo start --ios
```

### 2. ทดสอบบน Simulator
```bash
# Android
expo start --android

# iOS
expo start --ios
```

## การแก้ไขปัญหา

### ปัญหาที่พบบ่อย

1. **Keystore ไม่พบ**
   - สร้าง Keystore ใหม่
   - ตรวจสอบ path ของ Keystore

2. **Bundle ID ซ้ำ**
   - เปลี่ยน Bundle ID
   - ตรวจสอบใน App Store Connect

3. **Version Code ซ้ำ**
   - เพิ่ม Version Code
   - ตรวจสอบใน Google Play Console

## การ Monitor

### 1. Analytics
- ใช้ Firebase Analytics
- ใช้ Expo Analytics

### 2. Crash Reporting
- ใช้ Sentry
- ใช้ Firebase Crashlytics

## การบำรุงรักษา

### 1. อัปเดต Dependencies
```bash
npx expo install --fix
```

### 2. ตรวจสอบ Security
- ตรวจสอบ Dependencies
- อัปเดต Expo SDK

### 3. Backup
- สำรองข้อมูล Source Code
- สำรองข้อมูล Keystore

## ข้อมูลติดต่อ

หากมีปัญหาหรือคำถามเพิ่มเติม กรุณาติดต่อ:
- Email: support@boltdriver.app
- GitHub: https://github.com/boltdriver/app 