import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Modal,
  ScrollView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Theme } from '../types';
import { exportData, importData, getBackupFiles } from '../utils/backup';
import * as DocumentPicker from 'expo-document-picker';

interface BackupRestoreProps {
  theme: Theme;
}

const BackupRestore: React.FC<BackupRestoreProps> = ({ theme }) => {
  const [showModal, setShowModal] = useState(false);
  const [backupFiles, setBackupFiles] = useState<string[]>([]);

  const handleExport = async () => {
    try {
      await exportData();
      Alert.alert('สำเร็จ', 'ข้อมูลถูก Export แล้ว');
    } catch (error) {
      Alert.alert('ผิดพลาด', 'ไม่สามารถ Export ข้อมูลได้');
    }
  };

  const handleImport = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'application/json',
        copyToCacheDirectory: true
      });

      if (result.canceled) {
        return;
      }

      const fileUri = result.assets[0].uri;
      await importData(fileUri);
      
      Alert.alert('สำเร็จ', 'ข้อมูลถูก Import แล้ว กรุณารีสตาร์ทแอป');
    } catch (error) {
      Alert.alert('ผิดพลาด', 'ไม่สามารถ Import ข้อมูลได้');
    }
  };

  const loadBackupFiles = async () => {
    try {
      const files = await getBackupFiles();
      setBackupFiles(files);
    } catch (error) {
      console.error('Load backup files failed:', error);
    }
  };

  const openModal = () => {
    setShowModal(true);
    loadBackupFiles();
  };

  return (
    <>
      <TouchableOpacity
        style={[styles.button, { backgroundColor: theme.colors.primary }]}
        onPress={openModal}
      >
        <Ionicons name="cloud-download" size={20} color="white" />
        <Text style={styles.buttonText}>Backup & Restore</Text>
      </TouchableOpacity>

      <Modal
        visible={showModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: theme.colors.text }]}>
                Backup & Restore
              </Text>
              <TouchableOpacity
                onPress={() => setShowModal(false)}
                style={styles.closeButton}
              >
                <Ionicons name="close" size={24} color={theme.colors.text} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody}>
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                  Export ข้อมูล
                </Text>
                <Text style={[styles.sectionDescription, { color: theme.colors.textSecondary }]}>
                  บันทึกข้อมูลทั้งหมดเป็นไฟล์ JSON
                </Text>
                <TouchableOpacity
                  style={[styles.actionButton, { backgroundColor: '#22c55e' }]}
                  onPress={handleExport}
                >
                  <Ionicons name="download" size={20} color="white" />
                  <Text style={styles.actionButtonText}>Export ข้อมูล</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                  Import ข้อมูล
                </Text>
                <Text style={[styles.sectionDescription, { color: theme.colors.textSecondary }]}>
                  นำเข้าข้อมูลจากไฟล์ JSON
                </Text>
                <TouchableOpacity
                  style={[styles.actionButton, { backgroundColor: '#3b82f6' }]}
                  onPress={handleImport}
                >
                  <Ionicons name="upload" size={20} color="white" />
                  <Text style={styles.actionButtonText}>Import ข้อมูล</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                  ไฟล์ Backup ที่มีอยู่
                </Text>
                {backupFiles.length > 0 ? (
                  backupFiles.map((file, index) => (
                    <View key={index} style={styles.fileItem}>
                      <Ionicons name="document" size={16} color={theme.colors.textSecondary} />
                      <Text style={[styles.fileName, { color: theme.colors.text }]}>
                        {file}
                      </Text>
                    </View>
                  ))
                ) : (
                  <Text style={[styles.noFiles, { color: theme.colors.textSecondary }]}>
                    ไม่มีไฟล์ Backup
                  </Text>
                )}
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    maxHeight: '80%',
    borderRadius: 12,
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  closeButton: {
    padding: 4,
  },
  modalBody: {
    flex: 1,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    marginBottom: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  fileItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    gap: 8,
  },
  fileName: {
    fontSize: 14,
  },
  noFiles: {
    fontSize: 14,
    fontStyle: 'italic',
    textAlign: 'center',
    paddingVertical: 16,
  },
});

export default BackupRestore; 