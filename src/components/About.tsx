import { motion } from 'framer-motion';
import { useI18n } from '../i18n/I18nContext';

const PROFILE_IMG =
  'https://lh3.googleusercontent.com/aida/ADBb0uid5zRv-roTNSJqI5Rvx9T2l1W-vXrCdHu7VvtuRpMx8ry-qa3eqfh300PFvWUeYs1A91I3oJtjoznVcssgHJjxSBjf-cR2NdHJImD8PGdzjQTKhE74tiK1VeIDHM7DBxkbTvoWAOYszgB4Wgla7nM0LeBCdrTEUU_4dwaTvaO_GO2HQqxUtWpmTEefK38vID2jToXgXBO1LGYKtrhfpRVKTT8lH-37HOvwZh9OYWVUGjqKvqm3qq6W0IJv2WgwnD5KupToO94';

export default function About() {
  const { t } = useI18n();

  return (
    <section className="hidden md:grid py-32 px-8 max-w-7xl mx-auto grid-cols-2 gap-24 items-center" id="about">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="relative"
      >
        <div className="aspect-square bg-surface-container-low overflow-hidden">
          <img
            alt="Portrait of Nelson Junior Ribeiro"
            className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
            src={PROFILE_IMG}
          />
        </div>
        <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-primary p-8 flex items-center justify-center">
          <span className="text-on-primary font-headline font-black text-4xl text-center leading-none">
            {t.about.badge}
          </span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, delay: 0.15 }}
      >
        <h2 className="font-headline text-4xl font-bold tracking-tight mb-8">
          {t.about.title}
        </h2>
        <div className="font-body text-xl text-neutral-400 leading-relaxed space-y-6">
          {t.about.description.split('\n\n').map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
