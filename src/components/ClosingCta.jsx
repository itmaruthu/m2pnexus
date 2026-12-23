import { ArrowUpRight } from 'lucide-react';
import { waLink } from '../config/site';
import { CallIcon } from './CallIcon';
import { WhatsAppIcon } from './icons';

/**
 * Dark closing band that ends Home, Services, Industries and the Tamil page. Each page passes the questions
 * its visitors are likely to have; every question is its own link that opens WhatsApp with that question
 * already written, so asking takes one tap.
 */

const copy = {
  en: { talk: 'Prefer to talk?', ask: 'Ask us on WhatsApp', replies: 'We reply in Tamil or English.', newTab: '(opens in a new tab)' },
  ta: { talk: 'நேரில் பேச விருப்பமா?', ask: 'WhatsApp-இல் கேளுங்கள்', replies: 'தமிழிலோ ஆங்கிலத்திலோ பதிலளிப்போம்.', newTab: '(புதிய தாவலில் திறக்கும்)' },
};

export default function ClosingCta({
  lang = 'en',
  title = 'Tell us how your business runs today.',
  text = 'We’ll listen first, then suggest a practical first step, whether that’s billing software, a website, hiring help or AI.',
  questions = ['Where should my business start with technology?'],
}) {
  const c = copy[lang] || copy.en;
  const ta = lang === 'ta';

  return (
    <section data-track="closing" className="bg-ink text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6 space-y-5">
          <h2 className={`${ta ? 'font-sans font-bold leading-snug' : 'font-display font-bold leading-[1.05] tracking-[-0.02em]'} text-4xl sm:text-5xl`}>{title}</h2>
          <p className="text-lg text-slate-300 leading-relaxed max-w-xl">{text}</p>
          <p className="flex items-center gap-3 text-slate-300">
            {c.talk}
            <CallIcon tone="dark" />
          </p>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <h3 className="flex items-center gap-2 font-heading font-semibold">
            <WhatsAppIcon className="h-5 w-5 text-[#3FA866]" />
            {c.ask}
          </h3>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {questions.map((q) => (
              <li key={q}>
                <a
                  href={waLink(q)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-14 items-center justify-between gap-4 py-3 text-lg leading-snug text-white transition-colors hover:text-marigold"
                >
                  {q}
                  <ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0 text-slate-400 transition-colors group-hover:text-marigold" />
                  <span className="sr-only"> {c.newTab}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="text-sm text-slate-300">{c.replies}</p>
        </div>
      </div>
    </section>
  );
}
