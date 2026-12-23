import React from 'react';
import { MessageCircle, Mail, Clock, MessageSquare } from 'lucide-react';

interface ChatSupportProps {
  productName?: string;
  whatsappMessage?: string;
  emailSubject?: string;
  emailBody?: string;
}

export default function ChatSupport({
  productName = "Seelenplan™ Report",
  whatsappMessage,
  emailSubject,
  emailBody,
}: ChatSupportProps) {
  const defaultWaText = `Hallo Sandra und wertes ME Team,\n\nich habe eine Frage zu ${productName}.\n\n`;
  const defaultSubj = `Frage zu ${productName}`;
  const defaultMailBody = `Hallo Sandra und wertes ME Team,\n\nich habe eine Frage zu ${productName}.\n\n`;

  const waText = encodeURIComponent(whatsappMessage || defaultWaText);
  const mailSubj = encodeURIComponent(emailSubject || defaultSubj);
  const mailBody = encodeURIComponent(emailBody || defaultMailBody);

  const waHref = `https://wa.me/4368120220103?text=${waText}`;
  const mailHref = `mailto:support@me.jetzt?subject=${mailSubj}&body=${mailBody}`;

  return (
    <div className="bg-white py-16 border-t border-b border-slate-200/50" id="chat_support_section">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-purple-600 font-semibold tracking-wider uppercase text-xs">Support & Kontakt</span>
          <h2 className="font-serif text-3xl sm:text-4xl leading-tight font-light tracking-tight text-slate-900 mt-2">
            Hast du noch Fragen? Wir sind für dich da!
          </h2>
          <p className="text-slate-600 font-light mt-3">
            Ob technische Fragen zur Bestellung, Fragen zum Ablauf oder persönliche Anliegen – unser Team meldet sich so schnell wie möglich bei dir.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* WhatsApp Support Card */}
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center p-6 bg-white rounded-2xl border border-slate-200 hover:border-emerald-400 hover:shadow-lg transition-all duration-300 group cursor-pointer"
            id="whatsapp_support_card"
          >
            <div className="p-4 bg-emerald-50 rounded-full text-emerald-500 group-hover:scale-110 transition-transform">
              <MessageCircle className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-xl font-medium text-slate-800 mt-4">WhatsApp Chat</h3>
            <p className="text-slate-500 text-sm font-light text-center mt-1">
              Direkter & unkomplizierter Chat mit unserem Support-Team.
            </p>
            <span className="mt-4 text-emerald-600 font-medium text-sm flex items-center gap-1.5 bg-emerald-50 px-3 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              WhatsApp starten
            </span>
          </a>

          {/* Email Support Card */}
          <a
            href={mailHref}
            className="flex flex-col items-center p-6 bg-white rounded-2xl border border-slate-200 hover:border-purple-400 hover:shadow-lg transition-all duration-300 group cursor-pointer"
            id="email_support_card"
          >
            <div className="p-4 bg-purple-50 rounded-full text-purple-500 group-hover:scale-110 transition-transform">
              <Mail className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-xl font-medium text-slate-800 mt-4">E-Mail Support</h3>
            <p className="text-slate-500 text-sm font-light text-center mt-1">
              Schreibe uns eine Mail und wir kümmern uns zeitnah darum.
            </p>
            <span className="mt-4 text-purple-600 font-medium text-sm flex items-center gap-1.5 bg-purple-50 px-3 py-1 rounded-full">
              support@me.jetzt
            </span>
          </a>

          {/* Contact Form Support Card */}
          <a
            href="https://me.jetzt/support"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center p-6 bg-white rounded-2xl border border-slate-200 hover:border-blue-400 hover:shadow-lg transition-all duration-300 group cursor-pointer"
            id="contact_form_support_card"
          >
            <div className="p-4 bg-blue-50 rounded-full text-blue-500 group-hover:scale-110 transition-transform">
              <MessageSquare className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-xl font-medium text-slate-800 mt-4">Kontaktformular</h3>
            <p className="text-slate-500 text-sm font-light text-center mt-1">
              Nutze unser Kontaktformular für dein Anliegen.
            </p>
            <span className="mt-4 text-blue-600 font-medium text-sm flex items-center gap-1.5 bg-blue-50 px-3 py-1 rounded-full">
              Zum Formular
            </span>
          </a>
        </div>

        <div className="flex items-center justify-center gap-2 mt-8 text-slate-400 text-xs font-light">
          <Clock className="w-4 h-4" />
          <span>Antwortzeit in der Regel innerhalb weniger Stunden</span>
        </div>
      </div>
    </div>
  );
}
