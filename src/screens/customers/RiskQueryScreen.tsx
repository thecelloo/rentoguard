import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Crypto from 'expo-crypto';
import { supabase } from '../../services/supabase';
import { useAuth } from '../../hooks/useAuth';
import { Button, Card } from '../../components/common';
import { Colors, Typography, Spacing, Radius } from '../../constants/theme';
import { RiskLevel } from '../../types';

type IdType = 'tc' | 'passport';

interface QueryResult {
  risk_level: RiskLevel;
  tags: string[];
  report_count: number;
  last_report_date?: string;
}

const RISK_CONFIG = {
  clean: {
    icon: '✅',
    title: 'Temiz Kayıt',
    subtitle: 'Bu müşteri için risk kaydı bulunmuyor.',
    bg: Colors.risk.cleanBg,
    color: Colors.risk.clean,
  },
  caution: {
    icon: '⚠️',
    title: 'Dikkat Gerektiriyor',
    subtitle: 'Bu müşteri için bazı uyarı kayıtları mevcut.',
    bg: Colors.risk.cautionBg,
    color: Colors.risk.caution,
  },
  high_risk: {
    icon: '🚫',
    title: 'Yüksek Risk',
    subtitle: 'Bu müşteri için ciddi olumsuz kayıtlar bulunuyor.',
    bg: Colors.risk.highBg,
    color: Colors.risk.high,
  },
};

export default function RiskQueryScreen() {
  const { firmId } = useAuth();
  const [idType, setIdType] = useState<IdType>('tc');
  const [idValue, setIdValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<QueryResult | null>(null);
  const [queried, setQueried] = useState(false);

  async function hashId(value: string): Promise<string> {
    const digest = await Crypto.digestStringAsync(
      Crypto.CryptoDigestAlgorithm.SHA256,
      value.trim().replace(/\s/g, '')
    );
    return digest;
  }

  async function handleQuery() {
    if (!idValue.trim()) {
      Alert.alert('Hata', `${idType === 'tc' ? 'TC Kimlik' : 'Pasaport'} numarası giriniz.`);
      return;
    }
    if (idType === 'tc' && idValue.trim().length !== 11) {
      Alert.alert('Hata', 'TC Kimlik numarası 11 haneli olmalıdır.');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const hash = await hashId(idValue);
      const hashField = idType === 'tc' ? 'tc_hash' : 'passport_hash';

      // Query across all firms (zero-knowledge: only gets risk signal)
      const { data, error } = await supabase
        .from('customer_risk_reports')
        .select('risk_level, tags, created_at')
        .eq(hashField, hash);

      if (error) throw error;

      if (!data || data.length === 0) {
        setResult({ risk_level: 'clean', tags: [], report_count: 0 });
      } else {
        const hasHigh = data.some(r => r.risk_level === 'high_risk');
        const hasCaution = data.some(r => r.risk_level === 'caution');
        const allTags = [...new Set(data.flatMap(r => r.tags ?? []))];
        const dates = data.map(r => r.created_at).sort().reverse();

        setResult({
          risk_level: hasHigh ? 'high_risk' : hasCaution ? 'caution' : 'clean',
          tags: allTags,
          report_count: data.length,
          last_report_date: dates[0],
        });
      }
      setQueried(true);
    } catch (e: any) {
      Alert.alert('Sorgu Hatası', e.message ?? 'Bir hata oluştu.');
    }
    setLoading(false);
  }

  function handleReset() {
    setIdValue('');
    setResult(null);
    setQueried(false);
  }

  const riskCfg = result ? RISK_CONFIG[result.risk_level] : null;

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {/* Info Card */}
        <Card style={styles.infoCard}>
          <Text style={styles.infoText}>
            🔒 Sorgulama KVKK uyumludur. Kimlik numarası SHA-256 ile hashlenir, asla düz metin saklanmaz.
          </Text>
        </Card>

        {/* ID Type Toggle */}
        <View style={styles.toggleRow}>
          {(['tc', 'passport'] as IdType[]).map(t => (
            <TouchableOpacity
              key={t}
              style={[styles.toggleBtn, idType === t && styles.toggleBtnActive]}
              onPress={() => { setIdType(t); setIdValue(''); setResult(null); setQueried(false); }}
            >
              <Text style={[styles.toggleText, idType === t && styles.toggleTextActive]}>
                {t === 'tc' ? '🇹🇷 TC Kimlik' : '🌍 Pasaport'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Input */}
        <View style={styles.inputSection}>
          <Text style={styles.label}>
            {idType === 'tc' ? 'TC Kimlik Numarası' : 'Pasaport Numarası'}
          </Text>
          <TextInput
            style={styles.input}
            value={idValue}
            onChangeText={setIdValue}
            placeholder={idType === 'tc' ? '12345678901' : 'AB1234567'}
            placeholderTextColor={Colors.text.tertiary}
            keyboardType={idType === 'tc' ? 'number-pad' : 'default'}
            maxLength={idType === 'tc' ? 11 : 20}
            autoCapitalize="characters"
          />
        </View>

        <Button title="Risk Sorgula" onPress={handleQuery} loading={loading} />

        {/* Result */}
        {queried && result && riskCfg && (
          <Card style={[styles.resultCard, { backgroundColor: riskCfg.bg, borderColor: riskCfg.color }]}>
            <View style={styles.resultHeader}>
              <Text style={styles.resultIcon}>{riskCfg.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={[styles.resultTitle, { color: riskCfg.color }]}>{riskCfg.title}</Text>
                <Text style={styles.resultSubtitle}>{riskCfg.subtitle}</Text>
              </View>
            </View>

            {result.report_count > 0 && (
              <View style={styles.resultDetails}>
                <Text style={styles.reportCount}>{result.report_count} firma tarafından raporlanmış</Text>

                {result.tags.length > 0 && (
                  <View style={styles.tagsRow}>
                    {result.tags.map(tag => (
                      <View key={tag} style={[styles.tag, { backgroundColor: riskCfg.color + '20' }]}>
                        <Text style={[styles.tagText, { color: riskCfg.color }]}>{tag}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            )}
          </Card>
        )}

        {queried && (
          <Button title="Yeni Sorgu" onPress={handleReset} variant="ghost" style={{ marginTop: Spacing.md }} />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background.secondary },
  content: { padding: Spacing.base, gap: Spacing.base },
  infoCard: { backgroundColor: Colors.infoSubtle, borderColor: Colors.info },
  infoText: { fontSize: Typography.size.sm, color: Colors.info, lineHeight: 20 },
  toggleRow: { flexDirection: 'row', gap: Spacing.sm },
  toggleBtn: {
    flex: 1,
    height: 44,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border.default,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background.primary,
  },
  toggleBtnActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  toggleText: { fontSize: Typography.size.sm, fontWeight: Typography.weight.medium, color: Colors.text.secondary },
  toggleTextActive: { color: Colors.text.inverse },
  inputSection: { gap: Spacing.xs },
  label: { fontSize: Typography.size.sm, fontWeight: Typography.weight.medium, color: Colors.text.secondary },
  input: {
    height: 52,
    borderWidth: 1,
    borderColor: Colors.border.default,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.base,
    fontSize: Typography.size.lg,
    color: Colors.text.primary,
    backgroundColor: Colors.background.primary,
    letterSpacing: 2,
  },
  resultCard: { borderWidth: 1.5, marginTop: Spacing.md },
  resultHeader: { flexDirection: 'row', gap: Spacing.md, alignItems: 'flex-start' },
  resultIcon: { fontSize: 36 },
  resultTitle: { fontSize: Typography.size.lg, fontWeight: Typography.weight.bold },
  resultSubtitle: { fontSize: Typography.size.sm, color: Colors.text.secondary, marginTop: 4, lineHeight: 18 },
  resultDetails: { marginTop: Spacing.md, gap: Spacing.sm },
  reportCount: { fontSize: Typography.size.sm, color: Colors.text.secondary },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.xs },
  tag: { paddingHorizontal: Spacing.sm, paddingVertical: 4, borderRadius: Radius.full },
  tagText: { fontSize: Typography.size.xs, fontWeight: Typography.weight.medium },
});
