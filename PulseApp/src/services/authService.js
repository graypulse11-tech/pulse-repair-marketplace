// authService.js — Supabase auth for Pulse
import { supabase } from '../config/supabase';

// Sign up with email/password and create a profile row with the chosen role
export const signup = async (email, password, role, fullName) => {
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) throw error;
  const user = data.user;
  if (user) {
    await supabase.from('profiles').upsert({
      id: user.id,
      role: role || 'customer',
      full_name: fullName || email,
    });
  }
  return data;
};

// Log in with email/password
export const login = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
};

// Log out
export const logout = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
};

// Fetch the profile row for a user id
export const getProfile = async (userId) => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();
  if (error) return null;
  return data;
};

// Subscribe to auth state changes; callback receives the supabase session
export const onAuthStateChange = (callback) => {
  return supabase.auth.onAuthStateChange((_event, session) => {
    callback(session);
  });
};

export default { signup, login, logout, getProfile, onAuthStateChange };
