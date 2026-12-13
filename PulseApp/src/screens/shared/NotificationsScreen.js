import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Colors, Spacing, BorderRadius, FontSize } from '../../theme/colors';
import { Ionicons } from '@expo/vector-icons';

export default function NotificationsScreen({ navigation }) {
  const notifications = [
    { id: '1', title: 'New job nearby', body: 'Water pump not starting — Borrowdale, posted 15 min ago', time: '10:12 AM', unread: true },
    { id: '2', title: 'Quote received', body: 'John M. quoted $25 for your pump repair', time: 'Yesterday', unread: false },
    { id: '3', title: 'Job completed', body: 'Fuse box repair marked complete by Sarah K.', time: '2 days ago', unread: false },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backRow} onPress={() => navigation ? navigation.goBack() : null}>
          <Ionicons name="arrow-back" size={20} color="#111" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Notifications</Text>
      </View>

      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity style={[styles.notifCard, item.unread && styles.notifUnread]}>
            <View style={styles.notifInfo}>
              <Text style={styles.notifTitle}>{item.title}</Text>
              <Text style={styles.notifBody}>{item.body}</Text>
              <Text style={styles.notifTime}>{item.time}</Text>
            </View>
            {item.unread && <View style={styles.dot} />}
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
  },
  backRow: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.sm },
  backText: { marginLeft: 4, fontSize: 16, fontWeight: '600', color: '#111' },
  title: {
    fontSize: FontSize.xl,
    fontWeight: '800',
    color: '#111',
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  notifCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: Spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 4,
  },
  notifUnread: {
    borderColor: Colors.primary,
  },
  notifInfo: {
    flex: 1,
  },
  notifTitle: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: '#111',
  },
  notifBody: {
    fontSize: FontSize.sm,
    color: '#6b7280',
    marginTop: Spacing.xs,
  },
  notifTime: {
    fontSize: FontSize.xs,
    color: '#9ca3af',
    marginTop: Spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
});
