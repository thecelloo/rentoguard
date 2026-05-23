import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { supabase } from '../../services/supabase';
import { useAuth } from '../../hooks/useAuth';
import { Card, Badge, EmptyState, RiskBadge } from '../../components/common';
import { Colors, Typography, Spacing, Radius } from '../../constants/theme';
import { Rental, RentalStatus } from '../../types';
import { format, differenceInDays } from 'date-fns';
import { tr } from 'date-fns/locale';

const STATUS_TABS: { label: string; value: RentalStatus | 'all' }[] = [
  { label: 'Tümü', value: 'all' },
  { label: 'Aktif', value: 'active' },
  { label: 'Tamamlanan', value: 'completed' },
  { label: 'Gecikmiş', value: 'overdue' },
  { label: 'İptal', value: 'cancelled' },
];

const STATUS_STYLE: Record<RentalStatus, { label: string; color: string; bg: string }> = {
  active: { label: 'Aktif', color: Colors.risk.clean, bg: Colors.risk.cleanBg },
  completed: { label: 'Tamamlandı', color: Colors.text.secondary, bg: Colors.background.tertiary },
  overdue: { label: 'Gecikmiş', color: Colors.risk.high, bg: Colors.risk.highBg },
  cancelled: { label: 'İptal', color: Colors.text.tertiary, bg: Colors.background.tertiary },
};

export default function RentalListScreen() {
  const { firmId } = useAuth();
  const navigation = useNavigation<any>();
  const [rentals, setRentals] = useState<Rental[]>([]);
  const [statusFilter, setStatusFilter] = useState<RentalStatus | 'all'>('all');

  useEffect(() => { fetchRentals(); }, [firmId, statusFilter]);

  async function fetchRentals() {
    if (!firmId) return;
    let query = supabase
      .from('rentals')
      .select('*, customer:customers(full_name, risk_level), vehicle:vehicles(plate, brand, model)')
      .eq('firm_id', firmId)
      .order('start_date', { ascending: false });
    if (statusFilter !== 'all') query = query.eq('status', statusFilter);
    const { data } = await query;
    if (data) setRentals(data as any);
  }

  const renderItem = ({ item }: { item: Rental }) => {
    const st = STATUS_STYLE[item.status];
    const daysLeft = differenceInDays(new Date(item.end_date), new Date());
    const isLate = item.status === 'active' && daysLeft < 0;

    return (
      <Card
        style={styles.card}
        onPress={() => navigation.navigate('RentalDetail', { id: item.id })}
      >
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.customerName}>{(item as any).customer?.full_name ?? '—'}</Text>
            <Text style={styles.vehicleLabel}>
              {(item as any).vehicle?.plate} · {(item as any).vehicle?.brand} {(item as any).vehicle?.model}
            </Text>
          </View>
          <Badge label={isLate ? `${Math.abs(daysLeft)} gün geçti` : st.label} color={isLate ? Colors.risk.high : st.color} bgColor={isLate ? Colors.risk.highBg : st.bg} />
        </View>

        <View style={styles.dateRow}>
          <View style={styles.dateBlock}>
            <Text style={styles.dateLabel}>Alış</Text>
            <Text style={styles.dateValue}>{format(new Date(item.start_date), 'dd MMM yyyy', { locale: tr })}</Text>
          </View>
          <Text style={styles.dateSep}>→</Text>
          <View style={styles.dateBlock}>
            <Text style={styles.dateLabel}>İade</Text>
            <Text style={[styles.dateValue, isLate && { color: Colors.risk.high }]}>
              {format(new Date(item.end_date), 'dd MMM yyyy', { locale: tr })}
            </Text>
          </View>
          <View style={styles.amountBlock}>
            <Text style={styles.amountLabel}>{item.total_days} gün</Text>
            <Text style={styles.amount}>₺{item.total_amount?.toLocaleString('tr-TR')}</Text>
          </View>
        </View>
      </Card>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {/* Status Tabs */}
      <View style={styles.tabs}>
        {STATUS_TABS.map(t => (
          <TouchableOpacity
            key={t.value}
            onPress={() => setStatusFilter(t.value)}
            style={[styles.tab, statusFilter === t.value && styles.tabActive]}
          >
            <Text style={[styles.tabText, statusFilter === t.value && styles.tabTextActive]}>{t.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={styles.newBtn}
        onPress={() => navigation.navigate('RentalForm')}
        activeOpacity={0.8}
      >
        <Text style={styles.newBtnText}>+ Yeni Kiralama</Text>
      </TouchableOpacity>

      <FlatList
        data={rentals}
        keyExtractor={i => i.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState icon="📋" title="Kiralama bulunamadı" action="Yeni Kiralama" onAction={() => navigation.navigate('RentalForm')} />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background.secondary },
  tabs: { flexDirection: 'row', backgroundColor: Colors.background.primary, borderBottomWidth: 0.5, borderBottomColor: Colors.border.light, paddingHorizontal: Spacing.base },
  tab: { paddingVertical: Spacing.md, paddingHorizontal: Spacing.sm, borderBottomWidth: 2, borderBottomColor: 'transparent', marginRight: Spacing.xs },
  tabActive: { borderBottomColor: Colors.primary },
  tabText: { fontSize: Typography.size.sm, color: Colors.text.secondary },
  tabTextActive: { color: Colors.primary, fontWeight: Typography.weight.semibold },
  newBtn: { margin: Spacing.base, backgroundColor: Colors.primary, borderRadius: Radius.md, height: 44, alignItems: 'center', justifyContent: 'center' },
  newBtnText: { color: Colors.text.inverse, fontSize: Typography.size.base, fontWeight: Typography.weight.semibold },
  list: { paddingHorizontal: Spacing.base, paddingBottom: Spacing.base, gap: Spacing.sm },
  card: {},
  header: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: Spacing.md },
  customerName: { fontSize: Typography.size.base, fontWeight: Typography.weight.semibold, color: Colors.text.primary },
  vehicleLabel: { fontSize: Typography.size.sm, color: Colors.text.secondary, marginTop: 2 },
  dateRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  dateBlock: { flex: 1 },
  dateLabel: { fontSize: Typography.size.xs, color: Colors.text.tertiary },
  dateValue: { fontSize: Typography.size.sm, fontWeight: Typography.weight.medium, color: Colors.text.primary, marginTop: 2 },
  dateSep: { color: Colors.text.tertiary, fontSize: Typography.size.base },
  amountBlock: { alignItems: 'flex-end' },
  amountLabel: { fontSize: Typography.size.xs, color: Colors.text.tertiary },
  amount: { fontSize: Typography.size.base, fontWeight: Typography.weight.bold, color: Colors.primary, marginTop: 2 },
});
