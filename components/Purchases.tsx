
import React, { useState } from 'react';
import { Product, Purchase, SaleItem } from '../types';

interface PurchasesProps {
  products: Product[];
  onPurchase: (p: Purchase) => void;
}

const Purchases: React.FC<PurchasesProps> = ({ products, onPurchase }) => {
  const [selectedProduct, setSelectedProduct] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(0);
  const [supplier, setSupplier] = useState('');
  const [items, setItems] = useState<SaleItem[]>([]);

  const addToCart = () => {
    const product = products.find(p => p.id === selectedProduct);
    if (!product || quantity <= 0) return;

    setItems([...items, {
      productId: product.id,
      productName: product.name,
      quantity,
      price: product.costPrice,
      total: product.costPrice * quantity
    }]);
    setSelectedProduct('');
    setQuantity(0);
  };

  const totalAmount = items.reduce((acc, curr) => acc + curr.total, 0);

  const handleComplete = () => {
    if (items.length === 0) return;
    onPurchase({
      id: 'PUR-' + Date.now().toString().slice(-6),
      date: new Date().toISOString(),
      supplier: supplier || 'নামহীন মহাজন',
      items,
      totalAmount
    });
    setItems([]);
    setSupplier('');
    alert('ক্রয় সফলভাবে সম্পন্ন হয়েছে!');
  };

  const inputClass = "w-full border-2 border-slate-200 bg-slate-50 rounded-2xl p-4 outline-none focus:ring-4 focus:ring-blue-100 font-bold text-slate-900";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-500">
      <div className="lg:col-span-8 space-y-6">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-2xl font-black text-slate-900">মাল ক্রয় (নতুন স্টক)</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="text-xs font-black text-slate-400 uppercase mb-1 block">পণ্য নির্বাচন করুন</label>
              <select value={selectedProduct} onChange={e => setSelectedProduct(e.target.value)} className={inputClass}>
                <option value="">সিলেক্ট করুন...</option>
                {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-black text-slate-400 uppercase mb-1 block">পরিমাণ</label>
              <input type="number" value={quantity || ''} onChange={e => setQuantity(Number(e.target.value))} className={inputClass} />
            </div>
          </div>
          <button onClick={addToCart} className="w-full bg-slate-900 text-white font-black py-4 rounded-2xl hover:bg-black transition">তালিকায় যোগ করুন</button>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr className="text-sm font-black text-slate-600">
                <th className="px-8 py-5 text-left">পণ্য</th>
                <th className="px-6 py-5 text-center">পরিমাণ</th>
                <th className="px-6 py-5 text-right">ক্রয় দর</th>
                <th className="px-8 py-5 text-right">মোট</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.map((item, idx) => (
                <tr key={idx}>
                  <td className="px-8 py-5 font-bold">{item.productName}</td>
                  <td className="px-6 py-5 text-center">{item.quantity}</td>
                  <td className="px-6 py-5 text-right">{item.price} ৳</td>
                  <td className="px-8 py-5 text-right font-black">{item.total} ৳</td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr><td colSpan={4} className="py-20 text-center text-slate-400 italic font-bold">ক্রয় তালিকা খালি</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-xl space-y-6">
          <div className="space-y-4">
            <div>
              <label className="text-xs font-black text-slate-400 uppercase mb-1 block">মহাজন/সাপ্লায়ারের নাম</label>
              <input type="text" value={supplier} onChange={e => setSupplier(e.target.value)} placeholder="কার কাছ থেকে কিনলেন?" className={inputClass} />
            </div>
          </div>
          
          <div className="border-t-2 border-dashed border-slate-200 pt-6">
            <div className="flex justify-between text-slate-900 text-3xl font-black">
              <span>মোট বিল:</span>
              <span className="text-indigo-600">{totalAmount.toLocaleString('bn-BD')} ৳</span>
            </div>
          </div>

          <button 
            disabled={items.length === 0}
            onClick={handleComplete}
            className="w-full bg-indigo-600 text-white font-black py-6 rounded-3xl text-xl shadow-2xl shadow-indigo-100 hover:bg-indigo-700 transition disabled:bg-slate-300"
          >
            ক্রয় নিশ্চিত করুন
          </button>
        </div>
      </div>
    </div>
  );
};

export default Purchases;
