import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, SafeAreaView, ScrollView, StyleSheet, StatusBar, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Image, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { Colors, spacing, radius, typography } from '../../theme/colors';

const WELCOME_SLIDES = [
  'https://www.codebuff.com/api/v1/generate-image/edddd346-f126-4c74-a7ad-3db5b8e3cb11.jpg',
  'https://www.codebuff.com/api/v1/generate-image/a78b175b-306c-4374-b92d-296bc0f28a9b.jpg',
  'https://www.codebuff.com/api/v1/generate-image/ad8b3740-9b86-450f-a0c9-8faa208812b5.jpg',
];

export default function RolePickScreen({ onPickRole }) {
  const navigation = useNavigation();
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);
  const [slide, setSlide] = useState(0);
  const fadeAnim = React.useRef(new Animated.Value(1)).current;
  React.useEffect(() => {
    const id = setInterval(() => {
      Animated.timing(fadeAnim, { toValue: 0, duration: 400, useNativeDriver: true }).start(() => {
        setSlide((s) => (s + 1) % WELCOME_SLIDES.length);
        Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
      });
    }, 3500);
    return () => clearInterval(id);
  }, []);

  const handleNext = () => {
    if (!selected || loading) return;
    setLoading(true);
    setTimeout(() => {
      if (onPickRole) onPickRole(selected);
      else navigation.navigate('Main', { initialRole: selected });
    }, 1200);
  };

  const hasSelection = selected !== null;

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.blueFade} />
        <View style={styles.banner}>
          <Animated.Image source={{ uri: WELCOME_SLIDES[slide] }} style={[styles.bannerImage, { opacity: fadeAnim }]} />
          <View style={styles.bannerFade} />
        </View>
        <View style={styles.hero}>
          <View style={styles.titleWrap}>
            <Text style={styles.welcomeTo}>Welcome to</Text>
            <Text style={styles.pulse}>Pulse</Text>
          </View>
          <Text style={styles.sub}>Choose how you want to use the app.</Text>

          <Text style={styles.selectRole}>Select your role</Text>

          <View style={styles.choice}>
            <TouchableOpacity
              style={[
                styles.roleCard,
                selected === 'customer' && styles.roleCardSelected,
                hasSelection && selected !== 'customer' && styles.roleCardDimmed,
              ]}
              onPress={() => !loading && setSelected('customer')}
              activeOpacity={0.85}
              disabled={loading}
            >
              <View style={styles.cardRow}>
                <View style={styles.iconWrap}>
                  <Ionicons name="person-outline" size={40} color="#2563eb" />
                </View>
                <View style={styles.roleText}>
                  <Text style={styles.roleTitle}>I need a repair</Text>
                  <Text style={styles.roleSub}>Post a problem and get help from a technician.</Text>
                </View>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.roleCard,
                selected === 'technician' && styles.roleCardSelected,
                hasSelection && selected !== 'technician' && styles.roleCardDimmed,
              ]}
              onPress={() => !loading && setSelected('technician')}
              activeOpacity={0.85}
              disabled={loading}
            >
              <View style={styles.cardRow}>
                <View style={styles.iconWrap}>
                  <Ionicons name="construct-outline" size={40} color="#2563eb" />
                </View>
                <View style={styles.roleText}>
                  <Text style={styles.roleTitle}>I'm a technician</Text>
                  <Text style={styles.roleSub}>See open jobs nearby and respond.</Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.nextBtn, (!selected || loading) && styles.nextBtnDimmed]}
            activeOpacity={0.85}
            onPress={handleNext}
            disabled={!selected || loading}
          >
            {loading ? (
              <ActivityIndicator color="#ffffff" size="small" />
            ) : (
              <Text style={styles.nextBtnText}>Next</Text>
            )}
          </TouchableOpacity>

        </View>

        <Text style={styles.terms}>
          By continuing you agree to the{' '}
          <Text style={styles.link}>Terms of Service</Text> and{' '}
          <Text style={styles.link}>Privacy Policy</Text>.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#ffffff' },
  scroll: { flexGrow: 1, paddingHorizontal: spacing.lg, paddingTop: 230, paddingBottom: spacing.lg, position: 'relative' },
  hero: { width: '100%', alignItems: 'center', position: 'relative' },
  blueFade: {
    position: 'absolute', top: -60, left: -40, width: 260, height: 260, borderRadius: 130,
    backgroundColor: 'rgba(37,99,235,0.12)',
  },
  banner: { position: 'absolute', top: 0, left: 0, right: 0, height: 280, overflow: 'hidden' },
  bannerImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  bannerFade: { position: 'absolute', bottom: 0, left: 0, right: 0, height: '45%', backgroundColor: 'rgba(255,255,255,0.85)' },
  titleWrap: { alignItems: 'flex-start', marginBottom: 24, marginTop: 0, width: '100%', marginLeft: 8 },
  welcomeTo: { fontSize: 42, fontWeight: '800', color: '#111', letterSpacing: -0.5, lineHeight: 46, textAlign: 'left' },
  pulse: { fontSize: 42, fontWeight: '800', color: '#2563eb', letterSpacing: -0.5, lineHeight: 46, textAlign: 'left' },
  sub: { fontSize: 15, color: '#555', fontWeight: '600', marginTop: spacing.sm, textAlign: 'center' },
  selectRole: { fontSize: 16, fontWeight: '700', color: '#111', marginTop: 40, marginBottom: spacing.md, textAlign: 'center' },
  choice: { width: '100%', gap: spacing.md, marginBottom: 48, marginTop: spacing.sm },
  roleCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#ffffff', borderRadius: radius.lg,
    padding: spacing.xl, marginBottom: spacing.md,
    shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.08, shadowRadius: 20, elevation: 4,
    borderWidth: 1, borderColor: '#e5e7eb',
  },
  roleCardSelected: { backgroundColor: '#dbeafe', borderColor: '#2563eb', borderWidth: 2 },
  roleCardDimmed: { opacity: 0.45 },
  cardRow: { flexDirection: 'row', alignItems: 'center', width: '100%' },
  iconWrap: { marginRight: spacing.md },
  roleText: { flex: 1 },
  roleTitle: { fontSize: 18, fontWeight: '700', color: '#111', marginBottom: 4 },
  roleSub: { fontSize: 13, color: '#555', fontWeight: '600' },
  nextBtn: {
    width: '80%', backgroundColor: '#2563eb', borderRadius: 24,     paddingVertical: 14,
    alignItems: 'center', justifyContent: 'center', marginTop: spacing.md,
    alignSelf: 'center',
  },
  nextBtnDimmed: { opacity: 0.5 },
  nextBtnText: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
  terms: { position: 'absolute', bottom: 24, left: spacing.lg, right: spacing.lg, fontSize: 12, color: '#111', textAlign: 'center', lineHeight: 18 },
  link: { color: '#111', textDecorationLine: 'underline', fontWeight: '600' },
});