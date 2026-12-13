import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, SafeAreaView, ScrollView, StyleSheet, StatusBar, Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { Colors, spacing, radius, typography } from '../../theme/colors';

export default function CustomerHomeScreen() {
  const navigation = useNavigation();
  const [requests, setRequests] = useState([
    { id: '1', title: 'Water pump not starting', category: 'Water pump', status: 'open', time: '2h ago' },
    { id: '2', title: 'Power socket dead', category: 'Electrical', status: 'quoted', time: '1d ago' },
  ]);

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[typography.h2, { color: Colors.textPrimary }]}>Hi there,</Text>
          <Text style={[typography.body, { color: Colors.textSecondary }]}>
            What needs fixing today?
          </Text>
        </View>

        <TouchableOpacity style={styles.postButton} onPress={() => navigation.navigate('PostProblem')}>
          <View style={styles.postIcon}>+</View>
          <Text style={[typography.button, { color: Colors.textPrimary }]}>Post a problem</Text>
        </TouchableOpacity>

        <View style={styles.section}>
          <Text style={[typography.h3, { color: Colors.textPrimary }]}>My requests</Text>
          {requests.length === 0 ? (
            <Text style={[typography.body, { color: Colors.textSecondary }]}>No requests yet. Post your first problem.</Text>
          ) : (
            requests.map((r) => (
              <TouchableOpacity key={r.id} style={styles.requestCard}>
                <View style={styles.requestInfo}>
                  <Text style={[typography.body, { color: Colors.textPrimary }]}>{r.title}</Text>
                  <Text style={[typography.bodySmall, { color: Colors.textSecondary }]}>{r.category} • {r.time}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: statusColor(r.status) }]}>
                  <Text style={[typography.caption, { color: '#181818' }]}>{r.status}</Text>
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function statusColor(status) {
  switch (status) {
    case 'open': return Colors.warning;
    case 'quoted': return Colors.secondary;
    case 'accepted': return Colors.primary;
    case 'completed': return Colors.success;
    default: return Colors.textSecondary;
  }
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  scroll: { flexGrow: 1, paddingHorizontal: spacing.lg, paddingVertical: spacing.lg },
  header: { marginBottom: spacing.xl },
  postButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    marginBottom: spacing.xl,
  },
  postIcon: {
    fontSize: 24,
    color: Colors.background,
    marginRight: spacing.md,
    fontWeight: '800',
  },
  section: { marginBottom: spacing.lg },
  requestCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  requestInfo: { flex: 1 },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    minWidth: 70,
    alignItems: 'center',
  },
});
