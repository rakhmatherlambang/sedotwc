import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp() {
    const phoneNumber = "6281234567890"; // Ganti dengan nomor asli
    const message = "Halo Chika Mandiri, saya ingin tanya tentang jasa sedot WC.";
    const waUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    return (
        <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition-transform hover:scale-110 active:scale-95"
            aria-label="Chat WhatsApp"
        >
            <MessageCircle size={32} />
        </a>
    );
}
