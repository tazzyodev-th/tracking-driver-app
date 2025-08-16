import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState } from '../types';

export const exportData = async (): Promise<string> => {
  try {
    // ดึงข้อมูลทั้งหมดจาก AsyncStorage
    const data = await AsyncStorage.getItem('boltDriverData');
    if (!data) {
      throw new Error('ไม่มีข้อมูลให้ Export');
    }

    const appData: AppState = JSON.parse(data);
    
    // สร้างข้อมูลสำหรับ Export
    const exportData = {
      ...appData,
      exportDate: new Date().toISOString(),
      version: '1.0.0'
    };

    // สร้างไฟล์
    const fileName = `bolt-driver-backup-${Date.now()}.json`;
    const fileUri = `${FileSystem.documentDirectory}${fileName}`;
    
    await FileSystem.writeAsStringAsync(fileUri, JSON.stringify(exportData, null, 2));
    
    // แชร์ไฟล์
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(fileUri, {
        mimeType: 'application/json',
        dialogTitle: 'Export BOLT Driver Data'
      });
    }
    
    return fileUri;
  } catch (error) {
    console.error('Export failed:', error);
    throw error;
  }
};

export const importData = async (fileUri: string): Promise<boolean> => {
  try {
    // อ่านไฟล์
    const content = await FileSystem.readAsStringAsync(fileUri);
    const data = JSON.parse(content);
    
    // ตรวจสอบว่าเป็นข้อมูลที่ถูกต้อง
    if (!data.jobs || !data.expenses) {
      throw new Error('ไฟล์ไม่ถูกต้อง');
    }
    
    // บันทึกข้อมูลลง AsyncStorage
    await AsyncStorage.setItem('boltDriverData', JSON.stringify(data));
    
    return true;
  } catch (error) {
    console.error('Import failed:', error);
    throw error;
  }
};

export const autoBackup = async (): Promise<void> => {
  try {
    const data = await AsyncStorage.getItem('boltDriverData');
    if (data && FileSystem.documentDirectory) {
      const fileName = `auto-backup-${Date.now()}.json`;
      const fileUri = `${FileSystem.documentDirectory}${fileName}`;
      
      await FileSystem.writeAsStringAsync(fileUri, data);
      console.log('Auto backup completed');
    }
  } catch (error) {
    console.error('Auto backup failed:', error);
  }
};

export const getBackupFiles = async (): Promise<string[]> => {
  try {
    if (FileSystem.documentDirectory) {
      const files = await FileSystem.readDirectoryAsync(FileSystem.documentDirectory);
      return files.filter(file => file.includes('backup') || file.includes('bolt-driver'));
    }
    return [];
  } catch (error) {
    console.error('Get backup files failed:', error);
    return [];
  }
}; 