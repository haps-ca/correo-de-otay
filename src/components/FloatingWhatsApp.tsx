"use client";

import { MessageCircle } from "lucide-react";
import { CopyBundle, buildWhatsAppUrl } from "@/data/siteContent";

interface FloatingWhatsAppProps {
  t: CopyBundle;
}

export function FloatingWhatsApp({ t }: FloatingWhatsAppProps) {
  return (
    <a
      href={buildWhatsAppUrl(t.floatingWa.message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Correo de Otay"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-green-600 px-4 py-3 text-sm font-bold text-white shadow-xl shadow-green-600/35 hover:bg-green-700 hover:scale-105 transition-all"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline">{t.floatingWa.label}</span>
    </a>
  );
}
