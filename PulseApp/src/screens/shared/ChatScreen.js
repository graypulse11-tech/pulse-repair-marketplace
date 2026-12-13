import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Colors, Spacing, BorderRadius, FontSize } from '../../theme/colors';

export default function ChatScreen({ route, navigation }) {
  const partner = route.params?.partner || 'Technician';
  const job = route.params?.job || 'Water pump repair';
  const currentUserId = 'current-user';

  const [messages, setMessages] = useState([
    { id: '1', text: 'Hi, I can come by this afternoon to take a look.', senderId: 'tech', time: '10:02 AM' },
    { id: '2', text: 'Sounds good, please let me know your rate.', senderId: currentUserId, time: '10:15 AM' },
    { id: '3', text: 'My quote is $25 for the call-out and inspection.', senderId: 'tech', time: '10:20 AM' },
  ]);
  const [input, setInput] = useState('');

  const handleBack = () => {
    const parent = navigation.getParent();
    const parentRoutes = parent?.getState()?.routeNames || [];
    if (parentRoutes.includes('Messages')) {
      parent.navigate('Messages');
    } else if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const newMessage = {
      id: Date.now().toString(),
      text: input,
      senderId: currentUserId,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages([...messages, newMessage]);
    setInput('');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backText}>&#9664;</Text>
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>{partner}</Text>
          <Text style={styles.headerSub}>{job}</Text>
        </View>
      </View>

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id || Math.random().toString()}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={[styles.messageBubble, item.senderId === currentUserId ? styles.messageMe : styles.messageThem]}>
            <Text style={styles.messageText}>{item.text}</Text>
            <Text style={styles.messageTime}>{item.time}</Text>
          </View>
        )}
      />

      <View style={styles.inputRow}>
        <TextInput
          style={styles.messageInput}
          value={input}
          onChangeText={setInput}
          placeholder="Type a message…"
          placeholderTextColor={Colors.textSecondary}
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  backButton: {
    padding: Spacing.sm,
  },
  backText: {
    color: '#111',
    fontSize: FontSize.lg,
  },
  headerInfo: {
    flex: 1,
  },
  headerTitle: {
    fontSize: FontSize.md,
    fontWeight: '700',
    color: '#111',
  },
  headerSub: {
    fontSize: FontSize.sm,
    color: '#6b7280',
    marginTop: Spacing.xs,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  messageBubble: {
    maxWidth: '80%',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  messageMe: {
    alignSelf: 'flex-end',
    backgroundColor: '#dbeafe',
  },
  messageThem: {
    alignSelf: 'flex-start',
    backgroundColor: '#f3f4f6',
  },
  messageText: {
    color: '#111',
    fontSize: FontSize.md,
  },
  messageTime: {
    fontSize: FontSize.xs,
    color: '#6b7280',
    marginTop: Spacing.xs,
    alignSelf: 'flex-end',
  },
  inputRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    gap: Spacing.md,
  },
  messageInput: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    color: '#111',
    borderRadius: 999,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    fontSize: FontSize.md,
  },
  sendButton: {
    backgroundColor: '#2563eb',
    borderRadius: 999,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: FontSize.md,
  },
});
