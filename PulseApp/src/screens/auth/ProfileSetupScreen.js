import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Switch,
} from 'react-native';
import { Spacing, BorderRadius, FontSize } from '../../theme/colors';

export default function ProfileSetupScreen({ role, onComplete }) {
  const isTech = role === 'technician';
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [skills, setSkills] = useState('');
  const [radius, setRadius] = useState('10');
  const [available, setAvailable] = useState(true);

  const handleComplete = () => {
    if (!name || !phone) return;
    onComplete({ name, phone, address, skills, radius, available });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scroll}>
      <Text style={styles.title}>Set up your profile</Text>
      <Text style={styles.sub}>
        {isTech ? 'Tell customers what you fix and where you work.' : 'So technicians know where to come.'}
      </Text>

      <Text style={styles.label}>Full name</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Your name" placeholderTextColor="#9ca3af" />

      <Text style={styles.label}>Phone number</Text>
      <TextInput style={styles.input} value={phone} onChangeText={setPhone} placeholder="+263 77..." placeholderTextColor="#9ca3af" keyboardType="phone-pad" />

      {isTech ? (
        <>
          <Text style={styles.label}>Skills / services (comma separated)</Text>
          <TextInput style={styles.input} value={skills} onChangeText={setSkills} placeholder="Water pumps, electrical, solar" placeholderTextColor="#9ca3af" />
          <Text style={styles.label}>Service radius (km)</Text>
          <TextInput style={styles.input} value={radius} onChangeText={setRadius} placeholder="10" placeholderTextColor="#9ca3af" keyboardType="numeric" />
          <View style={styles.row}>
            <Text style={styles.label}>Available for jobs now</Text>
            <Switch value={available} onValueChange={setAvailable} trackColor={{ true: '#2563eb' }} />
          </View>
        </>
      ) : (
        <>
          <Text style={styles.label}>Address / area</Text>
          <TextInput style={styles.input} value={address} onChangeText={setAddress} placeholder="Mbare, Harare" placeholderTextColor="#9ca3af" />
        </>
      )}

      <TouchableOpacity style={styles.button} onPress={handleComplete}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
  scroll: { padding: Spacing.lg, paddingBottom: Spacing.xxl },
  title: { fontSize: FontSize.xl, fontWeight: '800', color: '#111', marginBottom: Spacing.xs },
  sub: { fontSize: FontSize.md, color: '#6b7280', marginBottom: Spacing.lg },
  label: { fontSize: FontSize.sm, color: '#6b7280', marginBottom: Spacing.xs, marginTop: Spacing.md, fontWeight: '700' },
  input: { backgroundColor: '#f3f4f6', color: '#111', borderRadius: 12, paddingVertical: Spacing.md, paddingHorizontal: Spacing.md, fontSize: FontSize.md, borderWidth: 1, borderColor: '#e5e7eb' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: Spacing.md },
  button: { backgroundColor: '#2563eb', borderRadius: 999, paddingVertical: Spacing.md, alignItems: 'center', marginTop: Spacing.xl },
  buttonText: { color: '#ffffff', fontWeight: '700', fontSize: FontSize.md },
});
