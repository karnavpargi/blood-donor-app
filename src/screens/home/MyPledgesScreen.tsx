import React, { useState, useEffect, useCallback } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  TouchableOpacity, 
  StyleSheet, 
  RefreshControl, 
  ActivityIndicator 
} from 'react-native';
import { colors, typography, spacing } from '../../theme';
import { Pledge } from '../../types';
import PledgeCard from './PledgeCard';
import { PledgeService } from '../../services/PledgeService';
import { useAuth } from '../../contexts/AuthContext';

export default function MyPledgesScreen({ navigation }: { navigation: any }) {
  const { user } = useAuth();
  const [pledges, setPledges] = useState<Pledge[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMyPledges = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await PledgeService.fetchMyPledges();
      setPledges(data);
    } catch (err) {
      console.error('Failed to fetch pledges:', err);
      setError('Failed to load your pledges. Please try again.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchMyPledges();
  }, [fetchMyPledges]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchMyPledges();
  };

  if (loading && !refreshing) {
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
        <TouchableOpacity style={styles.retryButton} onPress={onRefresh}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={pledges}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PledgeCard 
            pledge={item} 
            onPress={() => navigation.navigate('RequestDetail', { requestId: item.request!.id })} 
          />
        )}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl 
            refreshing={refreshing} 
            onRefresh={onRefresh} 
            tintColor={colors.primary} 
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No pledges found</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  centered: { justifyContent: 'center', alignItems: 'center' },
  list: { padding: spacing.md },
  emptyState: { padding: spacing.xl, alignItems: 'center' },
  emptyText: { ...typography.body, color: colors.text.muted },
  errorText: { ...typography.body, color: colors.error, textAlign: 'center', marginBottom: spacing.md },
  retryButton: { backgroundColor: colors.primary, paddingVertical: 8, paddingHorizontal: 20, borderRadius: 8 },
  retryText: { ...typography.bodySmall, color: colors.surface, fontWeight: '600' },
});
