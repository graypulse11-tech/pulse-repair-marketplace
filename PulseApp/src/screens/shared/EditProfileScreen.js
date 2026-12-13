import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, ScrollView, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, spacing } from '../../theme/colors';

export default function EditProfileScreen({ navigation }) {
  const [name, setName] = useState('Kunashe C.');
  const [phone, setPhone] = useState('');
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <TouchableOpacity style={styles.backRow} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={20} color="#111" />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Edit profile</Text>
        <Text style={styles.label}>Name</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} />
        <Text style={styles.label}>Phone</Text>
        <TextInput style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
        <TouchableOpacity style={styles.btn} onPress={() => Alert.alert('Saved')}>
          <Text style={styles.btnText}>Save changes</Text>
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
  label: { fontSize: 13, color: '#6b7280', marginBottom: 4, fontWeight: '700' },
  input: { backgroundColor: '#f5f5f5', borderRadius: 12, padding: 12, marginBottom: spacing.md, color: '#111', borderWidth: 1, borderColor: '#e5e7eb' },
  btn: { backgroundColor: '#2563eb', borderRadius: 999, paddingVertical: 14, alignItems: 'center', marginTop: spacing.md },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
