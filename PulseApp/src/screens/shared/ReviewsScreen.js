import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, spacing } from '../../theme/colors';

export default function ReviewsScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <TouchableOpacity style={styles.backRow} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={20} color="#111" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>My reviews</Text>
        <Text style={styles.empty}>You have not left any reviews yet.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#ffffff' },
  scroll: { padding: spacing.lg },
  backRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md },
  backText: { marginLeft: 4, fontSize: 16, fontWeight: '600', color: '#111' },
  title: { fontSize: 24, fontWeight: '800', color: '#111', marginBottom: spacing.lg },
  empty: { color: '#6b7280', fontSize: 14 },
});
