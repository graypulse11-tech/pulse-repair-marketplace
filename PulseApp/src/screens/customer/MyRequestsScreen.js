import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Spacing, BorderRadius, FontSize } from '../../theme/colors';
import { Ionicons } from '@expo/vector-icons';

const MOCK_REQUESTS = [
  { id: '1', title: 'Water pump not starting', category: 'Water pump', status: 'quoted', updated: '2h ago', tech: 'John M.' },
  { id: '2', title: 'Fuse box keeps tripping', category: 'Electrical', status: 'accepted', updated: '5h ago', tech: 'Sarah K.' },
  { id: '3', title: 'Leaking outdoor tap', category: 'General', status: 'open', updated: '1d ago', tech: null },
];

export default function MyRequestsScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backRow} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={20} color="#111" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>My requests</Text>
      </View>

      <FlatList
        data={MOCK_REQUESTS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.requestCard} onPress={() => navigation.navigate('RequestDetail', { id: item.id })}>
            <View style={styles.requestInfo}>
              <Text style={styles.requestTitle}>{item.title}</Text>
              <Text style={styles.requestMeta}>{item.category} • {item.updated}</Text>
              {item.tech && (
                <Text style={styles.requestTech}>With {item.tech}</Text>
              )}
            </View>
            <View style={styles.requestBadge}>
              <Text style={styles.requestStatus}>{item.status}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
  header: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.xl, paddingBottom: Spacing.md },
  backRow: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.sm },
  backText: { marginLeft: 4, fontSize: 16, fontWeight: '600', color: '#111' },
  title: { fontSize: FontSize.xl, fontWeight: '800', color: '#111' },
  listContent: { paddingHorizontal: Spacing.lg, gap: Spacing.md, paddingBottom: Spacing.xl },
  requestCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: Spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 4,
  },
  requestInfo: { flex: 1 },
  requestTitle: { fontSize: FontSize.md, fontWeight: '600', color: '#111' },
  requestMeta: { fontSize: FontSize.sm, color: '#6b7280', marginTop: Spacing.xs },
  requestTech: { fontSize: FontSize.sm, color: '#2563eb', marginTop: Spacing.xs },
  requestBadge: { backgroundColor: '#e5e7eb', borderRadius: 999, paddingHorizontal: Spacing.sm, paddingVertical: Spacing.xs },
  requestStatus: { fontSize: FontSize.sm, fontWeight: '600', color: '#2563eb' },
});
