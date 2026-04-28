import React from 'react';
import { Phone, Mail, MapPin, MessageCircle, Globe } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-gray-900 pt-16 pb-8 text-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
                    {/* Brand Section */}
                    <div className="md:col-span-1">
                        <span className="text-2xl font-bold text-blue-400">
                            CHIKA <span className="text-white">MANDIRI</span>
                        </span>
                        <p className="mt-4 text-gray-400 leading-relaxed">
                            Penyedia jasa sedot WC dan pelancaran saluran mampet profesional. Melayani area JABODETABEK dengan pengerjaan cepat, bersih, dan bergaransi.
                        </p>
                        <div className="mt-6 flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                <MessageCircle size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">
                                <Globe size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6">Tautan Cepat</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li><a href="#home" className="hover:text-blue-400 transition-colors">Beranda</a></li>
                            <li><a href="#services" className="hover:text-blue-400 transition-colors">Layanan</a></li>
                            <li><a href="#about" className="hover:text-blue-400 transition-colors">Tentang Kami</a></li>
                            <li><a href="#contact" className="hover:text-blue-400 transition-colors">Kontak</a></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6">Layanan Kami</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li>Sedot WC Penuh</li>
                            <li>Saluran Mampet</li>
                            <li>Kuras Septic Tank</li>
                            <li>Pembuatan Septic Tank Baru</li>
                            <li>Sedot Limbah Industri</li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6">Hubungi Kami</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li className="flex items-start gap-3">
                                <MapPin size={20} className="shrink-0 text-blue-400" />
                                <span>Jl. Kebersihan No. 123, Jakarta Selatan, DKI Jakarta</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={20} className="shrink-0 text-blue-400" />
                                <span>+62 812-3456-7890</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={20} className="shrink-0 text-blue-400" />
                                <span>info@chikamandiri.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Chika Mandiri. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
