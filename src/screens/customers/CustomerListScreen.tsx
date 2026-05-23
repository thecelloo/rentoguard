import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { supabase } from '../../services/supabase';
import { useAuth } from '../../hooks/useAuth';
import { Card, RiskBadge, EmptyState, Button } from '../../components/common';
import { Colors, Typography, Spacing, Radius } from '../../constants/theme';
import { Customer, RiskLevel } from '../../types';

const RISK_FILTERS: { label: string; value: RiskLevel | 'all' }[] = [
  { label: 'Tümü', value: 'all' },
  { label: '✓ Temiz', value: 'clean' },
  { label: '⚠ Dikkat', value: 'caution' },
  { label: '⛔ Yüksek', value: 'high_risk' },
];

export default function CustomerListScreen() {
  const { firmId } = useAuth();
  const navigation = useNavigation<any>();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState<RiskLevel | 'all'>('all');

  useEffect(() => { fetchCustomers(); }, [firmId, riskFilter]);

  async function fetchCustomers() {
    if (!firmId) return;
    setLoading(true);
    let query = supabase
      .from('customers')
      .select('*')
      .eq('firm_id', firmId)
      .order('full_name');

    if (riskFilter !== 'all') query = query.eq('risk_level', riskFilter);

    const { data } = await query;
    if (data) setCustomers(data as Customer[]);
    setLoading(false);
  }

  const filtered = customers.filter(c =>
    c.full_name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone?.includes(search) ||
    c.email?.toLowerCase().includes(search.toLowerCase())
  );

  const renderItem = ({ item }: { item: Customer }) => (
    <Card
      style={styles.card}
      onPress={() => navigation.navigate('CustomerDetail', { id: item.id })}
    >
      <View style={styles.cardRow}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{item.full_name.charAt(0).toUpperCase()}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{item.full_name}</Text>
          <Text style={styles.phone}>{item.phone}</Text>
          {item.email && <Text style={styles.email}>{item.email}</Text>}
        </View>
        <View style={styles.cardRight}>
          <RiskBadge level={item.risk_level} />
          {item.rental_count !== undefined && (
            <Text style={styles.rentalCount}>{item.rental_count} kiralama</Text>
          )}
        </View>
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {/* Search + Add */}
      <View style={styles.topBar}>
        <TextInput
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
          placeholder="İsim, telefon veya e-posta ara..."
          placeholderTextColor={Colors.text.tertiary}
        />
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => navigation.navigate('CustomerForm')}
        >
          <Text style={styles.addBtnText}>+</Text>
        </TouchableOpacity>
      </View>

      {/* Risk Filter Pills */}
      <View style={styles.filters}>
        {RISK_FILTERS.map(f => (
          <TouchableOpacity
            key={f.value}
            onPress={() => setRiskFilter(f.value)}
            style={[styles.filterPill, riskFilter === f.value && styles.filterPillActive]}
          >
            <Text style={[styles.filterText, riskFilter === f.value && styles.filterTextActive]}>
              {f.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={i => i.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="👥"
            title="Müşteri bulunamadı"
            subtitle="Yeni müşteri eklemek için + butonuna basın."
            action="Müşteri Ekle"
            onAction={() => navigation.navigate('CustomerForm')}
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background.secondary },
  topBar: { flexDirection: 'row', gap: Spacing.sm, padding: Spacing.base, backgroundColor: Colors.background.primary },
  searchInput: {
    flex: 1,
    height: 44,
    borderWidth: 1,
    borderColor: Colors.border.default,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.base,
    fontSize: Typography.size.base,
    color: Colors.text.primary,
    backgroundColor: Colors.background.secondary,
  },
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnText: { fontSize: 24, color: Colors.text.inverse, lineHeight: 28 },
  filters: { flexDirection: 'row', gap: Spacing.sm, paddingHorizontal: Spacing.base, paddingVertical: Spacing.sm, backgroundColor: Colors.background.primary, borderBottomWidth: 0.5, borderBottomColor: Colors.border.light },
  filterPill: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radius.full,
    backgroundColor: Colors.background.tertiary,
    borderWidth: 0.5,
    borderColor: Colors.border.light,
  },
  filterPillActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  filterText: { fontSize: Typography.size.sm, color: Colors.text.secondary },
  filterTextActive: { color: Colors.text.inverse, fontWeight: Typography.weight.medium },
  list: { padding: Spacing.base, gap: Spacing.sm },
  card: { marginBottom: 0 },
  cardRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: Radius.full,
    backgroundColor: Colors.primarySubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: Typography.size.md, fontWeight: Typography.weight.bold, color: Colors.primary },
  name: { fontSize: Typography.size.base, fontWeight: Typography.weight.semibold, color: Colors.text.primary },
  phone: { fontSize: Typography.size.sm, color: Colors.text.secondary, marginTop: 2 },
  email: { fontSize: Typography.size.xs, color: Colors.text.tertiary, marginTop: 1 },
  cardRight: { alignItems: 'flex-end', gap: 4 },
  rentalCount: { fontSize: Typography.size.xs, color: Colors.text.tertiary },
});
