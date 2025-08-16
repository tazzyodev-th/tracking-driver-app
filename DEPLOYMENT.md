# คู่มือการ Deploy BOLT Driver App

## 1. การเตรียมแอปสำหรับ Deploy

### 1.1 อัปเดต app.json
```json
{
  "expo": {
    "name": "BOLT Driver - Track Your Earnings",
    "slug": "bolt-driver-tracker",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "automatic",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#3b82f6"
    },
    "assetBundlePatterns": [
      "**/*"
    ],
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "com.yourcompany.boltdriver",
      "buildNumber": "1",
      "infoPlist": {
        "NSCameraUsageDescription": "This app needs camera access to scan QR codes",
        "NSPhotoLibraryUsageDescription": "This app needs photo library access to save reports"
      }
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#3b82f6"
      },
      "package": "com.yourcompany.boltdriver",
      "versionCode": 1,
      "permissions": [
        "CAMERA",
        "WRITE_EXTERNAL_STORAGE",
        "READ_EXTERNAL_STORAGE"
      ]
    },
    "web": {
      "favicon": "./assets/favicon.png",
      "bundler": "metro"
    },
    "extra": {
      "eas": {
        "projectId": "your-project-id"
      }
    }
  }
}
```

### 1.2 สร้าง EAS Build Configuration
```bash
# ติดตั้ง EAS CLI
npm install -g @expo/eas-cli

# Login to Expo
eas login

# สร้างไฟล์ eas.json
eas build:configure
```

### 1.3 ไฟล์ eas.json
```json
{
  "cli": {
    "version": ">= 5.2.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal",
      "ios": {
        "simulator": true
      }
    },
    "production": {
      "ios": {
        "resourceClass": "m-medium"
      }
    }
  },
  "submit": {
    "production": {
      "ios": {
        "appleId": "your-apple-id@email.com",
        "ascAppId": "your-app-store-connect-app-id",
        "appleTeamId": "your-apple-team-id"
      },
      "android": {
        "serviceAccountKeyPath": "./path-to-your-service-account.json",
        "track": "production"
      }
    }
  }
}
```

## 2. การ Build และ Submit

### 2.1 Build สำหรับ Production
```bash
# Build สำหรับ iOS
eas build --platform ios --profile production

# Build สำหรับ Android
eas build --platform android --profile production

# Build ทั้งสอง platform
eas build --platform all --profile production
```

### 2.2 Submit ไปยัง App Store
```bash
# Submit iOS
eas submit --platform ios

# Submit Android
eas submit --platform android

# Submit ทั้งสอง platform
eas submit --platform all
```

## 3. การตั้งค่าสำหรับการขาย

### 3.1 App Store (iOS)
1. **สร้าง App Store Connect Account**
   - ไปที่ https://appstoreconnect.apple.com
   - สร้าง Apple Developer Account ($99/ปี)

2. **สร้าง App ใน App Store Connect**
   - App Name: "BOLT Driver - Track Your Earnings"
   - Bundle ID: com.yourcompany.boltdriver
   - SKU: BOLT-DRIVER-001

3. **ตั้งค่าราคา**
   - ไปที่ "Pricing and Availability"
   - เลือก "Paid Apps"
   - ตั้งราคา $2.99 (ประมาณ 75 บาท)

4. **เตรียมข้อมูลแอป**
   - Screenshots (6.7", 6.5", 5.5" สำหรับ iPhone)
   - App Description
   - Keywords
   - Privacy Policy URL

### 3.2 Google Play Store (Android)
1. **สร้าง Google Play Console Account**
   - ไปที่ https://play.google.com/console
   - จ่าย $25 ครั้งเดียว

2. **สร้าง App ใน Play Console**
   - App Name: "BOLT Driver - Track Your Earnings"
   - Package Name: com.yourcompany.boltdriver

3. **ตั้งค่าราคา**
   - ไปที่ "Pricing & distribution"
   - เลือก "Paid app"
   - ตั้งราคา $2.99

4. **เตรียมข้อมูลแอป**
   - Screenshots (Phone, 7-inch tablet, 10-inch tablet)
   - App Description
   - Privacy Policy

## 4. การจัดการข้อมูลและ Login

### 4.1 ตัวเลือกสำหรับ Login และ Database

#### ตัวเลือกที่ 1: Firebase (แนะนำ)
**ข้อดี:**
- ฟรีสำหรับการใช้งานพื้นฐาน
- มี Authentication, Realtime Database, Cloud Storage
- ง่ายต่อการใช้งาน
- รองรับ Offline Sync

**การตั้งค่า:**
```bash
# ติดตั้ง Firebase
npm install firebase
npm install @react-native-firebase/app
npm install @react-native-firebase/auth
npm install @react-native-firebase/firestore
```

#### ตัวเลือกที่ 2: Supabase
**ข้อดี:**
- ฟรีสำหรับการใช้งานพื้นฐาน
- มี PostgreSQL Database
- มี Authentication
- API ที่ใช้งานง่าย

#### ตัวเลือกที่ 3: AWS Amplify
**ข้อดี:**
- มีบริการครบครัน
- Scalable
- มี Analytics

### 4.2 โครงสร้าง Database ที่แนะนำ

#### Firebase Firestore Structure:
```
users/
  {userId}/
    profile/
      name: string
      email: string
      phone: string
      provider: string
      createdAt: timestamp
    
    goals/
      {goalId}/
        type: "jobs" | "money"
        amount: number
        createdAt: timestamp
    
    jobs/
      {jobId}/
        price: number
        timestamp: timestamp
        date: string
        provider: string
    
    expenses/
      {expenseId}/
        amount: number
        description: string
        timestamp: timestamp
        date: string
    
    settings/
      commissionRate: number
      selectedProvider: string
```

## 5. การเพิ่ม Login System

### 5.1 สร้างไฟล์ Firebase Config
```typescript
// config/firebase.ts
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
```

### 5.2 สร้าง Authentication Context
```typescript
// contexts/AuthContext.tsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import { auth } from '../config/firebase';
import { User, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const signIn = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
  };

  const signUp = async (email: string, password: string) => {
    await createUserWithEmailAndPassword(auth, email, password);
  };

  const logout = async () => {
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
```

## 6. การจัดการข้อมูลแบบ Cloud

### 6.1 อัปเดต Storage Utils
```typescript
// utils/cloudStorage.ts
import { db } from '../config/firebase';
import { doc, setDoc, getDoc, collection, query, where, getDocs, addDoc, updateDoc, deleteDoc } from 'firebase/firestore';

export const saveUserData = async (userId: string, data: any) => {
  await setDoc(doc(db, 'users', userId, 'data', 'appState'), data);
};

export const loadUserData = async (userId: string) => {
  const docRef = doc(db, 'users', userId, 'data', 'appState');
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? docSnap.data() : null;
};

export const saveJob = async (userId: string, job: any) => {
  await addDoc(collection(db, 'users', userId, 'jobs'), job);
};

export const saveExpense = async (userId: string, expense: any) => {
  await addDoc(collection(db, 'users', userId, 'expenses'), expense);
};
```

## 7. การตั้งค่าสำหรับการขาย

### 7.1 App Store Pricing
- **ราคา:** $2.99 (ประมาณ 75 บาท)
- **ประเภท:** Paid App
- **การแบ่งรายได้:** Apple 30%, Developer 70%

### 7.2 Google Play Pricing
- **ราคา:** $2.99 (ประมาณ 75 บาท)
- **ประเภท:** Paid App
- **การแบ่งรายได้:** Google 30%, Developer 70%

## 8. การตลาดและการโปรโมท

### 8.1 App Store Optimization (ASO)
- **Keywords:** BOLT driver, delivery tracking, earnings calculator, driver app
- **Description:** เน้นประโยชน์สำหรับคนขับรถส่งอาหาร
- **Screenshots:** แสดงฟีเจอร์หลักอย่างชัดเจน

### 8.2 การโปรโมท
- **Social Media:** Facebook, Instagram, TikTok
- **Driver Communities:** กลุ่มคนขับรถใน Facebook
- **Influencer Marketing:** หา influencer ที่เกี่ยวข้องกับ delivery

## 9. การบำรุงรักษาและอัปเดต

### 9.1 การอัปเดตแอป
```bash
# อัปเดต version ใน app.json
# Build ใหม่
eas build --platform all --profile production

# Submit อัปเดต
eas submit --platform all
```

### 9.2 การติดตามผล
- **App Store Connect Analytics**
- **Google Play Console Analytics**
- **Firebase Analytics** (หากใช้ Firebase)

## 10. ข้อควรระวัง

### 10.1 กฎหมายและ Privacy
- **Privacy Policy:** ต้องมีและชัดเจน
- **Terms of Service:** ระบุเงื่อนไขการใช้งาน
- **GDPR Compliance:** หากขายในยุโรป

### 10.2 การเงิน
- **Tax Registration:** ลงทะเบียนภาษี
- **Bank Account:** บัญชีธนาคารสำหรับรับเงิน
- **Payment Processing:** ตั้งค่าการรับเงิน

### 10.3 การสนับสนุนลูกค้า
- **Support Email:** อีเมลสำหรับลูกค้า
- **FAQ:** คำถามที่พบบ่อย
- **Update Schedule:** กำหนดการอัปเดต

---

**หมายเหตุ:** ข้อมูลนี้เป็นแนวทางทั่วไป ควรปรึกษาผู้เชี่ยวชาญด้านกฎหมายและภาษีก่อนเริ่มขายแอป 