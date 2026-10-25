import { Languages } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';

interface LanguageSwitcherProps {
  className?: string;
}

export function LanguageSwitcher({ className = '' }: LanguageSwitcherProps) {
  const { language, setLanguage, t } = useI18n();

  return (
    <div
      className={`inline-flex items-center gap-1 rounded-full border border-[#dfe5df] bg-white p-1 shadow-sm ${className}`}
      role="group"
      aria-label={t('Choisir la langue')}
    >
      <Languages className="ml-1 h-4 w-4 text-[#1d4d2d]" aria-hidden="true" />
      {(['fr', 'en'] as const).map((option) => (
        <button
          key={option}
          type="button"
          lang={option}
          aria-pressed={language === option}
          aria-label={option === 'fr' ? 'Français' : 'English'}
          onClick={() => setLanguage(option)}
          className={`rounded-full px-2 py-1 text-xs font-semibold transition-colors ${
            language === option
              ? 'bg-[#1d4d2d] text-white'
              : 'text-[#526158] hover:bg-[#eef7f0]'
          }`}
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
