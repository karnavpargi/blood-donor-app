import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { colors, typography, spacing } from '../../theme';

export default function ProfileScreen({ navigation }: any) {
  const userStats = {
    name: 'Amit Sharma',
    bloodType: 'B+',
    city: 'Mumbai, Andheri',
    donations: 12,
    livesSaved: 36,
    streak: 4,
    lastDonation: 'Mar 15, 2026',
    daysSinceDonation: 91,
    isEligible: true,
  };

  return (
    <ScrollView style={styles.container}>
      {/* Profile Header */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>👤</Text>
        </View>
        <Text style={styles.name}>{userStats.name}</Text>
        <Text style={styles.location}>{userStats.bloodType} • {userStats.city}</Text>
        <View style={styles.verifiedBadge}>
          <Text style={styles.verifiedText}>✓ Verified</Text>
        </View>
      </View>

      {/* Stats Row */}
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{userStats.donations}</Text>
          <Text style={styles.statLabel}>Donations</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, { color: colors.cta }]}>{userStats.livesSaved}</Text>
          <Text style={styles.statLabel}>Lives Saved</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, { color: colors.warning }]}>🔥 {userStats.streak}</Text>
          <Text style={styles.statLabel}>Streak</Text>
        </View>
      </View>

      {/* Eligibility Status */}
      <View style={[styles.eligibilityCard, userStats.isEligible ? styles.eligibleCard : styles.ineligibleCard]}>
        <Text style={styles.eligibilityIcon}>{userStats.isEligible ? '✅' : '⏳'}</Text>
        <View>
          <Text style={[styles.eligibilityTitle, { color: userStats.isEligible ? colors.cta : colors.warning }]}>
            {userStats.isEligible ? 'Eligible to Donate' : 'Not Eligible Yet'}
          </Text>
          <Text style={styles.eligibilitySub}>
            {userStats.isEligible ? 'Next donation: Today' : `Next donation: in ${90 - userStats.daysSinceDonation} days`}
          </Text>
        </View>
      </View>

      {/* 3-Month Rule Display */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Donation History</Text>
          <Text style={styles.cardSubtitle}>Last: {userStats.lastDonation}</Text>
        </View>
        <View style={styles.ruleRow}>
          <View>
            <Text style={styles.ruleLabel}>Days since last donation</Text>
            <Text style={styles.ruleValue}>{userStats.daysSinceDonation} days</Text>
          </View>
          <View style={[styles.ruleBadge, userStats.isEligible ? styles.badgeReady : styles.badgeWait]}>
            <Text style={[styles.badgeText, { color: userStats.isEligible ? colors.surface : colors.text.muted }]}>
              {userStats.isEligible ? '✓ Ready' : 'Wait'}
            </Text>
          </View>
        </View>
      </View>

      {/* Menu Items */}
      <View style={styles.menu}>
        {[
          { icon: '🔔', label: 'Notifications' },
          { icon: '📍', label: 'Location Settings' },
          { icon: '🛡️', label: 'Privacy' },
          { icon: '❓', label: 'Help & Support' },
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
  card: { backgroundColor: colors.surface, margin: spacing.md, padding: spacing.md, borderRadius: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.md },
  cardTitle: { ...typography.bodySmall, fontWeight: '600', color: colors.text.primary },
  cardSubtitle: { ...typography.caption, color: colors.text.muted },
  ruleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  ruleLabel: { ...typography.bodySmall, color: colors.text.secondary },
  ruleValue: { ...typography.h3, color: colors.cta },
  ruleBadge: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 },
  badgeReady: { backgroundColor: colors.cta },
  badgeWait: { backgroundColor: colors.border },
  badgeText: { ...typography.bodySmall, fontWeight: '600' },
  menu: { margin: spacing.md, backgroundColor: colors.surface, borderRadius: 12, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8 },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border },
  menuIcon: { fontSize: 20, marginRight: 12 },
  menuLabel: { ...typography.body, color: colors.text.primary, flex: 1 },
  menuArrow: { color: colors.text.muted },
});