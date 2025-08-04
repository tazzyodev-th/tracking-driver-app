import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Goal, Theme } from '../types';

interface GoalSettingProps {
  theme: Theme;
  onGoalSet: (goal: Goal) => void;
}

const GoalSetting: React.FC<GoalSettingProps> = ({ theme, onGoalSet }) => {
  const [goalType, setGoalType] = useState<'jobs' | 'money'>('jobs');
  const [goalAmount, setGoalAmount] = useState('');

  const handleSetGoal = () => {
    if (goalAmount && parseFloat(goalAmount) > 0) {
      onGoalSet({
        type: goalType,
        amount: parseFloat(goalAmount)
      });
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface }]}>
      <View style={styles.header}>
        <Ionicons name="target" size={20} color="#f97316" />
        <Text style={[styles.title, { color: theme.colors.text }]}>
          ตั้งเป้าหมาย
        </Text>
      </View>
      
      <View style={styles.content}>
        <View style={styles.buttonGroup}>
          <TouchableOpacity
            style={[
              styles.typeButton,
              goalType === 'jobs' && { backgroundColor: theme.colors.primary }
            ]}
            onPress={() => setGoalType('jobs')}
          >
            <Text style={[
              styles.typeButtonText,
              goalType === 'jobs' && { color: 'white' }
            ]}>
              จำนวนงาน
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.typeButton,
              goalType === 'money' && { backgroundColor: theme.colors.primary }
            ]}
            onPress={() => setGoalType('money')}
          >
            <Text style={[
              styles.typeButtonText,
              goalType === 'money' && { color: 'white' }
            ]}>
              จำนวนเงิน
            </Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.inputContainer}>
          <TextInput
            style={[styles.input, { 
              borderColor: theme.colors.textSecondary,
              color: theme.colors.text
            }]}
            value={goalAmount}
            onChangeText={setGoalAmount}
            placeholder={goalType === 'jobs' ? 'จำนวนงานที่ต้องการ' : 'จำนวนเงินที่ต้องการ (บาท)'}
            placeholderTextColor={theme.colors.textSecondary}
            keyboardType="numeric"
          />
          {goalType === 'money' && (
            <Ionicons 
              name="cash" 
              size={20} 
              color={theme.colors.textSecondary}
              style={styles.inputIcon}
            />
          )}
        </View>
        
        <TouchableOpacity
          style={[styles.setButton, { backgroundColor: '#f97316' }]}
          onPress={handleSetGoal}
        >
          <Text style={styles.setButtonText}>ตั้งเป้าหมาย</Text>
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
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 8,
  },
  content: {
    gap: 16,
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 8,
  },
  typeButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
  },
  typeButtonText: {
    fontWeight: '500',
    color: '#6b7280',
  },
  inputContainer: {
    position: 'relative',
  },
  input: {
    width: '100%',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderRadius: 12,
    fontSize: 16,
  },
  inputIcon: {
    position: 'absolute',
    right: 12,
    top: 12,
  },
  setButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  setButtonText: {
    color: 'white',
    fontWeight: '500',
    fontSize: 16,
  },
});

export default GoalSetting; 