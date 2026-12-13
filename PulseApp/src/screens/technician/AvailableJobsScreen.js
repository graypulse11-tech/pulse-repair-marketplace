import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, SafeAreaView, ScrollView, StyleSheet, StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Spacing, BorderRadius, FontSize } from '../../theme/colors';

const JOBS = [
  { id: '1', title: 'Water pump not starting', customer: 'Tariro M.', location: 'Borrowdale, Harare', category: 'Water pump', urgency: 'High', budget: '$60', posted: '30 min ago' },
  { id: '2', title: 'Power socket dead in kitchen', customer: 'Kudzai T.', location: 'Mbare, Harare', category: 'Electrical', urgency: 'Medium', budget: '$35', posted: '2h ago' },
  { id: '3', title: 'Solar inverter fault', customer: 'Chiedza R.', location: 'Avondale, Harare', category: 'Solar', urgency: 'Low', budget: '$120', posted: '5h ago' },
];

export default function AvailableJobsScreen() {
  const navigation = useNavigation();
  const [filter, setFilter] = useState('all');

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Available jobs</Text>
          <Text style={styles.headerSub}>Tap a job to respond and quote.</Text>
        </View>

        <View style={styles.filterRow}>
          {['all', 'water_pump', 'electrical', 'solar'].map((f) => (
            <TouchableOpacity
              key={f}
              style={[styles.filterPill, filter === f && styles.filterPillActive]}
              onPress={() => setFilter(f)}
            >
              <Text style={[styles.filterText, { color: filter === f ? '#ffffff' : '#111' }]}>
                {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1).replace('_', ' ')}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {JOBS.length === 0 ? (
          <Text style={styles.emptyText}>No open jobs nearby right now.</Text>
        ) : (
          JOBS.map((job) => (
            <View key={job.id} style={styles.jobCard}>
              <View style={styles.jobInfo}>
                <Text style={styles.jobTitle}>{job.title}</Text>
                <Text style={styles.jobMeta}>{job.customer} • {job.location}</Text>
                <View style={styles.jobTags}>
                  <View style={styles.tag}><Text style={styles.tagText}>{job.category}</Text></View>
                  <View style={styles.tag}><Text style={styles.tagText}>{job.urgency}</Text></View>
                  <Text style={styles.jobPosted}>{job.posted}</Text>
                </View>
              </View>
              <View style={styles.jobRight}>
                <Text style={styles.jobPrice}>{job.budget}</Text>
                <TouchableOpacity style={styles.respondButton} onPress={() => navigation.navigate('JobDetail', { id: job.id })}>
                  <Text style={styles.respondText}>Respond</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#ffffff' },
  scroll: { flexGrow: 1, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.lg },
  header: { marginBottom: Spacing.xl },
  headerTitle: { fontSize: FontSize.xl, fontWeight: '800', color: '#111' },
  headerSub: { fontSize: FontSize.sm, color: '#6b7280', marginTop: Spacing.xs },
  filterRow: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.lg, flexWrap: 'wrap' },
  filterPill: { backgroundColor: '#f3f4f6', borderRadius: 999, paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs },
  filterPillActive: { backgroundColor: '#2563eb' },
  filterText: { fontSize: FontSize.sm, fontWeight: '600' },
  emptyText: { fontSize: FontSize.md, color: '#6b7280', marginTop: Spacing.md },
  jobCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 4,
  },
  jobInfo: { flex: 1, marginRight: Spacing.md },
  jobTitle: { fontSize: FontSize.md, fontWeight: '700', color: '#111' },
  jobMeta: { fontSize: FontSize.sm, color: '#6b7280', marginTop: Spacing.xs },
  jobTags: { flexDirection: 'row', gap: Spacing.xs, marginTop: Spacing.sm, alignItems: 'center', flexWrap: 'wrap' },
  tag: { backgroundColor: '#e5e7eb', borderRadius: 999, paddingHorizontal: Spacing.sm, paddingVertical: 2 },
  tagText: { fontSize: FontSize.xs, color: '#111', fontWeight: '600' },
  jobPosted: { fontSize: FontSize.xs, color: '#9ca3af' },
  jobRight: { alignItems: 'flex-end', gap: Spacing.sm },
  jobPrice: { fontSize: FontSize.lg, fontWeight: '800', color: '#2563eb' },
  respondButton: { backgroundColor: '#2563eb', borderRadius: 999, paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs },
  respondText: { color: '#ffffff', fontWeight: '700', fontSize: FontSize.sm },
});
