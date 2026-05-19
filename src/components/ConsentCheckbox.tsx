import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Linking } from 'react-native';
import { colors, typography, spacing } from '../theme';

interface ConsentCheckboxProps {
  onConsentChange: (consented: boolean) => void;
}

export default function ConsentCheckbox({ onConsentChange }: ConsentCheckboxProps) {
  const [checked, setChecked] = useState(false);

  const handleToggle = () => {
    const newValue = !checked;
    setChecked(newValue);
    onConsentChange(newValue);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.checkboxRow}
        onPress={handleToggle}
        accessibilityRole="checkbox"
        accessibilityState={{ checked }}
        accessibilityLabel="Agree to terms and privacy policy"
      >
        <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
          {checked && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <Text style={styles.text}>
          I agree to the{' '}
          <Text 
            style={styles.link}
            onPress={() => Linking.openURL('https://lifeconnect.example.com/terms')}
          >
            Terms of Service
          </Text>
          {' '}and{' '}
          <Text 
            style={styles.link}
            onPress={() => Linking.openURL('https://lifeconnect.example.com/privacy')}
          >
            Privacy Policy
          </Text>
        </Text>
      </TouchableOpacity>
      <Text style={styles.consentText}>
        I consent to the collection and processing of my data for blood donation matching purposes only.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: spacing.md },
  checkboxRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
  checkbox: { width: 24, height: 24, borderRadius: 4, borderWidth: 2, borderColor: colors.border, alignItems: 'center', justifyContent: 'center', marginTop: 2 },
  checkboxChecked: { backgroundColor: colors.primary, borderColor: colors.primary },
  checkmark: { color: colors.surface, fontWeight: '700', fontSize: 14 },
  text: { ...typography.bodySmall, color: colors.text.secondary, flex: 1, lineHeight: 20 },
  link: { color: colors.primary, textDecorationLine: 'underline' },
  consentText: { ...typography.caption, color: colors.text.muted, marginTop: spacing.sm, marginLeft: 32 },
});