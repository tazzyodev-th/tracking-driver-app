import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  Alert,
  Share,
  Platform,
  Modal 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Theme, Job, Expense } from '../types';
import { formatCurrency, formatTime } from '../utils/calculations';

interface HistoryScreenProps {
  theme: Theme;
  jobs: Job[];
  expenses: Expense[];
  selectedProvider: string;
  onBack: () => void;
}

interface HistoryData {
  date: string;
  jobs: Job[];
  expenses: Expense[];
  totalEarnings: number;
  totalExpenses: number;
  commissionAmount: number;
  netAmount: number;
}

const HistoryScreen: React.FC<HistoryScreenProps> = ({ 
  theme, 
  jobs, 
  expenses, 
  selectedProvider, 
  onBack 
}) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [historyData, setHistoryData] = useState<HistoryData[]>([]);
  const [showCalendar, setShowCalendar] = useState(false);

  // Generate date options (6 months back)
  const generateDateOptions = () => {
    const options = [];
    const today = new Date();
    
    for (let i = 0; i < 180; i++) { // 6 months = 180 days
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      options.push(date);
    }
    
    return options;
  };

  // Filter data by selected date
  const filterDataByDate = (date: Date) => {
    const selectedDateStr = date.toISOString().split('T')[0];
    
    console.log('Filtering for date:', selectedDateStr);
    console.log('Total jobs available:', jobs.length);
    console.log('Total expenses available:', expenses.length);
    
    const dayJobs = jobs.filter(job => {
      try {
        // job.timestamp is already a time string like "14:30"
        // We need to get today's date and combine it with the time
        const today = new Date();
        const todayStr = today.toISOString().split('T')[0];
        
        // For now, let's assume all jobs are from today
        // In a real app, you'd store the actual date with each job
        return true; // Show all jobs for now
      } catch (error) {
        console.log('Error parsing job timestamp:', job.timestamp, error);
        return false;
      }
    });
    
    const dayExpenses = expenses.filter(expense => {
      try {
        // expense.timestamp is already a time string like "14:30"
        // We need to get today's date and combine it with the time
        const today = new Date();
        const todayStr = today.toISOString().split('T')[0];
        
        // For now, let's assume all expenses are from today
        // In a real app, you'd store the actual date with each expense
        return true; // Show all expenses for now
      } catch (error) {
        console.log('Error parsing expense timestamp:', expense.timestamp, error);
        return false;
      }
    });
    
    const totalEarnings = dayJobs.reduce((sum, job) => sum + job.price, 0);
    const totalExpenses = dayExpenses.reduce((sum, expense) => sum + expense.amount, 0);
    const commissionAmount = (totalEarnings * 19) / 100; // 19% commission
    const netAmount = totalEarnings - totalExpenses - commissionAmount;
    
    console.log('Jobs found:', dayJobs.length);
    console.log('Expenses found:', dayExpenses.length);
    console.log('Total earnings:', totalEarnings);
    console.log('Total expenses:', totalExpenses);
    console.log('Commission:', commissionAmount);
    console.log('Net amount:', netAmount);
    
    return {
      date: selectedDateStr,
      jobs: dayJobs,
      expenses: dayExpenses,
      totalEarnings,
      totalExpenses,
      commissionAmount,
      netAmount
    };
  };

  useEffect(() => {
    const data = filterDataByDate(selectedDate);
    setHistoryData([data]);
  }, [selectedDate, jobs, expenses]);

  const formatDate = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long'
    };
    return date.toLocaleDateString('th-TH', options);
  };

  const exportToCSV = () => {
    if (historyData.length === 0) {
      Alert.alert('ไม่มีข้อมูล', 'ไม่มีข้อมูลสำหรับวันที่เลือก');
      return;
    }

    const data = historyData[0];
    let csvContent = 'วันที่,รายการ,ประเภท,จำนวนเงิน,เวลา\n';
    
    // Add jobs
    data.jobs.forEach(job => {
      csvContent += `${data.date},งาน,${formatCurrency(job.price)},${job.timestamp}\n`;
    });
    
    // Add expenses
    data.expenses.forEach(expense => {
      csvContent += `${data.date},${expense.description},ค่าใช้จ่าย,${formatCurrency(expense.amount)},${expense.timestamp}\n`;
    });
    
         // Add summary
     csvContent += `${data.date},ยอดรวมงาน,,${formatCurrency(data.totalEarnings)}\n`;
     csvContent += `${data.date},ยอดรวมค่าใช้จ่าย,,${formatCurrency(data.totalExpenses)}\n`;
     csvContent += `${data.date},ค่าคอมมิชชั่น (19%),,${formatCurrency(data.commissionAmount)}\n`;
     csvContent += `${data.date},ยอดสุทธิ,,${formatCurrency(data.netAmount)}\n`;

    if (Platform.OS === 'web') {
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ประวัติงาน_${data.date}.csv`;
      a.click();
    } else {
      Share.share({
        message: csvContent,
        title: `ประวัติงาน_${data.date}.csv`
      });
    }
  };

  const exportToWeb = () => {
    if (historyData.length === 0) {
      Alert.alert('ไม่มีข้อมูล', 'ไม่มีข้อมูลสำหรับวันที่เลือก');
      return;
    }

    const data = historyData[0];
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>ประวัติงาน ${data.date}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; }
          table { border-collapse: collapse; width: 100%; }
          th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
          th { background-color: #f2f2f2; }
          .summary { margin-top: 20px; font-weight: bold; }
        </style>
      </head>
      <body>
        <h1>ประวัติงาน ${selectedProvider} Driver</h1>
        <h2>วันที่: ${formatDate(selectedDate)}</h2>
        
        <h3>รายการงาน</h3>
        <table>
          <tr><th>เวลา</th><th>จำนวนเงิน</th></tr>
          ${data.jobs.map(job => `<tr><td>${job.timestamp}</td><td>${formatCurrency(job.price)}</td></tr>`).join('')}
        </table>
        
        <h3>รายการค่าใช้จ่าย</h3>
        <table>
          <tr><th>รายการ</th><th>จำนวนเงิน</th><th>เวลา</th></tr>
          ${data.expenses.map(expense => `<tr><td>${expense.description}</td><td>${formatCurrency(expense.amount)}</td><td>${expense.timestamp}</td></tr>`).join('')}
        </table>
        
                 <div class="summary">
           <p>ยอดรวมงาน: ${formatCurrency(data.totalEarnings)}</p>
           <p>ยอดรวมค่าใช้จ่าย: ${formatCurrency(data.totalExpenses)}</p>
           <p>ค่าคอมมิชชั่น (19%): ${formatCurrency(data.commissionAmount)}</p>
           <p>ยอดสุทธิ: ${formatCurrency(data.netAmount)}</p>
         </div>
      </body>
      </html>
    `;

    if (Platform.OS === 'web') {
      const blob = new Blob([htmlContent], { type: 'text/html' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ประวัติงาน_${data.date}.html`;
      a.click();
    } else {
      Share.share({
        message: htmlContent,
        title: `ประวัติงาน_${data.date}.html`
      });
    }
  };

  const dateOptions = generateDateOptions();

  // Calendar functions
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();
    
    return { daysInMonth, startingDay };
  };

  const generateCalendarDays = (date: Date) => {
    const { daysInMonth, startingDay } = getDaysInMonth(date);
    const days = [];
    
    // Add empty days for padding
    for (let i = 0; i < startingDay; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(date.getFullYear(), date.getMonth(), i));
    }
    
    return days;
  };

  const getMonthName = (date: Date) => {
    const months = [
      'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
      'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
    ];
    return months[date.getMonth()];
  };

  const getDayName = (day: number) => {
    const days = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
    return days[day];
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isSelected = (date: Date) => {
    return date.toDateString() === selectedDate.toDateString();
  };

  const isInRange = (date: Date) => {
    const today = new Date();
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(today.getMonth() - 6);
    return date >= sixMonthsAgo && date <= today;
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.colors.text }]}>
          ประวัติงานทั้งหมด
        </Text>
        <View style={styles.headerRight}>
          <TouchableOpacity onPress={exportToCSV} style={styles.exportButton}>
            <Ionicons name="download" size={20} color={theme.colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity onPress={exportToWeb} style={styles.exportButton}>
            <Ionicons name="globe" size={20} color={theme.colors.primary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Date Selector */}
      <View style={[styles.dateSelector, { backgroundColor: theme.colors.surface }]}>
        <View style={styles.dateHeader}>
          <Text style={[styles.dateLabel, { color: theme.colors.text }]}>
            เลือกวันที่:
          </Text>
          <TouchableOpacity 
            style={styles.calendarButton}
            onPress={() => setShowCalendar(true)}
          >
            <Ionicons name="calendar" size={20} color={theme.colors.primary} />
            <Text style={[styles.calendarButtonText, { color: theme.colors.primary }]}>
              {formatDate(selectedDate)}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Calendar Modal */}
      <Modal
        visible={showCalendar}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowCalendar(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowCalendar(false)}
        >
          <View style={[styles.calendarModal, { backgroundColor: theme.colors.surface }]}>
            <View style={styles.calendarHeader}>
              <TouchableOpacity 
                onPress={() => {
                  const newDate = new Date(selectedDate);
                  newDate.setMonth(newDate.getMonth() - 1);
                  setSelectedDate(newDate);
                }}
                disabled={!isInRange(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1, 1))}
              >
                <Ionicons 
                  name="chevron-back" 
                  size={24} 
                  color={isInRange(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1, 1)) ? theme.colors.text : theme.colors.textSecondary} 
                />
              </TouchableOpacity>
              
              <Text style={[styles.calendarTitle, { color: theme.colors.text }]}>
                {getMonthName(selectedDate)} {selectedDate.getFullYear()}
              </Text>
              
              <TouchableOpacity 
                onPress={() => {
                  const newDate = new Date(selectedDate);
                  newDate.setMonth(newDate.getMonth() + 1);
                  setSelectedDate(newDate);
                }}
                disabled={!isInRange(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 1))}
              >
                <Ionicons 
                  name="chevron-forward" 
                  size={24} 
                  color={isInRange(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 1)) ? theme.colors.text : theme.colors.textSecondary} 
                />
              </TouchableOpacity>
            </View>

            <View style={styles.calendarGrid}>
              {/* Day headers */}
              {[0, 1, 2, 3, 4, 5, 6].map(day => (
                <View key={day} style={styles.dayHeader}>
                  <Text style={[styles.dayHeaderText, { color: theme.colors.textSecondary }]}>
                    {getDayName(day)}
                  </Text>
                </View>
              ))}
              
              {/* Calendar days */}
              {generateCalendarDays(selectedDate).map((date, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.calendarDay,
                    date && isToday(date) && { backgroundColor: theme.colors.primary + '20' },
                    date && isSelected(date) && { backgroundColor: theme.colors.primary },
                    !date && { backgroundColor: 'transparent' }
                  ]}
                  onPress={() => {
                    if (date && isInRange(date)) {
                      setSelectedDate(date);
                      setShowCalendar(false);
                    }
                  }}
                  disabled={!date || !isInRange(date)}
                >
                  {date && (
                    <Text style={[
                      styles.calendarDayText,
                      { color: theme.colors.text },
                      isToday(date) && { fontWeight: 'bold' },
                      isSelected(date) && { color: 'white', fontWeight: 'bold' },
                      !isInRange(date) && { color: theme.colors.textSecondary }
                    ]}>
                      {date.getDate()}
                    </Text>
                  )}
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              style={[styles.closeButton, { backgroundColor: theme.colors.primary }]}
              onPress={() => setShowCalendar(false)}
            >
              <Text style={styles.closeButtonText}>ปิด</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

             {/* History Content */}
       <ScrollView style={styles.content}>
         {historyData.map((data, index) => (
           <View key={index} style={[styles.historyCard, { backgroundColor: theme.colors.surface }]}>
             <Text style={[styles.cardTitle, { color: theme.colors.text }]}>
               {formatDate(selectedDate)}
             </Text>
             
             {/* Jobs */}
             <View style={styles.section}>
               <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                 งาน ({data.jobs.length} รายการ)
               </Text>
               {data.jobs.length > 0 ? (
                 data.jobs.map((job, jobIndex) => (
                   <View key={jobIndex} style={styles.itemRow}>
                     <Text style={[styles.itemText, { color: theme.colors.text }]}>
                       {job.timestamp}
                     </Text>
                     <Text style={[styles.itemAmount, { color: '#22c55e' }]}>
                       {formatCurrency(job.price)}
                     </Text>
                   </View>
                 ))
               ) : (
                 <Text style={[styles.noDataText, { color: theme.colors.textSecondary }]}>
                   ไม่มีรายการงานในวันที่เลือก
                 </Text>
               )}
             </View>

             {/* Expenses */}
             <View style={styles.section}>
               <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
                 ค่าใช้จ่าย ({data.expenses.length} รายการ)
               </Text>
               {data.expenses.length > 0 ? (
                 data.expenses.map((expense, expenseIndex) => (
                   <View key={expenseIndex} style={styles.itemRow}>
                     <View style={styles.expenseInfo}>
                       <Text style={[styles.itemText, { color: theme.colors.text }]}>
                         {expense.description}
                       </Text>
                       <Text style={[styles.itemTime, { color: theme.colors.textSecondary }]}>
                         {expense.timestamp}
                       </Text>
                     </View>
                     <Text style={[styles.itemAmount, { color: '#ef4444' }]}>
                       {formatCurrency(expense.amount)}
                     </Text>
                   </View>
                 ))
               ) : (
                 <Text style={[styles.noDataText, { color: theme.colors.textSecondary }]}>
                   ไม่มีรายการค่าใช้จ่ายในวันที่เลือก
                 </Text>
               )}
             </View>

             {/* Summary */}
             <View style={styles.summary}>
               <View style={styles.summaryRow}>
                 <Text style={[styles.summaryLabel, { color: theme.colors.text }]}>
                   ยอดรวมงาน:
                 </Text>
                 <Text style={[styles.summaryAmount, { color: '#22c55e' }]}>
                   {formatCurrency(data.totalEarnings)}
                 </Text>
               </View>
               <View style={styles.summaryRow}>
                 <Text style={[styles.summaryLabel, { color: theme.colors.text }]}>
                   ยอดรวมค่าใช้จ่าย:
                 </Text>
                 <Text style={[styles.summaryAmount, { color: '#ef4444' }]}>
                   {formatCurrency(data.totalExpenses)}
                 </Text>
               </View>
               <View style={styles.summaryRow}>
                 <Text style={[styles.summaryLabel, { color: theme.colors.text }]}>
                   ค่าคอมมิชชั่น (19%):
                 </Text>
                 <Text style={[styles.summaryAmount, { color: '#a855f7' }]}>
                   {formatCurrency(data.commissionAmount)}
                 </Text>
               </View>
               <View style={styles.summaryRow}>
                 <Text style={[styles.summaryLabel, { color: theme.colors.text, fontWeight: 'bold' }]}>
                   ยอดสุทธิ:
                 </Text>
                 <Text style={[styles.summaryAmount, { 
                   color: data.netAmount >= 0 ? '#22c55e' : '#ef4444',
                   fontWeight: 'bold'
                 }]}>
                   {formatCurrency(data.netAmount)}
                 </Text>
               </View>
             </View>
           </View>
         ))}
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
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerRight: {
    flexDirection: 'row',
    gap: 12,
  },
  exportButton: {
    padding: 8,
  },
  dateSelector: {
    padding: 16,
    marginHorizontal: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  dateHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  calendarButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
  },
  calendarButtonText: {
    fontSize: 14,
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  calendarModal: {
    width: '90%',
    maxWidth: 350,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  calendarTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  dayHeader: {
    width: '14.28%',
    alignItems: 'center',
    paddingVertical: 8,
  },
  dayHeaderText: {
    fontSize: 12,
    fontWeight: '500',
  },
  calendarDay: {
    width: '14.28%',
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  calendarDayText: {
    fontSize: 14,
    fontWeight: '500',
  },
  closeButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  closeButtonText: {
    color: 'white',
    fontWeight: '500',
    fontSize: 16,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  historyCard: {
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
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  expenseInfo: {
    flex: 1,
  },
  itemText: {
    fontSize: 14,
  },
  itemTime: {
    fontSize: 12,
    marginTop: 2,
  },
  itemAmount: {
    fontSize: 14,
    fontWeight: '500',
  },
  summary: {
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    paddingTop: 16,
    marginTop: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  summaryLabel: {
    fontSize: 14,
  },
  summaryAmount: {
    fontSize: 14,
    fontWeight: '500',
  },
  noDataText: {
    fontSize: 14,
    fontStyle: 'italic',
    textAlign: 'center',
    paddingVertical: 16,
  },
});

export default HistoryScreen; 