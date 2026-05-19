import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { colors, typography, spacing } from '../../theme';

const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function CompleteProfileScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [area, setArea] = useState('');
  const [bloodType, setBloodType] = useState('');

  const handleComplete = () => {
    if (name && city && area && bloodType) {
      navigation.navigate('Main');
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Complete Your Profile</Text>
      <Text style={styles.subtitle}>Help us match you with the right requests</Text>

      <TextInput
        style={styles.input}
        placeholder="Your name"
        placeholderTextColor={colors.text.muted}
        value={name}
        onChangeText={setName}
      />
      
      <TextInput
        style={styles.input}
        placeholder="City (e.g., Mumbai)"
        placeholderTextColor={colors.text.muted}
        value={city}
        onChangeText={setCity}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Area/Neighborhood"
        placeholderTextColor={colors.text.muted}
        value={area}
        onChangeText={setArea}
      />

      <Text style={styles.label}>Blood Type (optional)</Text>
      <View style={styles.bloodTypeGrid}>
        {BLOOD_TYPES.map((type) => (
          <TouchableOpacity
            key={type}
            style={[styles.bloodTypeButton, bloodType === type && styles.bloodTypeSelected]}
            onPress={() => setBloodType(type)}
          >
            <Text style={[styles.bloodTypeText, bloodType === type && styles.bloodTypeTextSelected]}>{type}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleComplete} disabled={!name || !city || !area}>
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg },
  title: { ...typography.h2, color: colors.text.primary, marginTop: spacing.xl },
  subtitle: { ...typography.body, color: colors.text.muted, marginBottom: spacing.lg },
  input: { ...typography.body, backgroundColor: colors.surface, padding: spacing.md, borderRadius: 12, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.border },
  label: { ...typography.bodySmall, color: colors.text.primary, marginBottom: spacing.sm, fontWeight: '600' },
  bloodTypeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.xl },
  bloodTypeButton: { paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  bloodTypeSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
  bloodTypeText: { ...typography.button, color: colors.text.primary },
  bloodTypeTextSelected: { color: colors.surface },
  button: { backgroundColor: colors.cta, padding: spacing.md, borderRadius: 12, alignItems: 'center' },
  buttonText: { ...typography.button, color: colors.surface },
});