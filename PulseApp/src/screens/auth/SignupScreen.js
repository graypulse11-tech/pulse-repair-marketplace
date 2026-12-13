import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, TextInput, SafeAreaView, ScrollView,
  StyleSheet, KeyboardAvoidingView, Platform, StatusBar, Alert, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SignupScreen({ onCreateAccount, onBack }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const strength = (() => {
    let s = 0;
    if (password.length >= 8) s++;
    if (/[0-9]/.test(password)) s++;
    if (/[a-zA-Z]/.test(password)) s++;
    if (/[^a-zA-Z0-9]/.test(password)) s++;
    return s;
  })();
  const strengthLabel = strength <= 1 ? 'Weak' : strength === 2 ? 'Fair' : strength === 3 ? 'Good' : 'Strong';
  const strengthColor = strength <= 1 ? '#ef4444' : strength === 2 ? '#f59e0b' : strength === 3 ? '#3b82f6' : '#22c55e';

  const handleCreate = () => {
    if (!name || !email || !password || !confirm) {
      Alert.alert('Missing info', 'Please fill in all fields.');
      return;
    }
    if (password !== confirm) {
      Alert.alert('Mismatch', 'Passwords do not match.');
      return;
    }
    if (loading) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onCreateAccount && onCreateAccount({ name, email }, 'customer');
    }, 1200);
  };

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.avoider}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <TouchableOpacity style={styles.backRow} onPress={onBack}>
            <Ionicons name="arrow-back" size={20} color="#111" />
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>

          <View style={styles.card}>
            <Text style={styles.title}>Sign up</Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Full name</Text>
              <TextInput
                style={styles.input}
                placeholder="Your full name"
                placeholderTextColor="#9ca3af"
                value={name}
                onChangeText={setName}
              />
            </View>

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

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.passwordWrap}>
                <TextInput
                  style={styles.input}
                  placeholder="••••••••"
                  placeholderTextColor="#9ca3af"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPass}
                />
                <TouchableOpacity style={styles.eye} onPress={() => setShowPass((v) => !v)}>
                  <Ionicons name={showPass ? 'eye-off-outline' : 'eye-outline'} size={20} color="#6b7280" />
                </TouchableOpacity>
              </View>
              {password.length > 0 && (
                <View style={styles.strength}>
                  <View style={styles.strengthBar}>
                    <View style={[styles.strengthFill, { width: `${(strength / 4) * 100}%`, backgroundColor: strengthColor }]} />
                  </View>
                  <Text style={[styles.strengthLabel, { color: strengthColor }]}>{strengthLabel}</Text>
                </View>
              )}
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Re-type password</Text>
              <View style={styles.passwordWrap}>
                <TextInput
                  style={styles.input}
                  placeholder="••••••••"
                  placeholderTextColor="#9ca3af"
                  value={confirm}
                  onChangeText={setConfirm}
                  secureTextEntry={!showConfirm}
                />
                <TouchableOpacity style={styles.eye} onPress={() => setShowConfirm((v) => !v)}>
                  <Ionicons name={showConfirm ? 'eye-off-outline' : 'eye-outline'} size={20} color="#6b7280" />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity style={[styles.primaryButton, loading && { opacity: 0.7 }]} disabled={loading} onPress={handleCreate}>
              {loading ? (
                <ActivityIndicator color="#fff" size="small" />
              ) : (
                <Text style={styles.primaryButtonText}>Create account</Text>
              )}
            </TouchableOpacity>

            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>or</Text>
              <View style={styles.dividerLine} />
            </View>

            <TouchableOpacity style={styles.googleButton} onPress={() => Alert.alert('Google sign-up')}>
              <Text style={styles.googleG}>G</Text>
              <Text style={styles.googleButtonText}>Sign up with Google</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.signupLinkWrap} onPress={onBack}>
              <Text style={styles.signupLink}>Already have an account? Sign in</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.terms}>
            By continuing you agree to the <Text style={styles.termsLink}>Terms of Service</Text> and{' '}
            <Text style={styles.termsLink}>Privacy Policy</Text>.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#ffffff' },
  avoider: { flex: 1 },
  scrollContent: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 16, paddingVertical: 16 },
  backRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8, marginBottom: 12, alignSelf: 'flex-start' },
  backText: { marginLeft: 4, fontSize: 16, fontWeight: '600', color: '#111' },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 28,
    marginBottom: 16,
    flex: 1,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 30,
    elevation: 8,
  },
  title: { fontSize: 32, fontWeight: '800', color: '#111', marginBottom: 20, textAlign: 'center' },
  label: { fontSize: 13, color: '#6b7280', marginBottom: 4, fontWeight: '700' },
  inputGroup: { marginBottom: 12 },
  input: {
    backgroundColor: '#f5f5f5',
    color: '#111',
    paddingHorizontal: 20,
    paddingVertical: 12,
    paddingRight: 44,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    fontSize: 16,
  },
  passwordWrap: { position: 'relative' },
  eye: { position: 'absolute', right: 16, top: 0, bottom: 0, justifyContent: 'center', marginTop: -4 },
  strength: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6, marginBottom: 12 },
  strengthBar: { flex: 1, height: 6, backgroundColor: '#e5e7eb', borderRadius: 999, overflow: 'hidden' },
  strengthFill: { height: '100%', borderRadius: 999 },
  strengthLabel: { fontSize: 12, fontWeight: '700' },
  primaryButton: {
    backgroundColor: '#2563eb',
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    marginTop: 16,
  },
  primaryButtonText: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 12 },
  dividerLine: { flex: 1, height: 1, backgroundColor: '#e5e7eb' },
  dividerText: { marginHorizontal: 8, fontSize: 13, color: '#9ca3af', fontWeight: '600' },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 999,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    gap: 10,
  },
  googleG: { fontSize: 18, fontWeight: '700', color: '#4285F4' },
  googleButtonText: { fontSize: 16, fontWeight: '700', color: '#111' },
  signupLinkWrap: { alignItems: 'center', marginTop: 12 },
  signupLink: { color: '#2563eb', fontSize: 14, fontWeight: '600', textDecorationLine: 'underline' },
  terms: {
    position: 'absolute',
    bottom: 8,
    left: 16,
    right: 16,
    fontSize: 12,
    color: '#111',
    textAlign: 'center',
    lineHeight: 18,
  },
  termsLink: { color: '#111', textDecorationLine: 'underline', fontWeight: '600' },
});
