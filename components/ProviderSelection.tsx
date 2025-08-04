import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Theme } from '../types';

interface ProviderSelectionProps {
  theme: Theme;
  selectedProvider: string;
  onProviderChange: (provider: string) => void;
}

const providers = [
  'BOLT',
  'GRAB',
  'LINEMAN',
  'FOODPANDA',
  'SHOPEEFOOD',
  'ROBINHOOD',
  'INDRIVER'
];

const ProviderSelection: React.FC<ProviderSelectionProps> = ({ 
  theme, 
  selectedProvider, 
  onProviderChange 
}) => {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const openModal = () => setIsModalVisible(true);
  const closeModal = () => setIsModalVisible(false);

  const handleProviderSelect = (provider: string) => {
    onProviderChange(provider);
    closeModal();
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.selector, { backgroundColor: theme.colors.surface }]}
        onPress={openModal}
      >
        <View style={styles.selectorContent}>
          <Text style={[styles.selectorText, { color: theme.colors.text }]}>
            {selectedProvider}
          </Text>
          <Ionicons 
            name="chevron-down" 
            size={20} 
            color={theme.colors.textSecondary} 
          />
        </View>
      </TouchableOpacity>

      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={closeModal}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={closeModal}
        >
          <View style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: theme.colors.text }]}>
                เลือกผู้ให้บริการ
              </Text>
              <TouchableOpacity onPress={closeModal}>
                <Ionicons name="close" size={24} color={theme.colors.textSecondary} />
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.providerList}>
              {providers.map((provider) => (
                <TouchableOpacity
                  key={provider}
                  style={[
                    styles.providerItem,
                    selectedProvider === provider && { backgroundColor: theme.colors.primary + '20' }
                  ]}
                  onPress={() => handleProviderSelect(provider)}
                >
                  <Text style={[
                    styles.providerText,
                    { color: theme.colors.text },
                    selectedProvider === provider && { color: theme.colors.primary, fontWeight: 'bold' }
                  ]}>
                    {provider}
                  </Text>
                  {selectedProvider === provider && (
                    <Ionicons name="checkmark" size={20} color={theme.colors.primary} />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  selector: {
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  selectorContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectorText: {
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
    width: '80%',
    maxHeight: '70%',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  providerList: {
    maxHeight: 300,
  },
  providerItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  providerText: {
    fontSize: 16,
  },
});

export default ProviderSelection; 