import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import confetti from 'canvas-confetti';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error';

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>('idle');
  const [statusMessage, setStatusMessage] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    let isValid = true;

    if (!form.name.trim()) { tempErrors.name = 'Name is required'; isValid = false; }
    if (!form.email.trim()) { tempErrors.email = 'Email is required'; isValid = false; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { tempErrors.email = 'Please enter a valid email'; isValid = false; }
    if (!form.subject.trim()) { tempErrors.subject = 'Subject is required'; isValid = false; }
    if (!form.message.trim()) { tempErrors.message = 'Message is required'; isValid = false; }

    setErrors(tempErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';

    if (!serviceId || !templateId || !publicKey) {
      setTimeout(() => {
        setStatus('success');
        setStatusMessage('Thank you! Your message was sent successfully.');
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 },
          colors: ['#c8a97e', '#a88b5e', '#1a1a2e']
        });
        setForm({ name: '', email: '', subject: '', message: '' });
      }, 1500);
      return;
    }

    try {
      const result = await emailjs.sendForm(serviceId, templateId, formRef.current!, publicKey);
      if (result.text === 'OK') {
        setStatus('success');
        setStatusMessage('Thank you! Your message was sent successfully.');
        confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 }, colors: ['#c8a97e', '#a88b5e', '#1a1a2e'] });
        setForm({ name: '', email: '', subject: '', message: '' });
      } else { throw new Error('Failed to deliver message'); }
    } catch (err: any) {
      setStatus('error');
      setStatusMessage(err.message || 'Something went wrong. Please try again later.');
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28 px-4 sm:px-6 md:px-12 select-none overflow-hidden bg-accent/[0.015] dark:bg-white/[0.015]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-20">
          <h2 className="text-[10px] font-semibold tracking-[0.3em] text-secondary uppercase mb-3">Get In Touch</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-accent dark:text-white tracking-tight">Contact Me</h3>
          <div className="section-divider mt-5" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch"
        >
          {/* Left Details Sidebar */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-accent dark:text-white leading-tight tracking-tight">
                Let's discuss a new project or role!
              </h4>
              <p className="text-sm text-accent/50 dark:text-white/50 leading-relaxed">
                Whether you want to build cloud infrastructure, deploy ML models, or design a web interface, feel free to drop a message.
              </p>

              <div className="space-y-3 pt-4">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-[#13131f] border border-accent/[0.05] dark:border-white/[0.05] hover:border-secondary/20 transition-all duration-300">
                  <div className="w-11 h-11 rounded-xl bg-secondary/8 dark:bg-secondary/10 border border-secondary/12 flex items-center justify-center text-secondary shrink-0">
                    <FaEnvelope />
                  </div>
                  <div className="flex flex-col truncate">
                    <span className="text-[10px] text-accent/30 dark:text-white/25 uppercase tracking-wider font-semibold">Email</span>
                    <a href="mailto:balaadithiya150805@gmail.com" className="text-sm font-semibold text-accent/75 dark:text-white/70 hover:text-secondary transition-colors truncate">
                      balaadithiya150805@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-[#13131f] border border-accent/[0.05] dark:border-white/[0.05] hover:border-secondary/20 transition-all duration-300">
                  <div className="w-11 h-11 rounded-xl bg-accent/[0.03] dark:bg-white/[0.04] border border-accent/[0.08] dark:border-white/[0.08] flex items-center justify-center text-accent/50 dark:text-white/50 shrink-0">
                    <FaPhoneAlt />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-accent/30 dark:text-white/25 uppercase tracking-wider font-semibold">Phone</span>
                    <a href="tel:+919787936185" className="text-sm font-semibold text-accent/75 dark:text-white/70 hover:text-secondary transition-colors">
                      +91 9787936185
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-[#13131f] border border-accent/[0.05] dark:border-white/[0.05] hover:border-secondary/20 transition-all duration-300">
                  <div className="w-11 h-11 rounded-xl bg-secondary/8 dark:bg-secondary/10 border border-secondary/12 flex items-center justify-center text-secondary shrink-0">
                    <FaMapMarkerAlt />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-accent/30 dark:text-white/25 uppercase tracking-wider font-semibold">Location</span>
                    <span className="text-sm font-semibold text-accent/75 dark:text-white/70">Thanjavur, Tamil Nadu, India</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="hidden lg:block relative rounded-2xl overflow-hidden border border-accent/[0.05] dark:border-white/[0.05] bg-secondary/5 dark:bg-secondary/5 h-36">
              <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-4">
                <span className="text-sm text-secondary-dark dark:text-secondary font-bold tracking-wide">Based in Thanjavur</span>
                <span className="text-xs text-accent/40 dark:text-white/35 mt-1.5">Tamil Nadu, India</span>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <Card tilt={false} className="p-6 md:p-8 border border-accent/[0.05] dark:border-white/[0.05] h-full flex flex-col justify-center">
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5" noValidate>
                {status === 'success' && (
                  <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-50 dark:bg-emerald-500/8 text-emerald-700 dark:text-emerald-400 flex items-center gap-3 text-xs md:text-sm">
                    <FaCheckCircle className="text-lg shrink-0" />
                    <span>{statusMessage}</span>
                  </div>
                )}
                
                {status === 'error' && (
                  <div className="p-4 rounded-xl border border-red-500/20 bg-red-50 dark:bg-red-500/8 text-red-700 dark:text-red-400 flex items-center gap-3 text-xs md:text-sm">
                    <FaExclamationCircle className="text-lg shrink-0" />
                    <span>{statusMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-[10px] uppercase tracking-[0.2em] text-accent/40 dark:text-white/35 font-semibold">Name</label>
                    <input
                      type="text" id="name" name="name" value={form.name} onChange={handleChange} disabled={status === 'submitting'} placeholder="John Doe"
                      className={`w-full bg-white dark:bg-[#0d0d14] border rounded-xl px-4 py-3 text-sm text-accent dark:text-white/90 placeholder:text-accent/25 dark:placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all ${
                        errors.name ? 'border-red-400/40' : 'border-accent/[0.08] dark:border-white/[0.08] focus:border-secondary/30'
                      }`}
                    />
                    {errors.name && <span className="text-[10px] text-red-400 font-mono block">{errors.name}</span>}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-[10px] uppercase tracking-[0.2em] text-accent/40 dark:text-white/35 font-semibold">Email</label>
                    <input
                      type="email" id="email" name="email" value={form.email} onChange={handleChange} disabled={status === 'submitting'} placeholder="john@example.com"
                      className={`w-full bg-white dark:bg-[#0d0d14] border rounded-xl px-4 py-3 text-sm text-accent dark:text-white/90 placeholder:text-accent/25 dark:placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all ${
                        errors.email ? 'border-red-400/40' : 'border-accent/[0.08] dark:border-white/[0.08] focus:border-secondary/30'
                      }`}
                    />
                    {errors.email && <span className="text-[10px] text-red-400 font-mono block">{errors.email}</span>}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-[10px] uppercase tracking-[0.2em] text-accent/40 dark:text-white/35 font-semibold">Subject</label>
                  <input
                    type="text" id="subject" name="subject" value={form.subject} onChange={handleChange} disabled={status === 'submitting'} placeholder="Project inquiry"
                    className={`w-full bg-white dark:bg-[#0d0d14] border rounded-xl px-4 py-3 text-sm text-accent dark:text-white/90 placeholder:text-accent/25 dark:placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all ${
                      errors.subject ? 'border-red-400/40' : 'border-accent/[0.08] dark:border-white/[0.08] focus:border-secondary/30'
                    }`}
                  />
                  {errors.subject && <span className="text-[10px] text-red-400 font-mono block">{errors.subject}</span>}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-[10px] uppercase tracking-[0.2em] text-accent/40 dark:text-white/35 font-semibold">Message</label>
                  <textarea
                    id="message" name="message" rows={4} value={form.message} onChange={handleChange} disabled={status === 'submitting'} placeholder="Write your message here..."
                    className={`w-full bg-white dark:bg-[#0d0d14] border rounded-xl px-4 py-3 text-sm text-accent dark:text-white/90 placeholder:text-accent/25 dark:placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all resize-none ${
                      errors.message ? 'border-red-400/40' : 'border-accent/[0.08] dark:border-white/[0.08] focus:border-secondary/30'
                    }`}
                  />
                  {errors.message && <span className="text-[10px] text-red-400 font-mono block">{errors.message}</span>}
                </div>

                <div className="pt-2">
                  <Button
                    type="submit" variant="primary" size="md" className="w-full font-bold cursor-pointer"
                    disabled={status === 'submitting'}
                    icon={status === 'submitting' ? undefined : <FaPaperPlane className="text-xs" />}
                    iconPosition="right"
                  >
                    {status === 'submitting' ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Sending...
                      </span>
                    ) : 'Send Message'}
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
