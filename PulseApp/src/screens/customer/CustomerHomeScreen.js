import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  ScrollView,
  Image,
  ActivityIndicator,
  Animated,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Spacing, BorderRadius, FontSize } from '../../theme/colors';

const IMG_PUMP = 'https://www.codebuff.com/api/v1/generate-image/3c4a716f-e665-4353-99bc-8580866a00c2.jpg';
const IMG_SOCKET = 'https://www.codebuff.com/api/v1/generate-image/6918ba9d-665d-444f-bd70-d0002473d509.jpg';
const IMG_SOLAR = 'https://www.codebuff.com/api/v1/generate-image/1e8b2d29-e290-4671-8f40-7f651842ba95.jpg';
const IMG_TAP = 'https://www.codebuff.com/api/v1/generate-image/e4363a52-9e9a-41c8-acda-bdeb66e20c73.jpg';

const SERVICES = [
  { id: '1', letter: 'E', name: 'Electrical' },
  { id: '2', letter: 'P', name: 'Plumbing' },
  { id: '3', letter: 'C', name: 'Cooking' },
  { id: '4', letter: 'A', name: 'Auto' },
  { id: '5', letter: 'S', name: 'Solar' },
  { id: '6', letter: 'H', name: 'HVAC' },
  { id: '7', letter: 'R', name: 'Roofing' },
  { id: '8', letter: 'L', name: 'Locksmith' },
  { id: '9', letter: 'W', name: 'Welding' },
  { id: '10', letter: 'G', name: 'Gardening' },
];

const QUESTIONS = [
  { id: 'q1', text: 'How much to fix a leaking tap in Mbare?' },
  { id: 'q2', text: 'Best solar inverter for a 3-bedroom house?' },
  { id: 'q3', text: 'My fridge stopped cooling, is it the compressor?' },
];

const POSTS = [
  { id: '1', username: 'tariro_m', avatar: 'TM', image: IMG_PUMP, description: 'Water pump stopped this morning. Makes a humming sound but no water comes out. Anyone available today?', time: '2h ago' },
  { id: '2', username: 'kudzai_t', avatar: 'KT', image: IMG_SOCKET, description: 'Socket in the kitchen sparks when I plug in the kettle. Need an electrician urgently.', time: '3h ago' },
  { id: '3', username: 'chiedza_r', avatar: 'CR', image: IMG_SOLAR, description: 'Solar inverter keeps tripping after rain. Panel looks cracked. Can someone inspect?', time: '5h ago' },
  { id: '4', username: 'tendai_m', avatar: 'TM', image: IMG_TAP, description: 'Outdoor tap leaking badly, flooding the garden. Need a plumber ASAP.', time: '6h ago' },
  { id: '5', username: 'rudo_k', avatar: 'RK', image: IMG_PUMP, description: 'Pump pressure very low. Tank fills slowly. What could be the issue?', time: '8h ago' },
  { id: '6', username: 'farai_n', avatar: 'FN', image: IMG_SOCKET, description: 'Lights flickering in the living room. New wiring or just a faulty switch?', time: '10h ago' },
  { id: '7', username: 'shamiso_c', avatar: 'SC', image: IMG_SOLAR, description: 'Want to upgrade to a 5kVA inverter. Recommendations for reliable brands?', time: '12h ago' },
  { id: '8', username: 'blessing_d', avatar: 'BD', image: IMG_TAP, description: 'Geyser not heating. Element or thermostat? Need diagnosis.', time: '1d ago' },
  { id: '9', username: 'nyasha_p', avatar: 'NP', image: IMG_PUMP, description: 'Borehole pump running but no water. Could be a blocked pipe.', time: '1d ago' },
  { id: '10', username: 'takudzwa_z', avatar: 'TZ', image: IMG_SOCKET, description: 'Need a full house rewire. 4-bedroom, Borrowdale. Quotes welcome.', time: '2d ago' },
];

function Skeleton({ width, height, style }) {
  const opacity = React.useRef(new Animated.Value(0.4)).current;
  React.useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.4, duration: 700, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, []);
  return <Animated.View style={[{ width, height, backgroundColor: '#e5e7eb', borderRadius: 8, opacity }, style]} />;
}

function ServiceStory({ item }) {
  return (
    <TouchableOpacity style={styles.storyItem} activeOpacity={0.8}>
      <View style={styles.storyRing}>
        <View style={styles.storyInner}>
          <Text style={styles.storyLetter}>{item.letter}</Text>
        </View>
      </View>
      <Text style={styles.storyLabel} numberOfLines={1}>{item.name}</Text>
    </TouchableOpacity>
  );
}

function QuestionSlideshow() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % QUESTIONS.length), 30000);
    return () => clearInterval(t);
  }, []);
  return (
    <View>
      <View style={styles.questionCard}>
        <Text style={styles.questionText} numberOfLines={3}>{QUESTIONS[idx].text}</Text>
      </View>
      <View style={[styles.questionDots, { marginTop: 8, justifyContent: 'center' }]}>
        {QUESTIONS.map((_, i) => (
          <View key={i} style={[styles.qDot, i === idx && styles.qDotActive]} />
        ))}
      </View>
    </View>
  );
}

function PostCard({ item }) {
  return (
    <View style={styles.postCard}>
      <View style={styles.postHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{item.avatar}</Text>
        </View>
        <Text style={styles.username}>{item.username}</Text>
        <TouchableOpacity style={styles.contactBtn}>
          <Text style={styles.contactBtnText}>Contact</Text>
        </TouchableOpacity>
      </View>
      <Image source={{ uri: item.image }} style={styles.postImage} resizeMode="cover" />
      <View style={styles.postBody}>
        <Text style={styles.postDesc}>{item.description}</Text>
        <Text style={styles.postTime}>{item.time}</Text>
      </View>
    </View>
  );
}

function SkeletonFeed() {
  return (
    <View>
      {[1, 2, 3].map((i) => (
        <View key={i} style={styles.postCard}>
          <View style={styles.postHeader}>
            <Skeleton width={36} height={36} style={{ borderRadius: 18 }} />
            <Skeleton width={100} height={14} style={{ marginLeft: Spacing.sm }} />
            <Skeleton width={70} height={28} style={{ marginLeft: 'auto', borderRadius: 999 }} />
          </View>
          <Skeleton width="100%" height={180} style={{ borderRadius: 0 }} />
          <View style={{ padding: Spacing.md }}>
            <Skeleton width="90%" height={12} />
            <Skeleton width="60%" height={12} style={{ marginTop: 6 }} />
          </View>
        </View>
      ))}
    </View>
  );
}

export default function CustomerHomeScreen({ navigation }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* Top navbar */}
      <View style={styles.navbar}>
        <Text style={styles.navTitle}>Pulse</Text>
        <View style={styles.navIcons}>
          <TouchableOpacity style={styles.navIconBtn} onPress={() => navigation && navigation.navigate('Notifications')}>
            <Ionicons name="notifications-outline" size={24} color="#111" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.navIconBtn} onPress={() => navigation && navigation.navigate('PostProblem')}>
            <Ionicons name="add" size={26} color="#111" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Services offered */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Services offered</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.storyRow}>
            {SERVICES.map((s) => (
              <ServiceStory key={s.id} item={s} />
            ))}
          </ScrollView>
        </View>

        {/* Hero: questions slideshow */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Questions</Text>
          <QuestionSlideshow />
        </View>

        {/* Feed */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent posts</Text>
          {loading ? (
            <SkeletonFeed />
          ) : (
            <View>
              {POSTS.map((p) => (
                <PostCard key={p.id} item={p} />
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
  navbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  navTitle: { fontSize: FontSize.xl, fontWeight: '800', color: '#111' },
  navIcons: { flexDirection: 'row', gap: Spacing.sm },
  navIconBtn: { padding: Spacing.xs },
  scroll: { paddingBottom: Spacing.xxl },
  section: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.lg },
  sectionTitle: { fontSize: FontSize.lg, fontWeight: '800', color: '#111', marginBottom: Spacing.md },
  storyRow: { gap: Spacing.md, paddingRight: Spacing.lg },
  storyItem: { alignItems: 'center', width: 72 },
  storyRing: {
    width: 68, height: 68, borderRadius: 34,
    borderWidth: 2, borderColor: '#2563eb',
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  storyInner: {
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: '#dbeafe',
    alignItems: 'center', justifyContent: 'center',
  },
  storyLetter: { fontSize: 22, fontWeight: '800', color: '#2563eb' },
  storyLabel: { fontSize: FontSize.xs, color: '#111', marginTop: 4, fontWeight: '600', textAlign: 'center' },
  questionRow: { gap: Spacing.md, paddingRight: Spacing.lg },
  questionCard: {
    width: '100%', height: 90,
    backgroundColor: '#ffffff', borderRadius: 16, padding: Spacing.md,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.06, shadowRadius: 12, elevation: 3,
    borderWidth: 1, borderColor: '#e5e7eb',
  },
  questionDots: { flexDirection: 'row', gap: 6, marginTop: 8 },
  qDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#e5e7eb' },
  qDotActive: { backgroundColor: '#2563eb', width: 16 },
  questionText: { fontSize: FontSize.sm, color: '#111', fontWeight: '600', lineHeight: 18 },
  postCard: {
    backgroundColor: '#ffffff', borderRadius: 16, marginBottom: Spacing.lg, overflow: 'hidden',
    shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.08, shadowRadius: 20, elevation: 4,
  },
  postHeader: {
    flexDirection: 'row', alignItems: 'center', padding: Spacing.md, gap: Spacing.sm,
  },
  avatar: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: '#dbeafe',
    alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { fontSize: FontSize.sm, fontWeight: '700', color: '#2563eb' },
  username: { fontSize: FontSize.md, fontWeight: '700', color: '#111', flex: 1 },
  contactBtn: {
    backgroundColor: '#2563eb', borderRadius: 999, paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs,
  },
  contactBtnText: { color: '#ffffff', fontWeight: '700', fontSize: FontSize.sm },
  postImage: { width: '100%', height: 200, backgroundColor: '#f3f4f6' },
  postBody: { padding: Spacing.md },
  postDesc: { fontSize: FontSize.sm, color: '#111', lineHeight: 20 },
  postTime: { fontSize: FontSize.xs, color: '#9ca3af', marginTop: Spacing.xs },
});
