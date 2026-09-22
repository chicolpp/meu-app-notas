import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';

import { inicializarBanco } from '@/database/database';

import { useColorScheme } from '@/components/useColorScheme';

import { RobotoMono_100Thin, RobotoMono_400Regular, RobotoMono_700Bold, useFonts } from '@expo-google-fonts/roboto-mono';

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary
} from 'expo-router';

export const unstable_settings = {
  // Ensure that reloading on `/modal` keeps a back button present.
  initialRouteName: '(tabs)',
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {

  const [loaded, error] = useFonts({
    Roboto_finin: RobotoMono_100Thin,
    Roboto_Regular: RobotoMono_400Regular,
    Roboto_Largo: RobotoMono_700Bold

  })

  useEffect(() =>{
    inicializarBanco()
  },[])

  // Expo Router uses Error Boundaries to catch errors in the navigation tree.
  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();


  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        
        <Stack.Screen 
        name="(tabs)" 
        options={{
           headerShown: false
          }} 
        />
        
        <Stack.Screen 
        name="modal"
        options={{
            presentation: 'modal',
            title: 'Sincronização',
        }}
        
        />
        
        <Stack.Screen 
        name="editNota" 
        options={{
           presentation: 'modal',
            title: 'Editar Nota'
          }} 
        />

        <Stack.Screen
        name="categorias"
        options={
          {
            presentation: 'modal',
            title: 'Categorias'
          }
        }
        />

      </Stack>
    </ThemeProvider>
  );
}
