import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { supabase } from '../../services/supabase';
import { useAuth } from '../../hooks/useAuth';
import { StatCard, SectionHeader, Card, RiskBadge } from '../../components/common';
import { Colors, Typography, Spacing, Radius } from '../../constants/theme';
import { DashboardStats, Rental } from '../../types';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function DashboardScreen() {
  const { firmId, user, signOut } = useAuth();
  const navigation = useNavigation<any>();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentRentals, setRecentRentals] = useState<Rental[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => { fetchData(); }, [firmId]);

  async function fetchData() {
    if (!firmId) return;
    await Promise.all([fetchStats(), fetchRecentRentals()]);
  }

  async function fetchStats() {
    // In production, call a Supabase function for aggregated stats
    // Here we simulate with direct queries
    const [activeRentals, vehicles, customers, overduePayments] = await Promise.all([
      supabase.from('rentals').select('id', { count: 'exact' }).eq('firm_id', firmId).eq('status', 'active'),
      supabase.from('vehicles').select('id, status', { count: 'exact' }).eq('firm_id', firmId),
      supabase.from('customers').select('id, risk_level', { count: 'exact' }).eq('firm_id', firmId),
      supabase.from('payments').select('amount').eq('firm_id', firmId).eq('status', 'overdue'),
    ]);

    const available = vehicles.data?.filter(v => v.status === 'available').length ?? 0;
    const highRisk = customers.data?.filter(c => c.risk_level === 'high_risk').length ?? 0;
    const overdueAmt = overduePayments.data?.reduce((s, p) => s + p.amount, 0) ?? 0;

    setStats({
      total_rentals_active: activeRentals.count ?? 0,
      total_rentals_today: 0,
      revenue_this_month: 0,
      revenue_last_month: 0,
      vehicles_available: available,
      vehicles_total: vehicles.count ?? 0,
      customers_total: customers.count ?? 0,
      customers_high_risk: highRisk,
      payments_overdue: overduePayments.data?.length ?? 0,
      payments_overdue_amount: overdueAmt,
      rentals_returning_today: 0,
      rentals_returning_this_week: 0,
    });
  }

  async function fetchRecentRentals() {
    const { data } = await supabase
      .from('rentals')
      .select('*, customer:customers(full_name, risk_level), vehicle:vehicles(plate, brand, model)')
      .eq('firm_id', firmId)
      .order('created_at', { ascending: false })
      .limit(5);
    if (data) setRecentRentals(data as any);
  }

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  };

  const quickActions = [
    { icon: '➕', label: 'Yeni Kiralama', screen: 'Kiralamalar', sub: 'RentalForm' },
    { icon: '🔍', label: 'Risk Sorgula', screen: 'Müşteriler', sub: 'RiskQuery' },
    { icon: '🚗', label: 'Araç Ekle', screen: 'Araçlar', sub: 'VehicleForm' },
    { icon: '👤', label: 'Müşteri Ekle', screen: 'Müşteriler', sub: 'CustomerForm' },
  ];

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Günaydın';
    if (h < 18) return 'İyi günler';
    return 'İyi akşamlar';
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.primary} />}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{greeting()} 👋</Text>
            <Text style={styles.date}>
              {format(new Date(), 'dd MMMM yyyy, EEEE', { locale: tr })}
            </Text>
          </View>
          <TouchableOpacity onPress={signOut} style={styles.avatarBtn}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user?.email?.charAt(0).toUpperCase() ?? 'U'}
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Stats Grid */}
        <View style={styles.section}>
          <SectionHeader title="Genel Durum" />
          <View style={styles.statsGrid}>
            <StatCard
              label="Aktif Kiralama"
              value={stats?.total_rentals_active ?? '—'}
              accent={Colors.primary}
              style={{ flex: 1 }}
            />
            <StatCard
              label="Müsait Araç"
              value={stats ? `${stats.vehicles_available}/${stats.vehicles_total}` : '—'}
              style={{ flex: 1 }}
            />
          </View>
          <View style={[styles.statsGrid, { marginTop: Spacing.sm }]}>
            <StatCard
              label="Toplam Müşteri"
              value={stats?.customers_total ?? '—'}
              style={{ flex: 1 }}
            />
            {(stats?.customers_high_risk ?? 0) > 0 ? (
              <StatCard
                label="Yüksek Riskli"
                value={stats?.customers_high_risk ?? 0}
                accent={Colors.risk.high}
                style={{ flex: 1 }}
              />
            ) : (
              <StatCard
                label="Gecikmiş Ödeme"
                value={stats?.payments_overdue ?? '—'}
                accent={stats?.payments_overdue ? Colors.risk.caution : undefined}
                style={{ flex: 1 }}
              />
            )}
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <SectionHeader title="Hızlı İşlemler" />
          <View style={styles.actionsGrid}>
            {quickActions.map((a) => (
              <TouchableOpacity
                key={a.label}
                style={styles.actionBtn}
                onPress={() => navigation.navigate(a.screen, { screen: a.sub })}
                activeOpacity={0.7}
              >
                <Text style={styles.actionIcon}>{a.icon}</Text>
                <Text style={styles.actionLabel}>{a.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent Rentals */}
        <View style={[styles.section, { marginBottom: Spacing.xxl }]}>
          <SectionHeader
            title="Son Kiralamalar"
            action="Tümü"
            onAction={() => navigation.navigate('Kiralamalar')}
          />
          {recentRentals.length === 0 ? (
            <Text style={styles.emptyText}>Henüz kiralama bulunmuyor.</Text>
          ) : (
            recentRentals.map((r) => (
              <Card
                key={r.id}
                style={styles.rentalCard}
                onPress={() => navigation.navigate('Kiralamalar', { screen: 'RentalDetail', params: { id: r.id } })}
              >
                <View style={styles.rentalRow}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.rentalCustomer}>{(r as any).customer?.full_name ?? '—'}</Text>
                    <Text style={styles.rentalVehicle}>
                      {(r as any).vehicle?.plate} · {(r as any).vehicle?.brand} {(r as any).vehicle?.model}
                    </Text>
                    <Text style={styles.rentalDate}>
                      {format(new Date(r.start_date), 'dd MMM', { locale: tr })} →{' '}
                      {format(new Date(r.end_date), 'dd MMM yyyy', { locale: tr })}
                    </Text>
                  </View>
                  <View style={styles.rentalRight}>
                    <RiskBadge level={(r as any).customer?.risk_level ?? 'clean'} />
                    <Text style={styles.rentalAmount}>
                      ₺{r.total_amount?.toLocaleString('tr-TR')}
                    </Text>
                  </View>
                </View>
              </Card>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background.secondary },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.base,
    backgroundColor: Colors.background.primary,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border.light,
  },
  greeting: { fontSize: Typography.size.lg, fontWeight: Typography.weight.bold, color: Colors.text.primary },
  date: { fontSize: Typography.size.sm, color: Colors.text.secondary, marginTop: 2 },
  avatarBtn: {},
  avatar: {
    width: 40,
    height: 40,
    borderRadius: Radius.full,
    backgroundColor: Colors.primarySubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: Typography.size.base, fontWeight: Typography.weight.bold, color: Colors.primary },
  section: { padding: Spacing.base, marginTop: Spacing.sm },
  statsGrid: { flexDirection: 'row', gap: Spacing.sm },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  actionBtn: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: Colors.background.primary,
    borderRadius: Radius.lg,
    padding: Spacing.base,
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: Colors.border.light,
    gap: Spacing.sm,
  },
  actionIcon: { fontSize: 28 },
  actionLabel: { fontSize: Typography.size.sm, fontWeight: Typography.weight.medium, color: Colors.text.primary, textAlign: 'center' },
  rentalCard: { marginBottom: Spacing.sm },
  rentalRow: { flexDirection: 'row', gap: Spacing.sm },
  rentalCustomer: { fontSize: Typography.size.base, fontWeight: Typography.weight.semibold, color: Colors.text.primary },
  rentalVehicle: { fontSize: Typography.size.sm, color: Colors.text.secondary, marginTop: 2 },
  rentalDate: { fontSize: Typography.size.xs, color: Colors.text.tertiary, marginTop: 4 },
  rentalRight: { alignItems: 'flex-end', gap: Spacing.xs },
  rentalAmount: { fontSize: Typography.size.sm, fontWeight: Typography.weight.bold, color: Colors.primary },
  emptyText: { fontSize: Typography.size.sm, color: Colors.text.tertiary, textAlign: 'center', paddingVertical: Spacing.xl },
});
