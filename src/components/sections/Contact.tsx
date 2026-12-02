import { motion } from 'framer-motion';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { Card } from '../ui/Card';

export function Contact() {
  const contactItems = [
    {
      icon: <FaEnvelope />,
      label: 'Email',
      value: 'balaadithiya150805@gmail.com',
      href: 'mailto:balaadithiya150805@gmail.com'
    },
    {
      icon: <FaPhoneAlt />,
      label: 'Phone',
      value: '+91 9787936185',
      href: 'tel:+919787936185'
    },
    {
      icon: <FaMapMarkerAlt />,
      label: 'Location',
      value: 'Thanjavur, Tamil Nadu, India',
      href: null
    }
  ];

  return (
    <section id="contact" className="relative py-20 sm:py-28 px-4 sm:px-6 md:px-12 select-none bg-accent/[0.015] dark:bg-white/[0.015]">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-14">
          <h2 className="text-[11px] font-mono font-medium tracking-[0.25em] text-secondary uppercase mb-3">
            Get In Touch
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-accent dark:text-white tracking-tight">
            Contact <span className="font-display italic font-normal text-secondary-dark dark:text-secondary-light">Me</span>
          </h3>
          <div className="section-divider mt-4" />
          <p className="text-sm text-accent/60 dark:text-zinc-400 max-w-md mt-5 leading-relaxed">
            Open to discussing cloud engineering, backend development, and full-stack opportunities.
          </p>
        </div>

        {/* Minimal 3-Card Contact Details Grid */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {contactItems.map((item) => (
            <Card key={item.label} className="p-6 flex flex-col items-center text-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary text-base">
                {item.icon}
              </div>
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-accent/45 dark:text-zinc-500 font-medium">
                {item.label}
              </span>
              {item.href ? (
                <a
                  href={item.href}
                  className="text-sm font-semibold text-accent dark:text-zinc-100 hover:text-secondary dark:hover:text-secondary-light transition-colors break-all"
                >
                  {item.value}
                </a>
              ) : (
                <span className="text-sm font-semibold text-accent dark:text-zinc-100">
                  {item.value}
                </span>
              )}
            </Card>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
