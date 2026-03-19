
'use client';

import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const contacts = [
    { number: '8619109402934', label: 'Customer Service 1' },
    { number: '8617393127096', label: 'Customer Service 2' }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      {contacts.map((contact) => (
        <a
          key={contact.number}
          href={`https://wa.me/${contact.number}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full shadow-lg transition-transform hover:scale-110"
          aria-label={`Contact on WhatsApp ${contact.number}`}
          title={`WhatsApp: +${contact.number}`}
        >
          <MessageCircle className="w-8 h-8" />
        </a>
      ))}
    </div>
  );
}
