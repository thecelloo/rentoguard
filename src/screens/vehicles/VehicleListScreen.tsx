import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { supabase } from '../../services/supabase';
import { useAuth } from '../../hooks/useAuth';
import { Card, Badge, EmptyState } from '../../components/common';
import { Colors, Typography, Spacing, Radius } from '../../constants/theme';
import { Vehicle, VehicleStatus } from '../../types';

const STATUS_FILTERS: { label: string; value: VehicleStatus | 'all' }[] = [
  { label: 'Tümü', value: 'all' },
  { label: '✅ Müsait', value: 'available' },
  { label: '🔑 Kirada', value: 'rented' },
  { label: '🔧 Bakım', value: 'maintenance' },
];

const STATUS_LABELS: Record<VehicleStatus, { label: string; color: string; bg: string }> = {
  available: { label: 'Müsait', color: Colors.risk.clean, bg: Colors.risk.cleanBg },
  rented: { label: 'Kirada', color: Colors.info, bg: Colors.infoSubtle },
  maintenance: { label: 'Bakımda', color: Colors.risk.caution, bg: Colors.risk.cautionBg },
  inactive: { label: 'Pasif', color: Colors.text.tertiary, bg: Colors.background.tertiary },
};

export default function VehicleListScreen() {
  const { firmId } = useAuth();
  const navigation = useNavigation<any>();
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<VehicleStatus | 'all'>('all');

  useEffect(() => { fetchVehicles(); }, [firmId, statusFilter]);

  async function fetchVehicles() {
    if (!firmId) return;
    let query = supabase.from('vehicles').select('*').eq('firm_id', firmId).order('brand');
    if (statusFilter !== 'all') query = query.eq('status', statusFilter);
    const { data } = await query;
    if (data) setVehicles(data as Vehicle[]);
  }

  const filtered = vehicles.filter(v =>
    `${v.brand} ${v.model} ${v.plate}`.toLowerCase().includes(search.toLowerCase())
  );

  const renderItem = ({ item }: { item: Vehicle }) => {
    const st = STATUS_LABELS[item.status];
    return (
      <Card
        style={styles.card}
        onPress={() => navigation.navigate('VehicleDetail', { id: item.id })}
      >
        <View style={styles.cardRow}>
          <View style={styles.plateBox}>
            <Text style={styles.plate}>{item.plate}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.vehicleName}>{item.brand} {item.model}</Text>
            <Text style={styles.vehicleSub}>{item.year} · {item.color} · {item.fuel_type === 'gasoline' ? 'Benzin' : item.fuel_type === 'diesel' ? 'Dizel' : item.fuel_type === 'electric' ? 'Elektrik' : 'Hibrit'}</Text>
            <Text style={styles.km}>{item.km?.toLocaleString('tr-TR')} km</Text>
          </View>
          <View style={styles.cardRight}>
            <Badge label={st.label} color={st.color} bgColor={st.bg} />
            <Text style={styles.rate}>₺{item.daily_rate}/gün</Text>
          </View>
        </View>
      </Card>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.topBar}>
        <TextInput
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
          placeholder="Plaka, marka veya model ara..."
          placeholderTextColor={Colors.text.tertiary}
        />
        <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('VehicleForm')}>
          <Text style={styles.addBtnText}>+</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filters}>
        {STATUS_FILTERS.map(f => (
          <TouchableOpacity
            key={f.value}
            onPress={() => setStatusFilter(f.value)}
            style={[styles.filterPill, statusFilter === f.value && styles.filterPillActive]}
          >
            <Text style={[styles.filterText, statusFilter === f.value && styles.filterTextActive]}>{f.label}</Text>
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
          <EmptyState icon="🚗" title="Araç bulunamadı" action="Araç Ekle" onAction={() => navigation.navigate('VehicleForm')} />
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
  addBtn: { width: 44, height: 44, borderRadius: Radius.md, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' },
  addBtnText: { fontSize: 24, color: Colors.text.inverse, lineHeight: 28 },
  filters: { flexDirection: 'row', gap: Spacing.sm, paddingHorizontal: Spacing.base, paddingVertical: Spacing.sm, backgroundColor: Colors.background.primary, borderBottomWidth: 0.5, borderBottomColor: Colors.border.light },
  filterPill: { paddingHorizontal: Spacing.md, paddingVertical: 6, borderRadius: Radius.full, backgroundColor: Colors.background.tertiary, borderWidth: 0.5, borderColor: Colors.border.light },
  filterPillActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  filterText: { fontSize: Typography.size.sm, color: Colors.text.secondary },
  filterTextActive: { color: Colors.text.inverse, fontWeight: Typography.weight.medium },
  list: { padding: Spacing.base, gap: Spacing.sm },
  card: {},
  cardRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  plateBox: {
    backgroundColor: Colors.background.tertiary,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: Colors.border.default,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    minWidth: 80,
    alignItems: 'center',
  },
  plate: { fontSize: Typography.size.base, fontWeight: Typography.weight.bold, color: Colors.text.primary, letterSpacing: 1 },
  vehicleName: { fontSize: Typography.size.base, fontWeight: Typography.weight.semibold, color: Colors.text.primary },
  vehicleSub: { fontSize: Typography.size.sm, color: Colors.text.secondary, marginTop: 2 },
  km: { fontSize: Typography.size.xs, color: Colors.text.tertiary, marginTop: 2 },
  cardRight: { alignItems: 'flex-end', gap: 4 },
  rate: { fontSize: Typography.size.sm, fontWeight: Typography.weight.bold, color: Colors.primary },
});
