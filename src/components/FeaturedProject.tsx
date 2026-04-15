import { motion } from 'framer-motion';
import { useI18n } from '../i18n/I18nContext';

const PROJECT_IMG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDNNgZO1G2HV4a7w1-kqatGlIHvIQaWUg3WHTESpJzjaH_O3LyHCvf7fVhKjmi0eX6C3utuSM1IciZXkKKb0y1PM-3Pj9FVJKLvYEQbnwhTd70-Xff8SNBJg2wrbGw-paIlDldoU0ks867E1gIz7haWkrW8Ix_905iMAh4u1BIQi0XRxLl6MUcPc4u4hd6pRRVTqZx64vLFX_H-0jmIt1w2TeyDYFNpU8bn8SQMuEgMwN-oLimpxIVyfPCGird6QiC2VZONMBR86g';

export default function FeaturedProject() {
  const { t } = useI18n();

  return (
    <section className="px-6 md:px-8 mb-20 md:mb-0 md:py-20 max-w-7xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
        className="font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-12 block"
      >
        {t.featured.title}
      </motion.h2>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="relative group"
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-white/10 to-transparent blur-xl opacity-20 group-hover:opacity-40 transition-opacity duration-700" />
        <div className="relative bg-surface-container-high rounded-sm overflow-hidden">
          <div className="aspect-video w-full bg-surface-container-lowest relative">
            <img
              alt="Project Visualization"
              className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500 group-hover:scale-[1.02] transition-transform"
              src={PROJECT_IMG}
            />
            <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end bg-gradient-to-t from-surface-container-high via-transparent">
              <span className="font-label text-[9px] uppercase tracking-[0.3em] text-primary mb-2">
                {t.featured.projectLabel}
              </span>
              <h3 className="font-headline text-xl md:text-2xl font-bold text-white mb-2">
                {t.featured.projectTitle}
              </h3>
              <p className="text-on-surface-variant text-xs leading-relaxed max-w-[280px]">
                {t.featured.projectDescription}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
