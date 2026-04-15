import { motion } from 'framer-motion';
import { useI18n } from '../i18n/I18nContext';

export default function Milestones() {
  const { t } = useI18n();

  return (
    <section className="px-6 md:hidden mb-20">
      <h2 className="font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-12 block">
        {t.milestones.title}
      </h2>
      <div className="grid grid-cols-1 gap-4">
        {/* Large Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="bg-surface-container-low p-8 flex flex-col justify-between min-h-[320px] rounded-sm group transition-all duration-300 active:bg-surface-container-high"
        >
          <div>
            <div className="flex justify-between items-start mb-6">
              <span className="font-headline text-3xl font-bold text-white">01</span>
              <span className="font-label text-[10px] uppercase tracking-widest text-outline">
                {t.milestones.card1.period}
              </span>
            </div>
            <h3 className="font-headline text-xl font-bold text-white mb-3">
              {t.milestones.card1.title}
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              {t.milestones.card1.description}
            </p>
          </div>
          <div className="flex gap-2 mt-6 flex-wrap">
            {['Next.js', 'TypeScript', 'Design Systems', 'Performance'].map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 border border-outline-variant/20 text-[10px] font-label uppercase text-on-surface-variant"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
          {/* Smaller Card 02 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="bg-surface-container-low p-6 rounded-sm active:bg-surface-container-high transition-colors"
          >
            <span className="font-headline text-xl font-bold text-white block mb-4">02</span>
            <h4 className="font-headline text-sm font-bold text-white mb-2">
              {t.milestones.card2.title}
            </h4>
            <p className="text-on-surface-variant text-xs leading-relaxed">
              {t.milestones.card2.description}
            </p>
          </motion.div>

          {/* Smaller Card 03 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="bg-surface-container-low p-6 rounded-sm active:bg-surface-container-high transition-colors"
          >
            <span className="font-headline text-xl font-bold text-white block mb-4">03</span>
            <h4 className="font-headline text-sm font-bold text-white mb-2">
              {t.milestones.card3.title}
            </h4>
            <p className="text-on-surface-variant text-xs leading-relaxed">
              {t.milestones.card3.description}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
