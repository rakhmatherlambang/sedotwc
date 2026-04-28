"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
    const reviews = [
        {
            name: 'Bapak Ahmad',
            role: 'Pemilik Rumah di Depok',
            content: 'Layanan sangat cepat, hubungi pagi, siang sudah datang. Petugasnya ramah dan kerjanya rapi sekali. WC yang tadinya mampet parah langsung lancar.',
            rating: 5,
        },
        {
            name: 'Ibu Siti',
            role: 'Pengelola Restoran di Jakarta',
            content: 'Sudah langganan sama Chika Mandiri buat sedot lemak di dapur restoran. Harganya transparan dan pengerjaannya profesional banget. Rekomen banget!',
            rating: 5,
        },
        {
            name: 'Bapak Rian',
            role: 'Warga Bekasi',
            content: 'Awalnya ragu, tapi ternyata Chika Mandiri oke banget. Septic tank yang penuh bertahun-tahun langsung dikuras bersih. Harganya juga bersaing.',
            rating: 5,
        },
    ];

    return (
        <section id="testimonials" className="bg-gray-50 py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-base font-semibold uppercase tracking-wider text-blue-600">Testimoni</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Apa Kata Pelanggan Kami?
                    </p>
                </div>

                <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
                    {reviews.map((review, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative flex flex-col justify-between rounded-2xl bg-white p-8 shadow-sm transition-all hover:shadow-lg"
                        >
                            <div>
                                <div className="mb-6 flex gap-1">
                                    {[...Array(review.rating)].map((_, i) => (
                                        <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>
                                <Quote className="mb-4 text-blue-100" size={40} />
                                <p className="text-gray-600 italic leading-relaxed">
                                    "{review.content}"
                                </p>
                            </div>
                            <div className="mt-8 border-t border-gray-100 pt-6">
                                <p className="font-bold text-gray-900">{review.name}</p>
                                <p className="text-sm text-gray-500">{review.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
