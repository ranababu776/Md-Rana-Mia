
import React, { useState, useEffect } from 'react';
import { Transaction, Product, TransactionType, Expense, Purchase, LedgerEntry } from './types';
import Dashboard from './components/Dashboard';
import Inventory from './components/Inventory';
import Sales from './components/Sales';
import TransactionsList from './components/TransactionsList';
import AIInsights from './components/AIInsights';
import Reports from './components/Reports';
import IncomeExpense from './components/IncomeExpense';
import Purchases from './components/Purchases';
import ReceiptPayment from './components/ReceiptPayment';
import CashManagement from './components/CashManagement';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'menu' | 'dashboard' | 'inventory' | 'sales' | 'history' | 'ai' | 'reports' | 'income_expense' | 'purchase' | 'receipt_payment' | 'cash' | 'products'>('menu');
  
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('products');
    return saved ? JSON.parse(saved) : [];
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : [];
  });

  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem('expenses');
    return saved ? JSON.parse(saved) : [];
  });

  const [purchases, setPurchases] = useState<Purchase[]>(() => {
    const saved = localStorage.getItem('purchases');
    return saved ? JSON.parse(saved) : [];
  });

  const [ledger, setLedger] = useState<LedgerEntry[]>(() => {
    const saved = localStorage.getItem('ledger');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
    localStorage.setItem('transactions', JSON.stringify(transactions));
    localStorage.setItem('expenses', JSON.stringify(expenses));
    localStorage.setItem('purchases', JSON.stringify(purchases));
    localStorage.setItem('ledger', JSON.stringify(ledger));
  }, [products, transactions, expenses, purchases, ledger]);

  const handleNewTransaction = (transaction: Transaction) => {
    setTransactions([transaction, ...transactions]);
    const updatedProducts = products.map(p => {
      const soldItem = transaction.items.find(item => item.productId === p.id);
      if (soldItem) {
        return { 
          ...p, 
          stock: transaction.type === TransactionType.RETURN ? p.stock + soldItem.quantity : p.stock - soldItem.quantity 
        };
      }
      return p;
    });
    setProducts(updatedProducts);
  };

  const handleNewPurchase = (purchase: Purchase) => {
    setPurchases([purchase, ...purchases]);
    const updatedProducts = products.map(p => {
      const purchasedItem = purchase.items.find(item => item.productId === p.id);
      if (purchasedItem) {
        return { ...p, stock: p.stock + purchasedItem.quantity };
      }
      return p;
    });
    setProducts(updatedProducts);
  };

  const menuItems = [
    { id: 'cash', label: 'ক্যাশ', icon: '💰', color: 'bg-emerald-50 text-emerald-600' },
    { id: 'income_expense', label: 'আয় ও ব্যয়', icon: '⚖️', color: 'bg-orange-50 text-orange-600' },
    { id: 'inventory', label: 'ইনভেন্টরি', icon: '📦', color: 'bg-blue-50 text-blue-600' },
    { id: 'products', label: 'পণ্য', icon: '🛒', color: 'bg-purple-50 text-purple-600' },
    { id: 'receipt_payment', label: 'গ্রহন ও প্রদান', icon: '💸', color: 'bg-rose-50 text-rose-600' },
    { id: 'purchase', label: 'ক্রয়', icon: '🛍️', color: 'bg-indigo-50 text-indigo-600' },
    { id: 'reports', label: 'রিপোর্ট', icon: '📊', color: 'bg-amber-50 text-amber-600' },
    { id: 'sales', label: 'বিক্রয়', icon: '💵', color: 'bg-cyan-50 text-cyan-600' },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 font-sans">
      {/* Sidebar for Desktop */}
      <nav className="hidden md:flex w-72 bg-slate-900 text-white p-6 shrink-0 flex-col shadow-2xl z-10">
        <div className="mb-10 px-2 cursor-pointer" onClick={() => setActiveTab('menu')}>
          <h1 className="text-2xl font-black tracking-tight text-blue-400 italic">Grameen এন্টারপ্রাইজ</h1>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest font-bold">ডিজিটাল হিসাব খাতা</p>
        </div>
        
        <div className="space-y-2 flex-1 overflow-y-auto pr-2">
          <SidebarButton active={activeTab === 'menu'} onClick={() => setActiveTab('menu')} icon="🏠" label="মূল মেনু" />
          <SidebarButton active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} icon="📈" label="ড্যাশবোর্ড" />
          <div className="pt-4 pb-2 text-[10px] font-black text-slate-500 uppercase tracking-widest px-4">লেনদেন</div>
          <SidebarButton active={activeTab === 'sales'} onClick={() => setActiveTab('sales')} icon="💵" label="বিক্রয় (POS)" />
          <SidebarButton active={activeTab === 'purchase'} onClick={() => setActiveTab('purchase')} icon="🛍️" label="ক্রয়" />
          <SidebarButton active={activeTab === 'income_expense'} onClick={() => setActiveTab('income_expense')} icon="⚖️" label="আয় ও ব্যয়" />
          <SidebarButton active={activeTab === 'receipt_payment'} onClick={() => setActiveTab('receipt_payment')} icon="💸" label="গ্রহন ও প্রদান" />
          <div className="pt-4 pb-2 text-[10px] font-black text-slate-500 uppercase tracking-widest px-4">মালপত্র</div>
          <SidebarButton active={activeTab === 'inventory'} onClick={() => setActiveTab('inventory')} icon="📦" label="ইনভেন্টরি" />
          <SidebarButton active={activeTab === 'reports'} onClick={() => setActiveTab('reports')} icon="📊" label="রিপোর্ট" />
          <SidebarButton active={activeTab === 'ai'} onClick={() => setActiveTab('ai')} icon="✨" label="AI পরামর্শ" variant="indigo" />
        </div>

        <button 
          onClick={() => { if(confirm('আপনি কি লগআউট করতে চান?')) window.location.reload(); }}
          className="mt-6 flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-all font-bold"
        >
          <span>🚪</span> লগআউট
        </button>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-10 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {activeTab === 'menu' && (
            <div className="space-y-10 animate-in fade-in zoom-in-95 duration-300">
              <header className="text-center md:text-left mb-10">
                <h2 className="text-4xl font-black text-slate-900 mb-2">স্বাগতম!</h2>
                <p className="text-xl text-slate-500 font-bold">Grameen এন্টারপ্রাইজ - আপনার পূর্ণাঙ্গ ডিজিটাল সমাধান</p>
              </header>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                {menuItems.map((item) => (
                  <button 
                    key={item.id}
                    onClick={() => setActiveTab(item.id as any)}
                    className="flex flex-col items-center justify-center p-8 bg-white border border-slate-200 rounded-[32px] shadow-sm hover:shadow-2xl hover:border-blue-400 hover:-translate-y-1 transition-all group"
                  >
                    <div className={`text-4xl mb-4 p-5 rounded-2xl ${item.color} group-hover:scale-110 transition-transform`}>
                      {item.icon}
                    </div>
                    <span className="text-xl font-black text-slate-800">{item.label}</span>
                  </button>
                ))}
                <button 
                  onClick={() => { if(confirm('আপনি কি লগআউট করতে চান?')) window.location.reload(); }}
                  className="flex flex-col items-center justify-center p-8 bg-white border border-slate-200 rounded-[32px] shadow-sm hover:shadow-xl hover:border-red-200 transition-all group"
                >
                  <div className="text-4xl mb-4 p-5 rounded-2xl bg-red-50 text-red-600 group-hover:scale-110 transition-transform">
                    🚪
                  </div>
                  <span className="text-xl font-black text-slate-800">লগআউট</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'dashboard' && <Dashboard products={products} transactions={transactions} />}
          {activeTab === 'inventory' && <Inventory products={products} onAdd={p => setProducts([...products, p])} onUpdate={u => setProducts(products.map(p => p.id === u.id ? u : p))} onDelete={id => setProducts(products.filter(p => p.id !== id))} />}
          {activeTab === 'sales' && <Sales products={products} onTransaction={handleNewTransaction} />}
          {activeTab === 'income_expense' && <IncomeExpense expenses={expenses} onAdd={e => setExpenses([e, ...expenses])} onDelete={id => setExpenses(expenses.filter(e => e.id !== id))} />}
          {activeTab === 'purchase' && <Purchases products={products} onPurchase={handleNewPurchase} />}
          {activeTab === 'receipt_payment' && <ReceiptPayment ledger={ledger} onAdd={l => setLedger([l, ...ledger])} />}
          {activeTab === 'cash' && <CashManagement transactions={transactions} expenses={expenses} purchases={purchases} ledger={ledger} />}
          {activeTab === 'reports' && <Reports products={products} transactions={transactions} />}
          {activeTab === 'history' && <TransactionsList transactions={transactions} />}
          {activeTab === 'ai' && <AIInsights products={products} transactions={transactions} />}
          {activeTab === 'products' && <Inventory products={products} onAdd={()=>{}} onUpdate={()=>{}} onDelete={()=>{}} readonly />}
        </div>
      </main>
    </div>
  );
};

const SidebarButton = ({ active, onClick, icon, label, variant = 'blue' }: any) => {
  const activeClass = variant === 'indigo' ? 'bg-indigo-600' : 'bg-blue-600';
  return (
    <button 
      onClick={onClick}
      className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-4 transition-all duration-200 group ${active ? activeClass + ' shadow-lg shadow-black/20 text-white' : 'hover:bg-slate-800 text-slate-400'}`}
    >
      <span className="text-lg">{icon}</span>
      <span className="font-bold text-[15px]">{label}</span>
    </button>
  );
};

export default App;
