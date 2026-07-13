import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView, 
  TextInput, 
  ActivityIndicator, 
  Alert 
} from 'react-native';
import { colors, typography, spacing } from '../../theme';
import { UserService } from '../../services/UserService';
import { User } from '../../types';

export default function ProfileScreen({ navigation }: any) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<Partial<User>>({});

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    setLoading(true);
    setError(null);
    try {
      const profile = await UserService.fetchProfile();
      setUser(profile);
    } catch (err: any) {
      setError(err.message || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleStartEditing = () => {
    if (user) {
      setEditForm({
        name: user.name,
        city: user.city,
        area: user.area,
        blood_type: user.blood_type || '',
      });
      setIsEditing(true);
    }
  };

  const handleCancelEditing = () => {
    setIsEditing(false);
  };

  const handleSaveProfile = async () => {
    try {
      await UserService.updateProfile(editForm);
      const updatedProfile = await UserService.fetchProfile();
      setUser(updatedProfile);
      setIsEditing(false);
      Alert.alert('Success', 'Profile updated successfully!');
    } catch (err: any) {
      Alert.alert('Error', err.message || 'Failed to update profile');
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={loadProfile}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!user) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.errorText}>No profile found.</Text>
        <TouchableOpacity style={styles.retryButton} onPress={loadProfile}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (isEditing) {
    return (
      <ScrollView style={styles.container}>
        <View style={styles.editHeader}>
          <Text style={styles.editTitle}>Edit Profile</Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.label}>Name</Text>
          <TextInput
            style={styles.input}
            value={editForm.name}
            onChangeText={(text) => setEditForm({ ...editForm, name: text })}
          />

          <Text style={styles.label}>City</Text>
          <TextInput
            style={styles.input}
            value={editForm.city}
            onChangeText={(text) => setEditForm({ ...editForm, city: text })}
          />

          <Text style={styles.label}>Area</Text>
          <TextInput
            style={styles.input}
            value={editForm.area}
            onChangeText={(text) => setEditForm({ ...editForm, area: text })}
          />

          <Text style={styles.label}>Blood Type</Text>
          <TextInput
            style={styles.input}
            value={editForm.blood_type}
            onChangeText={(text) => setEditForm({ ...editForm, blood_type: text })}
            placeholder="e.g. B+"
          />
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={[styles.button, styles.cancelButton]} onPress={handleCancelEditing}>
            <Text style={styles.buttonText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.saveButton]} onPress={handleSaveProfile}>
            <Text style={styles.buttonText}>Save</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Profile Header */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>👤</Text>
        </View>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.location}>{user.blood_type || 'N/A'} • {user.city}, {user.area}</Text>
        <View style={styles.verifiedBadge}>
          <Text style={styles.verifiedText}>✓ Verified</Text>
        </View>
      </View>

      {/* Stats Row */}
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{user.lives_saved_count}</Text>
          <Text style={styles.statLabel}>Lives Saved</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, { color: colors.warning }]}>🔥 {user.donation_streak}</Text>
          <Text style={styles.statLabel}>Streak</Text>
        </View>
      </View>

      {/* Eligibility Status */}
      <View style={[styles.eligibilityCard, user.next_eligible_date ? styles.eligibleCard : styles.ineligibleCard]}>
        <Text style={styles.eligibilityIcon}>{user.next_eligible_date ? '✅' : '⏳'}</Text>
        <View>
          <Text style={[styles.eligibilityTitle, { color: user.next_eligible_date ? colors.cta : colors.warning }]}>
            {user.next_eligible_date ? 'Eligible to Donate' : 'Not Eligible Yet'}
          </Text>
          <Text style={styles.eligibilitySub}>
            {user.next_eligible_date ? `Next donation: ${new Date(user.next_eligible_date).toLocaleDateString()}` : 'Please check eligibility requirements.'}
          </Text>
        </View>
      </View>

      {/* Menu Items */}
      <View style={styles.menu}>
        {[
          { icon: '👤', label: 'Edit Profile', onPress: handleStartEditing },
          { icon: '🔔', label: 'Notifications', onPress: () => {} },
          { icon: '📍', label: 'Location Settings', onPress: () => {} },
          { icon: '🛡️', label: 'Privacy', onPress: () => {} },
          { icon: '❓', label: 'Help & Support', onPress: () => {} },
          { icon: '🗑️', label: 'Delete My Data', onPress: () => navigation.navigate('DeleteData') },
        ].map((item, index) => (
          <TouchableOpacity 
            key={index} 
            style={styles.menuItem}
            onPress={item.onPress}
          >
            <Text style={styles.menuIcon}>{item.icon}</Text>
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Text style={styles.menuArrow}>▶</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  centered: { justifyContent: 'center', alignItems: 'center' },
  header: { backgroundColor: colors.primary, padding: spacing.xl, alignItems: 'center' },
  avatar: { width: 72, height: 72, backgroundColor: colors.surface, borderRadius: 36, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.md },
  avatarText: { fontSize: 32 },
  name: { ...typography.h2, color: colors.surface },
  location: { ...typography.body, color: colors.surface, opacity: 0.9, marginBottom: spacing.sm },
  verifiedBadge: { backgroundColor: 'rgba(255,255,255,0.2)', paddingVertical: 4, paddingHorizontal: 12, borderRadius: 4 },
  verifiedText: { ...typography.caption, color: colors.surface },
  statsRow: { flexDirection: 'row', backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border },
  statItem: { flex: 1, padding: spacing.md, alignItems: 'center', borderRightWidth: 1, borderRightColor: colors.border },
  statNumber: { ...typography.h2, color: colors.primary },
  statLabel: { ...typography.caption, color: colors.text.muted },
  eligibilityCard: { flexDirection: 'row', alignItems: 'center', gap: 12, margin: spacing.md, padding: spacing.md, borderRadius: 12 },
  eligibleCard: { backgroundColor: '#D1FAE5' },
  ineligibleCard: { backgroundColor: '#FEF3C7' },
  eligibilityIcon: { fontSize: 24 },
  eligibilityTitle: { ...typography.body, fontWeight: '600' },
  eligibilitySub: { ...typography.bodySmall, color: colors.text.secondary },
  menu: { margin: spacing.md, backgroundColor: colors.surface, borderRadius: 12, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8 },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border },
  menuIcon: { fontSize: 20, marginRight: 12 },
  menuLabel: { ...typography.body, color: colors.text.primary, flex: 1 },
  menuArrow: { color: colors.text.muted },
  errorText: { ...typography.body, color: colors.error, marginBottom: spacing.md, textAlign: 'center' },
  retryButton: { backgroundColor: colors.primary, paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8 },
  retryButtonText: { color: colors.surface, ...typography.bodySmall, fontWeight: '600' },
  editHeader: { padding: spacing.xl, backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border },
  editTitle: { ...typography.h2, color: colors.text.primary },
  formContainer: { padding: spacing.xl },
  label: { ...typography.bodySmall, color: colors.text.secondary, marginBottom: 4 },
  input: { ...typography.body, backgroundColor: colors.background, padding: spacing.md, borderRadius: 8, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.border },
  buttonRow: { flexDirection: 'row', padding: spacing.xl, gap: spacing.md },
  button: { flex: 1, paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  cancelButton: { backgroundColor: colors.border },
  saveButton: { backgroundColor: colors.primary },
  buttonText: { color: colors.surface, ...typography.body, fontWeight: '600' },
});
