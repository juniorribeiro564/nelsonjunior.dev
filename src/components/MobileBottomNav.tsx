import { useI18n } from '../i18n/I18nContext';

export default function MobileBottomNav() {
  const { t } = useI18n();

  const items = [
    { label: t.nav.home, icon: 'home', href: '#home', fill: true, active: true },
    { label: t.nav.systems, icon: 'layers', href: '#experience', fill: false, active: false },
    { label: t.nav.stack, icon: 'terminal', href: '#tech', fill: false, active: false },
    { label: t.nav.contact, icon: 'send', href: '#contact', fill: false, active: false },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-2xl border-t border-outline-variant/10">
      <div className="flex justify-around items-center h-20 px-4">
        {items.map((item) => (
          <a
            key={item.icon}
            className={`flex flex-col items-center gap-1 transition-colors ${
              item.active ? 'text-white' : 'text-neutral-500'
            }`}
            href={item.href}
          >
            <span
              className="material-symbols-outlined"
              style={
                item.fill
                  ? { fontVariationSettings: "'FILL' 1" }
                  : undefined
              }
            >
              {item.icon}
            </span>
            <span className="font-label text-[9px] uppercase tracking-widest font-bold">
              {item.label}
            </span>
          </a>
        ))}
      </div>
    </nav>
  );
}
