import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';

export default function SplashScreen({ onDone }) {
  const dots = [useRef(new Animated.Value(0.4)).current, useRef(new Animated.Value(0.4)).current, useRef(new Animated.Value(0.4)).current];

  useEffect(() => {
    const anims = dots.map((d, i) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(i * 300),
          Animated.timing(d, { toValue: 1, duration: 600, useNativeDriver: true }),
          Animated.timing(d, { toValue: 0.4, duration: 600, useNativeDriver: true }),
          Animated.delay((dots.length - i - 1) * 300),
        ])
      )
    );
    anims.forEach((a) => a.start());
    const t = setTimeout(() => onDone && onDone(), 5000);
    return () => {
      anims.forEach((a) => a.stop());
      clearTimeout(t);
    };
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Text style={styles.logoText}>LOGO</Text>
      </View>
      <View style={styles.dotsRow}>
        {dots.map((d, i) => (
          <Animated.View key={i} style={[styles.dot, { opacity: d, transform: [{ scale: d }] }]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff', alignItems: 'center', justifyContent: 'center' },
  logo: { width: 96, height: 96, borderRadius: 24, backgroundColor: '#e5e7eb', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.08, shadowRadius: 20, elevation: 4 },
  logoText: { fontSize: 14, color: '#6b7280', fontWeight: '700' },
  dotsRow: { flexDirection: 'row', marginTop: 24 },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#2563eb', marginHorizontal: 4 },
});
