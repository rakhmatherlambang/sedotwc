"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Trash2, Droplet, Hammer, ShieldCheck, Zap, Factory } from 'lucide-react';

export default function Services() {
    const services = [
        {
            title: 'Sedot WC Penuh',
            description: 'Layanan sedot septic tank penuh dengan armada tangki modern dan proses pengerjaan yang bersih.',
            icon: <Trash2 size={24} />,
            color: 'bg-blue-100 text-blue-600',
        },
        {
            title: 'Saluran Mampet',
            description: 'Pelancaran saluran air, wastafel, dan pipa yang tersumbat tanpa bongkar tembok.',
            icon: <Droplet size={24} />,
            color: 'bg-green-100 text-green-600',
        },
        {
            title: 'Kuras Septic Tank',
            description: 'Pembersihan endapan lumpur di dasar septic tank agar fungsi penyerapan kembali optimal.',
            icon: <Zap size={24} />,
            color: 'bg-yellow-100 text-yellow-600',
        },
        {
            title: 'Sedot Limbah Industri',
            description: 'Penanganan limbah cair non-B3 untuk industri, restoran, dan gedung perkantoran.',
            icon: <Factory size={24} />,
            color: 'bg-purple-100 text-purple-600',
        },
        {
            title: 'Pembuatan Septic Tank',
            description: 'Jasa pembuatan septic tank baru atau resapan air dengan standar kesehatan lingkungan.',
            icon: <Hammer size={24} />,
            color: 'bg-orange-100 text-orange-600',
        },
        {
            title: 'Layanan Darurat 24 Jam',
            description: 'Siap melayani kebutuhan darurat Anda kapan saja, siang maupun malam.',
            icon: <ShieldCheck size={24} />,
            color: 'bg-red-100 text-red-600',
        },
    ];

    return (
        <section id="services" className="bg-gray-50 py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-base font-semibold uppercase tracking-wider text-blue-600">Layanan Kami</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Solusi Lengkap Sanitasi Anda
                    </p>
                    <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
                        Berbagai layanan profesional untuk menjaga kebersihan dan kenyamanan hunian maupun tempat usaha Anda.
                    </p>
                </div>

                <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative flex flex-col rounded-2xl bg-white p-8 shadow-sm transition-all hover:shadow-xl"
                        >
                            <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${service.color} mb-6 transition-transform group-hover:scale-110`}>
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">{service.title}</h3>
                            <p className="mt-4 flex-1 text-gray-600 leading-relaxed">
                                {service.description}
                            </p>
                            <div className="mt-6 flex items-center text-sm font-semibold text-blue-600">
                                <span>Selengkapnya</span>
                                <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
