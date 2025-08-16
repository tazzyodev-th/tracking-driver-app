import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Theme } from '../types';

// Function to format current date
const getCurrentDate = () => {
  const today = new Date();
  const options: Intl.DateTimeFormatOptions = { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    weekday: 'long'
  };
  return today.toLocaleDateString('th-TH', options);
};

interface JobInputProps {
  theme: Theme;
  onAddJob: (price: number) => void;
}

const JobInput: React.FC<JobInputProps> = ({ theme, onAddJob }) => {
  const [jobPrice, setJobPrice] = useState('');

  const handleAddJob = () => {
    if (jobPrice && parseFloat(jobPrice) > 0) {
      onAddJob(parseFloat(jobPrice));
      setJobPrice('');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface }]}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Ionicons name="add-circle" size={20} color="#22c55e" />
          <Text style={[styles.title, { color: theme.colors.text }]}>
            บันทึกงาน
          </Text>
        </View>
        <Text style={[styles.dateText, { color: theme.colors.textSecondary }]}>
          {getCurrentDate()}
        </Text>
      </View>
      
      <View style={styles.inputContainer}>
        <TextInput
          style={[styles.input, { 
            borderColor: theme.colors.textSecondary,
            color: theme.colors.text
          }]}
          value={jobPrice}
          onChangeText={setJobPrice}
          placeholder="ราคาที่รับงาน (บาท)"
          placeholderTextColor={theme.colors.textSecondary}
          keyboardType="numeric"
        />
        <TouchableOpacity
          style={[styles.addButton, { backgroundColor: '#22c55e' }]}
          onPress={handleAddJob}
        >
          <Text style={styles.addButtonText}>เพิ่ม</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 8,
  },
  dateText: {
    fontSize: 14,
    fontWeight: '400',
  },
  inputContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderRadius: 12,
    fontSize: 16,
  },
  addButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  addButtonText: {
    color: 'white',
    fontWeight: '500',
    fontSize: 16,
  },
});

export default JobInput; 