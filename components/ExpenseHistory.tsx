import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Expense, Theme } from '../types';
import { formatCurrency } from '../utils/calculations';

interface ExpenseHistoryProps {
  theme: Theme;
  expenses: Expense[];
  onRemoveExpense: (id: number) => void;
}

const ExpenseHistory: React.FC<ExpenseHistoryProps> = ({ theme, expenses, onRemoveExpense }) => {
  if (expenses.length === 0) return null;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface }]}>
      <Text style={[styles.title, { color: theme.colors.text }]}>
        ประวัติค่าใช้จ่าย
      </Text>
      
      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={true}
        nestedScrollEnabled={true}
        contentContainerStyle={styles.scrollContent}
      >
        {expenses.map((expense) => (
          <View key={expense.id} style={[styles.expenseItem, { backgroundColor: '#fee2e2' }]}>
            <View style={styles.expenseInfo}>
              <View style={styles.expenseRow}>
                <Text style={styles.expenseDescription}>{expense.description}</Text>
                <Text style={styles.expenseDetails}>
                  {formatCurrency(expense.amount)} • {expense.timestamp}
                </Text>
              </View>
            </View>
            <TouchableOpacity
              onPress={() => onRemoveExpense(expense.id)}
              style={styles.removeButton}
            >
              <Ionicons name="trash" size={16} color="#ef4444" />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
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
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  scrollView: {
    height: 280,
  },
  scrollContent: {
    gap: 8,
  },
  expenseItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
  },
  expenseInfo: {
    flex: 1,
  },
  expenseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  expenseDescription: {
    fontWeight: '500',
    color: '#991b1b',
    fontSize: 16,
  },
  expenseDetails: {
    fontSize: 12,
    color: '#991b1b',
  },
  removeButton: {
    padding: 4,
  },
});

export default ExpenseHistory; 