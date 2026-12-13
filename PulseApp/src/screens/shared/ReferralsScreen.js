import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView, StyleSheet, Share } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, spacing } from '../../theme/colors';

export default function ReferralsScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <TouchableOpacity style={styles.backRow} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={20} color="#111" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Referrals</Text>
        <Text style={styles.note}>Share Pulse with a friend and get matched faster.</Text>
        <TouchableOpacity style={styles.btn} onPress={() => Share.share({ message: 'Try Pulse for home repairs.' })}>
          <Text style={styles.btnText}>Invite a friend</Text>
        </TouchableOpacity>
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
  note: { color: '#6b7280', fontSize: 13, marginBottom: spacing.lg },
  btn: { backgroundColor: '#2563eb', borderRadius: 999, paddingVertical: 14, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
