import React, { useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import SocialMediaNavigator from '../navigators/SocialMediaNavigator';
import { supabase } from './lib/supabase';
import { getUserData } from './services/userService';
import { useNavigation } from '@react-navigation/native';


// Wrapper component that includes auth logic
const SocialMediaContent = () => {
  const { setAuth, setUserData } = useAuth();
  const navigation = useNavigation();

  useEffect(() => {
    const authSubscription = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        setAuth(session?.user);
        updateUserData(session?.user, session?.user?.email);
        navigation.navigate('SocialMedia', { screen: 'SocialHome' });
      } else {
        setAuth(null);
        navigation.navigate('SocialMedia', { screen: 'SocialWelcome' });
      }
    });

    // Cleanup subscription
    return () => {
      authSubscription.data?.subscription.unsubscribe();
    };
  }, []);

  const updateUserData = async (user, email) => {
    if (!user?.id) return;
    let res = await getUserData(user.id);
    if (res.success) setUserData({ ...res.data, email });
  };

  return <SocialMediaNavigator />;
};

// Main wrapper that provides the auth context
const SocialMediaRoot = () => {
  return (
    <AuthProvider>
      <SocialMediaContent />
    </AuthProvider>
  );
};

export default SocialMediaRoot;