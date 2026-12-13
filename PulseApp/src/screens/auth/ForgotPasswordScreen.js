import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, TextInput, SafeAreaView, ScrollView,
  StyleSheet, KeyboardAvoidingView, Platform, StatusBar, Alert, ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import { Colors, spacing, radius, typography } from '../../theme/colors';

export default function ForgotPasswordScreen() {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSend = () => {
    if (!email) {
      Alert.alert('Please enter your email');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 900);
  };

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.avoider}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <TouchableOpacity style={styles.backRow} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={20} color="#111" />
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>
          <View style={styles.card}>
            <Text style={styles.title}>Forgot password</Text>
            <Text style={styles.subtitle}>Enter your email and we'll send a reset link.</Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                placeholder="you@example.com"
                placeholderTextColor="#9ca3af"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <TouchableOpacity style={[styles.primaryButton, loading && { opacity: 0.7 }]} disabled={loading} onPress={handleSend}>
              {loading ? (
                <ActivityIndicator color="#fff" size="small" />
              ) : (
                <Text style={styles.primaryButtonText}>{sent ? 'Sent' : 'Send reset link'}</Text>
              )}
            </TouchableOpacity>

            {sent && <Text style={styles.sentText}>Check your inbox for a reset link.</Text>}

            <TouchableOpacity style={styles.linkWrap} onPress={() => navigation.navigate('Login')}>
              <Text style={styles.link}>Back to log in</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#ffffff' },
  avoider: { flex: 1 },
  scrollContent: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: spacing.lg, paddingVertical: spacing.lg },
  backRow: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.sm, marginBottom: spacing.md, alignSelf: 'flex-start' },
  backText: { marginLeft: 4, fontSize: 16, fontWeight: '600', color: '#111' },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    marginTop: 120,
    flex: 1,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 30,
    elevation: 8,
  },
  title: { fontSize: 32, fontWeight: '800', color: '#111', marginBottom: spacing.sm, textAlign: 'center' },
  subtitle: { color: '#6b7280', fontSize: 14, marginBottom: spacing.lg, textAlign: 'center' },
  label: { fontSize: 13, color: '#6b7280', marginBottom: spacing.xs, fontWeight: '700' },
  inputGroup: { marginBottom: spacing.md },
  input: {
    backgroundColor: '#f5f5f5',
    color: '#111',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    fontSize: 16,
  },
  primaryButton: {
    backgroundColor: '#2563eb',
    borderRadius: 999,
    paddingVertical: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    marginTop: spacing.lg,
  },
  primaryButtonText: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
  sentText: { color: '#111', fontSize: 13, marginTop: 12, textAlign: 'center' },
  linkWrap: { alignItems: 'center', marginTop: spacing.md },
  link: { color: '#2563eb', fontSize: 14, fontWeight: '600', textDecorationLine: 'underline' },
});
