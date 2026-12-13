import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import { Spacing, FontSize } from '../../theme/colors';
import { Ionicons } from '@expo/vector-icons';

const MOCK_HISTORY = {
  completed: 3,
  rating: 4.9,
  jobs: [
    { id: '1', title: 'Water pump repair', customerName: 'Tariro M.', price: 60, when: 'Yesterday' },
    { id: '2', title: 'Fuse box repair', customerName: 'Kudzai T.', price: 35, when: '3 days ago' },
    { id: '3', title: 'Solar inverter check', customerName: 'Chiedza R.', price: 90, when: 'Last week' },
  ],
};

export default function JobHistoryScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backRow} onPress={() => navigation ? navigation.goBack() : null}>
          <Ionicons name="arrow-back" size={20} color="#111" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Job history</Text>
        <Text style={styles.subtitle}>Jobs you finished with customers</Text>
      </View>

      <View style={styles.summaryCard}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>Jobs completed</Text>
          <Text style={styles.summaryAmount}>{MOCK_HISTORY.completed}</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>Rating</Text>
          <Text style={styles.summaryAmount}>{MOCK_HISTORY.rating}</Text>
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>How prices work</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.note}>
          You name your price when you quote, and the customer agrees it with you in chat.
          Pulse does not take or send payments, so you settle with the customer directly.
        </Text>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recent jobs</Text>
      </View>

      <View style={styles.listContent}>
        {MOCK_HISTORY.jobs.map((job) => (
          <View style={styles.jobRow} key={job.id}>
            <View style={styles.jobInfo}>
              <Text style={styles.jobTitle}>{job.title}</Text>
              <Text style={styles.jobDate}>{job.customerName} • {job.when}</Text>
            </View>
            <Text style={styles.jobPrice}>${job.price} agreed</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
  header: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.xl, paddingBottom: Spacing.md },
  backRow: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.sm },
  backText: { marginLeft: 4, fontSize: 16, fontWeight: '600', color: '#111' },
  title: { fontSize: FontSize.xl, fontWeight: '800', color: '#111' },
  subtitle: { fontSize: FontSize.sm, color: '#6b7280', marginTop: Spacing.xs },
  summaryCard: {
    backgroundColor: '#ffffff', borderRadius: 16, padding: Spacing.md, marginHorizontal: Spacing.lg, marginBottom: Spacing.lg,
    flexDirection: 'row', justifyContent: 'space-between',
    shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.08, shadowRadius: 20, elevation: 4,
  },
  summaryItem: { alignItems: 'center', flex: 1 },
  summaryLabel: { fontSize: FontSize.sm, color: '#6b7280' },
  summaryAmount: { fontSize: FontSize.xl, fontWeight: '800', color: '#111', marginTop: Spacing.xs },
  sectionHeader: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.sm, marginTop: Spacing.sm },
  sectionTitle: { fontSize: FontSize.lg, fontWeight: '700', color: '#111' },
  card: {
    backgroundColor: '#ffffff', borderRadius: 16, padding: Spacing.md, marginHorizontal: Spacing.lg, marginBottom: Spacing.lg,
    shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.08, shadowRadius: 20, elevation: 4,
  },
  note: { fontSize: FontSize.sm, color: '#6b7280', lineHeight: 20 },
  listContent: { paddingHorizontal: Spacing.lg, gap: Spacing.md, paddingBottom: Spacing.xl },
  jobRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#ffffff', borderRadius: 12, padding: Spacing.md, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.06, shadowRadius: 12, elevation: 3 },
  jobInfo: { flex: 1 },
  jobTitle: { fontSize: FontSize.md, fontWeight: '600', color: '#111' },
  jobDate: { fontSize: FontSize.sm, color: '#6b7280', marginTop: Spacing.xs },
  jobPrice: { fontSize: FontSize.sm, fontWeight: '700', color: '#2563eb' },
});
