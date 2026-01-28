
import React from 'react';
import { Transaction, Expense, Purchase, LedgerEntry, LedgerType } from '../types';

interface CashManagementProps {
  transactions: Transaction[];
  expenses: Expense[];
  purchases: Purchase[];
  ledger: LedgerEntry[];
}

const CashManagement: React.FC<CashManagementProps> = ({ transactions, expenses, purchases, ledger }) => {
  const cashInSales = transactions.reduce((acc, curr) => acc + curr.paidAmount, 0);
  const receipts = ledger.filter(l => l.type === LedgerType.RECEIPT).reduce((acc, curr) => acc + curr.amount, 0);
  const totalIn = cashInSales + receipts;

  const totalExpense = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const purchaseCosts = purchases.reduce((acc, curr) => acc + curr.totalAmount, 0);
  const payments = ledger.filter(l => l.type === LedgerType.PAYMENT).reduce((acc, curr) => acc + curr.amount, 0);
  const totalOut = totalExpense + purchaseCosts + payments;

  const netCash = totalIn - totalOut;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-black text-slate-900">ক্যাশ ইন হ্যান্ড (নগদ ক্যাশ)</h2>
        <p className="text-slate-500 text-lg">দোকানের বর্তমান নগদ টাকার হিসাব</p>
      </header>

      <div className="bg-slate-900 p-10 rounded-[40px] text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-center md:text-left">
            <p className="text-slate-400 font-bold uppercase tracking-widest mb-2">আপনার হাতে জমা ক্যাশ</p>
            <h3 className="text-6xl font-black text-blue-400">{netCash.toLocaleString('bn-BD')} ৳</h3>
          </div>
          <div className="flex gap-10">
            <div className="text-center">
              <p className="text-green-400 font-bold text-sm uppercase">মোট জমা (IN)</p>
              <p className="text-3xl font-black">{totalIn.toLocaleString('bn-BD')} ৳</p>
            </div>
            <div className="text-center">
              <p className="text-red-400 font-bold text-sm uppercase">মোট খরচ (OUT)</p>
              <p className="text-3xl font-black">{totalOut.toLocaleString('bn-BD')} ৳</p>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 p-20 opacity-10">
            <span className="text-9xl">💰</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <h4 className="text-xl font-black text-green-600 flex items-center gap-2">📥 টাকা আসার উৎস (Inflow)</h4>
          <div className="space-y-4">
            <div className="flex justify-between font-bold"><span>নগদ বিক্রি (Cash Sales):</span> <span>{cashInSales.toLocaleString('bn-BD')} ৳</span></div>
            <div className="flex justify-between font-bold"><span>বাকি আদায় (Receipts):</span> <span>{receipts.toLocaleString('bn-BD')} ৳</span></div>
          </div>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <h4 className="text-xl font-black text-red-600 flex items-center gap-2">📤 টাকা যাওয়ার উৎস (Outflow)</h4>
          <div className="space-y-4">
            <div className="flex justify-between font-bold"><span>দোকান খরচ (Expenses):</span> <span>{totalExpense.toLocaleString('bn-BD')} ৳</span></div>
            <div className="flex justify-between font-bold"><span>মাল কেনা (Purchases):</span> <span>{purchaseCosts.toLocaleString('bn-BD')} ৳</span></div>
            <div className="flex justify-between font-bold"><span>টাকা পরিশোধ (Payments):</span> <span>{payments.toLocaleString('bn-BD')} ৳</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CashManagement;
