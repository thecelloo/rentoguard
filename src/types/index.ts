export type RiskLevel = 'clean' | 'caution' | 'high_risk';
export type RentalStatus = 'active' | 'completed' | 'cancelled' | 'overdue';
export type PaymentStatus = 'pending' | 'paid' | 'partial' | 'overdue' | 'refunded';
export type ContractStatus = 'draft' | 'active' | 'completed' | 'terminated';
export type VehicleStatus = 'available' | 'rented' | 'maintenance' | 'inactive';
export type FuelType = 'gasoline' | 'diesel' | 'electric' | 'hybrid';

export interface Customer {
  id: string;
  firm_id: string;
  full_name: string;
  tc_hash?: string;
  passport_hash?: string;
  id_type: 'tc' | 'passport';
  phone: string;
  email?: string;
  address?: string;
  city?: string;
  birth_date?: string;
  license_number?: string;
  license_expiry?: string;
  risk_level: RiskLevel;
  risk_tags?: string[];
  notes?: string;
  created_at: string;
  updated_at: string;
  rental_count?: number;
}

export interface Vehicle {
  id: string;
  firm_id: string;
  plate: string;
  brand: string;
  model: string;
  year: number;
  color: string;
  fuel_type: FuelType;
  transmission: 'manual' | 'automatic';
  category: string;
  daily_rate: number;
  status: VehicleStatus;
  km: number;
  next_service_km?: number;
  insurance_expiry?: string;
  inspection_expiry?: string;
  notes?: string;
  image_url?: string;
  created_at: string;
}

export interface Rental {
  id: string;
  firm_id: string;
  customer_id: string;
  vehicle_id: string;
  customer?: Customer;
  vehicle?: Vehicle;
  start_date: string;
  end_date: string;
  actual_return_date?: string;
  pickup_km: number;
  return_km?: number;
  daily_rate: number;
  total_days: number;
  base_amount: number;
  extras_amount: number;
  discount_amount: number;
  total_amount: number;
  deposit_amount: number;
  status: RentalStatus;
  pickup_location?: string;
  return_location?: string;
  notes?: string;
  contract_id?: string;
  created_at: string;
}

export interface Contract {
  id: string;
  firm_id: string;
  rental_id: string;
  customer_id: string;
  contract_number: string;
  rental?: Rental;
  customer?: Customer;
  status: ContractStatus;
  signed_at?: string;
  signed_by?: string;
  pdf_url?: string;
  terms?: string;
  created_at: string;
}

export interface Payment {
  id: string;
  firm_id: string;
  rental_id: string;
  rental?: Rental;
  amount: number;
  method: 'cash' | 'credit_card' | 'bank_transfer' | 'online';
  status: PaymentStatus;
  paid_at?: string;
  due_date?: string;
  description?: string;
  invoice_number?: string;
  created_at: string;
}

export interface DashboardStats {
  total_rentals_active: number;
  total_rentals_today: number;
  revenue_this_month: number;
  revenue_last_month: number;
  vehicles_available: number;
  vehicles_total: number;
  customers_total: number;
  customers_high_risk: number;
  payments_overdue: number;
  payments_overdue_amount: number;
  rentals_returning_today: number;
  rentals_returning_this_week: number;
}
