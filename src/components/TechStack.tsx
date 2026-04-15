import { motion } from 'framer-motion';
import { useI18n } from '../i18n/I18nContext';

export default function TechStack() {
  const { t } = useI18n();

  return (
    <section className="py-20 md:py-32 px-6 md:px-8" id="tech">
      {/* Mobile: horizontal scroll tabs + list */}
      <div className="md:hidden mb-20">
        <div className="mb-8">
          <h2 className="font-label text-[10px] uppercase tracking-[0.2em] text-outline block">
            {t.techStack.title}
          </h2>
        </div>
        <div className="flex overflow-x-auto hide-scrollbar gap-3 pb-4">
          {t.techStack.tabs.map((tab, i) => (
            <div
              key={tab}
              className={`flex-shrink-0 px-6 py-4 rounded-sm font-label text-xs uppercase tracking-widest ${
                i === 0
                  ? 'bg-white text-on-primary font-bold'
                  : 'border border-outline-variant/20 text-white'
              }`}
            >
              {tab}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-2 mt-4">
          {t.techStack.items.map((item) => (
            <div
              key={item}
              className="flex items-center justify-between py-4 border-b border-outline-variant/10"
            >
              <span className="font-headline font-bold text-white">{item}</span>
              <span className="material-symbols-outlined text-outline text-sm">arrow_outward</span>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop: Bento Grid */}
      <div className="hidden md:block max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="font-headline text-4xl font-bold tracking-tight mb-20 text-center uppercase"
        >
          {t.techStack.title}
        </motion.h2>
        <div className="grid grid-cols-4 grid-rows-2 gap-4 min-h-[700px]">
          {/* Large AI card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="col-span-2 row-span-2 bg-surface-container-high p-12 flex flex-col justify-end"
          >
            <span className="material-symbols-outlined text-5xl text-primary mb-8">
              psychology
            </span>
            <h4 className="font-headline text-3xl font-bold mb-4">
              {t.techStack.bento.main.title}
            </h4>
            <p className="text-neutral-400 font-body leading-relaxed mb-6">
              {t.techStack.bento.main.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {t.techStack.bento.main.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-white/5 text-[10px] uppercase font-bold tracking-widest"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Smaller tech cards */}
          {t.techStack.bento.cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: 0.1 * i }}
              className="bg-surface-container p-8 flex flex-col justify-between group hover:bg-primary hover:text-on-primary transition-all duration-300 cursor-pointer"
            >
              <span className="font-label text-xs uppercase tracking-widest opacity-60">
                {card.label}
              </span>
              <h4 className="font-headline text-2xl font-bold">{card.title}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
