import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Job, Theme } from '../types';
import { formatCurrency } from '../utils/calculations';

interface JobHistoryProps {
  theme: Theme;
  jobs: Job[];
  onRemoveJob: (id: number) => void;
}

const JobHistory: React.FC<JobHistoryProps> = ({ theme, jobs, onRemoveJob }) => {
  if (jobs.length === 0) return null;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface }]}>
      <Text style={[styles.title, { color: theme.colors.text }]}>
        ประวัติงาน
      </Text>
      
      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={true}
        nestedScrollEnabled={true}
        contentContainerStyle={styles.scrollContent}
      >
        {jobs.map((job) => (
          <View key={job.id} style={[styles.jobItem, { backgroundColor: '#dcfce7' }]}>
            <View style={styles.jobInfo}>
              <View style={styles.jobRow}>
                <Text style={styles.jobPrice}>{formatCurrency(job.price)}</Text>
                <Text style={styles.jobTime}>• {job.timestamp}</Text>
              </View>
            </View>
            <TouchableOpacity
              onPress={() => onRemoveJob(job.id)}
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
  jobItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
  },
  jobInfo: {
    flex: 1,
  },
  jobRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  jobPrice: {
    fontWeight: '500',
    color: '#166534',
    fontSize: 16,
  },
  jobTime: {
    fontSize: 12,
    color: '#166534',
  },
  removeButton: {
    padding: 4,
  },
});

export default JobHistory; 