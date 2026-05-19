import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../../theme';
import { BloodRequest } from '../../types';

interface RequestCardProps {
  request: BloodRequest;
  onPress: () => void;
  onPledge: () => void;
}

const urgencyColors = {
  critical: colors.urgent.critical,
  urgent: colors.urgent.urgent,
  normal: colors.urgent.normal,
};

const urgencyLabels = {
  critical: 'CRITICAL',
  urgent: 'URGENT',
  normal: 'NORMAL',
};

const urgencyDescriptions = {
  critical: 'Needed within 6 hours',
  urgent: 'Needed within 24 hours',
  normal: 'Needed within 7 days',
};

export default function RequestCard({ request, onPress, onPledge }: RequestCardProps) {
  const borderColor = urgencyColors[request.urgency];
  const urgencyLabel = urgencyLabels[request.urgency];

  return (
    <TouchableOpacity 
      style={[styles.card, { borderLeftColor: borderColor }]} 
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${request.blood_type_needed} blood needed in ${request.area}. ${urgencyDescriptions[request.urgency]}`}
      accessibilityHint="Tap to view request details"
    >
      <View style={styles.header}>
        <View style={[styles.badge, { backgroundColor: `${borderColor}20` }]}>
          <Text style={[styles.badgeText, { color: borderColor }]}>{urgencyLabel}</Text>
        </View>
        <Text style={styles.time} accessibilityLabel="Posted time">2h ago</Text>
      </View>
      
      <Text style={styles.bloodType}>{request.blood_type_needed} Blood Needed</Text>
      <Text style={styles.location}>{request.area}, {request.city}</Text>
      <Text style={styles.timeWindow}>Needed: {request.time_window}</Text>
      
      <View style={styles.footer}>
        <View style={styles.requester}>
          {request.hospital_name ? (
            <Text style={styles.requesterText} accessibilityLabel="Hospital name">🏥 {request.hospital_name}</Text>
          ) : (
            <Text style={styles.requesterText}>👤 Individual</Text>
          )}
        </View>
        <TouchableOpacity 
          style={styles.pledgeButton} 
          onPress={onPledge}
          accessibilityRole="button"
          accessibilityLabel="Pledge to help"
        >
          <Text style={styles.pledgeText}>Pledge</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderRadius: 12, borderLeftWidth: 4, padding: spacing.md, marginBottom: spacing.md, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 2 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
  badge: { paddingVertical: 4, paddingHorizontal: 8, borderRadius: 4 },
  badgeText: { ...typography.caption, fontWeight: '600' },
  time: { ...typography.caption, color: colors.text.muted },
  bloodType: { ...typography.h3, color: colors.text.primary, marginBottom: 4 },
  location: { ...typography.body, color: colors.text.secondary, marginBottom: 4 },
  timeWindow: { ...typography.bodySmall, color: colors.text.muted, marginBottom: spacing.md },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  requester: { flexDirection: 'row', alignItems: 'center' },
  requesterText: { ...typography.bodySmall, color: colors.text.muted },
  pledgeButton: { backgroundColor: colors.primary, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 },
  pledgeText: { ...typography.button, color: colors.surface, fontSize: 14 },
});