import React from 'react';
import { MessageCircle } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <aside aria-label="Kontak Cepat WhatsApp" className="fixed bottom-6 right-6 z-40 group">
      <a
        href="https://wa.me/6285287083443?text=Halo%20CV%20Asasta%20Multiarsi,%20saya%20ingin%20konsultasi%20mengenai%20proyek%20konstruksi/arsitektur."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp CV Asasta Multiarsi 085287083443"
        className="flex items-center gap-3 p-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 border-2 border-white"
      >
        <MessageCircle className="w-6 h-6 fill-white" />
        <span className="hidden sm:inline-block pr-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap">
          Konsultasi (0852-8708-3443)
        </span>
      </a>
    </aside>
  );
};
