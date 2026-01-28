
import React from 'react';
import { Product, Transaction, TransactionType } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface DashboardProps {
  products: Product[];
  transactions: Transaction[];
}

const Dashboard: React.FC<DashboardProps> = ({ products, transactions }) => {
  const totalSales = transactions
    .filter(t => t.type !== TransactionType.RETURN)
    .reduce((acc, curr) => acc + curr.totalAmount, 0);
    
  const totalCash = transactions
    .filter(t => t.type === TransactionType.CASH)
    .reduce((acc, curr) => acc + curr.totalAmount, 0);

  const totalDue = transactions
    .filter(t => t.type === TransactionType.CREDIT)
    .reduce((acc, curr) => acc + curr.dueAmount, 0);

  const lowStockItems = products.filter(p => p.stock <= 10);
  const totalStockValue = products.reduce((acc, curr) => acc + (curr.stock * curr.costPrice), 0);

  const chartData = products.slice(0, 5).map(p => ({
    name: p.name,
    stock: p.stock
  }));

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-200 pb-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900">আজকের অবস্থা</h2>
          <p className="text-slate-500 text-lg">দোকানের বেচাকেনা ও স্টকের বর্তমান পরিস্থিতি</p>
        </div>
        <div className="flex gap-2">
          <span className="bg-blue-50 text-blue-700 border border-blue-100 px-5 py-2.5 rounded-xl text-md font-bold shadow-sm">
            📅 {new Date().toLocaleDateString('bn-BD', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </span>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="মোট বিক্রি" value={totalSales} suffix="৳" color="text-blue-700" bg="bg-blue-600" />
        <StatCard title="নগদ আয়" value={totalCash} suffix="৳" color="text-green-700" bg="bg-green-600" />
        <StatCard title="বাকি (বকেয়া)" value={totalDue} suffix="৳" color="text-red-700" bg="bg-red-600" />
        <StatCard title="মজুদ মালের দাম" value={totalStockValue} suffix="৳" color="text-indigo-700" bg="bg-indigo-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Stock Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold mb-8 text-slate-800 flex items-center gap-2">
            📊 প্রধান পণ্যের মজুদ পরিমাণ
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} />
                <YAxis tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  cursor={{fill: '#f8fafc'}}
                />
                <Bar dataKey="stock" radius={[6, 6, 0, 0]} barSize={40}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.stock < 10 ? '#ef4444' : '#3b82f6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Low Stock List */}
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
          <h3 className="text-xl font-bold mb-6 text-red-600 flex items-center gap-2">
            ⚠️ দ্রুত আনতে হবে ({lowStockItems.length})
          </h3>
          <div className="overflow-y-auto flex-1 max-h-72 pr-2">
            <div className="space-y-4">
              {lowStockItems.map(item => (
                <div key={item.id} className="flex justify-between items-center p-3 rounded-xl bg-red-50 border border-red-100">
                  <span className="font-bold text-slate-800">{item.name}</span>
                  <span className="bg-red-600 text-white px-3 py-1 rounded-lg text-xs font-black">
                    মাত্র {item.stock} {item.unit}
                  </span>
                </div>
              ))}
              {lowStockItems.length === 0 && (
                <div className="py-12 text-center text-slate-400 font-medium">সব পণ্যের পর্যাপ্ত মজুদ আছে।</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, suffix, color, bg }: any) => (
  <div className="p-8 rounded-2xl border border-slate-200 shadow-sm bg-white hover:shadow-lg transition-all duration-300">
    <p className="text-md font-bold text-slate-500 mb-2">{title}</p>
    <div className="flex items-baseline gap-1">
      <span className={`text-3xl font-black ${color}`}>{value.toLocaleString('bn-BD')}</span>
      <span className={`text-lg font-bold ${color}`}>{suffix}</span>
    </div>
    <div className={`mt-5 h-1.5 w-12 rounded-full ${bg} opacity-30`}></div>
  </div>
);

export default Dashboard;
