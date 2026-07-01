import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import React from 'react';
import { useColorScheme } from 'react-native';
import { Slot, useRouter, useSegments } from 'expo-router';
import { Provider } from '@ant-design/react-native';
// Added locale imports
import enUS from '@ant-design/react-native/lib/locale-provider/en_US';
import { COLORS } from '../theme/colors';
import { CartProvider } from '../context/CartContext';
import { getStoredToken } from '../services/api';

const theme = {
  brand_primary: COLORS.primary,
  brand_primary_tap: COLORS.primaryDark,
  primary_button_fill: COLORS.primary,
  primary_button_fill_tap: COLORS.primaryDark,
};

function AuthGuard({ children }: { children: React.ReactNode }) {
  const segments = useSegments();
  const router = useRouter();

  React.useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = await getStoredToken();
        const inAuthGroup = segments[0] === 'login' || segments[0] === 'signup' || segments[0] === 'signup_owner';

        if (!token && !inAuthGroup && segments.length > 0) {
          router.replace('/login');
        }
      } catch (e) {
        console.error('AuthGuard error:', e);
      }
    };
    checkAuth();
  }, [segments]);

  return <>{children}</>;
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  
  return (
    <Provider theme={theme} locale={enUS}>
      <CartProvider>
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
          <AuthGuard>
            <Slot />
          </AuthGuard>
        </ThemeProvider>
      </CartProvider>
    </Provider>
  );
}
