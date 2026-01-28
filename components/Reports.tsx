
import React, { useState, useMemo } from 'react';
import { Product, Transaction, TransactionType } from '../types';

interface ReportsProps {
  products: Product[];
  transactions: Transaction[];
}

const Reports: React.FC<ReportsProps> = ({ products, transactions }) => {
  const [dateRange, setDateRange] = useState<'today' | 'week' | 'month' | 'all' | 'custom'>('today');
  const [customStart, setCustomStart] = useState<string>('');
  const [customEnd, setCustomEnd] = useState<string>('');

  const filteredTransactions = useMemo(() => {
    const now = new Date();
    const startOfDay = new Date(new Date().setHours(0, 0, 0, 0));
    const oneWeekAgo = new Date(new Date().setDate(now.getDate() - 7));
    const oneMonthAgo = new Date(new Date().setMonth(now.getMonth() - 1));

    return transactions.filter(t => {
      const tDate = new Date(t.date);
      if (dateRange === 'today') return tDate >= startOfDay;
      if (dateRange === 'week') return tDate >= oneWeekAgo;
      if (dateRange === 'month') return tDate >= oneMonthAgo;
      if (dateRange === 'custom') {
        if (!customStart || !customEnd) return false;
        const start = new Date(customStart);
        start.setHours(0, 0, 0, 0);
        const end = new Date(customEnd);
        end.setHours(23, 59, 59, 999);
        return tDate >= start && tDate <= end;
      }
      return true;
    });
  }, [transactions, dateRange, customStart, customEnd]);

  const reportData = useMemo(() => {
    let totalRevenue = 0;
    let totalCost = 0;
    let totalDue = 0;
    const productStats: Record<string, { quantity: number; revenue: number; cost: number }> = {};

    filteredTransactions.forEach(t => {
      if (t.type === TransactionType.RETURN) {
        t.items.forEach(item => {
          const product = products.find(p => p.id === item.productId);
          const cost = (product?.costPrice || 0) * item.quantity;
          totalRevenue -= item.total;
          totalCost -= cost;
        });
      } else {
        totalRevenue += t.totalAmount;
        totalDue += t.dueAmount;
        
        t.items.forEach(item => {
          const product = products.find(p => p.id === item.productId);
          const cost = (product?.costPrice || 0) * item.quantity;
          totalCost += cost;

          if (!productStats[item.productId]) {
            productStats[item.productId] = { quantity: 0, revenue: 0, cost: 0 };
          }
          productStats[item.productId].quantity += item.quantity;
          productStats[item.productId].revenue += item.total;
          productStats[item.productId].cost += cost;
        });
      }
    });

    return {
      totalRevenue,
      totalCost,
      totalProfit: totalRevenue - totalCost,
      totalDue,
      productPerformance: Object.entries(productStats).map(([id, stats]) => ({
        name: products.find(p => p.id === id)?.name || 'Unknown',
        ...stats,
        profit: stats.revenue - stats.cost
      })).sort((a, b) => b.profit - a.profit)
    };
  }, [filteredTransactions, products]);

  const customerDues = useMemo(() => {
    const dues: Record<string, number> = {};
    transactions.forEach(t => {
      if (t.dueAmount > 0) {
        dues[t.customerName] = (dues[t.customerName] || 0) + t.dueAmount;
      }
    });
    return Object.entries(dues).sort((a, b) => b[1] - a[1]);
  }, [transactions]);

  const downloadCSV = () => {
    const headers = ["Category", "Metric", "Value"];
    const summaryRows = [
      ["Summary", "Total Revenue", reportData.totalRevenue],
      ["Summary", "Total Cost", reportData.totalCost],
      ["Summary", "Net Profit", reportData.totalProfit],
      ["Summary", "Total Due", reportData.totalDue],
    ];

    const productHeaders = ["", "Product Name", "Quantity Sold", "Revenue", "Profit"];
    const productRows = reportData.productPerformance.map(p => [
      "Product Performance", p.name, p.quantity, p.revenue, p.profit
    ]);

    const customerHeaders = ["", "Customer Name", "Due Amount"];
    const customerRows = customerDues.map(([name, amount]) => [
      "Customer Dues", name, amount
    ]);

    const csvContent = [
      headers.join(","),
      ...summaryRows.map(r => r.join(",")),
      "",
      productHeaders.join(","),
      ...productRows.map(r => r.join(",")),
      "",
      customerHeaders.join(","),
      ...customerRows.map(r => r.join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Grameen_Report_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const StatBox = ({ label, value, colorClass }: { label: string; value: number; colorClass: string }) => (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
      <span className="text-sm font-bold text-slate-500 uppercase mb-2 tracking-wider">{label}</span>
      <span className={`text-3xl font-black ${colorClass}`}>{value.toLocaleString('bn-BD')} ৳</span>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-start justify-between gap-6 border-b border-slate-200 pb-8">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">ব্যবসায়িক রিপোর্ট</h2>
          <p className="text-slate-500 text-lg">আপনার বিক্রয় ও লাভ-ক্ষতির বিস্তারিত বিবরণ</p>
        </div>
        
        <div className="flex flex-col items-end gap-4">
          <div className="flex bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
            {(['today', 'week', 'month', 'all', 'custom'] as const).map(range => (
              <button
                key={range}
                onClick={() => setDateRange(range)}
                className={`px-4 py-2 rounded-xl text-sm font-black transition-all ${
                  dateRange === range ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                {range === 'today' ? 'আজ' : range === 'week' ? '৭ দিন' : range === 'month' ? '৩০ দিন' : range === 'custom' ? 'কাস্টম' : 'সব সময়'}
              </button>
            ))}
          </div>
          
          {dateRange === 'custom' && (
            <div className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-blue-100 shadow-xl shadow-blue-50/50 animate-in slide-in-from-top-2">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">শুরু</label>
                <input 
                  type="date" 
                  value={customStart} 
                  onChange={e => setCustomStart(e.target.value)}
                  className="bg-slate-50 border-2 border-slate-100 rounded-xl px-3 py-1.5 text-sm font-bold text-slate-900 outline-none focus:border-blue-300 transition-colors"
                />
              </div>
              <span className="text-slate-300 pt-4 font-black">→</span>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">শেষ</label>
                <input 
                  type="date" 
                  value={customEnd} 
                  onChange={e => setCustomEnd(e.target.value)}
                  className="bg-slate-50 border-2 border-slate-100 rounded-xl px-3 py-1.5 text-sm font-bold text-slate-900 outline-none focus:border-blue-300 transition-colors"
                />
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatBox label="মোট বিক্রয়" value={reportData.totalRevenue} colorClass="text-blue-600" />
        <StatBox label="পণ্যের ক্রয়মূল্য" value={reportData.totalCost} colorClass="text-slate-600" />
        <StatBox label="নিট লাভ" value={reportData.totalProfit} colorClass={reportData.totalProfit >= 0 ? 'text-green-600' : 'text-red-600'} />
        <StatBox label="মোট বকেয়া (এই সময়ে)" value={reportData.totalDue} colorClass="text-red-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top Products */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden flex flex-col">
          <div className="p-6 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
            <h3 className="text-xl font-black text-slate-800">সেরা লাভজনক পণ্য</h3>
            <span className="text-xs font-black text-slate-400 uppercase tracking-wider">র‍্যাঙ্কিং</span>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left">
              <thead className="bg-slate-50/50 text-xs font-black text-slate-400 uppercase tracking-widest">
                <tr>
                  <th className="px-6 py-4">পণ্যের নাম</th>
                  <th className="px-6 py-4 text-center">বিক্রয়</th>
                  <th className="px-6 py-4 text-right">মোট লাভ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {reportData.productPerformance.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="px-6 py-20 text-center text-slate-400 font-bold italic">কোন বিক্রয় পাওয়া যায়নি।</td>
                  </tr>
                ) : (
                  reportData.productPerformance.map((p, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 transition group">
                      <td className="px-6 py-4">
                        <div className="font-black text-slate-800 group-hover:text-blue-600 transition-colors">{p.name}</div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-lg">{p.quantity} টি</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="font-black text-green-600 text-lg">{p.profit.toLocaleString('bn-BD')} ৳</span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Customer Dues */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden flex flex-col">
          <div className="p-6 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
            <h3 className="text-xl font-black text-red-600">বকেয়া বা বাকি খাতা (সব সময়)</h3>
            <span className="text-xs font-black text-red-400 uppercase tracking-wider">বকেয়া সতর্কতা</span>
          </div>
          <div className="overflow-y-auto flex-1 max-h-[400px]">
            <table className="w-full text-left">
              <thead className="bg-slate-50/50 text-xs font-black text-slate-400 uppercase tracking-widest sticky top-0 bg-white/80 backdrop-blur-md">
                <tr>
                  <th className="px-6 py-4">ক্রেতার নাম</th>
                  <th className="px-6 py-4 text-right">বাকি পরিমাণ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {customerDues.length === 0 ? (
                  <tr>
                    <td colSpan={2} className="px-6 py-20 text-center text-slate-400 font-bold italic">কারো কাছে বকেয়া নেই!</td>
                  </tr>
                ) : (
                  customerDues.map(([name, amount], idx) => (
                    <tr key={idx} className="hover:bg-red-50/50 transition">
                      <td className="px-6 py-4">
                        <div className="font-black text-slate-800">{name}</div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="font-black text-red-600 text-2xl">{amount.toLocaleString('bn-BD')} ৳</span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 p-10 rounded-[40px] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden print:hidden">
        <div className="absolute top-0 right-0 p-20 opacity-5 scale-150 rotate-12">🖨️</div>
        <div className="space-y-3 text-center md:text-left relative z-10">
          <h4 className="text-3xl font-black italic text-blue-400 tracking-tight">রিপোর্ট প্রিন্ট বা ডাউনলোড</h4>
          <p className="text-slate-400 text-lg font-medium max-w-lg">আপনার ফিল্টার করা রিপোর্টটি প্রিন্ট করুন অথবা স্প্রেডশীট হিসেবে ডাউনলোড করুন।</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 relative z-10">
          <button 
            onClick={downloadCSV}
            className="bg-emerald-600 text-white font-black px-8 py-5 rounded-[24px] hover:bg-emerald-500 transition-all shadow-xl shadow-emerald-900/40 text-xl tracking-tight flex items-center gap-3"
          >
            📥 CSV ডাউনলোড
          </button>
          <button 
            onClick={() => window.print()}
            className="bg-blue-600 text-white font-black px-10 py-5 rounded-[24px] hover:bg-blue-500 transition-all shadow-xl shadow-blue-900/40 text-xl tracking-tight flex items-center gap-3"
          >
            🖨️ প্রিন্ট করুন
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reports;
