import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography } from '../../constants/theme';

// These are placeholder screens — implement with full detail forms in production

export function CustomerDetailScreen({ route }: any) {
  return (
    <View style={styles.center}>
      <Text style={styles.text}>Müşteri Detay</Text>
      <Text style={styles.sub}>ID: {route.params?.id}</Text>
    </View>
  );
}

export function CustomerFormScreen() {
  return (
    <View style={styles.center}>
      <Text style={styles.text}>Müşteri Formu</Text>
      <Text style={styles.sub}>TC/Pasaport, iletişim, lisans bilgileri</Text>
    </View>
  );
}

export default CustomerDetailScreen;
