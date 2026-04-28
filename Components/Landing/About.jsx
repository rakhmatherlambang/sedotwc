"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Award, Clock, Users } from 'lucide-react';

export default function About() {
    const stats = [
        { label: 'Tahun Pengalaman', value: '10+', icon: <Clock size={20} /> },
        { label: 'Pelanggan Puas', value: '5000+', icon: <Users size={20} /> },
        { label: 'Area Layanan', value: '25+', icon: <Award size={20} /> },
    ];

    return (
        <section id="about" className="py-24 bg-white overflow-hidden">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative"
                    >
                        <div className="relative z-10 overflow-hidden rounded-3xl shadow-2xl">
                            <img
                                src="/images/truksw.jpg"
                                alt="Team Chika Mandiri"
                                className="h-full w-full object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-8 -right-8 h-48 w-48 rounded-3xl bg-blue-600/10"></div>
                        <div className="absolute -top-8 -left-8 h-48 w-48 rounded-full border-4 border-blue-50"></div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-base font-semibold uppercase tracking-wider text-blue-600">Tentang Kami</h2>
                        <h3 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                            Chika Mandiri: <span className="text-blue-600 text-2xl sm:text-3xl">Mitra Terpercaya Kebersihan Lingkungan Anda</span>
                        </h3>
                        <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                            Sejak tahun 2014, Chika Mandiri telah berkomitmen untuk memberikan layanan sedot WC dan perbaikan saluran terbaik. Kami memahami betapa pentingnya lingkungan yang bersih dan sehat bagi keluarga dan bisnis Anda.
                        </p>

                        <div className="mt-8 space-y-4">
                            {[
                                'Tim teknisi bersertifikat dan berpengalaman',
                                'Peralatan modern dengan daya sedot tinggi',
                                'Pengerjaan tanpa bongkar dan tanpa bau menyengat',
                                'Transparansi harga sejak awal pemesanan',
                            ].map((point) => (
                                <div key={point} className="flex items-start gap-3">
                                    <CheckCircle2 className="mt-1 shrink-0 text-blue-600" size={20} />
                                    <span className="text-gray-700 font-medium">{point}</span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
                            {stats.map((stat) => (
                                <div key={stat.label} className="rounded-2xl border border-gray-100 bg-gray-50 p-6 transition-all hover:bg-blue-50">
                                    <div className="mb-2 text-blue-600">{stat.icon}</div>
                                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                                    <div className="text-sm text-gray-500">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
