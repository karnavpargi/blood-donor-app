import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View, StyleSheet } from 'react-native';
import { colors } from '../theme';

// Import actual screens
import HomeScreen from '../screens/home/HomeScreen';
import MyPledgesScreen from '../screens/home/MyPledgesScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import OTPScreen from '../screens/auth/OTPScreen';
import CompleteProfileScreen from '../screens/auth/CompleteProfileScreen';
import CreateRequestScreen from '../screens/requests/CreateRequestScreen';
import RequestDetailScreen from '../screens/requests/RequestDetailScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import DeleteDataScreen from '../screens/settings/DeleteDataScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function TabIcon({ icon, focused }: { icon: string; focused: boolean }) {
  return (
    <View style={styles.tabIcon}>
      <Text style={[styles.iconText, focused && styles.iconTextActive]}>{icon}</Text>
    </View>
  );
}

function PlaceholderScreen() {
  return (
    <View style={styles.placeholder}>
      <Text style={styles.placeholderText}>Coming Soon</Text>
    </View>
  );
}

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.text.muted,
        tabBarStyle: { paddingBottom: 8, paddingTop: 8, height: 60 },
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text.primary,
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{ 
          tabBarIcon: ({ focused }) => <TabIcon icon="🏠" focused={focused} />,
          headerShown: false 
        }}
      />
      <Tab.Screen 
        name="MyPledges" 
        component={MyPledgesScreen}
        options={{ 
          tabBarIcon: ({ focused }) => <TabIcon icon="📋" focused={focused} />,
          title: 'My Pledges'
        }}
      />
      <Tab.Screen 
        name="PostRequest" 
        component={CreateRequestScreen}
        options={{ 
          tabBarIcon: ({ focused }) => <TabIcon icon="➕" focused={focused} />,
          title: 'Post Request'
        }}
      />
      <Tab.Screen 
        name="Chats" 
        component={PlaceholderScreen}
        options={{ 
          tabBarIcon: ({ focused }) => <TabIcon icon="💬" focused={focused} />,
          title: 'Chats'
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{ 
          tabBarIcon: ({ focused }) => <TabIcon icon="👤" focused={focused} />,
          headerShown: false
        }}
      />
    </Tab.Navigator>
  );
}

function AuthNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="OTP" component={OTPScreen} />
      <Stack.Screen name="CompleteProfile" component={CompleteProfileScreen} />
      <Stack.Screen name="DeleteData" component={DeleteDataScreen} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  tabIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 20,
  },
  iconTextActive: {
    color: colors.primary,
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  placeholderText: {
    fontSize: 18,
    color: colors.text.muted,
  },
});

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Auth" component={AuthNavigator} />
        <Stack.Screen name="Main" component={TabNavigator} />
        <Stack.Screen name="RequestDetail" component={RequestDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
