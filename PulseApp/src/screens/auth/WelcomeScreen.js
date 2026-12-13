import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ActivityIndicator, Image, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, FontSize } from '../../theme/colors';

const WELCOME_SLIDES = [
  'https://www.codebuff.com/api/v1/generate-image/edddd346-f126-4c74-a7ad-3db5b8e3cb11.jpg',
  'https://www.codebuff.com/api/v1/generate-image/a78b175b-306c-4374-b92d-296bc0f28a9b.jpg',
  'https://www.codebuff.com/api/v1/generate-image/ad8b3740-9b86-450f-a0c9-8faa208812b5.jpg',
];

export default function WelcomeScreen({ onChooseRole }) {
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
      onChooseRole && onChooseRole(selected);
    }, 1200);
  };

  const customerSelected = selected === 'customer';
  const techSelected = selected === 'technician';
  const hasSelection = selected !== null;

  return (
    <View style={styles.container}>
      <View style={styles.blueFade} />
      <View style={styles.banner}>
        <Animated.Image source={{ uri: WELCOME_SLIDES[slide] }} style={[styles.bannerImage, { opacity: fadeAnim }]} />
        <View style={styles.bannerFade} />
      </View>
      <View style={styles.hero}>
        <Text style={styles.selectRole}>Select your role</Text>

        <View style={styles.choice}>
          <TouchableOpacity
            style={[
              styles.choiceCard,
              customerSelected && styles.choiceCardSelected,
              hasSelection && !customerSelected && styles.choiceCardDimmed,
            ]}
            activeOpacity={0.85}
            onPress={() => !loading && setSelected('customer')}
            disabled={loading}
          >
            <View style={styles.cardRow}>
              <View style={styles.iconWrap}>
                <Ionicons name="person-outline" size={40} color="#2563eb" />
              </View>
              <View style={styles.cardText}>
                <Text style={styles.choiceTitle}>Customer</Text>
                <Text style={styles.choiceSub}>Post faults, get quotes from nearby techs.</Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.choiceCard,
              techSelected && styles.choiceCardSelected,
              hasSelection && !techSelected && styles.choiceCardDimmed,
            ]}
            activeOpacity={0.85}
            onPress={() => !loading && setSelected('technician')}
            disabled={loading}
          >
            <View style={styles.cardRow}>
              <View style={styles.iconWrap}>
                <Ionicons name="construct-outline" size={40} color="#2563eb" />
              </View>
              <View style={styles.cardText}>
                <Text style={styles.choiceTitle}>I fix repairs</Text>
                <Text style={styles.choiceSub}>Technician. Find jobs, set your price.</Text>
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: Spacing.lg,
    paddingTop: 230,
    position: 'relative',
  },
  hero: {
    width: '100%',
    alignItems: 'center',
    position: 'relative',
  },
  blueFade: {
    position: 'absolute',
    top: -60,
    left: -40,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: 'rgba(37,99,235,0.12)',
  },
  banner: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 280,
    overflow: 'hidden',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  bannerFade: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '45%',
    backgroundColor: 'rgba(255,255,255,0.85)',
  },
  titleWrap: {
    alignItems: 'flex-start',
    marginBottom: 24,
    marginTop: 0,
    width: '100%',
    marginLeft: 8,
  },
  welcomeTo: {
    fontSize: 44,
    fontWeight: '800',
    color: '#111',
    letterSpacing: -0.5,
    lineHeight: 48,
    textAlign: 'left',
    textShadowColor: 'rgba(0,0,0,0.45)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  pulse: {
    fontSize: 44,
    fontWeight: '800',
    color: '#2563eb',
    letterSpacing: -0.5,
    lineHeight: 48,
    textAlign: 'left',
    textShadowColor: 'rgba(0,0,0,0.45)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  selectRole: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
    marginTop: 40,
    marginBottom: 16,
    textAlign: 'center',
  },
  choice: {
    width: '100%',
    gap: 12,
    marginBottom: 48,
    marginTop: 12,
  },
  choiceCard: {
    backgroundColor: '#ffffff',
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  choiceCardSelected: {
    backgroundColor: '#dbeafe',
    borderColor: '#2563eb',
    borderWidth: 2,
  },
  choiceCardDimmed: {
    opacity: 0.45,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrap: {
    marginRight: Spacing.md,
  },
  cardText: {
    flex: 1,
  },
  choiceTitle: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: '#111',
    marginBottom: Spacing.xs,
  },
  choiceSub: {
    fontSize: FontSize.sm,
    color: '#555',
    fontWeight: '600',
  },
  nextBtn: {
    width: '80%',
    backgroundColor: '#2563eb',
    borderRadius: 24,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    alignSelf: 'center',
  },
  nextBtnDimmed: {
    opacity: 0.5,
  },
  nextBtnText: {
    color: '#ffffff',
    fontSize: FontSize.lg,
    fontWeight: '700',
  },
  terms: {
    position: 'absolute',
    bottom: 24,
    left: Spacing.lg,
    right: Spacing.lg,
    fontSize: FontSize.xs,
    color: '#111',
    textAlign: 'center',
    lineHeight: 18,
  },
  link: {
    color: '#111',
    textDecorationLine: 'underline',
    fontWeight: '600',
  },
});