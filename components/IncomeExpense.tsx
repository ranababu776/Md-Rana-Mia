
import React, { useState } from 'react';
import { Expense } from '../types';

interface IncomeExpenseProps {
  expenses: Expense[];
  onAdd: (e: Expense) => void;
  onDelete: (id: string) => void;
}

const IncomeExpense: React.FC<IncomeExpenseProps> = ({ expenses, onAdd, onDelete }) => {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ category: '', amount: 0, note: '' });

  const totalExpense = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      id: 'EXP-' + Date.now().toString().slice(-6),
      date: new Date().toISOString(),
      ...formData
    });
    setFormData({ category: '', amount: 0, note: '' });
    setShowModal(false);
  };

  const inputClass = "w-full border-2 border-slate-200 bg-slate-50 rounded-2xl p-4 outline-none focus:ring-4 focus:ring-blue-100 font-bold text-slate-900";

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900">আয় ও ব্যয় হিসাব</h2>
          <p className="text-slate-500 text-lg">দোকানের অন্যান্য খরচের তালিকা</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-4 rounded-2xl flex items-center gap-3 transition-all font-bold shadow-xl shadow-orange-100"
        >
          ➕ খরচ যোগ করুন
        </button>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
        <span className="text-xl font-bold text-slate-500">মোট খরচ (এই মাসে):</span>
        <span className="text-4xl font-black text-orange-600">{totalExpense.toLocaleString('bn-BD')} ৳</span>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr className="text-sm text-slate-600 font-black">
              <th className="px-8 py-5">তারিখ</th>
              <th className="px-6 py-5">বিভাগ</th>
              <th className="px-6 py-5">বিবরণ</th>
              <th className="px-6 py-5 text-right">পরিমাণ</th>
              <th className="px-8 py-5 text-center">অ্যাকশন</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {expenses.map(exp => (
              <tr key={exp.id} className="hover:bg-slate-50 transition">
                <td className="px-8 py-5 font-bold text-slate-500">{new Date(exp.date).toLocaleDateString('bn-BD')}</td>
                <td className="px-6 py-5"><span className="bg-orange-50 text-orange-700 px-3 py-1 rounded-lg font-bold">{exp.category}</span></td>
                <td className="px-6 py-5 text-slate-700 font-medium">{exp.note}</td>
                <td className="px-6 py-5 text-right font-black text-slate-900 text-lg">{exp.amount.toLocaleString('bn-BD')} ৳</td>
                <td className="px-8 py-5 text-center">
                  <button onClick={() => onDelete(exp.id)} className="text-red-400 hover:text-red-600 p-2">🗑️</button>
                </td>
              </tr>
            ))}
            {expenses.length === 0 && (
              <tr><td colSpan={5} className="py-20 text-center text-slate-400 font-bold italic">কোন খরচের রেকর্ড পাওয়া যায়নি।</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-[32px] w-full max-w-lg overflow-hidden shadow-2xl">
            <div className="bg-orange-600 p-8 text-white flex justify-between items-center">
              <h3 className="text-2xl font-black">নতুন খরচ লিখুন</h3>
              <button onClick={() => setShowModal(false)} className="text-3xl">×</button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-5">
              <div className="space-y-1">
                <label className="text-xs font-black text-slate-400 uppercase">খরচের ধরণ (যেমন: ভাড়া, বিদ্যুৎ)</label>
                <input required type="text" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className={inputClass} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-black text-slate-400 uppercase">টাকার পরিমাণ</label>
                <input required type="number" value={formData.amount || ''} onChange={e => setFormData({...formData, amount: Number(e.target.value)})} className={inputClass} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-black text-slate-400 uppercase">বিবরণ/নোট</label>
                <textarea value={formData.note} onChange={e => setFormData({...formData, note: e.target.value})} className={inputClass} rows={3} />
              </div>
              <button type="submit" className="w-full bg-orange-600 text-white font-black py-5 rounded-2xl text-xl shadow-xl shadow-orange-100">খরচ সেভ করুন</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default IncomeExpense;
