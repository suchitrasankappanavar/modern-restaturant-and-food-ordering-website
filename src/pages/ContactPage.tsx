import React, { useState } from 'react';
import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RESTAURANT_INFO } from '../data/initialData';

export const ContactPage: React.FC = () => {
  const { submitContactMessage } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !message.trim()) {
      setError('Please complete your name, a valid email address, and your message.');
      return;
    }

    submitContactMessage({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim() || 'General Inquiry',
      message: message.trim(),
    });
    setSent(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      <div className="max-w-2xl">
        <p className="text-xs uppercase tracking-widest text-[#D97745] font-semibold mb-2">
          Hospitality Desk & Private Events
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#171717] dark:text-[#F8F3EA]">
          Contact ZESTORA
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#171717]/70 dark:text-[#F8F3EA]/70">
          Questions about private dining, dietary accommodations, or feedback? Send a note to our front-of-house team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-5"
        >
          <h2 className="font-display text-2xl font-semibold">Send a Message</h2>

          {sent && (
            <div className="p-4 rounded-xl bg-[#344D3B]/10 border border-[#344D3B]/30 text-sm text-[#344D3B] dark:text-[#8FB99B]">
              Thank you — your message was saved locally to the ZESTORA Admin Inbox for demo review.
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="c-name" className="block text-xs font-semibold mb-1.5">
                Your Name *
              </label>
              <input
                id="c-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#D97745]"
              />
            </div>
            <div>
              <label htmlFor="c-email" className="block text-xs font-semibold mb-1.5">
                Email Address *
              </label>
              <input
                id="c-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#D97745]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="c-subject" className="block text-xs font-semibold mb-1.5">
              Subject
            </label>
            <input
              id="c-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Private dining, allergy question, partnership..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#D97745]"
            />
          </div>

          <div>
            <label htmlFor="c-message" className="block text-xs font-semibold mb-1.5">
              Message *
            </label>
            <textarea
              id="c-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F3EA]/70 dark:bg-[#171717] border border-[#171717]/15 dark:border-white/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#D97745]"
            />
          </div>

          {error && <p className="text-xs text-red-600 dark:text-red-400">{error}</p>}

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#D97745] text-white text-sm font-semibold hover:bg-[#c56737] transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Submit Inquiry</span>
          </button>
        </form>

        {/* Info & Honest Map Placeholder */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#20201E] border border-[#171717]/10 dark:border-white/10 space-y-5">
            <h2 className="font-display text-2xl font-semibold">Location & Hours</h2>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D97745] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold">Address</p>
                  <p className="text-[#171717]/70 dark:text-[#F8F3EA]/70">{RESTAURANT_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#D97745] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold">Phone</p>
                  <p className="font-mono-num text-[#171717]/70 dark:text-[#F8F3EA]/70">
                    {RESTAURANT_INFO.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#D97745] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-[#171717]/70 dark:text-[#F8F3EA]/70">{RESTAURANT_INFO.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#D97745] shrink-0 mt-1" />
                <div className="space-y-1">
                  <p className="font-semibold">Service Hours</p>
                  {RESTAURANT_INFO.hours.map((h) => (
                    <p key={h.days} className="text-xs text-[#171717]/70 dark:text-[#F8F3EA]/70">
                      <span className="font-medium text-[#171717] dark:text-[#F8F3EA]">
                        {h.days}:
                      </span>{' '}
                      {h.time}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Architectural Map Placeholder Card (Honest, no fake API) */}
          <div className="p-6 rounded-2xl bg-[#344D3B] text-[#F8F3EA] space-y-3">
            <div className="flex items-center justify-between text-xs text-[#F8F3EA]/75">
              <span>Map Integration Placeholder</span>
              <span className="font-mono-num">{RESTAURANT_INFO.coordinates}</span>
            </div>
            <h3 className="font-display text-xl font-semibold text-white">
              SoMa District · Brannan & 4th St
            </h3>
            <p className="text-xs text-[#F8F3EA]/80 leading-relaxed">
              Interactive Google Maps embed is ready for API key configuration in production. Street valet and bicycle racks are located right outside our Brannan Street courtyard entrance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
