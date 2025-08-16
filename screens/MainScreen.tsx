import React, { useState, useEffect } from 'react';
import { 
  View, 
  ScrollView, 
  StyleSheet, 
  StatusBar, 
  TouchableOpacity, 
  Text,
  Alert 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Theme, Goal, Job, Expense, AppState } from '../types';
import { 
  calculateTotalEarnings, 
  calculateTotalExpenses, 
  calculateCommission, 
  calculateFinalAmount,
  formatTime 
} from '../utils/calculations';
import { saveAppData, loadAppData, clearAppData } from '../utils/storage';
import { lightTheme, darkTheme } from '../utils/theme';

// Import components
import Header from '../components/Header';
import GoalSetting from '../components/GoalSetting';
import ProgressSummary from '../components/ProgressSummary';
import JobInput from '../components/JobInput';
import JobHistory from '../components/JobHistory';
import ExpenseInput from '../components/ExpenseInput';
import ExpenseHistory from '../components/ExpenseHistory';
import CommissionSetting from '../components/CommissionSetting';
import FinancialSummary from '../components/FinancialSummary';
import ProviderSelection from '../components/ProviderSelection';
import HistoryScreen from '../components/HistoryScreen';
import BackupRestore from '../components/BackupRestore';

const MainScreen: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(lightTheme);
  const [selectedProvider, setSelectedProvider] = useState('BOLT');
  const [goal, setGoal] = useState<Goal | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [commissionRate, setCommissionRate] = useState(19);
  const [showHistory, setShowHistory] = useState(false);

  // Load data on app start
  useEffect(() => {
    loadData();
  }, []);

  // Save data whenever it changes
  useEffect(() => {
    if (goal || jobs.length > 0 || expenses.length > 0 || selectedProvider) {
      saveData();
    }
  }, [goal, jobs, expenses, commissionRate, selectedProvider]);

  const loadData = async () => {
    const data = await loadAppData();
    if (data) {
      setGoal(data.goal);
      setJobs(data.jobs);
      setExpenses(data.expenses);
      setCommissionRate(data.commissionRate);
      // Load selected provider if available
      if (data.selectedProvider) {
        setSelectedProvider(data.selectedProvider);
      }
    }
  };

  const saveData = async () => {
    const appState: AppState = {
      goal,
      jobs,
      expenses,
      commissionRate,
      selectedProvider,
    };
    await saveAppData(appState);
  };

  const toggleTheme = () => {
    setTheme(theme.isDark ? lightTheme : darkTheme);
  };

  const handleGoalSet = (newGoal: Goal) => {
    setGoal(newGoal);
  };

  const handleAddJob = (price: number) => {
    const newJob: Job = {
      id: Date.now(),
      price,
      timestamp: formatTime(new Date()),
    };
    setJobs([...jobs, newJob]);
  };

  const handleRemoveJob = (id: number) => {
    setJobs(jobs.filter(job => job.id !== id));
  };

  const handleAddExpense = (amount: number, description: string) => {
    const newExpense: Expense = {
      id: Date.now(),
      amount,
      description,
      timestamp: formatTime(new Date()),
    };
    setExpenses([...expenses, newExpense]);
  };

  const handleRemoveExpense = (id: number) => {
    setExpenses(expenses.filter(expense => expense.id !== id));
  };

  const handleCommissionRateChange = (rate: number) => {
    setCommissionRate(rate);
  };

  const handleReset = () => {
    Alert.alert(
      'รีเซ็ตข้อมูล',
      'คุณต้องการรีเซ็ตข้อมูลทั้งหมดหรือไม่?',
      [
        {
          text: 'ยกเลิก',
          style: 'cancel',
        },
        {
          text: 'รีเซ็ต',
          style: 'destructive',
          onPress: async () => {
            setGoal(null);
            setJobs([]);
            setExpenses([]);
            setCommissionRate(19);
            setSelectedProvider('BOLT');
            await clearAppData();
          },
        },
      ]
    );
  };

  // Calculate totals
  const totalEarnings = calculateTotalEarnings(jobs);
  const totalExpenses = calculateTotalExpenses(expenses);
  const commissionAmount = calculateCommission(totalEarnings, commissionRate);
  const finalAmount = calculateFinalAmount(totalEarnings, totalExpenses, commissionAmount);

  // Show History Screen if showHistory is true
  if (showHistory) {
    return (
      <HistoryScreen
        theme={theme}
        jobs={jobs}
        expenses={expenses}
        selectedProvider={selectedProvider}
        onBack={() => setShowHistory(false)}
      />
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar 
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.background}
      />
      
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: theme.colors.text }]}>
          Tracking Driver
        </Text>
        <View style={styles.headerRight}>
          <TouchableOpacity onPress={() => setShowHistory(true)} style={styles.historyButton}>
            <Ionicons name="time" size={24} color={theme.colors.text} />
          </TouchableOpacity>
          <TouchableOpacity onPress={toggleTheme} style={styles.themeButton}>
            <Ionicons 
              name={theme.isDark ? 'sunny' : 'moon'} 
              size={24} 
              color={theme.colors.text} 
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Header theme={theme} selectedProvider={selectedProvider} />

        {!goal ? (
          <>
            <ProviderSelection 
              theme={theme}
              selectedProvider={selectedProvider}
              onProviderChange={setSelectedProvider}
            />
            <GoalSetting theme={theme} onGoalSet={handleGoalSet} />
          </>
        ) : (
          <>
            <ProgressSummary 
              theme={theme} 
              goal={goal} 
              jobs={jobs} 
              onReset={handleReset} 
            />

            <JobInput theme={theme} onAddJob={handleAddJob} />
            <JobHistory 
              theme={theme} 
              jobs={jobs} 
              onRemoveJob={handleRemoveJob} 
            />

            <ExpenseInput 
              theme={theme} 
              onAddExpense={handleAddExpense} 
            />
            <ExpenseHistory 
              theme={theme} 
              expenses={expenses} 
              onRemoveExpense={handleRemoveExpense} 
            />

            <CommissionSetting 
              theme={theme}
              commissionRate={commissionRate}
              totalEarnings={totalEarnings}
              onCommissionRateChange={handleCommissionRateChange}
            />

            <FinancialSummary 
              theme={theme}
              totalEarnings={totalEarnings}
              totalExpenses={totalExpenses}
              commissionAmount={commissionAmount}
              finalAmount={finalAmount}
            />

            <BackupRestore theme={theme} />
          </>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerRight: {
    flexDirection: 'row',
    gap: 12,
  },
  historyButton: {
    padding: 8,
  },
  themeButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
});

export default MainScreen; 