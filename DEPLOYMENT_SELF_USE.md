# คู่มือการ Deploy BOLT Driver App สำหรับใช้เอง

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
      "bundleIdentifier": "com.yourname.boltdriver",
      "buildNumber": "1"
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#3b82f6"
      },
      "package": "com.yourname.boltdriver",
      "versionCode": 1
    },
    "web": {
      "favicon": "./assets/favicon.png",
      "bundler": "metro"
    }
  }
}
```

### 1.2 ติดตั้ง EAS CLI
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
  }
}
```

## 2. วิธี Deploy แบบง่าย

### วิธีที่ 1: Internal Distribution (แนะนำ)

#### 2.1 Build แอป
```bash
# Build สำหรับ Android (APK)
eas build --platform android --profile preview

# Build สำหรับ iOS (Simulator)
eas build --platform ios --profile preview
```

#### 2.2 ดาวน์โหลดและติดตั้ง
- **Android:** ดาวน์โหลด APK จาก EAS และติดตั้งบนมือถือ
- **iOS:** ใช้ Simulator หรือติดตั้งผ่าน TestFlight

### วิธีที่ 2: Development Build

#### 2.1 สร้าง Development Build
```bash
# สร้าง Development Build
eas build --profile development --platform all
```

#### 2.2 ติดตั้ง Expo Go
- ดาวน์โหลด Expo Go จาก App Store/Google Play
- สแกน QR Code จาก `expo start`

### วิธีที่ 3: Web Version (ง่ายที่สุด)

#### 2.1 รันบน Web
```bash
# รันบน Web Browser
npx expo start --web
```

#### 2.2 Deploy ไปยัง Web Hosting
```bash
# Build สำหรับ Web
npx expo export --platform web

# อัปโหลดไปยัง Netlify, Vercel, หรือ GitHub Pages
```

## 3. การจัดการข้อมูลแบบ Local

### 3.1 ใช้ AsyncStorage (ปัจจุบัน)
```typescript
// ข้อมูลจะเก็บในมือถือเท่านั้น
// ไม่ต้องมี Login
// ข้อมูลจะหายเมื่อลบแอป
```

### 3.2 ใช้ Local Database (แนะนำ)
```bash
# ติดตั้ง SQLite
npx expo install expo-sqlite
```

```typescript
// utils/localDatabase.ts
import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('boltDriver.db');

export const initDatabase = () => {
  db.transaction(tx => {
    // สร้างตาราง jobs
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS jobs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        price REAL,
        timestamp TEXT,
        date TEXT
      );`
    );
    
    // สร้างตาราง expenses
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS expenses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        amount REAL,
        description TEXT,
        timestamp TEXT,
        date TEXT
      );`
    );
    
    // สร้างตาราง settings
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value TEXT
      );`
    );
  });
};

export const saveJob = (price: number, timestamp: string, date: string) => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'INSERT INTO jobs (price, timestamp, date) VALUES (?, ?, ?)',
        [price, timestamp, date],
        (_, result) => resolve(result),
        (_, error) => reject(error)
      );
    });
  });
};

export const getJobs = () => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM jobs ORDER BY timestamp DESC',
        [],
        (_, { rows }) => resolve(rows._array),
        (_, error) => reject(error)
      );
    });
  });
};
```

## 4. การ Backup ข้อมูล

### 4.1 Export ข้อมูลเป็นไฟล์
```typescript
// utils/backup.ts
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';

export const exportData = async () => {
  try {
    const jobs = await getJobs();
    const expenses = await getExpenses();
    const settings = await getSettings();
    
    const data = {
      jobs,
      expenses,
      settings,
      exportDate: new Date().toISOString()
    };
    
    const fileName = `bolt-driver-backup-${Date.now()}.json`;
    const fileUri = `${FileSystem.documentDirectory}${fileName}`;
    
    await FileSystem.writeAsStringAsync(fileUri, JSON.stringify(data, null, 2));
    
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(fileUri);
    }
    
    return fileUri;
  } catch (error) {
    console.error('Export failed:', error);
    throw error;
  }
};
```

### 4.2 Import ข้อมูล
```typescript
export const importData = async (fileUri: string) => {
  try {
    const content = await FileSystem.readAsStringAsync(fileUri);
    const data = JSON.parse(content);
    
    // ลบข้อมูลเก่า
    await clearAllData();
    
    // นำเข้าข้อมูลใหม่
    for (const job of data.jobs) {
      await saveJob(job.price, job.timestamp, job.date);
    }
    
    for (const expense of data.expenses) {
      await saveExpense(expense.amount, expense.description, expense.timestamp, expense.date);
    }
    
    for (const setting of data.settings) {
      await saveSetting(setting.key, setting.value);
    }
    
    return true;
  } catch (error) {
    console.error('Import failed:', error);
    throw error;
  }
};
```

## 5. การตั้งค่าสำหรับใช้เอง

### 5.1 ไม่ต้องมี Login
- ข้อมูลเก็บในมือถือเท่านั้น
- ไม่ต้องมี Server
- ใช้งานได้ทันที

### 5.2 ไม่ต้องมี Internet
- ทำงานแบบ Offline ได้
- ข้อมูลเก็บใน Local Storage
- Sync เมื่อมี Internet (ถ้าต้องการ)

### 5.3 การ Backup แบบง่าย
- Export เป็นไฟล์ JSON
- แชร์ผ่าน Line, Email, หรือ Cloud Storage
- Import กลับมาได้

## 6. ขั้นตอนการ Deploy

### 6.1 เตรียมแอป
```bash
# ตรวจสอบว่าแอปทำงานได้
npx expo start

# ทดสอบบนมือถือ
# สแกน QR Code ด้วย Expo Go
```

### 6.2 Build แอป
```bash
# Build สำหรับ Android
eas build --platform android --profile preview

# รอให้ Build เสร็จ (ประมาณ 10-15 นาที)
# ดาวน์โหลด APK และติดตั้งบนมือถือ
```

### 6.3 ติดตั้งบนมือถือ
- **Android:** เปิด "Install from Unknown Sources" แล้วติดตั้ง APK
- **iOS:** ใช้ TestFlight หรือ Simulator

## 7. การอัปเดตแอป

### 7.1 อัปเดต Version
```json
// app.json
{
  "expo": {
    "version": "1.0.1",
    "android": {
      "versionCode": 2
    },
    "ios": {
      "buildNumber": "2"
    }
  }
}
```

### 7.2 Build ใหม่
```bash
# Build ใหม่
eas build --platform android --profile preview

# ติดตั้ง APK ใหม่
# ข้อมูลเก่าจะยังอยู่ (ถ้าใช้ Local Storage)
```

## 8. ข้อดีของการ Deploy แบบใช้เอง

### ✅ **ข้อดี:**
- **ไม่ต้องมี Server** - ข้อมูลเก็บในมือถือ
- **ไม่ต้องมี Login** - ใช้งานได้ทันที
- **ไม่ต้องจ่ายเงิน** - ฟรีทั้งหมด
- **ควบคุมได้ 100%** - ไม่ต้องพึ่งพาใคร
- **ทดสอบได้จริง** - ใช้งานจริงบนมือถือ

### ⚠️ **ข้อควรระวัง:**
- **ข้อมูลหายได้** - เมื่อลบแอปหรือเปลี่ยนมือถือ
- **ไม่ Sync** - ข้อมูลไม่ sync ระหว่างมือถือ
- **ไม่มี Cloud Backup** - ต้อง Backup เอง

## 9. การ Backup และ Restore

### 9.1 Backup อัตโนมัติ
```typescript
// ทุกครั้งที่ปิดแอป
export const autoBackup = async () => {
  try {
    await exportData();
    console.log('Auto backup completed');
  } catch (error) {
    console.error('Auto backup failed:', error);
  }
};
```

### 9.2 Restore ข้อมูล
```typescript
// เมื่อเปิดแอปครั้งแรก
export const checkAndRestore = async () => {
  try {
    const backupFile = await findLatestBackup();
    if (backupFile) {
      await importData(backupFile);
      console.log('Data restored successfully');
    }
  } catch (error) {
    console.error('Restore failed:', error);
  }
};
```

---

**สรุป:** การ Deploy แบบใช้เองเหมาะสำหรับการทดสอบและใช้งานส่วนตัว ไม่ต้องมี Server หรือ Login ใช้งานได้ทันทีและฟรี! 