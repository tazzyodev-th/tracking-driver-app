import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Theme } from '../types';

interface ExpenseInputProps {
  theme: Theme;
  onAddExpense: (amount: number, description: string) => void;
}

const ExpenseInput: React.FC<ExpenseInputProps> = ({ theme, onAddExpense }) => {
  const [expenseAmount, setExpenseAmount] = useState('');
  const [expenseDescription, setExpenseDescription] = useState('');

  const handleAddExpense = () => {
    if (expenseAmount && parseFloat(expenseAmount) > 0 && expenseDescription.trim()) {
      onAddExpense(parseFloat(expenseAmount), expenseDescription.trim());
      setExpenseAmount('');
      setExpenseDescription('');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface }]}>
      <View style={styles.header}>
        <Ionicons name="cafe" size={20} color="#ef4444" />
        <Text style={[styles.title, { color: theme.colors.text }]}>
          บันทึกค่าใช้จ่าย
        </Text>
      </View>
      
      <View style={styles.content}>
        <TextInput
          style={[styles.input, { 
            borderColor: theme.colors.textSecondary,
            color: theme.colors.text
          }]}
          value={expenseDescription}
          onChangeText={setExpenseDescription}
          placeholder="รายการ (เช่น ค่าน้ำมัน, อาหาร)"
          placeholderTextColor={theme.colors.textSecondary}
        />
        
        <View style={styles.inputRow}>
          <TextInput
            style={[styles.amountInput, { 
              borderColor: theme.colors.textSecondary,
              color: theme.colors.text
            }]}
            value={expenseAmount}
            onChangeText={setExpenseAmount}
            placeholder="จำนวนเงิน (บาท)"
            placeholderTextColor={theme.colors.textSecondary}
            keyboardType="numeric"
          />
          <TouchableOpacity
            style={[styles.addButton, { backgroundColor: '#ef4444' }]}
            onPress={handleAddExpense}
          >
            <Text style={styles.addButtonText}>เพิ่ม</Text>
          </TouchableOpacity>
        </View>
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
    gap: 12,
  },
  input: {
    width: '100%',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderRadius: 12,
    fontSize: 16,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
  },
  amountInput: {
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

export default ExpenseInput; 