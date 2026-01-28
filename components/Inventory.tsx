
import React, { useState, useEffect } from 'react';
import { Product } from '../types';

interface InventoryProps {
  products: Product[];
  onAdd: (p: Product) => void;
  onUpdate: (p: Product) => void;
  onDelete: (id: string) => void;
  readonly?: boolean;
}

const Inventory: React.FC<InventoryProps> = ({ products, onAdd, onUpdate, onDelete, readonly }) => {
  const [showModal, setShowModal] = useState(false);
  const [showBulkModal, setShowBulkModal] = useState<'category' | 'price' | null>(null);
  const [viewingProduct, setViewingProduct] = useState<Product | null>(null);
  const [bulkValue, setBulkValue] = useState<string>('');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    bostaStock: 0,
    weightPerBosta: 0,
    stock: 0,
    price: 0,
    costPrice: 0,
    unit: 'কেজি (kg)'
  });

  // Automatically calculate total stock when Bosta count or weight changes
  useEffect(() => {
    if (formData.bostaStock > 0 && formData.weightPerBosta > 0) {
      setFormData(prev => ({
        ...prev,
        stock: prev.bostaStock * prev.weightPerBosta
      }));
    }
  }, [formData.bostaStock, formData.weightPerBosta]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      onUpdate({ ...editingProduct, ...formData });
    } else {
      onAdd({
        id: 'P-' + Math.random().toString(36).substr(2, 5).toUpperCase(),
        ...formData
      });
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({ name: '', category: '', bostaStock: 0, weightPerBosta: 0, stock: 0, price: 0, costPrice: 0, unit: 'কেজি (kg)' });
    setEditingProduct(null);
    setShowModal(false);
  };

  const handleEdit = (p: Product) => {
    setEditingProduct(p);
    setFormData({ 
      name: p.name, 
      category: p.category, 
      bostaStock: p.bostaStock || 0,
      weightPerBosta: p.weightPerBosta || 0,
      stock: p.stock, 
      price: p.price, 
      costPrice: p.costPrice, 
      unit: p.unit 
    });
    setShowModal(true);
  };

  const toggleSelect = (id: string) => {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedIds(next);
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === products.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(products.map(p => p.id)));
    }
  };

  const handleBulkUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    products.forEach(p => {
      if (selectedIds.has(p.id)) {
        if (showBulkModal === 'category') {
          onUpdate({ ...p, category: bulkValue });
        } else if (showBulkModal === 'price') {
          onUpdate({ ...p, price: Number(bulkValue) });
        }
      }
    });
    setShowBulkModal(null);
    setBulkValue('');
    setSelectedIds(new Set());
  };

  const handleBulkDelete = () => {
    if (confirm(`আপনি কি নিশ্চিত যে আপনি ${selectedIds.size} টি পণ্য ডিলিট করতে চান?`)) {
      selectedIds.forEach(id => onDelete(id));
      setSelectedIds(new Set());
    }
  };

  const inputClass = "w-full border-2 border-slate-200 bg-white rounded-2xl p-4 focus:ring-4 focus:ring-blue-100 focus:border-blue-400 outline-none text-lg font-bold text-slate-900 transition-all placeholder:text-slate-400 shadow-sm";

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            {readonly ? 'সকল পণ্যের তালিকা' : 'ইনভেন্টরি ও মজুদ'}
          </h2>
          <p className="text-slate-500 text-lg font-medium">বস্তা ও কেজি অনুযায়ী মালের হিসাব</p>
        </div>
        {!readonly && (
          <div className="flex gap-3">
             <button 
              onClick={() => setShowModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl flex items-center gap-3 transition-all font-bold shadow-xl shadow-blue-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
              নতুন মাল যোগ করুন
            </button>
          </div>
        )}
      </div>

      {/* Bulk Actions Toolbar */}
      {selectedIds.size > 0 && !readonly && (
        <div className="bg-slate-900 text-white p-4 rounded-3xl flex flex-wrap items-center justify-between gap-4 shadow-2xl animate-in slide-in-from-top-4 duration-300">
          <div className="flex items-center gap-4 px-4">
            <span className="bg-blue-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-black text-lg">
              {selectedIds.size}
            </span>
            <span className="font-bold text-lg">টি পণ্য সিলেক্ট করা হয়েছে</span>
          </div>
          <div className="flex flex-wrap gap-2 pr-2">
            <button 
              onClick={() => setShowBulkModal('category')}
              className="bg-white/10 hover:bg-white/20 px-6 py-3 rounded-xl font-bold transition flex items-center gap-2"
            >
              📂 বিভাগ পরিবর্তন
            </button>
            <button 
              onClick={() => setShowBulkModal('price')}
              className="bg-white/10 hover:bg-white/20 px-6 py-3 rounded-xl font-bold transition flex items-center gap-2"
            >
              💰 দাম পরিবর্তন
            </button>
            <button 
              onClick={handleBulkDelete}
              className="bg-red-500/20 hover:bg-red-500/40 text-red-400 px-6 py-3 rounded-xl font-bold transition flex items-center gap-2"
            >
              🗑️ ডিলিট করুন
            </button>
            <button 
              onClick={() => setSelectedIds(new Set())}
              className="bg-slate-800 hover:bg-slate-700 px-6 py-3 rounded-xl font-bold transition"
            >
              বাতিল
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-[32px] border border-slate-200 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr className="text-sm text-slate-500 font-black uppercase tracking-wider">
                {!readonly && (
                  <th className="px-8 py-6 w-10">
                    <input 
                      type="checkbox" 
                      className="w-6 h-6 rounded-lg accent-blue-600 cursor-pointer"
                      checked={products.length > 0 && selectedIds.size === products.length}
                      onChange={toggleSelectAll}
                    />
                  </th>
                )}
                <th className="px-8 py-6">পণ্যের বিবরণ</th>
                <th className="px-6 py-6 text-center">বস্তা (Bag)</th>
                <th className="px-6 py-6 text-center">মোট পরিমাণ</th>
                <th className="px-6 py-6 text-right">বিক্রয় দর</th>
                <th className="px-8 py-6 text-center">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map(p => (
                <tr key={p.id} className={`hover:bg-blue-50/40 transition-colors group ${selectedIds.has(p.id) ? 'bg-blue-50/50' : ''}`}>
                  {!readonly && (
                    <td className="px-8 py-6">
                      <input 
                        type="checkbox" 
                        className="w-6 h-6 rounded-lg accent-blue-600 cursor-pointer"
                        checked={selectedIds.has(p.id)}
                        onChange={() => toggleSelect(p.id)}
                      />
                    </td>
                  )}
                  <td className="px-8 py-6">
                    <button 
                      onClick={() => setViewingProduct(p)}
                      className="text-left group/name"
                    >
                      <div className="font-black text-slate-800 text-xl mb-0.5 group-hover/name:text-blue-600 transition-colors">{p.name}</div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded uppercase">{p.category}</span>
                        <span className="text-[10px] font-mono text-slate-400">#{p.id}</span>
                      </div>
                    </button>
                  </td>
                  <td className="px-6 py-6 text-center">
                    <div className="flex flex-col items-center">
                      <span className="text-xl font-black text-slate-900">{p.bostaStock || 0}</span>
                      <span className="text-[10px] text-slate-400 font-bold">বস্তা</span>
                    </div>
                  </td>
                  <td className="px-6 py-6 text-center">
                    <div className="inline-flex flex-col items-center bg-blue-50 px-4 py-2 rounded-2xl border border-blue-100">
                      <span className="text-lg font-black text-blue-700">{p.stock}</span>
                      <span className="text-[10px] text-blue-400 font-bold uppercase">{p.unit.split(' ')[0]}</span>
                    </div>
                  </td>
                  <td className="px-6 py-6 text-right font-black text-slate-900 text-2xl">{p.price.toLocaleString('bn-BD')} ৳</td>
                  <td className="px-8 py-6 text-center">
                    <div className="flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => setViewingProduct(p)} 
                        className="p-3 text-slate-600 hover:bg-slate-100 rounded-2xl transition shadow-sm border border-slate-100"
                        title="বিস্তারিত দেখুন"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                      </button>
                      {!readonly && (
                        <>
                          <button onClick={() => handleEdit(p)} className="p-3 text-blue-600 hover:bg-blue-100 rounded-2xl transition shadow-sm border border-blue-100">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                          </button>
                          <button onClick={() => onDelete(p.id)} className="p-3 text-red-600 hover:bg-red-100 rounded-2xl transition shadow-sm border border-red-100">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr>
                  <td colSpan={readonly ? 5 : 7} className="px-8 py-24 text-center">
                    <div className="flex flex-col items-center gap-4 opacity-30">
                      <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                      <p className="text-2xl font-black">স্টক একদম খালি!</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Main Product Modal */}
      {showModal && !readonly && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-[40px] w-full max-w-xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 border border-slate-200">
            <div className="bg-[#111827] p-10 text-white flex justify-between items-center relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-3xl font-black tracking-tight">{editingProduct ? 'মাল সংশোধন করুন' : 'নতুন মাল যোগ করুন'}</h3>
                <p className="text-slate-400 font-bold mt-1">সব তথ্য সঠিকভাবে পূরণ করুন</p>
              </div>
              <button onClick={resetForm} className="relative z-10 hover:bg-white/10 p-3 rounded-full transition-all">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              <div className="absolute right-0 top-0 p-10 opacity-10 scale-150">📦</div>
            </div>

            <form onSubmit={handleSubmit} className="p-10 space-y-8">
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] ml-1">পণ্যের পূর্ণ নাম</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className={inputClass} placeholder="যেমন: মিনিকেট চাল" />
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] ml-1">বিভাগ (Category)</label>
                  <input type="text" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className={inputClass} placeholder="যেমন: চাল" />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] ml-1">একক (Unit)</label>
                  <select value={formData.unit} onChange={e => setFormData({...formData, unit: e.target.value})} className={inputClass + " appearance-none"}>
                    <option value="কেজি (kg)">কেজি (kg)</option>
                    <option value="লিটার (ltr)">লিটার (ltr)</option>
                    <option value="পিস (pcs)">পিস (pcs)</option>
                    <option value="বস্তা (bag)">বস্তা (bag)</option>
                  </select>
                </div>
              </div>

              <div className="bg-slate-50 p-6 rounded-3xl space-y-6 border border-slate-100">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="text-xs font-black text-slate-500 uppercase tracking-wider ml-1">বস্তার সংখ্যা</label>
                    <div className="relative">
                      <input 
                        type="number" 
                        value={formData.bostaStock || ''} 
                        onChange={e => setFormData({...formData, bostaStock: Number(e.target.value)})} 
                        className={inputClass + " pr-16"} 
                        placeholder="0"
                      />
                      <span className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 font-black text-xs">বস্তা</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-slate-500 uppercase tracking-wider ml-1">প্রতি বস্তার ওজন</label>
                    <div className="relative">
                      <input 
                        type="number" 
                        value={formData.weightPerBosta || ''} 
                        onChange={e => setFormData({...formData, weightPerBosta: Number(e.target.value)})} 
                        className={inputClass + " pr-16"} 
                        placeholder="0"
                      />
                      <span className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 font-black text-xs">কেজি</span>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center px-2">
                  <span className="text-slate-500 font-bold">মোট পরিমাণ হবে:</span>
                  <span className="text-2xl font-black text-blue-600">{formData.stock} {formData.unit.split(' ')[1]?.replace('(', '').replace(')', '') || 'kg'}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-2">
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-wider ml-1">ক্রয় দর (৳)</label>
                  <input type="number" value={formData.costPrice || ''} onChange={e => setFormData({...formData, costPrice: Number(e.target.value)})} className={inputClass + " border-slate-100"} placeholder="0" />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-wider ml-1">বিক্রয় দর (৳)</label>
                  <input type="number" value={formData.price || ''} onChange={e => setFormData({...formData, price: Number(e.target.value)})} className={inputClass + " border-blue-100 text-blue-600"} placeholder="0" />
                </div>
              </div>

              <button type="submit" className="w-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-black py-6 rounded-[24px] mt-4 transition-all shadow-2xl shadow-blue-100 text-2xl tracking-tight">
                {editingProduct ? 'পরিবর্তনগুলো সেভ করুন' : 'নিশ্চিত ভাবে মজুদ করুন'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Product Detail Modal */}
      {viewingProduct && (
        <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-lg flex items-center justify-center p-4 z-[60]">
          <div className="bg-white rounded-[48px] w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-300 border border-white/20">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-12 text-white relative overflow-hidden">
              <div className="relative z-10 flex justify-between items-start">
                <div>
                  <span className="bg-white/20 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-white/10 mb-4 inline-block">পণ্য পরিচিতি</span>
                  <h3 className="text-4xl font-black tracking-tight">{viewingProduct.name}</h3>
                  <p className="text-blue-100 font-bold mt-2 text-lg">কোড: {viewingProduct.id} • {viewingProduct.category}</p>
                </div>
                <button 
                  onClick={() => setViewingProduct(null)}
                  className="bg-black/20 hover:bg-black/40 p-4 rounded-full transition-all text-white border border-white/10"
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
              <div className="absolute -right-10 -bottom-10 p-20 opacity-10 scale-150 rotate-12 select-none pointer-events-none">📦</div>
            </div>

            <div className="p-12 space-y-10">
              {/* Stock Overview Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-blue-50 border border-blue-100 p-6 rounded-[32px] text-center space-y-1">
                  <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest block">মোট মজুদ পরিমাণ</span>
                  <div className="text-3xl font-black text-blue-700">{viewingProduct.stock}</div>
                  <span className="text-xs font-bold text-blue-400">{viewingProduct.unit.split(' ')[0]}</span>
                </div>
                <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-[32px] text-center space-y-1">
                  <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest block">বস্তার সংখ্যা</span>
                  <div className="text-3xl font-black text-emerald-700">{viewingProduct.bostaStock || 0}</div>
                  <span className="text-xs font-bold text-emerald-400">বস্তা</span>
                </div>
                <div className="bg-orange-50 border border-orange-100 p-6 rounded-[32px] text-center space-y-1">
                  <span className="text-[10px] font-black text-orange-400 uppercase tracking-widest block">বস্তার ওজন (কেজি)</span>
                  <div className="text-3xl font-black text-orange-700">{viewingProduct.weightPerBosta || 0}</div>
                  <span className="text-xs font-bold text-orange-400">প্রতি বস্তা</span>
                </div>
              </div>

              {/* Price Details */}
              <div className="bg-slate-50 rounded-[40px] p-10 border border-slate-100">
                <div className="grid grid-cols-2 gap-10">
                  <div className="space-y-2">
                    <span className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">বিক্রয় মূল্য</span>
                    <div className="text-4xl font-black text-slate-900">{viewingProduct.price.toLocaleString('bn-BD')} ৳</div>
                    <p className="text-sm text-slate-500 font-bold">প্রতি {viewingProduct.unit.split(' ')[0]}</p>
                  </div>
                  {!readonly && (
                    <div className="space-y-2 text-right">
                      <span className="text-xs font-black text-slate-400 uppercase tracking-widest mr-1">ক্রয় মূল্য</span>
                      <div className="text-4xl font-black text-slate-400 italic">{viewingProduct.costPrice.toLocaleString('bn-BD')} ৳</div>
                      <p className="text-sm text-slate-300 font-bold">গোপন তথ্য</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => setViewingProduct(null)}
                  className="flex-1 bg-slate-900 text-white font-black py-6 rounded-3xl text-xl hover:bg-black transition-all shadow-xl shadow-slate-200"
                >
                  বন্ধ করুন
                </button>
                {!readonly && (
                  <button 
                    onClick={() => {
                      handleEdit(viewingProduct);
                      setViewingProduct(null);
                    }}
                    className="flex-1 bg-blue-600 text-white font-black py-6 rounded-3xl text-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200"
                  >
                    সংশোধন করুন
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Action Modal */}
      {showBulkModal && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-[32px] w-full max-w-md overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="bg-slate-900 p-8 text-white flex justify-between items-center">
              <h3 className="text-2xl font-black">
                {showBulkModal === 'category' ? 'বিভাগ পরিবর্তন' : 'বিক্রয় মূল্য পরিবর্তন'}
              </h3>
              <button onClick={() => setShowBulkModal(null)} className="text-2xl">×</button>
            </div>
            <form onSubmit={handleBulkUpdate} className="p-8 space-y-6">
              <p className="text-slate-500 font-bold">সিলেক্ট করা {selectedIds.size} টি পণ্যের তথ্য আপডেট হবে।</p>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">নতুন মান দিন</label>
                <input 
                  required 
                  type={showBulkModal === 'price' ? 'number' : 'text'} 
                  value={bulkValue} 
                  onChange={e => setBulkValue(e.target.value)} 
                  className={inputClass} 
                  placeholder={showBulkModal === 'price' ? 'নতুন দাম লিখুন' : 'নতুন ক্যাটাগরি লিখুন'}
                />
              </div>
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-2xl text-xl transition-all shadow-xl shadow-blue-100">
                সবগুলো আপডেট করুন
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
