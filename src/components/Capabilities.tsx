import { motion } from 'framer-motion';
import { useI18n } from '../i18n/I18nContext';

export default function Capabilities() {
  const { t } = useI18n();

  return (
    <section className="py-16 md:py-24 px-6 md:px-8 bg-surface-container-lowest" id="capabilities">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="font-headline text-3xl md:text-4xl font-bold tracking-tight mb-12 md:mb-16 uppercase"
        >
          {t.capabilities.title}
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {t.capabilities.items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 border border-outline-variant/20 hover:border-primary/50 transition-colors duration-300 group"
            >
              <span className="material-symbols-outlined text-4xl text-primary mb-6 block group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </span>
              <h3 className="font-headline text-xl font-bold mb-4">{item.title}</h3>
              <p className="text-neutral-400 font-body text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
