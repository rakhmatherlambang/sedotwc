"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Phone, Mail, Clock, CheckCircle } from 'lucide-react';

export default function Contact() {
    const [data, setData] = useState({
        name: '',
        email: '',
        phone: '',
        message: '',
    });
    const [errors, setErrors] = useState({});
    const [processing, setProcessing] = useState(false);
    const [recentlySuccessful, setRecentlySuccessful] = useState(false);

    const handleInputChange = (field, value) => {
        setData(prev => ({ ...prev, [field]: value }));
    };

    const reset = () => {
        setData({
            name: '',
            email: '',
            phone: '',
            message: '',
        });
        setRecentlySuccessful(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setProcessing(true);
        
        // Mocking an API call
        setTimeout(() => {
            setProcessing(false);
            setRecentlySuccessful(true);
            setData({ name: '', email: '', phone: '', message: '' });
        }, 1000);
    };

    return (
        <section id="contact" className="bg-white py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
                    {/* Contact Information */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-base font-semibold uppercase tracking-wider text-blue-600">Hubungi Kami</h2>
                        <h3 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                            Ada Masalah dengan WC Anda?
                        </h3>
                        <p className="mt-6 text-lg text-gray-600">
                            Jangan biarkan masalah sanitasi mengganggu aktivitas Anda. Konsultasikan masalah Anda secara gratis dengan tim kami sekarang juga.
                        </p>

                        <div className="mt-12 space-y-8">
                            {[
                                { icon: <MapPin className="text-blue-600" />, title: 'Alamat', desc: 'Jl. Kebersihan No. 123, Jakarta Selatan' },
                                { icon: <Phone className="text-blue-600" />, title: 'Telepon / WhatsApp', desc: '+62 812-3456-7890' },
                                { icon: <Mail className="text-blue-600" />, title: 'Email', desc: 'info@chikamandiri.com' },
                                { icon: <Clock className="text-blue-600" />, title: 'Jam Operasional', desc: 'Senin - Minggu (24 Jam)' },
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-start gap-4">
                                    <div className="rounded-xl bg-blue-50 p-3">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-900">{item.title}</p>
                                        <p className="text-gray-600">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="rounded-3xl bg-gray-50 p-8 shadow-sm lg:p-12"
                    >
                        {recentlySuccessful ? (
                            <div className="flex flex-col items-center justify-center py-12 text-center">
                                <div className="mb-4 rounded-full bg-green-100 p-4 text-green-600">
                                    <CheckCircle size={48} />
                                </div>
                                <h4 className="text-2xl font-bold text-gray-900">Pesan Terkirim!</h4>
                                <p className="mt-2 text-gray-600">Terima kasih telah menghubungi Chika Mandiri. Kami akan segera menghubungi Anda kembali.</p>
                                <button
                                    onClick={() => reset()}
                                    className="mt-8 text-blue-600 font-semibold hover:underline"
                                >
                                    Kirim pesan lagi
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-semibold text-gray-900">Nama Lengkap</label>
                                    <input
                                        type="text"
                                        name="name"
                                        id="name"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        required
                                        className={`mt-2.5 block w-full rounded-xl border-0 px-4 py-3 text-gray-900 shadow-sm ring-1 ring-inset ${errors.name ? 'ring-red-500' : 'ring-gray-300'} placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm`}
                                        placeholder="Masukkan nama Anda"
                                    />
                                    {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                                </div>
                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-semibold text-gray-900">Email (Opsional)</label>
                                        <input
                                            type="email"
                                            name="email"
                                            id="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            className={`mt-2.5 block w-full rounded-xl border-0 px-4 py-3 text-gray-900 shadow-sm ring-1 ring-inset ${errors.email ? 'ring-red-500' : 'ring-gray-300'} placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm`}
                                            placeholder="email@contoh.com"
                                        />
                                        {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                                    </div>
                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-semibold text-gray-900">Nomor HP / WA</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            id="phone"
                                            value={data.phone}
                                            onChange={(e) => setData('phone', e.target.value)}
                                            required
                                            className={`mt-2.5 block w-full rounded-xl border-0 px-4 py-3 text-gray-900 shadow-sm ring-1 ring-inset ${errors.phone ? 'ring-red-500' : 'ring-gray-300'} placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm`}
                                            placeholder="0812xxxxxxx"
                                        />
                                        {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm font-semibold text-gray-900">Pesan</label>
                                    <textarea
                                        name="message"
                                        id="message"
                                        rows={4}
                                        value={data.message}
                                        onChange={(e) => setData('message', e.target.value)}
                                        required
                                        className={`mt-2.5 block w-full rounded-xl border-0 px-4 py-3 text-gray-900 shadow-sm ring-1 ring-inset ${errors.message ? 'ring-red-500' : 'ring-gray-300'} placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm`}
                                        placeholder="Apa masalah yang Anda hadapi?"
                                    />
                                    {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
                                </div>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 text-center text-lg font-semibold text-white shadow-lg transition-all hover:bg-blue-700 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {processing ? (
                                        <span className="flex items-center gap-2">
                                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Mengirim...
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-2">
                                            <Send size={18} /> Kirim Pesan Sekarang
                                        </span>
                                    )}
                                </button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

