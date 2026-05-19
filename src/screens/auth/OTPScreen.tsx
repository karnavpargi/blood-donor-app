import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../../theme';

export default function OTPScreen({ route, navigation }: any) {
  const { phone } = route.params;
  const [otp, setOTP] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  const handleOTPChange = (index: number, value: string) => {
    const newOTP = [...otp];
    newOTP[index] = value;
    setOTP(newOTP);
    
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
    
    if (newOTP.every(digit => digit) && value) {
      verifyOTP(newOTP.join(''));
    }
  };

  const verifyOTP = async (code: string) => {
    if (code.length === 6) {
      navigation.navigate('CompleteProfile');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter Verification Code</Text>
      <Text style={styles.subtitle}>We sent a 6-digit code to {phone}</Text>
      
      <View style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={(ref) => (inputRefs.current[index] = ref)}
            style={styles.otpInput}
            keyboardType="number-pad"
            maxLength={1}
            value={digit}
            onChangeText={(value) => handleOTPChange(index, value)}
          />
        ))}
      </View>
      
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('CompleteProfile')}>
        <Text style={styles.buttonText}>Verify</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.lg },
  title: { ...typography.h2, color: colors.text.primary, textAlign: 'center', marginTop: spacing.xl },
  subtitle: { ...typography.body, color: colors.text.muted, textAlign: 'center', marginBottom: spacing.xl },
  otpContainer: { flexDirection: 'row', justifyContent: 'center', gap: spacing.sm, marginBottom: spacing.xl },
  otpInput: { width: 48, height: 56, backgroundColor: colors.surface, borderRadius: 12, textAlign: 'center', ...typography.h2, borderWidth: 1, borderColor: colors.border },
  button: { backgroundColor: colors.primary, padding: spacing.md, borderRadius: 12, alignItems: 'center' },
  buttonText: { ...typography.button, color: colors.surface },
});