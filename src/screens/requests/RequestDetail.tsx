import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, Linking } from 'react-native';
import { colors, typography, spacing } from '../../theme';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../supabase/client';
import { BloodRequest, Pledge } from '../../types';

interface Props {
  route: any;
  navigation: any;
}

export default function RequestDetailScreen({ route, navigation }: Props) {
  const { requestId } = route.params;
  const { user } = useAuth();
  const [request, setRequest] = useState<BloodRequest | null>(null);
  const [selectedPledge, setSelectedPledge] = useState<Pledge | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequestDetails();
  }, [requestId]);

  const fetchRequestDetails = async () => {
    setLoading(true);
    try {
      // 1. Fetch the request
      const { data: requestData, error: requestError } = await supabase
        .from('blood_requests')
        .select('*, user:user_id(name, phone, blood_type, city, area)')
        .eq('id', requestId)
        .single();

      if (requestError) throw requestError;
      setRequest(requestData as any);

      // 2. If the current user is the owner of the request, check if they have selected a donor
      if (user && requestData.user_id === user.id) {
        const { data: pledgeData } = await supabase
          .from('pledges')
          .select('*')
          .eq('request_id', requestId)
          .eq('status', 'selected')
          .single();
        
        setSelectedPledge(pledgeData as any);
      }
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsApp = (phone: string) => {
    const message = encodeURIComponent(`Hi, I'm responding to your blood request on the app!`);
    Linking.openURL(`whatsapp://send?phone=${phone}&text=${message}`);
  };

  if (loading || !request) {
    return (
      <View style={styles.centered}>
        <Text>{'Loading...'}</Text>
      </View>
    );
  }

  const isRequester = user?.id === request.user_id;
  const isDonorSelected = selectedPledge !== null;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Request Details</Text>
        <View style={{ width: 50 }} /> 
      </View>

      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.label}>Blood Type Needed</Text>
          <Text style={styles.value}>{request.blood_type_needed}</Text>

          <Text style={styles.label}>Urgency</Text>
          <Text style={[styles.value, { color: request.urgency === 'critical' ? colors.urgent.critical : colors.text.primary }]}>
            {request.urgency.toUpperCase()}
          </Text>

          <Text style={styles.label}>Location</Text>
          <Text style={styles.value}>{request.city}, {request.area}</Text>

          <Text style={styles.label}>Time Window</Text>
          <Text style={styles.value}>{request.time_window}</Text>

          <Text style={styles.label}>Hospital (Optional)</Text>
          <Text style={styles.value}>{request.hospital_name || 'Not specified'}</Text>
        </View>

        {/* Hand-off Section */}
        {isRequester && isDonorSelected && (
          <View style={[styles.card, styles.contactCard]}>
            <Text style={styles.contactTitle}>Donor Selected! ✅</Text>
            <Text style={styles.contactSub}>You can now contact the donor directly.</Text>
            
            <View style={styles.contactInfoRow}>
              <Text style={styles.contactLabel}>Name:</Text>
              <Text style={styles.contactValue}>{selectedPledge?.donor?.name || 'Unknown'}</Text>
            </View>

            <TouchableOpacity 
              style={styles.whatsappButton}
              onPress={() => handleWhatsApp(selectedPledge?.donor?.phone || '')}
            >
              <Text style={styles.whatsappButtonText}>💬 Chat on WhatsApp</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Donor view: if they are the donor of the selected pledge */}
        {user && selectedPledge?.donor_id === user.id && (
          <View style={[styles.card, styles.contactCard]}>
            <Text style={styles.contactTitle}>Requester Selected You! ✅</Text>
            <Text style={styles.contactSub}>The requester has accepted your pledge.</Text>

            <View style={styles.contactInfoRow}>
              <Text style={styles.contactLabel}>Requester Name:</Text>
              <Text style={styles.contactValue}>{request.user?.name}</Text>
            </View>

            <TouchableOpacity 
              style={styles.whatsappButton}
              onPress={() => handleWhatsApp(request.user?.phone || '')}
            >
              <Text style={styles.whatsappButtonText}>💬 Chat on WhatsApp</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: spacing.md, backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border },
  backButton: { color: colors.primary, fontSize: 16 },
  headerTitle: { ...typography.h3, color: colors.text.primary },
  content: { padding: spacing.md },
  card: { backgroundColor: colors.surface, padding: spacing.lg, borderRadius: 12, marginBottom: spacing.md, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8 },
  label: { ...typography.caption, color: colors.text.muted, marginBottom: 4 },
  value: { ...typography.body, color: colors.text.primary, marginBottom: spacing.md, fontWeight: '600' },
  contactCard: { backgroundColor: '#EBFDF5', borderColor: '#10B981', borderWidth: 1 },
  contactTitle: { ...typography.h3, color: '#065F46', marginBottom: 4 },
  contactSub: { ...typography.bodySmall, color: '#065F46', marginBottom: spacing.md },
  contactInfoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md },
  contactLabel: { ...typography.bodySmall, color: '#065F46', marginRight: 8 },
  contactValue: { ...typography.body, color: '#065F46', fontWeight: '700' },
  whatsappButton: { backgroundColor: '#25D366', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  whatsappButtonText: { color: '#FFF', ...typography.body, fontWeight: 'bold' },
});
