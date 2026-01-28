
import React from 'react';
import { Transaction, TransactionType } from '../types';

interface TransactionsListProps {
  transactions: Transaction[];
}

const TransactionsList: React.FC<TransactionsListProps> = ({ transactions }) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">ট্রানজেকশন ইতিহাস</h2>
          <p className="text-slate-500">আপনার সমস্ত বেচাকেনার রেকর্ড</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr className="text-xs uppercase text-slate-500 font-semibold tracking-wider">
                <th className="px-6 py-4">তারিখ ও সময়</th>
                <th className="px-6 py-4">ক্রেতা / ID</th>
                <th className="px-6 py-4">ধরণ</th>
                <th className="px-6 py-4 text-right">মোট</th>
                <th className="px-6 py-4 text-right">জমা</th>
                <th className="px-6 py-4 text-right">বাকি</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-20 text-center text-slate-400 italic">কোন ট্রানজেকশন পাওয়া যায়নি।</td>
                </tr>
              ) : (
                transactions.map(t => (
                  <tr key={t.id} className="hover:bg-slate-50 transition">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-slate-800">
                        {new Date(t.date).toLocaleDateString('bn-BD')}
                      </div>
                      <div className="text-xs text-slate-400">
                        {new Date(t.date).toLocaleTimeString('bn-BD')}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-bold text-slate-700">{t.customerName}</div>
                      <div className="text-[10px] font-mono text-slate-400">{t.id}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                        t.type === TransactionType.CASH ? 'bg-green-100 text-green-700' :
                        t.type === TransactionType.CREDIT ? 'bg-red-100 text-red-700' :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {t.type === TransactionType.CASH ? 'নগদ' : t.type === TransactionType.CREDIT ? 'বাকি' : 'ফেরত'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right text-sm font-bold text-slate-800">{t.totalAmount} ৳</td>
                    <td className="px-6 py-4 text-right text-sm text-green-600 font-medium">{t.paidAmount} ৳</td>
                    <td className="px-6 py-4 text-right text-sm text-red-600 font-bold">{t.dueAmount} ৳</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TransactionsList;
