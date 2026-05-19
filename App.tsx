import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from './src/contexts/AuthContext';
import AppNavigator from './src/navigation/AppNavigator';

// Initialize Reactotron in development mode
if (__DEV__) {
  import('./src/config/reactotron').then((module) => {
    console.log('🔹 Reactotron initialized');
  });
}

export default function App() {
  return (
    <>
      <StatusBar style="dark" />
      <AuthProvider>
        <AppNavigator />
      </AuthProvider>
    </>
  );
}