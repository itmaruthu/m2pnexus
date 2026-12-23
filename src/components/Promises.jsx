import { Clock3, GraduationCap, Handshake, KeyRound, LifeBuoy } from 'lucide-react';
import { promises } from '../config/promises';
import BookButton from './consultation/BookButton';

/**
 * "Our promise to you": the founders' commitments as a signed pledge on a deep ink band: a numbered list of
 * the five promises, the founder's signature and seal beside the heading, and a "free consultation" button
 * where trust is highest. Static, so it renders complete without JavaScript.
 * `lang` is 'en' or 'ta'.
 */

const icons = { free: Handshake, own: KeyRound, train: GraduationCap, support: LifeBuoy, reply: Clock3 };

const cta = {
  en: { book: 'Book your free consultation', note: 'We reply within one working day.' },
  ta: { book: 'இலவச ஆலோசனைக்கு முன்பதிவு', note: 'ஒரு வேலை நாளுக்குள் பதிலளிப்போம்.' },
};

function Seal({ id }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className="h-28 w-28 sm:h-36 sm:w-36">
      <defs>
        <path id={id} d="M60 60 m-43 0 a43 43 0 1 1 86 0 a43 43 0 1 1 -86 0" />
        <radialGradient id={`${id}-gold`} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#FFD86B" />
          <stop offset="60%" stopColor="#F2A900" />
          <stop offset="100%" stopColor="#B87C00" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="58" fill={`url(#${id}-gold)`} />
      <circle cx="60" cy="60" r="52.5" fill="none" stroke="#172554" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="2 3" />
      <g style={{ transformOrigin: '60px 60px' }}>
        {/* textLength = the ring's circumference (2π × 43 ≈ 270), so the words fill the circle exactly once. */}
        <text fill="#172554" fontSize="9" fontWeight="700" fontFamily="Archivo Variable, sans-serif">
          <textPath href={`#${id}`} textLength="268" lengthAdjust="spacing">
            M2P NEXUS • FROM ROOTS TO SUCCESS •
          </textPath>
        </text>
      </g>
      <circle cx="60" cy="60" r="27" fill="#172554" />
      <path d="M48 61l8 8 16-17" fill="none" stroke="#F2A900" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Promises({ lang = 'en', headingId = 'promise-title' }) {
  const p = promises[lang];
  const c = cta[lang];
  const ta = lang === 'ta';

  return (
    <section aria-labelledby={headingId} className="bg-ink text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-14">
        {/* Heading, signed and sealed */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-8">
            <h2
              id={headingId}
              className={`text-4xl sm:text-5xl ${ta ? 'font-sans font-bold leading-snug' : 'font-display font-bold leading-[1.05] tracking-[-0.02em]'}`}
            >
              {p.title}
            </h2>
            <p className="max-w-2xl text-lg leading-relaxed text-slate-300">{p.intro}</p>
          </div>
          <div className="flex items-center gap-5 lg:col-span-4 lg:justify-end">
            <div className="text-right">
              <p className="whitespace-nowrap font-[family-name:var(--font-hand)] text-2xl text-marigold -rotate-2 sm:text-3xl">{p.sign}</p>
              <p className="mt-1 text-sm text-slate-300">{p.role}</p>
            </div>
            <div className="shrink-0 rotate-6">
              <Seal id={`${headingId}-seal`} />
            </div>
          </div>
        </div>

        {/* The five promises as a plain numbered list: easy to scan, and room for the full sentence */}
        <ol className="grid border-t border-white/15 md:grid-cols-2 md:gap-x-12 lg:grid-cols-3">
          {p.items.map((it, i) => {
            const Icon = icons[it.icon];
            return (
              <li key={it.icon} className="flex gap-4 border-b border-white/15 py-6">
                <span aria-hidden="true" className="w-6 shrink-0 font-display text-sm font-bold tabular-nums text-marigold">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="space-y-2">
                  <h3 className={`flex items-center gap-2 text-lg leading-snug text-white ${ta ? 'font-sans font-bold' : 'font-heading font-semibold'}`}>
                    <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-marigold" />
                    {it.title}
                  </h3>
                  <p className="leading-relaxed text-slate-300">{it.text}</p>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Act at the moment of trust */}
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <BookButton
            className="inline-flex items-center justify-center rounded-xl bg-marigold px-7 py-4 font-semibold text-ink transition-colors hover:bg-[#FFC233]"
          >
            {c.book}
          </BookButton>
          <p className="text-slate-300">{c.note}</p>
        </div>
      </div>
    </section>
  );
}
