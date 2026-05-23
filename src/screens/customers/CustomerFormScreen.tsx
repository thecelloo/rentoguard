import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography } from '../../constants/theme';

export default function Screen({ route }: any) {
  return (
    <View style={{ flex:1, alignItems:'center', justifyContent:'center', backgroundColor: Colors.background.secondary }}>
      <Text style={{ fontSize: Typography.size.lg, fontWeight: Typography.weight.semibold, color: Colors.text.primary }}>Müşteri Formu</Text>
      <Text style={{ fontSize: Typography.size.sm, color: Colors.text.secondary, marginTop: 8 }}>TC/Pasaport, iletişim, lisans bilgileri</Text>
    </View>
  );
}
