import React, { useState } from 'react';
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

export default function JobDetailScreen({ route, navigation }) {
  const [quote, setQuote] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendQuote = async () => {
    if (!quote.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('TechnicianTabs', { screen: 'My Jobs' });
    }, 800);
  };

  const job = {
    id: route.params?.id || '1',
    title: 'Water pump not starting',
    category: 'Water pump',
    description: 'The pump turned on this morning but won\'t build pressure. Makes a humming sound then stops.',
    location: 'Borrowdale, Harare',
    urgency: 'Urgent',
    budget: '$30',
    posted: '15 min ago',
    customerName: 'Tariro M.',
    customerPhone: '+263 77 987 6543',
  };

  const messages = [
    { text: 'Hi, I can come by this afternoon to take a look.', sender: 'me', time: '10:02 AM' },
    { text: 'Sounds good, please let me know your rate.', sender: 'them', time: '10:15 AM' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.headerBlock}>
        <Text style={styles.header}>{job.title}</Text>
        <Text style={styles.meta}>{job.category} • {job.location}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Description</Text>
        <Text style={styles.description}>{job.description}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.label}>Urgency</Text>
          <Text style={styles.value}>{job.urgency}</Text>
        </View>
        <View style={styles.metaRow}>
          <Text style={styles.label}>Customer budget</Text>
          <Text style={styles.value}>{job.budget}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Customer</Text>
        <View style={styles.customerRow}>
          <View style={styles.customerInfo}>
            <Text style={styles.customerName}>{job.customerName}</Text>
            <Text style={styles.customerPhone}>{job.customerPhone}</Text>
          </View>
          <TouchableOpacity style={styles.chatButton} onPress={() => navigation.navigate('Chat', { partner: job.customerName, job: job.title })}>
            <Text style={styles.chatButtonText}>Chat</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Your response</Text>
      </View>

      <View style={styles.quoteRow}>
        <TextInput
          style={styles.quoteInput}
          value={quote}
          onChangeText={setQuote}
          placeholder="Your quote"
          placeholderTextColor="#9ca3af"
        />
        <TouchableOpacity style={styles.sendQuoteButton} onPress={handleSendQuote}>
          <Text style={styles.sendQuoteText}>{loading ? 'Sending…' : 'Send quote'}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.completeButton} onPress={() => Alert.alert('Complete', 'Mark this job as complete?')}>
        <Text style={styles.completeButtonText}>Mark complete</Text>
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
  headerBlock: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.xl, paddingBottom: Spacing.md },
  header: { fontSize: FontSize.xl, fontWeight: '800', color: '#111' },
  meta: { fontSize: FontSize.sm, color: '#6b7280', marginTop: Spacing.xs },
  card: {
    backgroundColor: '#ffffff', borderRadius: 16, padding: Spacing.md, marginHorizontal: Spacing.lg, marginBottom: Spacing.lg,
    shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.08, shadowRadius: 20, elevation: 4,
  },
  label: { fontSize: FontSize.sm, color: '#6b7280', marginBottom: Spacing.xs, fontWeight: '700' },
  description: { fontSize: FontSize.md, color: '#111', lineHeight: 22 },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: Spacing.md },
  value: { fontSize: FontSize.md, color: '#111', fontWeight: '600' },
  customerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: Spacing.md },
  customerInfo: { flex: 1 },
  customerName: { fontSize: FontSize.md, fontWeight: '600', color: '#111' },
  customerPhone: { fontSize: FontSize.sm, color: '#6b7280', marginTop: Spacing.xs },
  chatButton: { backgroundColor: '#2563eb', borderRadius: 12, paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs },
  chatButtonText: { color: '#ffffff', fontWeight: '600', fontSize: FontSize.sm },
  sectionHeader: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.sm, marginTop: Spacing.sm },
  sectionTitle: { fontSize: FontSize.lg, fontWeight: '700', color: '#111' },
  quoteRow: { flexDirection: 'row', paddingHorizontal: Spacing.lg, gap: Spacing.md, marginBottom: Spacing.lg },
  quoteInput: { flex: 1, backgroundColor: '#f3f4f6', color: '#111', borderRadius: 12, paddingVertical: Spacing.md, paddingHorizontal: Spacing.md, fontSize: FontSize.md },
  sendQuoteButton: { backgroundColor: '#2563eb', borderRadius: 12, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md, alignItems: 'center', justifyContent: 'center' },
  sendQuoteText: { color: '#ffffff', fontWeight: '700', fontSize: FontSize.md },
  completeButton: { backgroundColor: '#22c55e', borderRadius: 12, paddingVertical: Spacing.md, alignItems: 'center', marginHorizontal: Spacing.lg, marginBottom: Spacing.lg },
  completeButtonText: { color: '#ffffff', fontWeight: '700', fontSize: FontSize.md },
  listContent: { paddingHorizontal: Spacing.lg, gap: Spacing.md, paddingBottom: Spacing.xl },
  messageBubble: { maxWidth: '80%', padding: Spacing.md, borderRadius: 12 },
  messageMe: { alignSelf: 'flex-end', backgroundColor: '#dbeafe' },
  messageTech: { alignSelf: 'flex-start', backgroundColor: '#f3f4f6' },
  messageText: { color: '#111', fontSize: FontSize.md },
  messageTime: { fontSize: FontSize.xs, color: '#6b7280', marginTop: Spacing.xs, alignSelf: 'flex-end' },
});
