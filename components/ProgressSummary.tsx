import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Goal, Job, Theme } from '../types';
import { calculateProgress, calculateRemainingToGoal, calculateTotalEarnings, formatCurrency } from '../utils/calculations';

interface ProgressSummaryProps {
  theme: Theme;
  goal: Goal;
  jobs: Job[];
  onReset: () => void;
}

const ProgressSummary: React.FC<ProgressSummaryProps> = ({ theme, goal, jobs, onReset }) => {
  const totalEarnings = calculateTotalEarnings(jobs);
  const progress = calculateProgress(goal, jobs, totalEarnings);
  const remaining = calculateRemainingToGoal(goal, jobs, totalEarnings);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>
          เป้าหมายของวันนี้
        </Text>
        <TouchableOpacity onPress={onReset}>
          <Ionicons name="trash" size={20} color="#ef4444" />
        </TouchableOpacity>
      </View>
      
      <View style={styles.content}>
        <View style={[styles.progressContainer, { backgroundColor: '#3b82f6' }]}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressLabel}>ความคืบหน้า</Text>
            <Text style={styles.progressPercentage}>{progress.toFixed(1)}%</Text>
          </View>
          
          <View style={styles.progressBar}>
            <View 
              style={[styles.progressFill, { width: `${progress}%` }]}
            />
          </View>
          
          <View style={styles.progressStats}>
            <Text style={styles.progressText}>
              {goal.type === 'jobs' ? `${jobs.length} งาน` : formatCurrency(totalEarnings)}
            </Text>
            <Text style={styles.progressText}>
              เป้าหมาย: {goal.type === 'jobs' ? `${goal.amount} งาน` : formatCurrency(goal.amount)}
            </Text>
          </View>
        </View>
        
        <View style={styles.statsGrid}>
          <View style={[styles.statCard, { backgroundColor: '#dcfce7' }]}>
            <Text style={styles.statLabel}>งานที่ทำแล้ว</Text>
            <Text style={styles.statValue}>{jobs.length}</Text>
          </View>
          
          <View style={[styles.statCard, { backgroundColor: '#fed7aa' }]}>
            <Text style={styles.statLabel}>
              {goal.type === 'jobs' ? 'งานที่เหลือ' : 'เงินที่เหลือ'}
            </Text>
            <Text style={styles.statValue}>
              {goal.type === 'jobs' ? remaining : formatCurrency(remaining)}
            </Text>
          </View>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  content: {
    gap: 16,
  },
  progressContainer: {
    padding: 16,
    borderRadius: 12,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressLabel: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 14,
  },
  progressPercentage: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 4,
    marginBottom: 12,
  },
  progressFill: {
    height: '100%',
    backgroundColor: 'white',
    borderRadius: 4,
  },
  progressStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressText: {
    color: 'white',
    fontSize: 12,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    padding: 12,
    borderRadius: 12,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#166534',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#166534',
  },
});

export default ProgressSummary; 