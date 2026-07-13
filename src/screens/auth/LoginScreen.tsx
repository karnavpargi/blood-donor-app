import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { colors, typography, spacing } from '../../theme';
import { AuthService } from '../../services/AuthService';

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendOTP = async () => {
    if (!email.includes('@')) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    setLoading(true);
    try {
      await AuthService.signInWithEmail(email);
      navigation.navigate('OTP', { email });
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>❤️</Text>
        <Text style={styles.heading}>Be Someone's Hero Today</Text>
        <Text style={styles.subtitle}>Join thousands of donors saving lives in your community</Text>
        
        <View style={styles.stats}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>50K+</Text>
            <Text style={styles.statLabel}>Active Donors</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>120K+</Text>
            <Text style={styles.statLabel}>Lives Saved</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>200+</Text>
            <Text style={styles.statLabel}>Cities</Text>
          </View>
        </View>

        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          placeholderTextColor={colors.text.muted}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          value={email}
          onChangeText={setEmail}
        />
        
        <TouchableOpacity 
          style={[styles.button, loading && styles.buttonDisabled]} 
          onPress={handleSendOTP}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={colors.surface} />
          ) : (
            <Text style={styles.buttonText}>Continue</Text>
          )}
        </TouchableOpacity>
        
        <Text style={styles.terms}>By continuing, you agree to our Terms of Service</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, padding: spacing.lg, justifyContent: 'center' },
  title: { fontSize: 64, textAlign: 'center', marginBottom: spacing.md },
  heading: { ...typography.h1, color: colors.text.primary, textAlign: 'center', marginBottom: spacing.sm },
  subtitle: { ...typography.body, color: colors.text.muted, textAlign: 'center', marginBottom: spacing.xl },
  stats: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: spacing.xl },
  statItem: { alignItems: 'center' },
  statNumber: { ...typography.h2, color: colors.primary },
  statLabel: { ...typography.caption, color: colors.text.muted },
  input: { ...typography.body, backgroundColor: colors.surface, padding: spacing.md, borderRadius: 12, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.border },
  button: { backgroundColor: colors.primary, padding: spacing.md, borderRadius: 30, alignItems: 'center', marginBottom: spacing.md, minHeight: 50, justifyContent: 'center' },
  buttonDisabled: { opacity: 0.7 },
  buttonText: { ...typography.button, color: colors.surface },
  terms: { ...typography.caption, color: colors.text.muted, textAlign: 'center' },
});
