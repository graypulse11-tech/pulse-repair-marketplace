import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../config/supabase';
import { getProfile } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadSession = async (session) => {
      if (!session?.user) {
        if (mounted) { setUser(null); setRole(null); setLoading(false); }
        return;
      }
      const profile = await getProfile(session.user.id);
      if (mounted) {
        setUser(profile || { id: session.user.id, email: session.user.email });
        setRole(profile?.role || 'customer');
        setLoading(false);
      }
    };

    supabase.auth.getSession().then(({ data }) => loadSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      loadSession(session);
    });

    return () => {
      mounted = false;
      sub?.subscription?.unsubscribe();
    };
  }, []);

  const login = async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  };

  const signup = async (email, password, userRole, fullName) => {
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) throw error;
    const { data } = await supabase.auth.getUser();
    if (data?.user) {
      await supabase.from('profiles').upsert({
        id: data.user.id,
        role: userRole || 'customer',
        full_name: fullName || email,
      });
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ user, role, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
