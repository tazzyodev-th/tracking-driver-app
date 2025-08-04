import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Theme } from '../types';
import { formatCurrency } from '../utils/calculations';

interface FinancialSummaryProps {
  theme: Theme;
  totalEarnings: number;
  totalExpenses: number;
  commissionAmount: number;
  finalAmount: number;
}

const FinancialSummary: React.FC<FinancialSummaryProps> = ({ 
  theme, 
  totalEarnings, 
  totalExpenses, 
  commissionAmount, 
  finalAmount 
}) => {
  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface }]}>
      <Text style={[styles.title, { color: theme.colors.text }]}>
        สรุปทางการเงิน
      </Text>
      
      <View style={styles.content}>
        <View style={styles.summaryRow}>
          <Text style={[styles.label, { color: theme.colors.textSecondary }]}>
            ยอดรวมที่ทำได้
          </Text>
          <Text style={[styles.amount, { color: '#22c55e' }]}>
            +{formatCurrency(totalEarnings)}
          </Text>
        </View>
        
        <View style={styles.summaryRow}>
          <Text style={[styles.label, { color: theme.colors.textSecondary }]}>
            ค่าใช้จ่ายรวม
          </Text>
          <Text style={[styles.amount, { color: '#ef4444' }]}>
            -{formatCurrency(totalExpenses)}
          </Text>
        </View>
        
        <View style={styles.summaryRow}>
          <Text style={[styles.label, { color: theme.colors.textSecondary }]}>
            ค่าคอมมิชชั่น
          </Text>
          <Text style={[styles.amount, { color: '#a855f7' }]}>
            -{formatCurrency(commissionAmount)}
          </Text>
        </View>
        
        <View style={[styles.finalRow, { borderTopColor: theme.colors.textSecondary }]}>
          <Text style={[styles.finalLabel, { color: theme.colors.text }]}>
            เงินคงเหลือ
          </Text>
          <Text style={[
            styles.finalAmount, 
            { color: finalAmount >= 0 ? '#22c55e' : '#ef4444' }
          ]}>
            {formatCurrency(finalAmount)}
          </Text>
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
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  content: {
    gap: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  label: {
    fontSize: 14,
  },
  amount: {
    fontSize: 14,
    fontWeight: '500',
  },
  finalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
  },
  finalLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  finalAmount: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default FinancialSummary; 