import React, { useState, useMemo } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { colors, typography, spacing } from '../../theme';
import { BloodRequest } from '../../types';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TabParamList, MainStackParamList } from '../../navigation/types';
import RequestCard from './RequestCard';

type HomeScreenProps = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'Home'>,
  NativeStackScreenProps<MainStackParamList>
>;

const mockRequests: BloodRequest[] = [
  {
    id: '1',
    user_id: 'user1',
    blood_type_needed: 'B+',
    city: 'Mumbai',
    area: 'Mulund',
    urgency: 'critical',
    time_window: 'Within 6 hours',
    status: 'open',
    hospital_name: 'Fortune Hospital',
    contact_preference: 'call',
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    user_id: 'user2',
    blood_type_needed: 'O-',
    city: 'Mumbai',
    area: 'Andheri East',
    urgency: 'urgent',
    time_window: 'Within 24 hours',
    status: 'open',
    hospital_name: null,
    contact_preference: 'chat',
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    user_id: 'user3',
    blood_type_needed: 'A+',
    city: 'Mumbai',
    area: 'Bandra',
    urgency: 'normal',
    time_window: 'Within 7 days',
    status: 'open',
    hospital_name: 'Lilavati Hospital',
    contact_preference: 'both',
    created_at: new Date().toISOString(),
  },
];

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const [refreshing, setRefreshing] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('All');
  
  const filters = ['All', 'A+', 'B+', 'O+', 'AB+', 'Critical', 'Urgent'];

  const filteredRequests = useMemo(() => {
    if (selectedFilter === 'All') return mockRequests;
    
    if (['A+', 'B+', 'O+', 'AB-'].includes(selectedFilter)) {
      return mockRequests.filter(r => r.blood_type_needed === selectedFilter);
    }
    
    if (selectedFilter === 'Critical') {
      return mockRequests.filter(r => r.urgency === 'critical');
    }
    
    if (selectedFilter === 'Urgent') {
      return mockRequests.filter(r => r.urgency === 'urgent' || r.urgency === 'critical');
    }
    
    return mockRequests;
  }, [selectedFilter]);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const handlePledge = (requestId: string) => {
    navigation.navigate('RequestDetail', { requestId });
  };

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
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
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
});