import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, TextInput, SafeAreaView, ScrollView,
  StyleSheet, KeyboardAvoidingView, Platform, StatusBar, Alert, ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';

import { Colors, spacing, radius, typography } from '../../theme/colors';

export default function LoginScreen() {
  const navigation = useNavigation();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [forgotActive, setForgotActive] = useState(false);
  const [guestActive, setGuestActive] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Please enter your email and password');
      return;
    }
    setLoading(true);
    try {
      await login(email, password);
    } catch (e) {
      Alert.alert('Login failed', e?.message || 'Please try again.');
    } finally {
      setLoading(false);
    }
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
            <Text style={styles.loginTitle}>Log in</Text>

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
            </View>

            <TouchableOpacity style={styles.forgotWrap} onPress={() => navigation.navigate('ForgotPassword')}>
              <Text style={styles.forgotLink}>Forgot password?</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.primaryButton, loading && { opacity: 0.7 }]} disabled={loading} onPress={handleLogin}>
              {loading ? (
                <ActivityIndicator color="#fff" size="small" />
              ) : (
                <Text style={styles.primaryButtonText}>Log in</Text>
              )}
            </TouchableOpacity>

            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>or</Text>
              <View style={styles.dividerLine} />
            </View>

            <TouchableOpacity style={styles.googleButton} onPress={() => Alert.alert('Google sign-in')}>
              <Text style={styles.googleG}>G</Text>
              <Text style={styles.googleButtonText}>Sign in with Google</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.signupLinkWrap} onPress={() => navigation.navigate('Signup')}>
              <Text style={styles.signupLink}>Don't have an account? Sign up</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.guestLinkWrap} onPress={() => setGuestActive(true)}>
            <Text style={[styles.guestLink, guestActive && styles.linkActive]}>Continue as guest</Text>
          </TouchableOpacity>

          <View style={styles.footer}>
            <TouchableOpacity style={styles.link} onPress={() => navigation.navigate('RolePick')}>
              <Text style={styles.linkText}>Don't have an account? Sign up</Text>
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
  loginTitle: { fontSize: 32, fontWeight: '800', color: '#111', marginBottom: spacing.lg, textAlign: 'center' },
  label: { fontSize: 13, color: '#6b7280', marginBottom: spacing.xs, fontWeight: '700' },
  inputGroup: { marginBottom: spacing.md },
  input: {
    backgroundColor: '#f5f5f5',
    color: '#111',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    paddingRight: 44,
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
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: spacing.md },
  dividerLine: { flex: 1, height: 1, backgroundColor: '#e5e7eb' },
  dividerText: { marginHorizontal: spacing.sm, fontSize: 13, color: '#9ca3af', fontWeight: '600' },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 999,
    paddingVertical: spacing.md,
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
  primaryButtonText: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
  secondaryButton: {
    borderRadius: 12,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginTop: spacing.sm,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  secondaryButtonText: { color: '#111', fontSize: 16, fontWeight: '700' },
  footer: { alignItems: 'center', marginTop: spacing.md },
  guestLinkWrap: { alignItems: 'center', marginTop: spacing.lg, marginBottom: spacing.md },
  passwordWrap: { position: 'relative' },
  eye: { position: 'absolute', right: 16, top: 0, bottom: 0, justifyContent: 'center', marginTop: -4 },
  forgotWrap: { alignSelf: 'flex-end', marginTop: 0, marginBottom: 2 },
  signupLinkWrap: { alignItems: 'center', marginTop: spacing.md },
  signupLink: { color: '#2563eb', fontSize: 14, fontWeight: '600', textDecorationLine: 'underline' },
  forgotLink: { color: '#111', fontSize: 13, fontWeight: '700', textDecorationLine: 'underline' },
  guestLink: { color: '#111', fontSize: 16, fontWeight: '600', textDecorationLine: 'underline' },
  forgotWrap: { alignSelf: 'flex-end', marginBottom: spacing.sm },
  forgotLink: { color: '#111', fontSize: 13, textDecorationLine: 'underline' },
  linkActive: { color: '#2563eb' },
  linkText: { color: '#2563eb', fontSize: 14, fontWeight: '600' },
  terms: {
    position: 'absolute',
    bottom: 4,
    left: spacing.lg,
    right: spacing.lg,
    fontSize: 12,
    color: '#111',
    textAlign: 'center',
    lineHeight: 18,
  },
  termsLink: { color: '#111', textDecorationLine: 'underline', fontWeight: '600' },
});
