"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight } from 'lucide-react';

export default function Hero() {
    return (
        <section id="home" className="relative overflow-hidden bg-white pt-24 pb-16 lg:pt-48 lg:pb-32">
            {/* Background elements */}
            <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 opacity-10">
                <div className="h-96 w-96 rounded-full bg-blue-600 blur-3xl"></div>
            </div>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold tracking-wide text-blue-700 uppercase">
                            #1 Jasa Sedot WC Terpercaya
                        </span>
                        <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-6xl">
                            Solusi Tuntas Untuk <br />
                            <span className="text-blue-600">WC Mampet & Penuh</span>
                        </h1>
                        <p className="mt-6 text-lg leading-8 text-gray-600 max-w-lg">
                            Chika Mandiri hadir dengan teknologi modern untuk mengatasi masalah sanitasi Anda secara cepat, bersih, dan bergaransi. Melayani 24 Jam!
                        </p>

                        <div className="mt-10 flex flex-wrap gap-4">
                            <a
                                href="#contact"
                                className="group flex items-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-xl shadow-blue-200 transition-all hover:bg-blue-700 hover:shadow-blue-300 active:scale-95"
                            >
                                Pesan Sekarang <ArrowRight className="transition-transform group-hover:translate-x-1" size={20} />
                            </a>
                            <a
                                href="#services"
                                className="rounded-full border-2 border-gray-200 bg-white px-8 py-4 text-lg font-semibold text-gray-700 transition-all hover:bg-gray-50 active:scale-95"
                            >
                                Lihat Layanan
                            </a>
                        </div>

                        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {['Pengerjaan Cepat & Bersih', 'Harga Terjangkau', 'Tenaga Profesional', 'Garansi Kepuasan'].map((item) => (
                                <div key={item} className="flex items-center gap-2 text-gray-700">
                                    <CheckCircle size={20} className="text-blue-500" />
                                    <span className="font-medium">{item}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative hidden lg:block"
                    >
                        <div className="relative z-10 overflow-hidden rounded-3xl bg-blue-50 shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                alt="Professional cleaning service"
                                className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
                            />
                        </div>
                        {/* Decorative blobs */}
                        <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-2xl bg-blue-600/10"></div>
                        <div className="absolute -top-6 -right-6 h-32 w-32 rounded-full border-4 border-dashed border-blue-200"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
