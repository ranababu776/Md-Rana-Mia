
import React, { useState } from 'react';
import { LedgerEntry, LedgerType } from '../types';

interface ReceiptPaymentProps {
  ledger: LedgerEntry[];
  onAdd: (l: LedgerEntry) => void;
}

const ReceiptPayment: React.FC<ReceiptPaymentProps> = ({ ledger, onAdd }) => {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ partyName: '', amount: 0, type: LedgerType.RECEIPT, note: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      id: 'LED-' + Date.now().toString().slice(-6),
      date: new Date().toISOString(),
      ...formData
    });
    setFormData({ partyName: '', amount: 0, type: LedgerType.RECEIPT, note: '' });
    setShowModal(false);
  };

  const inputClass = "w-full border-2 border-slate-200 bg-slate-50 rounded-2xl p-4 outline-none focus:ring-4 focus:ring-blue-100 font-bold text-slate-900";

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900">গ্রহন ও প্রদান</h2>
          <p className="text-slate-500 text-lg">বাকি আদায় বা টাকা পরিশোধের হিসাব</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-4 rounded-2xl flex items-center gap-3 transition-all font-bold shadow-xl shadow-rose-100"
        >
          ➕ এন্ট্রি যোগ করুন
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr className="text-sm text-slate-600 font-black">
              <th className="px-8 py-5">তারিখ</th>
              <th className="px-6 py-5">নাম/পার্টি</th>
              <th className="px-6 py-5 text-center">ধরণ</th>
              <th className="px-6 py-5">নোট</th>
              <th className="px-8 py-5 text-right">পরিমাণ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {ledger.map(entry => (
              <tr key={entry.id} className="hover:bg-slate-50 transition">
                <td className="px-8 py-5 font-bold text-slate-500">{new Date(entry.date).toLocaleDateString('bn-BD')}</td>
                <td className="px-6 py-5 font-black text-slate-800">{entry.partyName}</td>
                <td className="px-6 py-5 text-center">
                  <span className={`px-4 py-1 rounded-full text-xs font-black ${entry.type === LedgerType.RECEIPT ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {entry.type === LedgerType.RECEIPT ? 'আদায়' : 'পরিশোধ'}
                  </span>
                </td>
                <td className="px-6 py-5 text-slate-500">{entry.note}</td>
                <td className={`px-8 py-5 text-right font-black text-xl ${entry.type === LedgerType.RECEIPT ? 'text-green-600' : 'text-red-600'}`}>
                  {entry.type === LedgerType.RECEIPT ? '+' : '-'} {entry.amount.toLocaleString('bn-BD')} ৳
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-[32px] w-full max-w-lg overflow-hidden shadow-2xl">
            <div className="bg-rose-600 p-8 text-white flex justify-between items-center">
              <h3 className="text-2xl font-black">নতুন লেনদেন লিখুন</h3>
              <button onClick={() => setShowModal(false)} className="text-3xl">×</button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-5">
              <div className="flex gap-3 bg-slate-100 p-1 rounded-2xl">
                <button type="button" onClick={() => setFormData({...formData, type: LedgerType.RECEIPT})} className={`flex-1 py-3 font-black rounded-xl transition ${formData.type === LedgerType.RECEIPT ? 'bg-white text-green-600 shadow-sm' : 'text-slate-500'}`}>টাকা গ্রহন</button>
                <button type="button" onClick={() => setFormData({...formData, type: LedgerType.PAYMENT})} className={`flex-1 py-3 font-black rounded-xl transition ${formData.type === LedgerType.PAYMENT ? 'bg-white text-red-600 shadow-sm' : 'text-slate-500'}`}>টাকা প্রদান</button>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-black text-slate-400 uppercase">পার্টি বা কাস্টমারের নাম</label>
                <input required type="text" value={formData.partyName} onChange={e => setFormData({...formData, partyName: e.target.value})} className={inputClass} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-black text-slate-400 uppercase">টাকার পরিমাণ</label>
                <input required type="number" value={formData.amount || ''} onChange={e => setFormData({...formData, amount: Number(e.target.value)})} className={inputClass} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-black text-slate-400 uppercase">নোট</label>
                <input type="text" value={formData.note} onChange={e => setFormData({...formData, note: e.target.value})} className={inputClass} />
              </div>
              <button type="submit" className="w-full bg-rose-600 text-white font-black py-5 rounded-2xl text-xl shadow-xl shadow-rose-100">এন্ট্রি সেভ করুন</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReceiptPayment;
