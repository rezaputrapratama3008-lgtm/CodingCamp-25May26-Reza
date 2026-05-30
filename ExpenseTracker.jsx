"use client";

import React, { useState, useMemo } from 'react';
import { Trash2, PlusCircle, Wallet, ReceiptText } from 'lucide-react';

export default function ExpenseTracker() {
  const [transactions, setTransactions] = useState([]);
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [errors, setErrors] = useState({});

  const totalExpense = useMemo(() => {
    return transactions.reduce((acc, curr) => acc + curr.amount, 0);
  }, [transactions]);

  const formatRupiah = (value) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(value);
  };

  // Mengubah "100.000" atau "100,000" menjadi angka 100000
  const parseAmount = (str) => {
    const cleaned = str.replace(/\./g, '').replace(/,/g, '');
    return Number(cleaned);
  };

  // Format angka menjadi "100.000" saat mengetik
  const formatInput = (str) => {
    const cleaned = str.replace(/\./g, '').replace(/,/g, '').replace(/[^0-9]/g, '');
    if (!cleaned) return '';
    return new Intl.NumberFormat('id-ID').format(Number(cleaned));
  };

  const handleAmountChange = (e) => {
    const formatted = formatInput(e.target.value);
    setAmount(formatted);
  };

  const validateForm = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Nama item tidak boleh kosong";
    const parsed = parseAmount(amount);
    if (!amount || parsed <= 0) newErrors.amount = "Jumlah harus lebih besar dari 0";
    if (!category) newErrors.category = "Pilih salah satu kategori";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    const newTransaction = {
      id: Date.now().toString(),
      name: name.trim(),
      amount: parseAmount(amount),
      category: category,
      createdAt: new Date().toISOString(),
    };
    setTransactions((prev) => [newTransaction, ...prev]);
    setName('');
    setAmount('');
    setCategory('');
    setErrors({});
  };

  const handleDeleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-6">

        <header className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-5">
              <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-sm">
                <Wallet size={40} className="text-white" />
              </div>
              <div>
                <p className="text-blue-100 text-sm font-medium uppercase tracking-widest">Total Pengeluaran</p>
                <h1 className="text-4xl md:text-5xl font-black mt-1">{formatRupiah(totalExpense)}</h1>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-black/20 px-4 py-2 rounded-full border border-white/10">
              <ReceiptText size={18} />
              <span className="text-sm font-semibold">{transactions.length} Transaksi</span>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          <div className="lg:col-span-5">
            <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-300 sticky top-8">
              <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <PlusCircle size={22} className="text-blue-600" />
                Catat Transaksi
              </h2>
              <form onSubmit={handleAddTransaction} className="space-y-5">

                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-1.5">Nama Item</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Tiket Bioskop"
                    className={`w-full p-3.5 rounded-xl border-2 text-gray-900 font-medium placeholder-gray-500 text-base ${errors.name ? 'border-red-500 bg-red-50' : 'border-gray-400'} focus:ring-2 focus:ring-blue-500 outline-none transition-all`}
                  />
                  {errors.name && <p className="text-red-500 text-xs font-medium mt-1.5 ml-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-1.5">Jumlah (Rp)</label>
                  <input
                    type="text"
                    value={amount}
                    onChange={handleAmountChange}
                    placeholder="Contoh: 100.000"
                    className={`w-full p-3.5 rounded-xl border-2 text-gray-900 font-medium placeholder-gray-500 text-base ${errors.amount ? 'border-red-500 bg-red-50' : 'border-gray-400'} focus:ring-2 focus:ring-blue-500 outline-none transition-all`}
                  />
                  {errors.amount && <p className="text-red-500 text-xs font-medium mt-1.5 ml-1">{errors.amount}</p>}
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-800 mb-1.5">Kategori</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className={`w-full p-3.5 rounded-xl border-2 text-gray-900 font-medium text-base ${errors.category ? 'border-red-500 bg-red-50' : 'border-gray-400'} focus:ring-2 focus:ring-blue-500 outline-none bg-white appearance-none transition-all`}
                  >
                    <option value="">Pilih Kategori</option>
                    <option value="Food">🍔 Makan & Minum</option>
                    <option value="Transport">🚗 Transportasi</option>
                    <option value="Fun">🎉 Hiburan</option>
                  </select>
                  {errors.category && <p className="text-red-500 text-xs font-medium mt-1.5 ml-1">{errors.category}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-200 active:scale-[0.98] mt-2 text-base"
                >
                  Tambah Transaksi
                </button>
              </form>
            </section>
          </div>

          <div className="lg:col-span-7">
            <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-300 h-full flex flex-col">
              <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center justify-between">
                <span>Riwayat Transaksi</span>
                <span className="text-xs font-normal text-gray-500 italic">Terbaru di atas</span>
              </h2>
              <div className="flex-1 max-h-[500px] overflow-y-auto pr-2 space-y-3">
                {transactions.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 text-gray-500 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-300">
                    <ReceiptText size={48} className="mb-3 opacity-30" />
                    <p className="font-semibold text-gray-600">Belum ada catatan pengeluaran</p>
                    <p className="text-sm text-gray-500">Data yang Anda masukkan akan muncul di sini</p>
                  </div>
                ) : (
                  transactions.map((t) => (
                    <div key={t.id} className="flex items-center justify-between p-4 bg-white rounded-xl border-2 border-gray-200 hover:shadow-md hover:border-blue-200 transition-all group">
                      <div className="flex flex-col gap-1">
                        <span className="font-bold text-gray-900 text-base group-hover:text-blue-600 transition-colors">{t.name}</span>
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-tight ${
                            t.category === 'Food' ? 'bg-orange-100 text-orange-700' :
                            t.category === 'Transport' ? 'bg-purple-100 text-purple-700' :
                            'bg-pink-100 text-pink-700'
                          }`}>
                            {t.category}
                          </span>
                          <span className="text-xs text-gray-600 font-medium">
                            {new Date(t.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-bold text-gray-900 text-base">{formatRupiah(t.amount)}</span>
                        <button
                          onClick={() => handleDeleteTransaction(t.id)}
                          className="text-gray-400 hover:text-red-500 p-2 rounded-lg hover:bg-red-50 transition-all"
                          aria-label="Hapus Transaksi"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>

        </div>
      </div>
    </div>
  );
}