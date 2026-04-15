import { motion } from 'framer-motion';
import { useI18n } from '../i18n/I18nContext';

const PROFILE_IMG =
  'https://lh3.googleusercontent.com/aida/ADBb0uid5zRv-roTNSJqI5Rvx9T2l1W-vXrCdHu7VvtuRpMx8ry-qa3eqfh300PFvWUeYs1A91I3oJtjoznVcssgHJjxSBjf-cR2NdHJImD8PGdzjQTKhE74tiK1VeIDHM7DBxkbTvoWAOYszgB4Wgla7nM0LeBCdrTEUU_4dwaTvaO_GO2HQqxUtWpmTEefK38vID2jToXgXBO1LGYKtrhfpRVKTT8lH-37HOvwZh9OYWVUGjqKvqm3qq6W0IJv2WgwnD5KupToO94';

export default function Hero() {
  const { t } = useI18n();

  return (
    <section className="px-6 md:px-8 pt-24 md:pt-32 pb-20 md:py-48 max-w-7xl mx-auto" id="home">
      {/* Mobile Layout */}
      <div className="md:hidden">
        <div className="mb-8">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-4 block"
          >
            {t.hero.tagline}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-headline text-[3.5rem] leading-[0.95] font-extrabold tracking-tighter text-white mb-6"
          >
            Nelson <br />
            Junior <br />
            Ribeiro.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-on-surface-variant text-base leading-relaxed max-w-xs"
          >
            {t.hero.description}
          </motion.p>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative w-full aspect-[4/5] bg-surface-container-low overflow-hidden rounded-sm"
        >
          <img
            alt="Nelson Junior Ribeiro"
            className="w-full h-full object-cover"
            src={PROFILE_IMG}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
        </motion.div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden md:flex flex-col items-start gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 text-primary font-label uppercase tracking-[0.2em] text-xs"
        >
          <span className="w-12 h-[1px] bg-primary" />
          Nelson Junior Ribeiro
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-headline text-[5.5rem] font-extrabold leading-[1.1] tracking-tighter max-w-5xl text-gradient"
        >
          {t.hero.title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="font-body text-2xl text-on-surface-variant max-w-2xl leading-relaxed mt-6"
        >
          {t.hero.description}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 flex items-center gap-8"
        >
          <div className="flex flex-col">
            <span className="text-4xl font-headline font-bold">8+</span>
            <span className="font-label text-xs uppercase tracking-widest text-neutral-500">
              {t.hero.yearsLabel}
            </span>
          </div>
          <div className="w-[1px] h-12 bg-outline-variant/30" />
          <div className="flex flex-col">
            <span className="text-4xl font-headline font-bold">23%</span>
            <span className="font-label text-xs uppercase tracking-widest text-neutral-500">
              {t.hero.revenueLabel}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
