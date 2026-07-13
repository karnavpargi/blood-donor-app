import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { colors, typography, spacing } from '../../theme';
import { AuthService } from '../../services/AuthService';
import { RequestService } from '../../services/RequestService';
import { Urgency } from '../../types';

const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const URGENCY_OPTIONS = [
  { key: 'critical', label: 'Critical', sub: 'Within 6 hours', color: colors.urgent.critical },
  { key: 'urgent', label: 'Urgent', sub: 'Within 24 hours', color: colors.urgent.urgent },
  { key: 'normal', label: 'Normal', sub: 'Within 7 days', color: colors.urgent.normal },
];

export default function CreateRequestScreen({ navigation }: any) {
  const [bloodType, setBloodType] = useState('');
  const [city, setCity] = useState('');
  const [area, setArea] = useState('');
  const [urgency, setUrgency] = useState<Urgency | ''>('');
  const [hospital, setHospital] = useState('');
  const [contact, setContact] = useState('call');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!bloodType || !city || !area || !urgency) {
      Alert.alert('Error', 'Please fill in all required fields.');
      return;
    }

    setLoading(true);
    try {
      const { session } = await AuthService.getSession();
      if (!session?.user) {
        throw new Error('You must be logged in to create a request.');
      }

      const timeWindowMap: Record<Urgency, string> = {
        critical: 'Within 6 hours',
        urgent: 'Within 24 hours',
        normal: 'Within 7 days',
      };

      const requestData = {
        user_id: session.user.id,
        blood_type_needed: bloodType,
        city,
        area,
        urgency,
        time_window: timeWindowMap[urgency],
        status: 'open' as const,
        hospital_name: hospital || null,
        contact_preference: contact as 'call' | 'chat' | 'both',
      };

      await RequestService.createRequest(requestData);
      Alert.alert('Success', 'Blood request posted successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to create request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Blood Type */}
      <Text style={styles.label}>Blood Type Required *</Text>
      <View style={styles.bloodTypeGrid}>
        {BLOOD_TYPES.map((type) => (
          <TouchableOpacity key={type} style={[styles.bloodTypeButton, bloodType === type && styles.bloodTypeSelected]} onPress={() => setBloodType(type)}>
            <Text style={[styles.bloodTypeText, bloodType === type && styles.bloodTypeTextSelected]}>{type}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Location */}
      <Text style={styles.label}>City *</Text>
      <TextInput style={styles.input} placeholder="e.g., Mumbai" placeholderTextColor={colors.text.muted} value={city} onChangeText={setCity} />
      
      <Text style={styles.label}>Area/Neighborhood *</Text>
      <TextInput style={styles.input} placeholder="e.g., Andheri East" placeholderTextColor={colors.text.muted} value={area} onChangeText={setArea} />

      {/* Urgency */}
      <Text style={styles.label}>Urgency Level *</Text>
      <View style={styles.urgencyGrid}>
        {URGENCY_OPTIONS.map((option) => (
          <TouchableOpacity key={option.key} style={[styles.urgencyButton, urgency === option.key && { borderColor: option.color, backgroundColor: `${option.color}20` }]} onPress={() => setUrgency(option.key as Urgency)}>
            <Text style={[styles.urgencyLabel, urgency === option.key && { color: option.color }]}>{option.label}</Text>
            <Text style={styles.urgencySub}>{option.sub}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Hospital (Optional) */}
      <Text style={styles.label}>Hospital Name (Optional)</Text>
      <TextInput style={styles.input} placeholder="e.g., Fortis Hospital" placeholderTextColor={colors.text.muted} value={hospital} onChangeText={setHospital} />

      {/* Contact Preference */}
      <Text style={styles.label}>Contact Preference</Text>
      <View style={styles.contactRow}>
        {['call', 'chat', 'both'].map((pref) => (
          <TouchableOpacity key={pref} style={[styles.contactButton, contact === pref && styles.contactSelected]} onPress={() => setContact(pref)}>
            <Text style={[styles.contactText, contact === pref && styles.contactTextSelected]}>
              {pref === 'call' ? '📞 Call' : pref === 'chat' ? '💬 Chat' : 'Both'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Submit */}
      <TouchableOpacity 
        style={[styles.submitButton, loading && { opacity: 0.7 }]} 
        onPress={handleSubmit}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color={colors.surface} />
        ) : (
          <Text style={styles.submitText}>Post Request</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg },
  label: { ...typography.bodySmall, color: colors.text.primary, fontWeight: '600', marginBottom: spacing.sm, marginTop: spacing.md },
  bloodTypeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.sm },
  bloodTypeButton: { paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  bloodTypeSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
  bloodTypeText: { ...typography.button, color: colors.text.primary },
  bloodTypeTextSelected: { color: colors.surface },
  input: { ...typography.body, backgroundColor: colors.surface, padding: spacing.md, borderRadius: 8, borderWidth: 1, borderColor: colors.border, marginBottom: spacing.sm },
  urgencyGrid: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.sm },
  urgencyButton: { flex: 1, backgroundColor: colors.surface, padding: spacing.md, borderRadius: 8, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
  urgencyLabel: { ...typography.bodySmall, fontWeight: '600', color: colors.text.primary },
  urgencySub: { ...typography.caption, color: colors.text.muted },
  contactRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.lg },
  contactButton: { flex: 1, backgroundColor: colors.surface, padding: spacing.md, borderRadius: 8, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
  contactSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
  contactText: { ...typography.bodySmall, color: colors.text.primary },
  contactTextSelected: { color: colors.surface },
  submitButton: { backgroundColor: colors.primary, padding: spacing.md, borderRadius: 12, alignItems: 'center', marginTop: spacing.lg },
  submitText: { ...typography.button, color: colors.surface },
});

