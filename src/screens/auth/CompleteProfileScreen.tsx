import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { colors, typography, spacing } from '../../theme';
import { validateName, validateCity, validateArea } from '../../utils/validation';
import ConsentCheckbox from '../../components/ConsentCheckbox';
import { UserService } from '../../services/UserService';

const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function CompleteProfileScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [area, setArea] = useState('');
  const [bloodType, setBloodType] = useState('');
  const [hasConsented, setHasConsented] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{name?: string; city?: string; area?: string}>({});

  const validateForm = (): boolean => {
    const newErrors: {name?: string; city?: string; area?: string} = {};
    
    if (!validateName(name)) {
      newErrors.name = 'Please enter a valid name (2-100 characters)';
    }
    if (!validateCity(city)) {
      newErrors.city = 'Please enter a valid city';
    }
    if (!validateArea(area)) {
      newErrors.area = 'Please enter a valid area';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleComplete = async () => {
    if (!hasConsented) {
      Alert.alert('Consent Required', 'Please accept the Terms of Service and Privacy Policy to continue.');
      return;
    }
    
    if (validateForm() && name && city && area && bloodType) {
      setLoading(true);
      try {
        await UserService.updateProfile({
          name: name,
          city,
          area,
          blood_type: bloodType,
        });
        navigation.navigate('Main');
      } catch (error: any) {
        Alert.alert('Error', error.message || 'Failed to update profile. Please try again.');
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Complete Your Profile</Text>
      <Text style={styles.subtitle}>Help us match you with the right requests</Text>

      <TextInput
        style={[styles.input, errors.name && styles.inputError]}
        placeholder="Your name"
        placeholderTextColor={colors.text.muted}
        value={name}
        onChangeText={(text) => { setName(text); setErrors({...errors, name: undefined}); }}
        accessibilityLabel="Your name"
      />
      {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
      
      <TextInput
        style={[styles.input, errors.city && styles.inputError]}
        placeholder="City (e.g., Mumbai)"
        placeholderTextColor={colors.text.muted}
        value={city}
        onChangeText={(text) => { setCity(text); setErrors({...errors, city: undefined}); }}
        accessibilityLabel="City"
      />
      {errors.city && <Text style={styles.errorText}>{errors.city}</Text>}
      
      <TextInput
        style={[styles.input, errors.area && styles.inputError]}
        placeholder="Area/Neighborhood"
        placeholderTextColor={colors.text.muted}
        value={area}
        onChangeText={(text) => { setArea(text); setErrors({...errors, area: undefined}); }}
        accessibilityLabel="Area or neighborhood"
      />
      {errors.area && <Text style={styles.errorText}>{errors.area}</Text>}

      <Text style={styles.label}>Blood Type (optional)</Text>
      <View style={styles.bloodTypeGrid}>
        {BLOOD_TYPES.map((type) => (
          <TouchableOpacity
            key={type}
            style={[styles.bloodTypeButton, bloodType === type && styles.bloodTypeSelected]}
            onPress={() => setBloodType(type)}
            accessibilityRole="button"
            accessibilityState={{ selected: bloodType === type }}
            accessibilityLabel={`Blood type ${type}`}
          >
            <Text style={[styles.bloodTypeText, bloodType === type && styles.bloodTypeTextSelected]}>{type}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ConsentCheckbox onConsentChange={setHasConsented} />

      <TouchableOpacity 
        style={[styles.button, (!name || !city || !area || !bloodType || !hasConsented || loading) && styles.buttonDisabled]} 
        onPress={handleComplete}
        accessibilityRole="button"
        accessibilityLabel="Complete profile and get started"
        disabled={!name || !city || !area || !bloodType || !hasConsented || loading}
      >
        {loading ? (
          <ActivityIndicator color={colors.surface} />
        ) : (
          <Text style={styles.buttonText}>Get Started</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg },
  title: { ...typography.h2, color: colors.text.primary, marginTop: spacing.xl },
  subtitle: { ...typography.body, color: colors.text.muted, marginBottom: spacing.lg },
  input: { ...typography.body, backgroundColor: colors.surface, padding: spacing.md, borderRadius: 12, marginBottom: spacing.sm, borderWidth: 1, borderColor: colors.border },
  inputError: { borderColor: colors.error },
  errorText: { ...typography.caption, color: colors.error, marginBottom: spacing.sm },
  label: { ...typography.bodySmall, color: colors.text.primary, marginBottom: spacing.sm, fontWeight: '600', marginTop: spacing.md },
  bloodTypeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.md },
  bloodTypeButton: { paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  bloodTypeSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
  bloodTypeText: { ...typography.button, color: colors.text.primary },
  bloodTypeTextSelected: { color: colors.surface },
  button: { backgroundColor: colors.cta, padding: spacing.md, borderRadius: 12, alignItems: 'center', marginTop: spacing.lg, minHeight: 50, justifyContent: 'center' },
  buttonDisabled: { opacity: 0.7 },
  buttonText: { ...typography.button, color: colors.surface },
});
