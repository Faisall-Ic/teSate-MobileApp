import { Tabs } from 'expo-router'
import { Home, Info, Bell, User, ShoppingCart } from 'lucide-react-native'
import { View, TouchableOpacity } from 'react-native'
import { router } from 'expo-router'
import { useLocalSearchParams } from 'expo-router'

export default function TabLayout() {
  const { email, password } = useLocalSearchParams()

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#4CAF50',
        tabBarInactiveTintColor: '#aaa',
        tabBarStyle: {
          height: 64,
          paddingBottom: 2,
          paddingTop: 8,
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#f0f0f0',
        },
        tabBarLabelStyle: {
          fontSize: 11,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <Home size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="informasi"
        options={{
          title: 'Information',
          tabBarIcon: ({ color }) => <Info size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="keranjang"
        options={{
          title: '',
          tabBarIcon: () => (
            <View style={{
              width: 56, height: 56,
              borderRadius: 28,
              backgroundColor: '#4CAF50',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 24,
              elevation: 4,
              shadowColor: '#4CAF50',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 6,
            }}>
              <ShoppingCart size={24} color="#fff" />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="notifikasi"
        options={{
          title: 'Notification',
          tabBarIcon: ({ color }) => <Bell size={22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        initialParams={{ email, password }}
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <User size={22} color={color} />,
        }}
      />
    </Tabs>
  )
}