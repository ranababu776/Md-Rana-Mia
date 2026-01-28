
import React, { useState } from 'react';
import { Product, SaleItem, Transaction, TransactionType } from '../types';

interface SalesProps {
  products: Product[];
  onTransaction: (t: Transaction) => void;
}

const Sales: React.FC<SalesProps> = ({ products, onTransaction }) => {
  const [cart, setCart] = useState<SaleItem[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [saleType, setSaleType] = useState<TransactionType>(TransactionType.CASH);
  const [paidAmount, setPaidAmount] = useState<number>(0);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) && p.stock > 0
  );

  const addToCart = (product: Product) => {
    const existing = cart.find(item => item.productId === product.id);
    if (existing) {
      if (existing.quantity >= product.stock) {
        alert("দুঃখিত, স্টকের চেয়ে বেশি বিক্রি সম্ভব নয়!");
        return;
      }
      setCart(cart.map(item => item.productId === product.id 
        ? { ...item, quantity: item.quantity + 1, total: (item.quantity + 1) * item.price } 
        : item
      ));
    } else {
      setCart([...cart, {
        productId: product.id,
        productName: product.name,
        quantity: 1,
        price: product.price,
        total: product.price
      }]);
    }
  };

  const removeFromCart = (productId: string) => {
    setCart(cart.filter(item => item.productId !== productId));
  };

  const totalAmount = cart.reduce((acc, curr) => acc + curr.total, 0);
  const dueAmount = saleType === TransactionType.CREDIT ? Math.max(0, totalAmount - paidAmount) : 0;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    if (saleType === TransactionType.CREDIT && !customerName) {
      alert("বাকি বিক্রয়ের জন্য ক্রেতার নাম অবশ্যই দিতে হবে।");
      return;
    }

    const transaction: Transaction = {
      id: 'LEN-' + Date.now().toString().slice(-6),
      date: new Date().toISOString(),
      customerName: customerName || 'সাধারণ ক্রেতা',
      items: [...cart],
      totalAmount,
      paidAmount: saleType === TransactionType.CASH ? totalAmount : paidAmount,
      dueAmount,
      type: saleType
    };

    onTransaction(transaction);
    setCart([]);
    setCustomerName('');
    setPaidAmount(0);
    setSaleType(TransactionType.CASH);
    alert("বেচাকেনা সফলভাবে সম্পন্ন হয়েছে!");
  };

  const inputClass = "w-full border-2 border-slate-200 bg-slate-50 rounded-2xl p-4 outline-none focus:ring-4 focus:ring-blue-100 font-bold text-slate-900 transition-all placeholder:text-slate-400";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Product Selection */}
      <div className="lg:col-span-8 space-y-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="relative">
            <span className="absolute inset-y-0 left-5 flex items-center text-slate-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </span>
            <input 
              type="text" 
              placeholder="পণ্যের নাম লিখে খুঁজুন..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full border-2 border-slate-200 bg-slate-50 rounded-2xl py-4 pl-14 pr-6 outline-none focus:ring-4 focus:ring-blue-100 focus:bg-white text-lg font-bold transition-all text-slate-900"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 overflow-y-auto max-h-[65vh] pr-2 pb-6">
          {filteredProducts.map(p => (
            <button 
              key={p.id}
              onClick={() => addToCart(p)}
              className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-400 transition-all duration-300 text-left group flex flex-col justify-between h-full"
            >
              <div>
                <div className="text-xl font-black text-slate-800 mb-1">{p.name}</div>
                <div className="text-sm font-bold text-slate-400 mb-4">{p.category}</div>
              </div>
              <div className="flex justify-between items-end mt-4">
                <div className="text-2xl font-black text-blue-600">{p.price.toLocaleString('bn-BD')} ৳</div>
                <div className={`text-xs px-3 py-1 rounded-lg font-black ${p.stock < 10 ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-500'}`}>
                  স্টক: {p.stock}
                </div>
              </div>
            </button>
          ))}
          {filteredProducts.length === 0 && (
            <div className="col-span-full py-20 text-center text-slate-400 font-bold text-lg italic">কোন পণ্য পাওয়া যায়নি!</div>
          )}
        </div>
      </div>

      {/* Cart & Checkout */}
      <div className="lg:col-span-4 flex flex-col h-fit sticky top-6">
        <div className="bg-white rounded-[32px] border border-slate-200 shadow-2xl flex flex-col overflow-hidden">
          <div className="p-8 bg-slate-900 text-white flex justify-between items-center">
            <h3 className="text-2xl font-black italic">বিক্রয় তালিকা</h3>
            <span className="bg-blue-600 px-3 py-1 rounded-full text-xs font-black">{cart.length} টি</span>
          </div>

          <div className="flex-1 overflow-y-auto max-h-72 p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16 text-slate-400 font-bold text-md flex flex-col items-center gap-3 italic">
                <svg className="w-12 h-12 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                ঝুড়ি খালি! পণ্য যোগ করুন।
              </div>
            ) : (
              cart.map(item => (
                <div key={item.productId} className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl border border-slate-100 group">
                  <div className="flex-1 pr-3">
                    <div className="font-black text-slate-800 leading-tight mb-1">{item.productName}</div>
                    <div className="text-sm font-bold text-slate-400">{item.quantity} x {item.price.toLocaleString('bn-BD')} ৳</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-black text-slate-900 text-lg">{item.total.toLocaleString('bn-BD')} ৳</span>
                    <button onClick={() => removeFromCart(item.productId)} className="text-red-300 hover:text-red-600 transition p-1">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="p-8 bg-slate-50 border-t border-slate-100 space-y-6">
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-black text-slate-400 uppercase ml-1">ক্রেতার নাম</label>
                <input 
                  type="text" 
                  placeholder="যেমন: মো. রহিম (ঐচ্ছিক)" 
                  value={customerName}
                  onChange={e => setCustomerName(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="flex gap-3">
                <button 
                  onClick={() => setSaleType(TransactionType.CASH)}
                  className={`flex-1 py-4 text-sm font-black rounded-2xl transition-all shadow-sm ${saleType === TransactionType.CASH ? 'bg-green-600 text-white shadow-green-100' : 'bg-white text-slate-500 border-2 border-slate-200'}`}
                >
                  নগদ বিক্রি
                </button>
                <button 
                  onClick={() => setSaleType(TransactionType.CREDIT)}
                  className={`flex-1 py-4 text-sm font-black rounded-2xl transition-all shadow-sm ${saleType === TransactionType.CREDIT ? 'bg-red-600 text-white shadow-red-100' : 'bg-white text-slate-500 border-2 border-slate-200'}`}
                >
                  বাকি বিক্রি
                </button>
              </div>
              {saleType === TransactionType.CREDIT && (
                <div className="space-y-1 animate-in slide-in-from-top-2">
                  <label className="text-xs font-black text-red-500 uppercase ml-1">জমা টাকার পরিমাণ</label>
                  <input 
                    type="number" 
                    placeholder="কত টাকা জমা দিল?" 
                    value={paidAmount || ''}
                    onChange={e => setPaidAmount(Number(e.target.value))}
                    className={inputClass + " border-red-200 focus:ring-red-50 text-red-700"}
                  />
                </div>
              )}
            </div>

            <div className="border-t-2 border-dashed border-slate-200 pt-6 space-y-2">
              <div className="flex justify-between text-slate-500 text-lg font-bold">
                <span>মোট বিল:</span>
                <span>{totalAmount.toLocaleString('bn-BD')} ৳</span>
              </div>
              {saleType === TransactionType.CREDIT && (
                <div className="flex justify-between text-red-600 text-lg font-black">
                  <span>বাকি (বকেয়া):</span>
                  <span>{dueAmount.toLocaleString('bn-BD')} ৳</span>
                </div>
              )}
              <div className="flex justify-between text-slate-900 text-3xl font-black pt-4">
                <span>সর্বমোট:</span>
                <span className="text-blue-600">{totalAmount.toLocaleString('bn-BD')} ৳</span>
              </div>
            </div>

            <button 
              disabled={cart.length === 0}
              onClick={handleCheckout}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-black py-6 rounded-3xl transition-all shadow-2xl shadow-blue-200 mt-2 text-xl tracking-tight"
            >
              মূল্য পরিশোধ নিশ্চিত করুন
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sales;
