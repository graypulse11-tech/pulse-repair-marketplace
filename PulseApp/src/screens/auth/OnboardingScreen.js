import React, { useEffect, useRef, useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Animated, Easing,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Spacing, BorderRadius, FontSize } from '../../theme/colors';

const SLIDES = [
  { title: 'Post a problem', body: 'Customers describe what is broken. Add photos, location, and a budget. A nearby technician responds fast.' },
  { title: 'Technicians respond', body: 'Repair pros see open jobs nearby, send a quote, and chat with the customer before accepting.' },
  { title: 'Get it fixed', body: 'Track the job from quote to completion. Agree the price with your technician in chat, then rate them when done.' },
];

const DemoCheck = () => (
  <View style={styles.demoCheck}>
    <Ionicons name="checkmark" size={13} color="#ffffff" />
  </View>
);

function OnboardingDemo({ index }) {
  const v = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    v.setValue(0);
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(400),
        Animated.timing(v, {
          toValue: 1,
          duration: index === 2 ? 6800 : 4200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: false,
        }),
        Animated.delay(1200),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [index]);

  const fade = (a, b) => v.interpolate({ inputRange: [a, b], outputRange: [0, 1], extrapolate: 'clamp' });
  const rise = (a, b) => v.interpolate({ inputRange: [a, b], outputRange: [8, 0], extrapolate: 'clamp' });
  const pop = (a, b) => v.interpolate({ inputRange: [a, b], outputRange: [0.5, 1], extrapolate: 'clamp' });
  const shiftIn = (a, b) => v.interpolate({ inputRange: [a, b], outputRange: [-4, 0], extrapolate: 'clamp' });

  return (
    <View style={styles.demoPhone}>
      <View style={styles.demoScreen}>
        <View style={styles.demoStatus}>
          <Text style={styles.demoTime}>9:41</Text>
        </View>

        {index === 0 && (
          <View style={styles.demoBody}>
            <Text style={styles.demoHeading}>Post a problem</Text>
            <Animated.View style={{ opacity: v.interpolate({ inputRange: [0, 0.6, 0.66], outputRange: [1, 1, 0], extrapolate: 'clamp' }) }}>
              <View style={styles.demoPhoto}>
                <View style={styles.demoPhotoEmpty}>
                  <Ionicons name="add" size={22} color="#93a4fd" />
                </View>
                <Animated.View style={[styles.demoPhotoFilled, { opacity: fade(0.08, 0.2) }]} />
              </View>
            </Animated.View>
            <Animated.View style={{ opacity: v.interpolate({ inputRange: [0, 0.22, 0.4, 0.6, 0.66], outputRange: [0, 0, 1, 1, 0], extrapolate: 'clamp' }), transform: [{ translateY: rise(0.22, 0.4) }] }}>
              <View style={styles.demoField}>
                <Text style={styles.demoFieldText}>Leaking kitchen tap</Text>
              </View>
            </Animated.View>
            <Animated.View style={{ opacity: v.interpolate({ inputRange: [0, 0.44, 0.54, 0.66, 0.72], outputRange: [0, 0, 1, 1, 0], extrapolate: 'clamp' }), transform: [{ translateY: rise(0.44, 0.54) }] }}>
              <View style={styles.demoChip}>
                <Text style={styles.demoChipText}>Plumbing</Text>
              </View>
            </Animated.View>
            <Animated.View style={{ opacity: fade(0.5, 0.58), transform: [{ translateY: rise(0.5, 0.58) }] }}>
              <View style={styles.demoField}>
                <Text style={styles.demoFieldText}>Budget · $60</Text>
              </View>
            </Animated.View>
            <Animated.View style={{ opacity: fade(0.54, 0.62), transform: [{ translateY: rise(0.54, 0.62) }] }}>
              <View style={styles.demoBtn}>
                <Text style={styles.demoBtnText}>Post</Text>
              </View>
            </Animated.View>
            <View style={styles.demoCheckCenter}>
              <Animated.View style={{ opacity: fade(0.64, 0.72), transform: [{ scale: pop(0.64, 0.72) }] }}>
                <View style={styles.demoCheckLg}>
                  <Ionicons name="checkmark" size={20} color="#ffffff" />
                </View>
              </Animated.View>
            </View>
            <Animated.View style={{ marginTop: 'auto', opacity: fade(0.74, 0.82), transform: [{ translateY: rise(0.74, 0.82) }] }}>
              <View style={styles.demoBtn}>
                <Text style={styles.demoBtnText}>Next</Text>
              </View>
            </Animated.View>
          </View>
        )}

        {index === 1 && (
          <View style={styles.demoBody}>
            <Text style={styles.demoHeading}>Technicians respond</Text>
            <Animated.View style={[styles.demoPerson, { opacity: fade(0.06, 0.16), transform: [{ translateY: rise(0.06, 0.16) }] }]}>
              <View style={styles.demoAvatar}>
                <Text style={styles.demoAvatarText}>JM</Text>
              </View>
              <View>
                <Text style={styles.demoName}>James M.</Text>
                <Text style={styles.demoSub}>Plumber · 4.9 rating</Text>
              </View>
            </Animated.View>
            <Animated.View style={{ opacity: fade(0.24, 0.36), transform: [{ translateY: rise(0.24, 0.36) }] }}>
              <View style={styles.demoBubble}>
                <Text style={styles.demoBubbleText}>I can fix that today at 3pm.</Text>
              </View>
            </Animated.View>
            <Animated.View style={{ opacity: fade(0.44, 0.56), transform: [{ translateY: rise(0.44, 0.56) }] }}>
              <View style={styles.demoQuote}>
                <Text style={styles.demoQuoteText}>Quote · $45</Text>
              </View>
            </Animated.View>
            <View style={styles.demoFinal}>
              <Animated.View style={{ opacity: fade(0.58, 0.68), transform: [{ scale: pop(0.58, 0.68) }] }}>
                <DemoCheck />
              </Animated.View>
              <Animated.View style={{ flex: 1, opacity: fade(0.7, 0.8), transform: [{ translateY: rise(0.7, 0.8) }] }}>
                <View style={styles.demoBtn}>
                  <Text style={styles.demoBtnText}>Accept quote</Text>
                </View>
              </Animated.View>
            </View>
          </View>
        )}

        {index === 2 && (
          <View style={styles.demoBody}>
            <Text style={styles.demoHeading}>Get it fixed</Text>
            <View style={styles.demoSceneWrap}>
              <Animated.View
                style={[styles.demoScene, {
                  opacity: v.interpolate({ inputRange: [0.02, 0.06, 0.32, 0.39], outputRange: [0, 1, 1, 0], extrapolate: 'clamp' }),
                }]}
              >
                <View style={styles.demoJobCard}>
                  <View style={styles.demoPerson}>
                    <View style={styles.demoAvatar}>
                      <Text style={styles.demoAvatarText}>SK</Text>
                    </View>
                    <View>
                      <Text style={styles.demoName}>Sarah K. · Customer</Text>
                      <Text style={styles.demoSub}>Leaking kitchen tap · 2 km away</Text>
                    </View>
                  </View>
                  <View style={styles.demoChip}>
                    <Text style={styles.demoChipText}>Budget · $60</Text>
                  </View>
                  <Animated.View
                    style={[styles.demoBtn, {
                      marginTop: 6,
                      opacity: v.interpolate({ inputRange: [0.04, 0.1, 0.2, 0.26], outputRange: [0, 1, 1, 0], extrapolate: 'clamp' }),
                    }]}
                  >
                    <Text style={styles.demoBtnText}>Respond</Text>
                  </Animated.View>
                  <Animated.View style={[styles.demoSent, { opacity: fade(0.24, 0.31) }]}>
                    <DemoCheck />
                    <Text style={styles.demoSentText}>Quote sent · $45</Text>
                  </Animated.View>
                </View>
              </Animated.View>

              <Animated.View
                style={[styles.demoScene, {
                  opacity: v.interpolate({ inputRange: [0.38, 0.45, 0.96, 1], outputRange: [0, 1, 1, 0], extrapolate: 'clamp' }),
                }]}
              >
                <View style={styles.demoTimeline}>
                  {['Quoted', 'Accepted', 'In progress', 'Completed'].map((label, i) => {
                    const a = 0.46 + i * 0.08;
                    return (
                      <Animated.View
                        key={label}
                        style={[styles.demoStep, { opacity: fade(a, a + 0.08), transform: [{ translateX: shiftIn(a, a + 0.08) }] }]}
                      >
                        <View style={styles.demoDot}>
                          <Ionicons name="checkmark" size={9} color="#ffffff" />
                        </View>
                        <Text style={styles.demoStepText}>{label}</Text>
                      </Animated.View>
                    );
                  })}
                </View>
                <View style={styles.demoTrack}>
                  <Animated.View
                    style={[styles.demoFillBar, {
                      width: v.interpolate({ inputRange: [0.56, 0.88], outputRange: ['0%', '100%'], extrapolate: 'clamp' }),
                    }]}
                  />
                </View>
                <Animated.View style={{ opacity: fade(0.86, 0.93), transform: [{ translateY: rise(0.86, 0.93) }] }}>
                  <View style={styles.demoPill}>
                    <Text style={styles.demoPillText}>Job completed</Text>
                  </View>
                </Animated.View>
              </Animated.View>
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

export default function OnboardingScreen({ onDone }) {
  const [index, setIndex] = useState(0);
  const [typed1, setTyped1] = useState('');
  const [typed2, setTyped2] = useState('');
  const [activeLine, setActiveLine] = useState(1);
  const [cursorOn, setCursorOn] = useState(true);
  const isLast = index === SLIDES.length - 1;

  useEffect(() => {
    if (index !== 0) { setTyped1(''); setTyped2(''); return; }
    setTyped1(''); setTyped2(''); setActiveLine(1);
    const line1 = 'Welcome to';
    const line2 = 'Pulse';
    let i = 0, j = 0, phase = 0;
    const id = setInterval(() => {
      if (phase === 0) {
        if (i < line1.length) { i++; setTyped1(line1.slice(0, i)); }
        else { phase = 1; setActiveLine(2); }
      } else {
        if (j < line2.length) { j++; setTyped2(line2.slice(0, j)); }
        else { clearInterval(id); }
      }
    }, 90);
    return () => clearInterval(id);
  }, [index]);

  useEffect(() => {
    const id = setInterval(() => setCursorOn((v) => !v), 500);
    return () => clearInterval(id);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.screen}>
        <View style={styles.slide}>
          {index === 0 && (
            <View style={{ width: '100%', marginBottom: 16, alignItems: 'flex-start' }}>
              <Text style={{ fontSize: 28, fontWeight: '800', color: '#111', lineHeight: 32, letterSpacing: -0.5 }}>
                {typed1}{activeLine === 1 ? <Text style={{ opacity: cursorOn ? 1 : 0 }}>|</Text> : null}
              </Text>
              <Text style={{ fontSize: 28, fontWeight: '800', color: '#2563eb', lineHeight: 32, letterSpacing: -0.5 }}>
                {typed2}{activeLine === 2 ? <Text style={{ opacity: cursorOn ? 1 : 0 }}>|</Text> : null}
              </Text>
            </View>
          )}
          <OnboardingDemo index={index} />
          <Text style={styles.title}>{SLIDES[index].title}</Text>
          <Text style={styles.body}>{SLIDES[index].body}</Text>
        </View>

        <View style={styles.dots}>
          {SLIDES.map((_, i) => (
            <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
          ))}
        </View>

        <View style={styles.actions}>
          {!isLast && (
            <TouchableOpacity onPress={onDone}>
              <Text style={styles.skip}>Skip</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={styles.nextButton}
            onPress={() => {
              if (isLast) onDone();
              else setIndex(index + 1);
            }}
          >
            <Text style={styles.nextText}>{isLast ? 'Get started' : 'Next'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff', paddingHorizontal: Spacing.lg, paddingTop: Spacing.xxl, paddingBottom: Spacing.xl },
  screen: { flex: 1, justifyContent: 'space-between' },
  slide: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: FontSize.xl, fontWeight: '800', color: '#111', textAlign: 'center', marginBottom: Spacing.md },
  body: { fontSize: FontSize.md, color: '#6b7280', textAlign: 'center', lineHeight: 22, paddingHorizontal: Spacing.md },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: Spacing.sm, marginBottom: Spacing.lg },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#e5e7eb' },
  dotActive: { backgroundColor: '#2563eb', width: 24 },
  actions: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  skip: { color: '#6b7280', fontSize: FontSize.md, fontWeight: '600' },
  nextButton: { backgroundColor: '#2563eb', borderRadius: BorderRadius.md, paddingVertical: Spacing.md, paddingHorizontal: Spacing.xl, alignItems: 'center', justifyContent: 'center' },
  nextText: { color: '#ffffff', fontWeight: '700', fontSize: FontSize.md, textAlign: 'center' },

  demoPhone: { width: 232, padding: 8, borderRadius: 32, backgroundColor: '#ffffff', shadowColor: '#000', shadowOpacity: 0.14, shadowRadius: 18, shadowOffset: { width: 0, height: 10 }, elevation: 8, marginBottom: 22 },
  demoScreen: { height: 244, borderRadius: 25, backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#eef0f4', paddingHorizontal: 12, paddingTop: 12, paddingBottom: 10, overflow: 'hidden' },
  demoStatus: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  demoTime: { fontSize: 9, fontWeight: '700', color: '#9ca3af' },
  demoBody: { flex: 1, position: 'relative' },
  demoHeading: { fontSize: 10, fontWeight: '800', color: '#111', marginBottom: 8 },
  demoPhoto: { height: 62, borderRadius: 12, marginBottom: 8 },
  demoPhotoEmpty: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderWidth: 1, borderColor: '#c7d2fe', borderStyle: 'dashed', borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  demoPhotoFilled: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderRadius: 12, backgroundColor: '#93c5fd' },
  demoField: { backgroundColor: '#f8fafc', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 6, marginBottom: 6, minHeight: 24, justifyContent: 'center' },
  demoFieldText: { fontSize: 9, fontWeight: '600', color: '#111' },
  demoChip: { alignSelf: 'flex-start', backgroundColor: '#dbeafe', borderRadius: 999, paddingHorizontal: 8, paddingVertical: 3 },
  demoChipText: { fontSize: 8, fontWeight: '700', color: '#2563eb' },
  demoFinal: { marginTop: 'auto', flexDirection: 'row', alignItems: 'center', gap: 8 },
  demoCheck: { width: 22, height: 22, borderRadius: 11, backgroundColor: '#22c55e', alignItems: 'center', justifyContent: 'center' },
  demoCheckCenter: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' },
  demoCheckLg: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#22c55e', alignItems: 'center', justifyContent: 'center' },
  demoBtn: { backgroundColor: '#2563eb', borderRadius: 999, paddingVertical: 7, alignItems: 'center' },
  demoBtnText: { fontSize: 10, fontWeight: '700', color: '#ffffff' },
  demoPerson: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  demoAvatar: { width: 26, height: 26, borderRadius: 13, backgroundColor: '#2563eb', alignItems: 'center', justifyContent: 'center' },
  demoAvatarText: { fontSize: 9, fontWeight: '800', color: '#ffffff' },
  demoName: { fontSize: 9, fontWeight: '700', color: '#111' },
  demoSub: { fontSize: 8, fontWeight: '600', color: '#6b7280' },
  demoBubble: { alignSelf: 'flex-start', maxWidth: 168, backgroundColor: '#f1f5f9', borderRadius: 10, borderBottomLeftRadius: 3, paddingHorizontal: 9, paddingVertical: 7, marginBottom: 8 },
  demoBubbleText: { fontSize: 9, fontWeight: '600', color: '#111' },
  demoQuote: { borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 10, paddingHorizontal: 9, paddingVertical: 7 },
  demoQuoteText: { fontSize: 9, fontWeight: '700', color: '#2563eb' },
  demoSceneWrap: { flex: 1, position: 'relative' },
  demoScene: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'center' },
  demoJobCard: { position: 'relative', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, padding: 8 },
  demoSent: { position: 'absolute', left: 8, right: 8, bottom: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: '#ecfdf5', borderRadius: 999, paddingVertical: 6 },
  demoSentText: { fontSize: 9, fontWeight: '700', color: '#16a34a' },
  demoTimeline: { flexDirection: 'column', gap: 7, marginBottom: 8 },
  demoStep: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  demoDot: { width: 15, height: 15, borderRadius: 8, backgroundColor: '#22c55e', alignItems: 'center', justifyContent: 'center' },
  demoStepText: { fontSize: 9, fontWeight: '600', color: '#111' },
  demoTrack: { height: 4, borderRadius: 2, backgroundColor: '#e5e7eb', overflow: 'hidden', marginTop: 'auto', marginBottom: 8 },
  demoFillBar: { height: '100%', borderRadius: 2, backgroundColor: '#2563eb' },
  demoPill: { backgroundColor: '#ecfdf5', borderRadius: 999, paddingVertical: 6, alignItems: 'center' },
  demoPillText: { fontSize: 9, fontWeight: '700', color: '#16a34a' },
});
