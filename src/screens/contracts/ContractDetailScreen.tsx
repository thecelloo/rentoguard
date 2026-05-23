import React from 'react';
import { View, Text } from 'react-native';
import { Colors, Typography } from '../../constants/theme';
export default function S() {
  return <View style={{flex:1,alignItems:'center',justifyContent:'center',backgroundColor:Colors.background.secondary}}><Text style={{fontSize:Typography.size.lg,color:Colors.text.primary}}>Sözleşme Detay</Text></View>;
}
