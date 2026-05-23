import React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing } from '../../constants/theme';
import { StatCard, SectionHeader } from '../../components/common';
export default function ReportsScreen() {
  return (
    <SafeAreaView style={{flex:1,backgroundColor:Colors.background.secondary}} edges={['bottom']}>
      <ScrollView contentContainerStyle={{padding:Spacing.base,gap:Spacing.base}}>
        <SectionHeader title='Bu Ay' />
        <View style={{flexDirection:'row',gap:Spacing.sm}}>
          <StatCard label='Toplam Gelir' value='₺0' style={{flex:1}} />
          <StatCard label='Kiralama Sayısı' value='0' style={{flex:1}} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
