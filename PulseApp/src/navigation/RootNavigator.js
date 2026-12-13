import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { View, Text, Platform, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useAuth } from '../context/AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, spacing, radius } from '../theme/colors';

// Auth
import OnboardingScreen from '../screens/auth/OnboardingScreen';
import SplashScreen from '../screens/auth/SplashScreen';
import WelcomeScreen from '../screens/auth/WelcomeScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';
import SignupScreen from '../screens/auth/SignupScreen';
import RolePickScreen from '../screens/auth/RolePickScreen';
import ProfileSetupScreen from '../screens/auth/ProfileSetupScreen';

// Customer
import CustomerHomeScreen from '../screens/customer/CustomerHomeScreen';
import CustomerSearchScreen from '../screens/customer/SearchScreen';
import CustomerPostProblemScreen from '../screens/customer/PostProblemScreen';
import CustomerMyRequestsScreen from '../screens/customer/MyRequestsScreen';
import CustomerRequestDetailScreen from '../screens/customer/RequestDetailScreen';

// Technician
import TechnicianAvailableJobsScreen from '../screens/technician/AvailableJobsScreen';
import TechnicianJobDetailScreen from '../screens/technician/JobDetailScreen';
import TechnicianMyJobsScreen from '../screens/technician/MyJobsScreen';
import TechnicianJobHistoryScreen from '../screens/technician/JobHistoryScreen';

// Shared
import SharedProfileScreen from '../screens/shared/ProfileScreen';
import SharedEditProfileScreen from '../screens/shared/EditProfileScreen';
import SharedSavedTechsScreen from '../screens/shared/SavedTechsScreen';
import SharedPaymentMethodsScreen from '../screens/shared/PaymentMethodsScreen';
import SharedReviewsScreen from '../screens/shared/ReviewsScreen';
import SharedReferralsScreen from '../screens/shared/ReferralsScreen';
import SharedSettingsScreen from '../screens/shared/SettingsScreen';
import SharedHelpScreen from '../screens/shared/HelpScreen';
import SharedChatScreen from '../screens/shared/ChatScreen';
import SharedNotificationsScreen from '../screens/shared/NotificationsScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function AuthStack() {
  const { login } = useAuth();

  const [showSplash, setShowSplash] = React.useState(true);
  const [showOnboarding, setShowOnboarding] = React.useState(true);
  const [chosenRole, setChosenRole] = React.useState(null);
  const [initialRoute, setInitialRoute] = React.useState('Welcome');
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    (async () => {
      try {
        const seen = await AsyncStorage.getItem('@pulse_onboarding_seen');
        const justLoggedOut = await AsyncStorage.getItem('@pulse_just_logged_out');
        if (justLoggedOut) {
          await AsyncStorage.removeItem('@pulse_just_logged_out');
          setShowOnboarding(false);
          setInitialRoute('Login');
        } else if (seen) {
          setShowOnboarding(false);
        }
      } catch (e) {
        // ignore
      } finally {
        setReady(true);
      }
    })();
  }, []);

  if (showSplash) {
    return <SplashScreen onDone={() => setShowSplash(false)} />;
  }

  if (!ready) return null;

  if (showOnboarding) {
    return <OnboardingScreen onDone={async () => {
      try { await AsyncStorage.setItem('@pulse_onboarding_seen', '1'); } catch (e) {}
      setShowOnboarding(false);
    }} />;
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName={initialRoute}>
      <Stack.Screen name="Welcome" component={() => {
        const nav = useNavigation();
        return (
          <WelcomeScreen
            onChooseRole={(r) => {
              setChosenRole(r);
              nav.navigate('ProfileSetup', { role: r });
            }}
          />
        );
      }} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
      <Stack.Screen name="Signup" component={() => {
        const nav = useNavigation();
        const { login } = useAuth();
        return (
          <SignupScreen
            onBack={() => nav.navigate('Login')}
            onCreateAccount={(data, r) => {
              login({ name: data.name, phone: data.phone }, r || 'customer');
            }}
          />
        );
      }} />
      <Stack.Screen
        name="RolePick"
        component={() => {
          const nav = useNavigation();
          return (
            <RolePickScreen
              onPickRole={(r) => {
                setChosenRole(r);
                nav.navigate('ProfileSetup', { role: r });
              }}
            />
          );
        }}
      />
      <Stack.Screen
        name="ProfileSetup"
        component={() => (
          <ProfileSetupScreen
            role={chosenRole}
            onComplete={(data) => {
              login({ name: data.name, phone: data.phone }, chosenRole);
            }}
          />
        )}
      />
    </Stack.Navigator>
  );
}

function MainScreen() {
  const { role } = useAuth();
  if (role === 'customer') return <CustomerStack />;
  if (role === 'technician') return <TechnicianStack />;
  return null;
}

function CustomerStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="CustomerTabs" component={CustomerTabs} />
      <Stack.Screen name="RequestDetail" component={CustomerRequestDetailScreen} />
      <Stack.Screen name="PostProblem" component={CustomerPostProblemScreen} />
      <Stack.Screen name="MyRequests" component={CustomerMyRequestsScreen} />
      <Stack.Screen name="Chat" component={SharedChatScreen} />
      <Stack.Screen name="Notifications" component={SharedNotificationsScreen} />
      <Stack.Screen name="EditProfile" component={SharedEditProfileScreen} />
      <Stack.Screen name="SavedTechs" component={SharedSavedTechsScreen} />
      <Stack.Screen name="PaymentMethods" component={SharedPaymentMethodsScreen} />
      <Stack.Screen name="Reviews" component={SharedReviewsScreen} />
      <Stack.Screen name="Referrals" component={SharedReferralsScreen} />
      <Stack.Screen name="Settings" component={SharedSettingsScreen} />
      <Stack.Screen name="Help" component={SharedHelpScreen} />
    </Stack.Navigator>
  );
}

function CustomerTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#2563eb',
        tabBarInactiveTintColor: '#6b7280',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopColor: '#e5e7eb',
          borderTopWidth: 1,
          height: Platform.OS === 'ios' ? 80 : 60,
          paddingTop: Platform.OS === 'ios' ? 12 : 0,
        },
        tabBarIcon: ({ color, size }) => {
          const map = { Home: 'home-outline', Search: 'search-outline', Messages: 'chatbubbles-outline', Profile: 'person-circle-outline' };
          return <Ionicons name={map[route.name] || 'ellipse-outline'} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={CustomerHomeScreen} options={{ tabBarLabel: 'Home' }} />
      <Tab.Screen name="Search" component={CustomerSearchScreen} options={{ tabBarLabel: 'Search' }} />
      <Tab.Screen name="Messages" component={SharedChatScreen} options={{ tabBarLabel: 'Messages' }} />
      <Tab.Screen name="Profile" component={SharedProfileScreen} options={{ tabBarLabel: 'Profile' }} />
    </Tab.Navigator>
  );
}

function TechnicianStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="TechnicianTabs" component={TechnicianTabs} />
      <Stack.Screen name="JobDetail" component={TechnicianJobDetailScreen} />
      <Stack.Screen name="Chat" component={SharedChatScreen} />
      <Stack.Screen name="Notifications" component={SharedNotificationsScreen} />
      <Stack.Screen name="EditProfile" component={SharedEditProfileScreen} />
      <Stack.Screen name="SavedTechs" component={SharedSavedTechsScreen} />
      <Stack.Screen name="PaymentMethods" component={SharedPaymentMethodsScreen} />
      <Stack.Screen name="Reviews" component={SharedReviewsScreen} />
      <Stack.Screen name="Referrals" component={SharedReferralsScreen} />
      <Stack.Screen name="Settings" component={SharedSettingsScreen} />
      <Stack.Screen name="Help" component={SharedHelpScreen} />
    </Stack.Navigator>
  );
}

function TechnicianTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#2563eb',
        tabBarInactiveTintColor: '#6b7280',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopColor: '#e5e7eb',
          borderTopWidth: 1,
          height: Platform.OS === 'ios' ? 80 : 60,
          paddingTop: Platform.OS === 'ios' ? 12 : 0,
        },
        tabBarIcon: ({ color, size }) => {
          const map = { Jobs: 'briefcase-outline', 'My Jobs': 'clipboard-outline', Chat: 'chatbubble-outline', JobHistory: 'time-outline', Profile: 'person-circle-outline' };
          return <Ionicons name={map[route.name] || 'ellipse-outline'} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Jobs" component={TechnicianAvailableJobsScreen} options={{ tabBarLabel: 'Jobs' }} />
      <Tab.Screen name="My Jobs" component={TechnicianMyJobsScreen} options={{ tabBarLabel: 'My Jobs' }} />
      <Tab.Screen name="Chat" component={SharedChatScreen} options={{ tabBarLabel: 'Chat' }} />
      <Tab.Screen name="JobHistory" component={TechnicianJobHistoryScreen} options={{ tabBarLabel: 'History' }} />
      <Tab.Screen name="Profile" component={SharedProfileScreen} options={{ tabBarLabel: 'Profile' }} />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  const { user, loading } = useAuth();

  if (loading) return null;

  return (
    <NavigationContainer>
      {user ? <MainScreen /> : <AuthStack />}
    </NavigationContainer>
  );
}
