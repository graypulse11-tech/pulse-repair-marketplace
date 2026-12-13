import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  Alert,
  TextInput,
} from 'react-native';
import { Spacing, BorderRadius, FontSize } from '../../theme/colors';

export default function RequestDetailScreen({ route, navigation }) {
  const request = {
    id: route.params?.id || '1',
    title: 'Water pump not starting',
    category: 'Water pump',
    description: 'The pump turned on this morning but won\'t build pressure. Makes a humming sound then stops.',
    urgency: 'Urgent',
    status: 'quoted',
    created: 'Today, 9:14 AM',
    tech: 'John M.',
    techPhone: '+263 77 123 4567',
    quote: '$25',
  };

  const messages = [
    { text: 'Hi, I can come by this afternoon to take a look.', sender: 'tech', time: '10:02 AM' },
    { text: 'Sounds good, please let me know your rate.', sender: 'me', time: '10:15 AM' },
    { text: 'My quote is $25 for the call-out and inspection.', sender: 'tech', time: '10:20 AM' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.headerBlock}>
        <Text style={styles.header}>{request.title}</Text>
        <Text style={styles.meta}>{request.category} • {request.created}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Description</Text>
        <Text style={styles.description}>{request.description}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.label}>Urgency</Text>
          <Text style={styles.value}>{request.urgency}</Text>
        </View>
        <View style={styles.metaRow}>
          <Text style={styles.label}>Status</Text>
          <Text style={[styles.value, { color: '#2563eb' }]}>{request.status}</Text>
        </View>
      </View>

      {request.tech && (
        <View style={styles.card}>
          <Text style={styles.label}>Assigned technician</Text>
          <View style={styles.techRow}>
            <View style={styles.techInfo}>
              <Text style={styles.techName}>{request.tech}</Text>
              <Text style={styles.techPhone}>{request.techPhone}</Text>
            </View>
            <TouchableOpacity style={styles.chatButton} onPress={() => navigation.navigate('Chat', { partner: request.tech, job: request.title })}>
              <Text style={styles.chatButtonText}>Chat</Text>
            </TouchableOpacity>
          </View>
          {request.quote && (
            <View style={styles.quoteRow}>
              <Text style={styles.label}>Quote</Text>
              <Text style={styles.quoteAmount}>{request.quote}</Text>
            </View>
          )}
        </View>
      )}

      <TouchableOpacity style={styles.completeButton} onPress={() => Alert.alert('Job complete', 'Marked as done. Agree the price with John M. in chat and leave a rating.')}>
        <Text style={styles.completeButtonText}>Mark job complete</Text>
      </TouchableOpacity>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Messages</Text>
      </View>

      <FlatList
        data={messages}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={[styles.messageBubble, item.sender === 'me' ? styles.messageMe : styles.messageTech]}>
            <Text style={styles.messageText}>{item.text}</Text>
            <Text style={styles.messageTime}>{item.time}</Text>
          </View>
        )}
      />

      <View style={styles.inputRow}>
        <TextInput
          style={styles.messageInput}
          placeholder="Type a message..."
          placeholderTextColor="#9ca3af"
        />
        <TouchableOpacity style={styles.sendButton} onPress={() => navigation.navigate('Chat', { partner: request.tech, job: request.title })}>
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
  headerBlock: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.xl, paddingBottom: Spacing.md },
  header: { fontSize: FontSize.xl, fontWeight: '800', color: '#111' },
  meta: { fontSize: FontSize.sm, color: '#6b7280', marginTop: Spacing.xs },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: Spacing.md,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 4,
  },
  label: { fontSize: FontSize.sm, color: '#6b7280', marginBottom: Spacing.xs, fontWeight: '700' },
  description: { fontSize: FontSize.md, color: '#111', lineHeight: 22 },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: Spacing.md },
  value: { fontSize: FontSize.md, color: '#111', fontWeight: '600' },
  techRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: Spacing.md },
  techInfo: { flex: 1 },
  techName: { fontSize: FontSize.md, fontWeight: '600', color: '#111' },
  techPhone: { fontSize: FontSize.sm, color: '#6b7280', marginTop: Spacing.xs },
  chatButton: { backgroundColor: '#2563eb', borderRadius: 12, paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs },
  chatButtonText: { color: '#ffffff', fontWeight: '600', fontSize: FontSize.sm },
  quoteRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: Spacing.md, paddingTop: Spacing.md, borderTopWidth: 1, borderTopColor: '#e5e7eb' },
  quoteAmount: { fontSize: FontSize.lg, fontWeight: '800', color: '#2563eb' },
  completeButton: { backgroundColor: '#2563eb', borderRadius: 12, paddingVertical: Spacing.md, alignItems: 'center', marginHorizontal: Spacing.lg, marginBottom: Spacing.lg },
  completeButtonText: { color: '#ffffff', fontWeight: '700', fontSize: FontSize.md },
  sectionHeader: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.sm },
  sectionTitle: { fontSize: FontSize.lg, fontWeight: '700', color: '#111' },
  listContent: { paddingHorizontal: Spacing.lg, gap: Spacing.md, paddingBottom: Spacing.xl },
  messageBubble: { maxWidth: '80%', padding: Spacing.md, borderRadius: 12 },
  messageMe: { alignSelf: 'flex-end', backgroundColor: '#dbeafe' },
  messageTech: { alignSelf: 'flex-start', backgroundColor: '#f3f4f6' },
  messageText: { color: '#111', fontSize: FontSize.md },
  messageTime: { fontSize: FontSize.xs, color: '#6b7280', marginTop: Spacing.xs, alignSelf: 'flex-end' },
  inputRow: { flexDirection: 'row', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, backgroundColor: '#ffffff', borderTopWidth: 1, borderTopColor: '#e5e7eb', gap: Spacing.md },
  messageInput: { flex: 1, backgroundColor: '#f3f4f6', color: '#111', borderRadius: 999, paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm, fontSize: FontSize.md },
  sendButton: { backgroundColor: '#2563eb', borderRadius: 999, paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm, alignItems: 'center', justifyContent: 'center' },
  sendButtonText: { color: '#ffffff', fontWeight: '700', fontSize: FontSize.md },
});
