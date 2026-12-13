import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Spacing, BorderRadius, FontSize } from '../../theme/colors';

const MOCK_JOBS = [
  { id: '1', title: 'Water pump not starting', customerName: 'Tariro M.', customer: 'Tariro M.', status: 'quoted', updated: '1h ago' },
  { id: '2', title: 'Fuse box keeps tripping', customerName: 'Kudzai T.', customer: 'Kudzai T.', status: 'accepted', updated: '4h ago' },
];

export default function MyJobsScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My jobs</Text>
      </View>

      {MOCK_JOBS.length === 0 ? (
        <Text style={styles.emptyText}>No jobs yet.</Text>
      ) : (
        <FlatList
          data={MOCK_JOBS}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.jobCard} onPress={() => navigation.navigate('JobDetail', { id: item.id || item.jobId })}>
              <View style={styles.jobInfo}>
                <Text style={styles.jobTitle}>{item.title}</Text>
                <Text style={styles.jobCustomer}>Customer: {item.customerName || item.customer}</Text>
                <Text style={styles.jobMeta}>{item.status} • {item.updated}</Text>
              </View>
              <View style={styles.jobBadge}>
                <Text style={styles.jobStatus}>{item.status}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
  header: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.xl, paddingBottom: Spacing.md },
  title: { fontSize: FontSize.xl, fontWeight: '800', color: '#111' },
  emptyText: { fontSize: FontSize.md, color: '#6b7280', marginTop: Spacing.md, paddingHorizontal: Spacing.lg },
  listContent: { paddingHorizontal: Spacing.lg, gap: Spacing.md, paddingBottom: Spacing.xl },
  jobCard: {
    backgroundColor: '#ffffff', borderRadius: 16, padding: Spacing.md, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.08, shadowRadius: 20, elevation: 4,
  },
  jobInfo: { flex: 1 },
  jobTitle: { fontSize: FontSize.md, fontWeight: '600', color: '#111' },
  jobCustomer: { fontSize: FontSize.sm, color: '#6b7280', marginTop: Spacing.xs },
  jobMeta: { fontSize: FontSize.sm, color: '#6b7280', marginTop: Spacing.xs },
  jobBadge: { backgroundColor: '#e5e7eb', borderRadius: 999, paddingHorizontal: Spacing.sm, paddingVertical: Spacing.xs },
  jobStatus: { fontSize: FontSize.sm, fontWeight: '600', color: '#2563eb' },
});
