import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Colors, Typography } from '../constants/theme';

// Customers
import CustomerListScreen from '../screens/customers/CustomerListScreen';
import CustomerDetailScreen from '../screens/customers/CustomerDetailScreen';
import CustomerFormScreen from '../screens/customers/CustomerFormScreen';
import RiskQueryScreen from '../screens/customers/RiskQueryScreen';

// Vehicles
import VehicleListScreen from '../screens/vehicles/VehicleListScreen';
import VehicleDetailScreen from '../screens/vehicles/VehicleDetailScreen';
import VehicleFormScreen from '../screens/vehicles/VehicleFormScreen';

// Rentals
import RentalListScreen from '../screens/rentals/RentalListScreen';
import RentalDetailScreen from '../screens/rentals/RentalDetailScreen';
import RentalFormScreen from '../screens/rentals/RentalFormScreen';

// More (Contracts, Payments, Reports)
import MoreMenuScreen from '../screens/MoreMenuScreen';
import ContractListScreen from '../screens/contracts/ContractListScreen';
import ContractDetailScreen from '../screens/contracts/ContractDetailScreen';
import PaymentListScreen from '../screens/payments/PaymentListScreen';
import PaymentDetailScreen from '../screens/payments/PaymentDetailScreen';
import ReportsScreen from '../screens/reports/ReportsScreen';

const sharedHeaderOptions = {
  headerStyle: { backgroundColor: Colors.background.primary },
  headerTintColor: Colors.primary,
  headerTitleStyle: { fontSize: Typography.size.md, fontWeight: Typography.weight.semibold },
  headerShadowVisible: false,
  headerBackTitleVisible: false,
};

const CustomerStack = createNativeStackNavigator();
export function CustomersNavigator() {
  return (
    <CustomerStack.Navigator screenOptions={sharedHeaderOptions}>
      <CustomerStack.Screen name="CustomerList" component={CustomerListScreen} options={{ title: 'Müşteriler' }} />
      <CustomerStack.Screen name="CustomerDetail" component={CustomerDetailScreen} options={{ title: 'Müşteri Detay' }} />
      <CustomerStack.Screen name="CustomerForm" component={CustomerFormScreen} options={{ title: 'Müşteri Ekle / Düzenle' }} />
      <CustomerStack.Screen name="RiskQuery" component={RiskQueryScreen} options={{ title: 'Risk Sorgula' }} />
    </CustomerStack.Navigator>
  );
}

const VehicleStack = createNativeStackNavigator();
export function VehiclesNavigator() {
  return (
    <VehicleStack.Navigator screenOptions={sharedHeaderOptions}>
      <VehicleStack.Screen name="VehicleList" component={VehicleListScreen} options={{ title: 'Araçlar' }} />
      <VehicleStack.Screen name="VehicleDetail" component={VehicleDetailScreen} options={{ title: 'Araç Detay' }} />
      <VehicleStack.Screen name="VehicleForm" component={VehicleFormScreen} options={{ title: 'Araç Ekle / Düzenle' }} />
    </VehicleStack.Navigator>
  );
}

const RentalStack = createNativeStackNavigator();
export function RentalsNavigator() {
  return (
    <RentalStack.Navigator screenOptions={sharedHeaderOptions}>
      <RentalStack.Screen name="RentalList" component={RentalListScreen} options={{ title: 'Kiralamalar' }} />
      <RentalStack.Screen name="RentalDetail" component={RentalDetailScreen} options={{ title: 'Kiralama Detay' }} />
      <RentalStack.Screen name="RentalForm" component={RentalFormScreen} options={{ title: 'Yeni Kiralama' }} />
    </RentalStack.Navigator>
  );
}

const MoreStack = createNativeStackNavigator();
export function MoreNavigator() {
  return (
    <MoreStack.Navigator screenOptions={sharedHeaderOptions}>
      <MoreStack.Screen name="MoreMenu" component={MoreMenuScreen} options={{ title: 'Daha Fazla' }} />
      <MoreStack.Screen name="ContractList" component={ContractListScreen} options={{ title: 'Sözleşmeler' }} />
      <MoreStack.Screen name="ContractDetail" component={ContractDetailScreen} options={{ title: 'Sözleşme Detay' }} />
      <MoreStack.Screen name="PaymentList" component={PaymentListScreen} options={{ title: 'Ödemeler' }} />
      <MoreStack.Screen name="PaymentDetail" component={PaymentDetailScreen} options={{ title: 'Ödeme Detay' }} />
      <MoreStack.Screen name="Reports" component={ReportsScreen} options={{ title: 'Raporlar' }} />
    </MoreStack.Navigator>
  );
}

export default {};
