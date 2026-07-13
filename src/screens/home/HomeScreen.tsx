import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ScrollView, RefreshControl, ActivityIndicator } from 'react-native';
import { colors, typography, spacing } from '../../theme';
import { BloodRequest } from '../../types';
import RequestCard from './RequestCard';
import { RequestService } from '../../services/RequestService';
import { useAuth } from '../../contexts/AuthContext';

export default function HomeScreen({ navigation }: { navigation: any }) {
  const { user } = useAuth();
  const [requests, setRequests] = useState<BloodRequest[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedFilter, setSelectedFilter] = useState('All');
  
  const filters = ['All', 'A+', 'B+', 'O+', 'AB+', 'Critical', 'Urgent'];

  const fetchRequests = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await RequestService.fetchRequests({ status: 'open' });
      setRequests(data);
    } catch (err) {
      console.error('Failed to fetch requests:', err);
      setError('Failed to load requests. Please try again.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchRequests();
  };

  const filteredRequests = useMemo(() => {
    if (selectedFilter === 'All') return requests;
    
    if (['A+', 'B+', 'O+', 'AB+'].includes(selectedFilter)) {
      return requests.filter(r => r.blood_type_needed === selectedFilter);
    }
    
    if (selectedFilter === 'Critical') {
      return requests.filter(r => r.urgency === 'critical');
    }
    
    if (selectedFilter === 'Urgent') {
      return requests.filter(r => r.urgency === 'urgent' || r.urgency === 'critical');
    }
    
    return requests;
  }, [selectedFilter, requests]);

  const handlePledge = (requestId: string) => {
    navigation.navigate('RequestDetail', { requestId });
  };

  if (loading && !refreshing) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.livesSaved} accessibilityLabel="Lives saved counter">❤️ 12 Lives Saved</Text>
        </View>
        <TouchableOpacity 
          style={styles.availableButton}
          accessibilityRole="button"
          accessibilityLabel="Toggle availability"
        >
          <Text style={styles.availableText}>Available</Text>
        </TouchableOpacity>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filters} contentContainerStyle={styles.filtersContent}>
        {filters.map((filter) => (
          <TouchableOpacity 
            key={filter} 
            style={[styles.filterChip, selectedFilter === filter && styles.filterChipActive]}
            onPress={() => setSelectedFilter(filter)}
            accessibilityRole="button"
            accessibilityState={{ selected: selectedFilter === filter }}
          >
            <Text style={[styles.filterText, selectedFilter === filter && styles.filterTextActive]}>{filter}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {error ? (
        <View style={[styles.container, styles.centered]}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={onRefresh}>
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={filteredRequests}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <RequestCard 
              request={item} 
              onPress={() => navigation.navigate('RequestDetail', { requestId: item.id })} 
              onPledge={() => handlePledge(item.id)} 
            />
          )}
          contentContainerStyle={styles.list}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No requests found</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  centered: { justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.md, paddingTop: spacing.lg, backgroundColor: colors.surface },
  livesSaved: { ...typography.h3, color: colors.primary },
  availableButton: { backgroundColor: colors.cta, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20 },
  availableText: { ...typography.bodySmall, color: colors.surface, fontWeight: '600' },
  filters: { maxHeight: 50, backgroundColor: colors.surface },
  filtersContent: { paddingHorizontal: spacing.md, paddingBottom: spacing.sm, gap: spacing.sm },
  filterChip: { backgroundColor: colors.background, paddingVertical: 6, paddingHorizontal: 12, borderRadius: 20 },
  filterChipActive: { backgroundColor: colors.primary },
  filterText: { ...typography.bodySmall, color: colors.text.muted },
  filterTextActive: { color: colors.surface },
  list: { padding: spacing.md },
  emptyState: { padding: spacing.xl, alignItems: 'center' },
  emptyText: { ...typography.body, color: colors.text.muted },
  errorText: { ...typography.body, color: colors.error, textAlign: 'center', marginBottom: spacing.md },
  retryButton: { backgroundColor: colors.primary, paddingVertical: 8, paddingHorizontal: 20, borderRadius: 8 },
  retryText: { ...typography.bodySmall, color: colors.surface, fontWeight: '600' },
});
