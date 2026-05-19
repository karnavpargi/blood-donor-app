import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { colors, typography, spacing } from '../../theme';

export default function DeleteDataScreen({ navigation }: any) {
  const [confirmed, setConfirmed] = useState(false);

  const handleDelete = () => {
    Alert.alert(
      'Delete All Data',
      'This will permanently delete your account, profile, and all data. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => {
            Alert.alert('Data Deleted', 'Your account has been deleted.');
            navigation.navigate('Login');
          }
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.warning}>
        <Text style={styles.warningIcon}>⚠️</Text>
        <Text style={styles.warningTitle}>Delete Your Data</Text>
        <Text style={styles.warningText}>
          This will permanently delete your account and all associated data including your profile, donation history, and pledges.
        </Text>
      </View>

      <View style={styles.list}>
        <View style={styles.listItem}>
          <Text style={styles.listText}>Profile information</Text>
        </View>
        <View style={styles.listItem}>
          <Text style={styles.listText}>Donation history</Text>
        </View>
        <View style={styles.listItem}>
          <Text style={styles.listText}>Pledges and requests</Text>
        </View>
        <View style={styles.listItem}>
          <Text style={styles.listText}>Chat history</Text>
        </View>
      </View>

      <TouchableOpacity 
        style={[styles.checkbox, confirmed && styles.checkboxChecked]}
        onPress={() => setConfirmed(!confirmed)}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: confirmed }}
      >
        <Text style={styles.confirmText}>
          I understand this action is permanent and cannot be undone
        </Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.deleteButton, !confirmed && styles.deleteButtonDisabled]}
        onPress={handleDelete}
        disabled={!confirmed}
        accessibilityRole="button"
        accessibilityLabel="Delete my account and all data"
      >
        <Text style={styles.deleteButtonText}>Delete My Account</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.lg },
  warning: { backgroundColor: '#FEF3C7', padding: spacing.lg, borderRadius: 12, alignItems: 'center', marginBottom: spacing.lg },
  warningIcon: { fontSize: 40, marginBottom: spacing.sm },
  warningTitle: { ...typography.h3, color: '#92400E', marginBottom: spacing.sm },
  warningText: { ...typography.body, color: '#92400E', textAlign: 'center' },
  list: { backgroundColor: colors.surface, borderRadius: 12, marginBottom: spacing.lg },
  listItem: { padding: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border },
  listText: { ...typography.body, color: colors.text.secondary },
  checkbox: { flexDirection: 'row', alignItems: 'flex-start', padding: spacing.md, backgroundColor: colors.surface, borderRadius: 12, marginBottom: spacing.lg },
  checkboxChecked: { backgroundColor: '#FEE2E2' },
  confirmText: { ...typography.bodySmall, color: colors.text.primary, flex: 1 },
  deleteButton: { backgroundColor: colors.error, padding: spacing.md, borderRadius: 12, alignItems: 'center' },
  deleteButtonDisabled: { backgroundColor: colors.border },
  deleteButtonText: { ...typography.button, color: colors.surface },
});