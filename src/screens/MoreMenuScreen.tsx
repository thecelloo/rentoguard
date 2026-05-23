import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../hooks/useAuth';
import { Colors, Typography, Spacing, Radius } from '../constants/theme';

const MENU_ITEMS = [
  {
    section: 'İşlemler',
    items: [
      { icon: '📄', label: 'Sözleşmeler', screen: 'ContractList', sub: 'Kiralama sözleşmelerini görüntüle' },
      { icon: '💳', label: 'Ödemeler', screen: 'PaymentList', sub: 'Ödeme takibi ve faturalar' },
      { icon: '📊', label: 'Raporlar', screen: 'Reports', sub: 'Gelir ve kiralama analizleri' },
    ],
  },
  {
    section: 'Araçlar',
    items: [
      { icon: '🔍', label: 'Risk Sorgula', screen: 'RiskQuery', tab: 'Müşteriler', sub: 'KVKK uyumlu müşteri risk sorgusu' },
    ],
  },
];

export default function MoreMenuScreen() {
  const navigation = useNavigation<any>();
  const { user, signOut } = useAuth();

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView>
        {/* User Card */}
        <View style={styles.userCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user?.email?.charAt(0).toUpperCase() ?? 'U'}</Text>
          </View>
          <View>
            <Text style={styles.email}>{user?.email}</Text>
            <Text style={styles.role}>Firma Yöneticisi</Text>
          </View>
        </View>

        {MENU_ITEMS.map(section => (
          <View key={section.section} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.section}</Text>
            <View style={styles.sectionCard}>
              {section.items.map((item, idx) => (
                <TouchableOpacity
                  key={item.label}
                  style={[styles.menuItem, idx < section.items.length - 1 && styles.menuItemBorder]}
                  onPress={() => {
                    if (item.tab) {
                      navigation.navigate(item.tab, { screen: item.screen });
                    } else {
                      navigation.navigate(item.screen);
                    }
                  }}
                  activeOpacity={0.7}
                >
                  <Text style={styles.menuIcon}>{item.icon}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.menuLabel}>{item.label}</Text>
                    <Text style={styles.menuSub}>{item.sub}</Text>
                  </View>
                  <Text style={styles.chevron}>›</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        {/* Sign Out */}
        <View style={styles.section}>
          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.menuItem} onPress={signOut} activeOpacity={0.7}>
              <Text style={styles.menuIcon}>🚪</Text>
              <Text style={[styles.menuLabel, { color: Colors.danger }]}>Çıkış Yap</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.version}>RentoGuard v1.0 · KVKK Uyumlu</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background.secondary },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    margin: Spacing.base,
    backgroundColor: Colors.background.primary,
    padding: Spacing.base,
    borderRadius: Radius.lg,
    borderWidth: 0.5,
    borderColor: Colors.border.light,
  },
  avatar: { width: 48, height: 48, borderRadius: Radius.full, backgroundColor: Colors.primarySubtle, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: Typography.size.lg, fontWeight: Typography.weight.bold, color: Colors.primary },
  email: { fontSize: Typography.size.base, fontWeight: Typography.weight.semibold, color: Colors.text.primary },
  role: { fontSize: Typography.size.sm, color: Colors.text.secondary, marginTop: 2 },
  section: { marginHorizontal: Spacing.base, marginBottom: Spacing.md },
  sectionTitle: { fontSize: Typography.size.xs, fontWeight: Typography.weight.semibold, color: Colors.text.tertiary, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: Spacing.sm },
  sectionCard: { backgroundColor: Colors.background.primary, borderRadius: Radius.lg, borderWidth: 0.5, borderColor: Colors.border.light, overflow: 'hidden' },
  menuItem: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.base },
  menuItemBorder: { borderBottomWidth: 0.5, borderBottomColor: Colors.border.light },
  menuIcon: { fontSize: 24, width: 32, textAlign: 'center' },
  menuLabel: { fontSize: Typography.size.base, fontWeight: Typography.weight.medium, color: Colors.text.primary },
  menuSub: { fontSize: Typography.size.xs, color: Colors.text.tertiary, marginTop: 2 },
  chevron: { fontSize: 22, color: Colors.text.tertiary },
  version: { textAlign: 'center', fontSize: Typography.size.xs, color: Colors.text.tertiary, paddingVertical: Spacing.xl },
});
