import { Link, Tabs } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { Pressable } from 'react-native';

import { View } from '@/components/Themed';
import { useClientOnlyValue } from '@/components/useClientOnlyValue';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme].tint,
        headerShown: useClientOnlyValue(false, true),
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Anotações',
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{
                ios: 'chevron.left.forwardslash.chevron.right',
                android: 'note_stack',
                web: 'note_stack',
              }}
              tintColor={color}
              size={28}
            />
          ),
          headerRight: () => (
            <View style={
              {
                flexDirection: 'row',
                alignItems: 'center',
                gap: 15
              }
            }>

              <Link href="/categorias" asChild >
                <Pressable>
                  {({ pressed }) => (
                    <SymbolView 
                      name={{ios: 'rectangle.3.group', android: 'ad_group', web: 'ad_group'}}
                      size={25}
                      tintColor={Colors[colorScheme].text}
                      style={{ opacity: pressed ? 0.5 : 1 }}
                    />
                  )}
                </Pressable>
              
              </Link>
              
              <Link href="/modal" asChild>
                <Pressable style={{ marginRight: 15 }}>
                  {({ pressed }) => (
                    <SymbolView
                      name={{ ios: 'info.circle', android: 'account_circle', web: 'info' }}
                      size={25}
                      tintColor={Colors[colorScheme].text}
                      style={{ opacity: pressed ? 0.5 : 1 }}
                    />
                  )}
                </Pressable>
              </Link>

            </View>

          ),
        }}
      />
      <Tabs.Screen
        name="two"
        options={{
          title: 'Criação',
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{
                ios: 'chevron.left.forwardslash.chevron.right',
                android: 'add',
                web: 'add',
              }}
              tintColor={color}
              size={28}
            />
          ),

          headerRight: () => (
          <Link href="/modal" asChild>
            <Pressable style={{ marginRight: 15 }}>
              {({ pressed }) => (
                <SymbolView
                  name={{ ios: 'info.circle', android: 'account_circle', web: 'account_circle' }}
                  size={25}
                  tintColor={Colors[colorScheme].text}
                  style={{ opacity: pressed ? 0.5 : 1 }}
                />
              )}
            </Pressable>
            </Link>
          ),
        }}
      />
    </Tabs>
  );
}
