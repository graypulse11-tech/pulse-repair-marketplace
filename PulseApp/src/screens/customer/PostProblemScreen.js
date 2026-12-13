import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, SafeAreaView, ScrollView, StyleSheet, StatusBar, Platform, TextInput, Alert, Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import { Spacing, BorderRadius, FontSize } from '../../theme/colors';

const CATEGORIES = [
  { label: 'Water pump', key: 'water_pump' },
  { label: 'Electrical', key: 'electrical' },
  { label: 'Plumbing', key: 'plumbing' },
  { label: 'Solar', key: 'solar' },
  { label: 'General', key: 'general' },
];

const URGENCY = [
  { label: 'Low', key: 'low' },
  { label: 'Medium', key: 'medium' },
  { label: 'High', key: 'high' },
  { label: 'Emergency', key: 'emergency' },
];

const SAMPLE_IMAGE = 'https://www.codebuff.com/api/v1/generate-image/3c4a716f-e665-4353-99bc-8580866a00c2.jpg';

export default function PostProblemScreen() {
  const navigation = useNavigation();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].key);
  const [urgency, setUrgency] = useState(URGENCY[1].key);
  const [budget, setBudget] = useState('');
  const [loading, setLoading] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [imageUri, setImageUri] = useState(null);

  const pickImage = async () => {
    try {
      const ImagePicker = require('expo-image-picker');
      const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!perm.granted) {
        Alert.alert('Permission needed', 'Allow photo access to add images.');
        return;
      }
      const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.8,
      });
      if (!res.canceled && res.assets && res.assets.length) {
        setImageUri(res.assets[0].uri);
      }
    } catch (e) {
      // expo-image-picker not installed: fall back to a sample image
      Alert.alert('Photo picker', 'Install expo-image-picker for real selection. Using a sample photo for now.');
      setImageUri(SAMPLE_IMAGE);
    }
  };

  const handleSubmit = async () => {
    if (!title || !description) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('MyRequests');
    }, 800);
  };

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Post a problem</Text>
          <Text style={styles.headerSub}>
            Tell us what's broken so a technician can help.
          </Text>
        </View>

        {/* Image upload card (first) */}
        {imageUri ? (
          <View style={styles.imagePreviewWrap}>
            <Image source={{ uri: imageUri }} style={styles.imagePreview} resizeMode="contain" />
            <TouchableOpacity style={styles.removeBtn} onPress={() => setImageUri(null)}>
              <Ionicons name="close" size={16} color="#ffffff" />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.dropArea}>
            <View style={styles.iconCircle}>
              <Ionicons name="image-outline" size={24} color="#6b7280" />
            </View>
            <Text style={styles.dropTitle}>Drop your image here</Text>
            <Text style={styles.dropSub}>PNG, JPG (max. 2MB)</Text>
            <TouchableOpacity style={styles.selectBtn} onPress={pickImage}>
              <Ionicons name="cloud-upload-outline" size={14} color="#6b7280" />
              <Text style={styles.selectBtnText}>Select image</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.card}>
          <Text style={styles.label}>Title</Text>
          <TextInput
            style={styles.input}
            placeholder="What's the problem? (e.g. my water pump won't start)"
            placeholderTextColor="#9ca3af"
            value={title}
            onChangeText={setTitle}
            multiline
            numberOfLines={2}
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, { height: 100, textAlignVertical: 'top' }]}
            placeholder="More details about the issue"
            placeholderTextColor="#9ca3af"
            value={description}
            onChangeText={setDescription}
            multiline
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Category</Text>
          <TouchableOpacity style={styles.selectTrigger} onPress={() => setCatOpen((v) => !v)}>
            <Text style={styles.selectValue}>{CATEGORIES.find((c) => c.key === category)?.label}</Text>
            <Ionicons name={catOpen ? 'chevron-up' : 'chevron-down'} size={18} color="#6b7280" />
          </TouchableOpacity>
          {catOpen && (
            <View style={styles.selectPopup}>
              {CATEGORIES.map((c) => (
                <TouchableOpacity
                  key={c.key}
                  style={[styles.selectItem, category === c.key && styles.selectItemActive]}
                  onPress={() => { setCategory(c.key); setCatOpen(false); }}
                >
                  <Text style={[styles.selectItemText, category === c.key && { color: '#2563eb', fontWeight: '700' }]}>{c.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Urgency</Text>
          <View style={styles.pillRow}>
            {URGENCY.map((u) => (
              <TouchableOpacity
                key={u.key}
                style={[styles.pill, urgency === u.key && styles.pillActive]}
                onPress={() => setUrgency(u.key)}
              >
                <Text style={[styles.pillText, { color: urgency === u.key ? '#ffffff' : '#111' }]}>
                  {u.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Expected budget (USD)</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. 50"
            placeholderTextColor="#9ca3af"
            value={budget}
            onChangeText={setBudget}
            keyboardType="numeric"
          />
        </View>

        <TouchableOpacity style={styles.primaryButton} disabled={loading} onPress={handleSubmit}>
          <Text style={styles.primaryButtonText}>
            {loading ? 'Posting…' : 'Post problem'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#ffffff' },
  scroll: { flexGrow: 1, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.lg },
  header: { marginBottom: Spacing.xl },
  headerTitle: { fontSize: FontSize.xl, fontWeight: '800', color: '#111' },
  headerSub: { fontSize: FontSize.sm, color: '#6b7280', marginTop: Spacing.xs },
  dropArea: {
    minHeight: 208,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderStyle: 'dashed',
    padding: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: Spacing.md,
    backgroundColor: '#ffffff',
  },
  iconCircle: {
    width: 54, height: 54, borderRadius: 22,
    borderWidth: 1, borderColor: '#e5e7eb',
    backgroundColor: '#ffffff', alignItems: 'center', justifyContent: 'center',
    marginBottom: 4,
  },
  dropTitle: { fontSize: FontSize.md, fontWeight: '600', color: '#111' },
  dropSub: { fontSize: FontSize.xs, color: '#6b7280' },
  selectBtn: {
    marginTop: Spacing.sm,
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#e5e7eb',
    borderRadius: 8, paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs,
  },
  selectBtnText: { fontSize: FontSize.sm, fontWeight: '600', color: '#111' },
  imagePreviewWrap: {
    position: 'relative', borderRadius: 12, overflow: 'hidden',
    borderWidth: 1, borderColor: '#e5e7eb', marginBottom: Spacing.md,
  },
  imagePreview: { width: '100%', height: 240 },
  removeBtn: {
    position: 'absolute', top: 12, right: 12,
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 4,
  },
  label: { fontSize: FontSize.sm, color: '#6b7280', fontWeight: '700', marginBottom: Spacing.sm },
  input: {
    backgroundColor: '#f3f4f6',
    color: '#111',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 12,
    fontSize: FontSize.md,
  },
  selectTrigger: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#f3f4f6', borderRadius: 12,
    paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm,
  },
  selectValue: { fontSize: FontSize.md, color: '#111', fontWeight: '600' },
  selectPopup: {
    marginTop: Spacing.xs, backgroundColor: '#ffffff', borderRadius: 12,
    borderWidth: 1, borderColor: '#e5e7eb', overflow: 'hidden',
  },
  selectItem: { paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm },
  selectItemActive: { backgroundColor: '#dbeafe' },
  selectItemText: { fontSize: FontSize.md, color: '#111' },
  pillRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  pill: {
    backgroundColor: '#f3f4f6',
    borderRadius: 999,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  pillActive: { backgroundColor: '#2563eb' },
  pillText: { fontSize: FontSize.sm, fontWeight: '600' },
  primaryButton: {
    backgroundColor: '#2563eb',
    borderRadius: 999,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    marginTop: Spacing.lg,
  },
  primaryButtonText: { color: '#ffffff', fontWeight: '700', fontSize: FontSize.md },
});