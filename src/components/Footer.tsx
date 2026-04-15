import { useI18n } from '../i18n/I18nContext';

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="w-full border-t border-white/10 bg-surface">
      <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-12 py-12 md:py-20 max-w-7xl mx-auto">
        <div className="mb-8 md:mb-0 text-center md:text-left">
          <span className="text-lg font-black text-white font-headline uppercase">
            {t.footer.brand}
          </span>
          <p className="font-body text-xs tracking-widest uppercase text-white/40 mt-2 md:mt-4">
            {t.footer.copyright}
          </p>
        </div>
        <div className="flex gap-8 md:gap-10">
          {t.footer.links.map((link) => (
            <a
              key={link}
              className="text-white/40 hover:text-white hover:underline decoration-white/20 transition-opacity duration-200 font-body text-xs tracking-widest uppercase"
              href="#"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
