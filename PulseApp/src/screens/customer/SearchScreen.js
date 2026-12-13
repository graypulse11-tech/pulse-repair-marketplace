import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  TextInput,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const TECHNICIANS = [
  { id: '1', name: 'Tendai M.', skill: 'Water pumps, Solar', rating: '4.9', dist: '2.1 km' },
  { id: '2', name: 'Rudo K.', skill: 'Electrical, Plumbing', rating: '4.7', dist: '3.4 km' },
  { id: '3', name: 'Farai N.', skill: 'Solar, Inverters', rating: '4.8', dist: '1.8 km' },
];

export default function SearchScreen({ navigation }) {
  const [q, setQ] = useState('');

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.title}>Search</Text>
          <Text style={styles.sub}>Find technicians and services near you.</Text>
        </View>
        <TextInput
          style={styles.input}
          placeholder="Search services, technicians..."
          placeholderTextColor="#9ca3af"
          value={q}
          onChangeText={setQ}
        />
        <View style={styles.chipRow}>
          {['All', 'Water pump', 'Electrical', 'Solar'].map((c, i) => (
            <View key={c} style={[styles.chip, i === 0 && styles.chipActive]}>
              <Text style={[styles.chipText, i === 0 && styles.chipTextActive]}>{c}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.section}>Technicians near you</Text>
        {TECHNICIANS.map((t) => (
          <View key={t.id} style={styles.row}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{t.name.split(' ').map((x) => x[0]).join('')}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle}>{t.name}</Text>
              <Text style={styles.rowMeta}>{t.skill}</Text>
              <Text style={styles.rowMeta}>Rating {t.rating} • {t.dist}</Text>
            </View>
            <TouchableOpacity style={styles.viewBtn} onPress={() => navigation && navigation.navigate('Home')}>
              <Text style={styles.viewBtnText}>View</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
  scroll: { paddingHorizontal: 16, paddingBottom: 24 },
  header: { paddingTop: 24, paddingBottom: 12 },
  title: { fontSize: 28, fontWeight: '800', color: '#111' },
  sub: { fontSize: 14, color: '#6b7280', marginTop: 4 },
  input: {
    backgroundColor: '#f3f4f6', borderRadius: 999, paddingHorizontal: 20, paddingVertical: 14,
    fontSize: 16, color: '#111', borderWidth: 1, borderColor: '#e5e7eb', marginBottom: 12,
  },
  chipRow: { flexDirection: 'row', gap: 8, marginBottom: 16, flexWrap: 'wrap' },
  chip: { backgroundColor: '#e5e7eb', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6 },
  chipActive: { backgroundColor: '#2563eb' },
  chipText: { fontSize: 12, fontWeight: '600', color: '#111' },
  chipTextActive: { color: '#fff' },
  section: { fontSize: 18, fontWeight: '800', color: '#111', marginVertical: 12 },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, marginBottom: 10,
    backgroundColor: '#ffffff', borderRadius: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.08, shadowRadius: 20, elevation: 4,
  },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#dbeafe', alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 13, fontWeight: '700', color: '#2563eb' },
  rowTitle: { fontSize: 15, fontWeight: '700', color: '#111' },
  rowMeta: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  viewBtn: { backgroundColor: '#2563eb', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 },
  viewBtnText: { color: '#fff', fontWeight: '700', fontSize: 12 },
});