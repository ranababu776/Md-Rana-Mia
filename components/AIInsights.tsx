
import React, { useState, useEffect } from 'react';
import { Product, Transaction } from '../types';
import { getBusinessInsights } from '../services/geminiService';

interface AIInsightsProps {
  products: Product[];
  transactions: Transaction[];
}

const AIInsights: React.FC<AIInsightsProps> = ({ products, transactions }) => {
  const [insights, setInsights] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchInsights = async () => {
    setLoading(true);
    try {
      const data = await getBusinessInsights(products, transactions);
      setInsights(data);
    } catch (err) {
      console.error(err);
      setInsights(["পরামর্শ লোড করতে সমস্যা হচ্ছে।"]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInsights();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            স্মার্ট বিজনেস এনালাইটিক্স (Gemini AI)
          </h2>
          <p className="text-slate-500">আপনার ডেটা বিশ্লেষণ করে AI এর কিছু পরামর্শ</p>
        </div>
        <button 
          onClick={fetchInsights}
          disabled={loading}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition disabled:bg-indigo-300"
        >
          {loading ? (
            <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
          )}
          রিলোড করুন
        </button>
      </div>

      <div className="bg-indigo-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-10 opacity-10">
          <svg className="w-48 h-48" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 112 0v1a1 1 0 11-2 0zM13.657 15.657a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" /></svg>
        </div>
        
        <div className="relative z-10 space-y-6">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-500/30 p-2 rounded-lg">
              <svg className="w-8 h-8 text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <h3 className="text-xl font-bold tracking-tight">আপনার স্মার্ট এসিস্ট্যান্ট</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {loading ? (
              <div className="col-span-full py-12 flex justify-center flex-col items-center gap-4">
                <div className="text-indigo-200 text-lg">AI আপনার ডেটা বিশ্লেষণ করছে...</div>
                <div className="w-64 h-2 bg-indigo-800 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-400 animate-pulse w-1/2"></div>
                </div>
              </div>
            ) : (
              insights.map((insight, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/10 hover:bg-white/20 transition cursor-default">
                  <div className="flex gap-4">
                    <span className="text-indigo-400 font-black text-2xl opacity-50">0{idx + 1}</span>
                    <p className="text-indigo-50 text-md leading-relaxed">{insight}</p>
                  </div>
                </div>
              ))
            )}
          </div>
          
          <div className="pt-4 text-indigo-300 text-sm italic">
            * এই পরামর্শগুলো শুধুমাত্র বর্তমান ডেটার উপর ভিত্তি করে তৈরি। আপনার নিজস্ব ব্যবসায়িক জ্ঞান ব্যবহার করুন।
          </div>
        </div>
      </div>
      
      {/* Feature Explainer */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
          </div>
          <h4 className="font-bold text-slate-800 mb-2">ট্রেন্ড এনালাইসিস</h4>
          <p className="text-sm text-slate-500">কোন পণ্যগুলো বেশি বিক্রি হচ্ছে এবং কেন হচ্ছে তা AI বুঝতে সাহায্য করে।</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <div className="w-10 h-10 bg-green-50 text-green-600 rounded-lg flex items-center justify-center mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
          </div>
          <h4 className="font-bold text-slate-800 mb-2">স্টক ম্যানেজমেন্ট</h4>
          <p className="text-sm text-slate-500">স্টক ফুরিয়ে যাওয়ার আগেই আপনাকে সতর্ক করে রিস্টক করার পরামর্শ দেয়।</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
          </div>
          <h4 className="font-bold text-slate-800 mb-2">ক্রেতা এনালাইসিস</h4>
          <p className="text-sm text-slate-500">আপনার ক্রেডিট বা বাকি বিক্রয়ের পরিমাণ অনুযায়ী আর্থিক সুস্থতা পরিমাপ করে।</p>
        </div>
      </div>
    </div>
  );
};

export default AIInsights;
