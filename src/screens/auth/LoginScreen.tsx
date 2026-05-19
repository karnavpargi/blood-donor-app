import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { colors, typography, spacing } from '../../theme';

export default function LoginScreen({ navigation }: any) {
  const [phone, setPhone] = useState('');

  const handleSendOTP = () => {
    if (phone.length >= 10) {
      navigation.navigate('OTP', { phone });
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
          placeholder="Enter phone number"
          placeholderTextColor={colors.text.muted}
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
          maxLength={15}
        />
        
        <TouchableOpacity style={styles.button} onPress={handleSendOTP}>
          <Text style={styles.buttonText}>Continue</Text>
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
  button: { backgroundColor: colors.primary, padding: spacing.md, borderRadius: 30, alignItems: 'center', marginBottom: spacing.md },
  buttonText: { ...typography.button, color: colors.surface },
  terms: { ...typography.caption, color: colors.text.muted, textAlign: 'center' },
});