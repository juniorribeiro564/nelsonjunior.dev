import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { useI18n } from '../i18n/I18nContext';

export default function Contact() {
  const { t } = useI18n();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact">
      {/* Mobile: Inline Form */}
      <div className="md:hidden px-6 py-20 bg-surface-container-low">
        <h2 className="font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-16 block">
          {t.contact.title}
        </h2>
        <form className="space-y-12" onSubmit={handleSubmit}>
          <div className="relative">
            <label className="block font-label text-[10px] uppercase tracking-widest text-outline mb-2">
              {t.contact.nameLabel}
            </label>
            <input
              className="w-full bg-transparent border-0 border-b border-outline-variant/40 py-3 px-0 focus:ring-0 focus:border-white transition-colors text-white placeholder:text-surface-container-highest focus:outline-none"
              placeholder={t.contact.namePlaceholder}
              type="text"
            />
          </div>
          <div className="relative">
            <label className="block font-label text-[10px] uppercase tracking-widest text-outline mb-2">
              {t.contact.emailLabel}
            </label>
            <input
              className="w-full bg-transparent border-0 border-b border-outline-variant/40 py-3 px-0 focus:ring-0 focus:border-white transition-colors text-white placeholder:text-surface-container-highest focus:outline-none"
              placeholder={t.contact.emailPlaceholder}
              type="email"
            />
          </div>
          <div className="relative">
            <label className="block font-label text-[10px] uppercase tracking-widest text-outline mb-2">
              {t.contact.messageLabel}
            </label>
            <textarea
              className="w-full bg-transparent border-0 border-b border-outline-variant/40 py-3 px-0 focus:ring-0 focus:border-white transition-colors text-white placeholder:text-surface-container-highest resize-none focus:outline-none"
              placeholder={t.contact.messagePlaceholder}
              rows={4}
            />
          </div>
          <button
            className="w-full bg-white text-on-primary py-5 font-headline font-bold uppercase text-xs tracking-[0.3em] active:scale-[0.98] transition-all"
            type="submit"
          >
            {submitted ? '✓' : t.contact.submit}
          </button>
        </form>
      </div>

      {/* Desktop: CTA + Email */}
      <div className="hidden md:block py-32 px-8 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="bg-surface-container-high py-24 px-12"
        >
          <h2 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter mb-12">
            {t.contact.ctaDesktop}
          </h2>
          <div className="flex flex-col md:flex-row justify-center items-center gap-12">
            <a
              className="text-2xl md:text-3xl font-body border-b-2 border-primary/20 hover:border-primary transition-all pb-2"
              href="mailto:juniorribeiro564@gmail.com"
            >
              juniorribeiro564@gmail.com
            </a>
            <a
              className="flex items-center gap-2 text-xl font-label uppercase tracking-widest hover:text-primary transition-colors"
              href="#"
            >
              LinkedIn{' '}
              <span className="material-symbols-outlined">north_east</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
