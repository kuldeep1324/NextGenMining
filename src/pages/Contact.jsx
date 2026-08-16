import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MessageCircle, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import Container from '../components/common/Container';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { submitContactForm } from '../services/api';
import { COMPANY_EMAIL, COMPANY_PHONE, COMPANY_ADDRESS, COMPANY_WHATSAPP, WHATSAPP_MESSAGE } from '../utils/constants';

const INITIAL = { name: '', email: '', phone: '', message: '' };

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Name is required.';
  if (!form.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!form.message.trim()) errors.message = 'Message is required.';
  if (form.phone && !/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ''))) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  }
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setStatus('loading');
    try {
      await submitContactForm(form);
      setStatus('success');
      setForm(INITIAL);
    } catch {
      setStatus('error');
    }
  };

  const inputClass = (field) =>
    `w-full bg-[#0d1422] border rounded-xl px-4 py-3.5 text-[#d0ddf0] text-sm placeholder-[#334155] focus:outline-none focus:ring-2 transition-all ${
      errors[field]
        ? 'border-[#ef4444]/50 focus:border-[#ef4444]/60 focus:ring-[#ef4444]/10'
        : 'border-white/6 focus:border-[#f59e0b]/40 focus:ring-[#f59e0b]/10'
    }`;

  return (
    <main className="min-h-screen pt-24 pb-20" style={{ background: '#06080e' }}>
      <Container>
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block mb-3 tag-chip px-3 py-1 rounded-full text-xs font-mono uppercase tracking-widest">
            Get in Touch
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#e8edf5] mb-4">Contact Us</h1>
          <p className="text-[#64748b] text-base max-w-lg mx-auto">
            Have a question about a product, need a quote, or want advice on setting up your mining operation? Reach out — we respond promptly.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact info */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {[
              { icon: Mail, label: 'Email', value: COMPANY_EMAIL, href: `mailto:${COMPANY_EMAIL}` },
              { icon: Phone, label: 'Phone', value: COMPANY_PHONE, href: `tel:${COMPANY_PHONE}` },
              { icon: MapPin, label: 'Location', value: COMPANY_ADDRESS, href: null },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="glass-card rounded-2xl p-5 flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                  style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.15)' }}
                >
                  <Icon size={18} className="text-[#f59e0b]" />
                </div>
                <div>
                  <div className="spec-label mb-0.5">{label}</div>
                  {href ? (
                    <a href={href} className="text-[#94a3b8] text-sm hover:text-[#f59e0b] transition-colors font-medium">
                      {value}
                    </a>
                  ) : (
                    <span className="text-[#94a3b8] text-sm font-medium">{value}</span>
                  )}
                </div>
              </div>
            ))}

            <a
              href={`https://wa.me/${COMPANY_WHATSAPP.replace(/\D/g, '')}?text=${WHATSAPP_MESSAGE}`}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card rounded-2xl p-5 flex items-center gap-4 hover:border-[#10b981]/25 transition-all"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.15)' }}
              >
                <MessageCircle size={18} className="text-[#10b981]" />
              </div>
              <div>
                <div className="spec-label mb-0.5">WhatsApp</div>
                <span className="text-[#10b981] text-sm font-semibold font-display">Chat with us</span>
              </div>
            </a>

            <div
              className="rounded-2xl p-5 mt-2"
              style={{ background: 'rgba(245,158,11,0.04)', border: '1px solid rgba(245,158,11,0.1)' }}
            >
              <p className="text-[#475569] text-xs leading-relaxed">
                We aim to respond to all enquiries within 1 business day. For urgent matters, WhatsApp is the fastest way to reach us.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center py-12 gap-4"
                >
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center"
                    style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}
                  >
                    <CheckCircle2 size={32} className="text-[#10b981]" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-[#d0ddf0]">Message Sent!</h3>
                  <p className="text-[#64748b] text-sm max-w-xs">
                    Thank you for reaching out. We will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-4 btn-secondary px-6 py-3 rounded-xl font-display font-semibold"
                  >
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                  <h2 className="font-display font-bold text-xl text-[#d0ddf0] mb-2">Send a Message</h2>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="spec-label block mb-1.5">Full Name *</label>
                      <input name="name" value={form.name} onChange={handleChange} placeholder="Rajesh Sharma" className={inputClass('name')} />
                      {errors.name && <p className="mt-1 text-[#ef4444] text-xs">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="spec-label block mb-1.5">Email Address *</label>
                      <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className={inputClass('email')} />
                      {errors.email && <p className="mt-1 text-[#ef4444] text-xs">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="spec-label block mb-1.5">Phone Number</label>
                    <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="9876543210" className={inputClass('phone')} />
                    {errors.phone && <p className="mt-1 text-[#ef4444] text-xs">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="spec-label block mb-1.5">Message *</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Tell us about the equipment you are looking for, your power setup, or any questions you have..."
                      className={`${inputClass('message')} resize-none`}
                    />
                    {errors.message && <p className="mt-1 text-[#ef4444] text-xs">{errors.message}</p>}
                  </div>

                  {status === 'error' && (
                    <div className="flex items-center gap-2 p-3 rounded-xl text-[#ef4444] text-sm" style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}>
                      <AlertCircle size={14} />
                      Something went wrong. Please try again or contact us via WhatsApp.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="btn-primary flex items-center justify-center gap-2 py-4 rounded-xl text-white font-display font-bold tracking-wider disabled:opacity-60"
                  >
                    {status === 'loading' ? <LoadingSpinner size="sm" /> : <Send size={16} />}
                    {status === 'loading' ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}
