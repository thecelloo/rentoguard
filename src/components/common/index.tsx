import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Colors, Typography, Spacing, Radius, Shadows } from '../../constants/theme';
import { RiskLevel } from '../../types';

// ─── Button ───────────────────────────────────────────────
interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

export function Button({ title, onPress, variant = 'primary', size = 'md', loading, disabled, style }: ButtonProps) {
  const bg = {
    primary: Colors.primary,
    secondary: Colors.background.tertiary,
    danger: Colors.danger,
    ghost: 'transparent',
  }[variant];

  const color = {
    primary: Colors.text.inverse,
    secondary: Colors.text.primary,
    danger: Colors.text.inverse,
    ghost: Colors.primary,
  }[variant];

  const height = { sm: 36, md: 44, lg: 52 }[size];
  const fontSize = { sm: Typography.size.sm, md: Typography.size.base, lg: Typography.size.md }[size];

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.button,
        { backgroundColor: bg, height, opacity: disabled ? 0.5 : 1 },
        variant === 'ghost' && { borderWidth: 1, borderColor: Colors.primary },
        style,
      ]}
      activeOpacity={0.75}
    >
      {loading ? (
        <ActivityIndicator color={color} size="small" />
      ) : (
        <Text style={[styles.buttonText, { color, fontSize }]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

// ─── Card ─────────────────────────────────────────────────
interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
}

export function Card({ children, style, onPress }: CardProps) {
  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={[styles.card, Shadows.sm, style]}>
        {children}
      </TouchableOpacity>
    );
  }
  return <View style={[styles.card, Shadows.sm, style]}>{children}</View>;
}

// ─── Badge / Risk Badge ───────────────────────────────────
interface BadgeProps {
  label: string;
  color?: string;
  bgColor?: string;
}

export function Badge({ label, color = Colors.text.secondary, bgColor = Colors.background.tertiary }: BadgeProps) {
  return (
    <View style={[styles.badge, { backgroundColor: bgColor }]}>
      <Text style={[styles.badgeText, { color }]}>{label}</Text>
    </View>
  );
}

export function RiskBadge({ level }: { level: RiskLevel }) {
  const map = {
    clean: { label: '✓ Temiz', color: Colors.risk.clean, bg: Colors.risk.cleanBg },
    caution: { label: '⚠ Dikkat', color: Colors.risk.caution, bg: Colors.risk.cautionBg },
    high_risk: { label: '⛔ Yüksek Risk', color: Colors.risk.high, bg: Colors.risk.highBg },
  };
  const { label, color, bg } = map[level];
  return <Badge label={label} color={color} bgColor={bg} />;
}

// ─── Stat Card ────────────────────────────────────────────
interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  accent?: string;
  style?: ViewStyle;
}

export function StatCard({ label, value, sub, accent, style }: StatCardProps) {
  return (
    <View style={[styles.statCard, style]}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={[styles.statValue, accent ? { color: accent } : {}]}>{value}</Text>
      {sub && <Text style={styles.statSub}>{sub}</Text>}
    </View>
  );
}

// ─── Section Header ───────────────────────────────────────
interface SectionHeaderProps {
  title: string;
  action?: string;
  onAction?: () => void;
}

export function SectionHeader({ title, action, onAction }: SectionHeaderProps) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action && (
        <TouchableOpacity onPress={onAction}>
          <Text style={styles.sectionAction}>{action}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

// ─── Empty State ──────────────────────────────────────────
interface EmptyStateProps {
  icon?: string;
  title: string;
  subtitle?: string;
  action?: string;
  onAction?: () => void;
}

export function EmptyState({ icon = '📭', title, subtitle, action, onAction }: EmptyStateProps) {
  return (
    <View style={styles.emptyState}>
      <Text style={styles.emptyIcon}>{icon}</Text>
      <Text style={styles.emptyTitle}>{title}</Text>
      {subtitle && <Text style={styles.emptySubtitle}>{subtitle}</Text>}
      {action && <Button title={action} onPress={onAction!} variant="ghost" style={{ marginTop: Spacing.lg }} />}
    </View>
  );
}

// ─── Divider ──────────────────────────────────────────────
export function Divider({ style }: { style?: ViewStyle }) {
  return <View style={[styles.divider, style]} />;
}

// ─── Info Row ─────────────────────────────────────────────
export function InfoRow({ label, value, valueStyle }: { label: string; value: string; valueStyle?: TextStyle }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={[styles.infoValue, valueStyle]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontWeight: Typography.weight.semibold,
    letterSpacing: 0.2,
  },
  card: {
    backgroundColor: Colors.background.card,
    borderRadius: Radius.lg,
    padding: Spacing.base,
    borderWidth: 0.5,
    borderColor: Colors.border.light,
  },
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radius.full,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: Typography.size.xs,
    fontWeight: Typography.weight.medium,
  },
  statCard: {
    backgroundColor: Colors.background.secondary,
    borderRadius: Radius.md,
    padding: Spacing.base,
    flex: 1,
  },
  statLabel: {
    fontSize: Typography.size.xs,
    color: Colors.text.secondary,
    marginBottom: 4,
  },
  statValue: {
    fontSize: Typography.size.xl,
    fontWeight: Typography.weight.bold,
    color: Colors.text.primary,
  },
  statSub: {
    fontSize: Typography.size.xs,
    color: Colors.text.tertiary,
    marginTop: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: Typography.size.md,
    fontWeight: Typography.weight.semibold,
    color: Colors.text.primary,
  },
  sectionAction: {
    fontSize: Typography.size.sm,
    color: Colors.primary,
    fontWeight: Typography.weight.medium,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing.section,
    paddingHorizontal: Spacing.xxl,
  },
  emptyIcon: { fontSize: 48, marginBottom: Spacing.md },
  emptyTitle: {
    fontSize: Typography.size.md,
    fontWeight: Typography.weight.semibold,
    color: Colors.text.primary,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  emptySubtitle: {
    fontSize: Typography.size.sm,
    color: Colors.text.secondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  divider: {
    height: 0.5,
    backgroundColor: Colors.border.light,
    marginVertical: Spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border.light,
  },
  infoLabel: {
    fontSize: Typography.size.sm,
    color: Colors.text.secondary,
    flex: 1,
  },
  infoValue: {
    fontSize: Typography.size.sm,
    color: Colors.text.primary,
    fontWeight: Typography.weight.medium,
    flex: 1,
    textAlign: 'right',
  },
});
