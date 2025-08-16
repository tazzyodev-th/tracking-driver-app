import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Theme } from '../types';
import { calculateCommission, formatCurrency } from '../utils/calculations';

interface CommissionSettingProps {
  theme: Theme;
  commissionRate: number;
  totalEarnings: number;
  onCommissionRateChange: (rate: number) => void;
}

const CommissionSetting: React.FC<CommissionSettingProps> = ({ 
  theme, 
  commissionRate, 
  totalEarnings, 
  onCommissionRateChange 
}) => {
  const commissionAmount = calculateCommission(totalEarnings, commissionRate);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface }]}>
      <View style={styles.header}>
        <Ionicons name="help-circle" size={20} color="#a855f7" />
        <Text style={[styles.title, { color: theme.colors.text }]}>
          ค่าคอมมิชชั่น
        </Text>
      </View>
      
      <View style={styles.content}>
        <View style={styles.inputRow}>
          <TextInput
            style={[styles.input, { 
              borderColor: theme.colors.textSecondary,
              color: theme.colors.text
            }]}
            value={commissionRate.toString()}
            onChangeText={(text) => {
              const rate = parseFloat(text) || 0;
              onCommissionRateChange(rate);
            }}
            placeholder="19"
            placeholderTextColor={theme.colors.textSecondary}
            keyboardType="numeric"
          />
          <Text style={[styles.percentText, { color: theme.colors.textSecondary }]}>
            % จากยอดรวม
          </Text>
          <Text style={[styles.amountText, { color: '#a855f7' }]}>
            {formatCurrency(commissionAmount)}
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
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  input: {
    width: 80,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderRadius: 12,
    fontSize: 16,
    textAlign: 'center',
  },
  percentText: {
    fontSize: 14,
  },
  amountText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 'auto',
  },
});

export default CommissionSetting; 