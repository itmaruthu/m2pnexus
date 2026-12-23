import { Check } from 'lucide-react';

/**
 * Three reasons to act now, shown right under the hero calls to action. Only founder-confirmed promises
 * (src/config/promises.js): the first consultation is free, a reply within one working day, Tamil or English.
 */
const ITEMS = {
  en: ['First consultation free', 'Reply within one working day', 'In Tamil or English'],
  ta: ['முதல் ஆலோசனை இலவசம்', 'ஒரு வேலை நாளுக்குள் பதில்', 'தமிழிலோ ஆங்கிலத்திலோ'],
};

export default function TrustLine({ lang = 'en' }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[0.95rem] text-body" aria-label={lang === 'ta' ? 'எங்கள் உறுதிமொழிகள்' : 'What you can count on'}>
      {ITEMS[lang].map((t) => (
        <li key={t} className="flex items-center gap-1.5">
          <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-leaf" strokeWidth={2.5} />
          {t}
        </li>
      ))}
    </ul>
  );
}
