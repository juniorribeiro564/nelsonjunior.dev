import { motion } from 'framer-motion';
import { useI18n } from '../i18n/I18nContext';

const BUILDING_IMG =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBHDve9vIJV-cchm1C-8GOmR-Hj5pQXxfF-kS7M0Oli2qK9HlSnkjLopLv8_xz25xO1APiiiGrXjZYNjsLN2XcBm-s2EddDkFt5qOJbR8aHZFGphRVakxg5_JBAQVfOke1ihmYJWDntur6bya0uMNYQoNLwgr-3cXCIbopgJ-WGD8d5Tkf33kA7vUMKFaJGskwWQPWr2lqmhuVUMKyr_5fSNLnhQU8eHlXpBktbBJsu-JueburudeIaWW_F3zVLLE5YM5T0KCAi1A';

export default function Experience() {
  const { t } = useI18n();

  return (
    <section className="bg-surface-container-low py-20 md:py-32 px-6 md:px-8 overflow-hidden" id="experience">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
        {/* Left column */}
        <div className="md:col-span-4">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="font-headline text-3xl md:text-4xl font-bold tracking-tight mb-6 md:mb-8"
          >
            {t.experience.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-neutral-400 max-w-xs font-body leading-relaxed"
          >
            {t.experience.subtitle}
          </motion.p>
          <div className="mt-12 group cursor-pointer hidden md:block">
            <div className="w-full h-96 overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-700">
              <img
                alt="Modern skyscraper architectural detail"
                className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700"
                src={BUILDING_IMG}
              />
            </div>
          </div>
        </div>

        {/* Right column - Jobs */}
        <div className="md:col-span-8 flex flex-col gap-8 md:gap-12">
          {t.experience.jobs.map((job, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative bg-surface-container p-8 md:p-12 hover:bg-surface-container-high transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 md:mb-6 gap-1">
                <div>
                  <h3 className="font-headline text-xl md:text-2xl font-bold">{job.company}</h3>
                  <p className="font-label text-sm text-primary uppercase tracking-widest mt-1">
                    {job.role}
                  </p>
                </div>
                {job.period && (
                  <span className="font-label text-xs md:text-sm text-neutral-500 uppercase tracking-widest">
                    {job.period}
                  </span>
                )}
              </div>
              <p className="font-body text-on-surface-variant leading-relaxed max-w-2xl text-sm md:text-base">
                {job.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2 md:gap-3">
                {job.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 md:px-4 py-1 border border-outline-variant/20 rounded-sm text-[10px] font-label uppercase tracking-widest"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
