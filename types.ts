
export enum TransactionType {
  CASH = 'CASH',
  CREDIT = 'CREDIT',
  RETURN = 'RETURN'
}

export enum LedgerType {
  RECEIPT = 'RECEIPT',
  PAYMENT = 'PAYMENT'
}

export interface Product {
  id: string;
  name: string;
  category: string;
  stock: number;
  bostaStock?: number; // Number of bags
  weightPerBosta?: number; // Kg per bag
  price: number;
  costPrice: number;
  unit: string;
}

export interface SaleItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  total: number;
}

export interface Transaction {
  id: string;
  date: string;
  customerName: string;
  items: SaleItem[];
  totalAmount: number;
  paidAmount: number;
  dueAmount: number;
  type: TransactionType;
}

export interface Expense {
  id: string;
  date: string;
  category: string;
  amount: number;
  note: string;
}

export interface Purchase {
  id: string;
  date: string;
  supplier: string;
  items: SaleItem[];
  totalAmount: number;
}

export interface LedgerEntry {
  id: string;
  date: string;
  partyName: string;
  amount: number;
  type: LedgerType;
  note: string;
}
