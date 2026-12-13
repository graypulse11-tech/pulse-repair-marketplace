import React, { useState } from 'react';
import {
  StyleSheet, Text, View, TouchableOpacity, Switch, Alert, ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing, BorderRadius, FontSize } from '../../theme/colors';

export default function ProfileScreen({ navigation }) {
  const { user, role, logout } = useAuth();
  const isTech = role === 'technician';
  const [notifications, setNotifications] = useState(true);
  const [available, setAvailable] = useState(true);

  const handleLogout = () => {
    Alert.alert('Sign out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign out', style: 'destructive', onPress: async () => {
        try { await AsyncStorage.setItem('@pulse_just_logged_out', '1'); } catch (e) {}
        await logout();
      } },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scroll}>
      <View style={styles.headerBlock}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={40} color={Colors.textPrimary} />
        </View>
        <Text style={styles.name}>{user?.name || (isTech ? 'Repair Technician' : 'Customer')}</Text>
        <Text style={styles.roleLabel}>{isTech ? 'Repair Technician' : 'Customer'}</Text>
        {user?.phone ? <Text style={styles.phone}>{user.phone}</Text> : null}
      </View>

      {isTech && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Availability</Text>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Online for new jobs</Text>
            <Switch value={available} onValueChange={setAvailable} trackColor={{ true: Colors.secondary }} />
          </View>
        </View>
      )}

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Account</Text>
        <TouchableOpacity style={styles.menuRow} onPress={() => navigation.navigate('EditProfile')}>
          <Text style={styles.menuLabel}>Edit profile</Text>
          <Ionicons name="chevron-forward" size={18} color={Colors.textSecondary} />
        </TouchableOpacity>
        {!isTech && (
          <TouchableOpacity style={styles.menuRow} onPress={() => navigation.navigate('MyRequests')}>
            <Text style={styles.menuLabel}>My requests</Text>
            <Ionicons name="chevron-forward" size={18} color={Colors.textSecondary} />
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.menuRow} onPress={() => navigation.navigate('SavedTechs')}>
          <Text style={styles.menuLabel}>Saved technicians</Text>
          <Ionicons name="chevron-forward" size={18} color={Colors.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuRow} onPress={() => navigation.navigate('PaymentMethods')}>
          <Text style={styles.menuLabel}>Payment methods</Text>
          <Ionicons name="chevron-forward" size={18} color={Colors.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuRow} onPress={() => navigation.navigate('Notifications')}>
          <Text style={styles.menuLabel}>Notifications</Text>
          <Switch value={notifications} onValueChange={setNotifications} trackColor={{ true: Colors.secondary }} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuRow} onPress={() => navigation.navigate('Reviews')}>
          <Text style={styles.menuLabel}>My reviews</Text>
          <Ionicons name="chevron-forward" size={18} color={Colors.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuRow} onPress={() => navigation.navigate('Referrals')}>
          <Text style={styles.menuLabel}>Referrals</Text>
          <Ionicons name="chevron-forward" size={18} color={Colors.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuRow} onPress={() => navigation.navigate('Settings')}>
          <Text style={styles.menuLabel}>Settings</Text>
          <Ionicons name="chevron-forward" size={18} color={Colors.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuRow} onPress={() => navigation.navigate('Help')}>
          <Text style={styles.menuLabel}>Help and support</Text>
          <Ionicons name="chevron-forward" size={18} color={Colors.textSecondary} />
        </TouchableOpacity>
        {isTech && (
          <TouchableOpacity style={styles.menuRow} onPress={() => navigation.navigate('JobHistory')}>
            <Text style={styles.menuLabel}>Job history</Text>
            <Ionicons name="chevron-forward" size={18} color={Colors.textSecondary} />
          </TouchableOpacity>
        )}
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Sign out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
  scroll: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xxl },
  headerBlock: { paddingTop: Spacing.xl, paddingBottom: Spacing.lg, alignItems: 'center' },
  avatar: {
    width: 96, height: 96, borderRadius: 48, backgroundColor: '#e5e7eb',
    borderWidth: 0, marginBottom: Spacing.md,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.08, shadowRadius: 20, elevation: 4,
  },
  name: { fontSize: FontSize.lg, fontWeight: '800', color: '#111' },
  roleLabel: { fontSize: FontSize.md, color: '#2563eb', marginTop: Spacing.xs },
  phone: { fontSize: FontSize.sm, color: '#6b7280', marginTop: Spacing.xs },
  card: { backgroundColor: '#ffffff', borderRadius: 16, marginBottom: Spacing.lg, shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.08, shadowRadius: 20, elevation: 4 },
  cardTitle: { fontSize: FontSize.md, fontWeight: '700', color: '#111', padding: Spacing.md, borderBottomWidth: 1, borderBottomColor: '#e5e7eb' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: Spacing.md },
  rowLabel: { fontSize: FontSize.md, color: '#111' },
  menuRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: Spacing.md, paddingHorizontal: Spacing.md, borderBottomWidth: 1, borderBottomColor: '#e5e7eb' },
  menuLabel: { fontSize: FontSize.md, color: '#111' },
  logoutButton: { backgroundColor: '#ef4444', borderRadius: 999, paddingVertical: Spacing.md, alignItems: 'center', marginTop: Spacing.md },
  logoutText: { color: Colors.textPrimary, fontWeight: '700', fontSize: FontSize.md },
});