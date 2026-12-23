# M2P Nexus website: product strategy, audit and measurement plan

Written for the founders as a working document. Every statement is labelled:

- **Fact**: from the M2P Nexus brand guide, or confirmed by the founders while this site was built.
- **Assumption**: a reasonable belief that has **not** been tested. Each one has an experiment below.

No market data, customer quotes, statistics, testimonials or competitor figures have been invented. Where
data does not exist yet, this document says so and describes how to collect it.

---

## 1. Business validation (Phase 1)

### 1.1 What the business is

| Item | Status | Detail |
|---|---|---|
| Company | Fact | M2P Nexus, Madurai, Tamil Nadu. Tagline வேரிலிருந்து வெற்றிவரை, "From Roots to Success". |
| Offer | Fact | One partner for software (custom apps, billing, ERP, CRM), websites and apps, AI and automation, digital transformation, HR and talent acquisition, digital marketing, IT consulting. |
| Founders | Fact | Maruthu Pandi PT (Founder & Director, 14+ years in technology, onsite delivery in Japan); Priyanka M (Co-Founder, talent acquisition and client relationships). |
| Delivered work | Fact | Ten projects described by sector (textile billing, coconut trade portal, engineering website, freight-invoice AI, stock chat assistant, B2B leads, export growth, engineering brand growth, HR set-up, talent acquisition). Clients shown in the logo strip: Liya Traders, JRK Engineering, Chicco Interiors, Ontwikkel Corp Advertising, FDG. |
| Promises | Fact | First consultation free; reply within one working day; you own the code and data; staff training included; one month of support included. |
| Pricing | Fact | No public price list: every project is quoted after a free consultation, with a written scope first. Starter packs have typical durations, not prices. |
| Revenue model | Fact (shape), Assumption (mix) | Project fees for build work, plus ongoing retainers/support after the included month (brand guide: "long-term partnership"). The split between one-off and recurring revenue is not known. |
| Future direction | Fact | Industry SaaS products: Tamil-first billing, automation platforms, enterprise AI tools, HR technology. |

### 1.2 Target customers and pain points

| Segment | Status | Pain points (from the brand guide) |
|---|---|---|
| Shops and retailers | Fact (target) | Paper bills, stock in notebooks, slow counter at busy hours, GST worked out by hand. |
| Traders and agribusiness | Fact (target) | Orders on WhatsApp, weights and settlements tracked by hand, disputes. |
| Manufacturers, construction, logistics | Fact (target) | Spreadsheets, manual attendance and inventory, no reporting. |
| Growing teams of any kind | Fact (target) | Hiring is slow, HR processes scattered, no structured recruitment. |
| Businesses with no online presence | Fact (target) | No website, weak branding, no predictable enquiries. |

Which segment brings the most revenue, the shortest sales cycle or the best margin is **not known**
(Assumption A1). It is the most important unknown for where to focus the site and the starter packs.

### 1.3 Problem–solution fit

- **Fact:** the ten delivered projects show the problems above exist at real businesses and that M2P Nexus
  has solved them at least once each.
- **Assumption A2:** owners prefer one partner for software, marketing and hiring over specialist vendors.
  This is the core of the positioning ("one partner instead of five vendors") and has not been tested with
  prospects. It may be true for small businesses and less true for larger ones with existing vendors.
- **Assumption A3:** working in Tamil is a real reason to choose M2P Nexus, not just a nice touch.

### 1.4 Competitors and market gaps

No competitor research has been carried out for this document; nothing below includes figures, prices or
market shares. It names the **kinds** of alternative an owner compares against, to be checked in the
validation experiments.

| Alternative the owner considers | Type | What to find out |
|---|---|---|
| Off-the-shelf billing/accounting software (well-known Indian billing and accounting apps) | Indirect | Why an owner would pay for a custom or set-up service instead. Likely answer to test: set-up, training, Tamil support, connecting several needs. |
| Freelance developers and small web agencies in Madurai | Direct (software, websites) | Price expectations, reliability concerns, after-launch support. |
| Local digital-marketing agencies | Direct (marketing) | Whether owners want marketing bundled with software. |
| Recruitment consultants / placement agencies | Direct (hiring) | Fee models, whether HR + software from one partner matters. |
| Doing nothing (paper, WhatsApp, Excel) | The real competitor | The trigger that makes an owner act now (GST, growth, a mistake that cost money). |

**Likely gap (Assumption A4):** a local partner who sets up and supports the system in Tamil, and also
helps with customers and hiring, for businesses too small for big IT firms.

### 1.5 Value proposition (as the site states it)

> One partner in Madurai for your software, AI, hiring and marketing. You own what we build, your team is
> trained, and your first consultation is free.

Strong: concrete, local, owner-language, backed by stated promises. Weak: no public proof of *outcomes*
(only qualitative "what changed" lines), and no testimonials yet (deliberately: none have been approved).

### 1.6 Objections and trust barriers

| Objection | How the site answers it now | Gap |
|---|---|---|
| "How much will it cost?" | FAQ: no price list, free consultation, written quote first; starter packs make the first step small. | No price *range*. Test whether a range lifts enquiries (Experiment E3). |
| "Are you real / reliable?" | Founders with photos and backgrounds, address, map, client logos, ten project case files. | No customer testimonials or Google reviews yet. |
| "Will it work in my language?" | Tamil page, Tamil message composer, "Tamil or English" on every contact surface. | Tamil copy not yet reviewed by a native editor. |
| "What if I'm stuck after launch?" | Training + one month of support; long-term partnership. | What support costs after month one is not stated. |
| "Do I lose my data / get locked in?" | "You own your software and data". | — |
| "Is this too big for a small shop?" | FAQ, starter packs, "start with one change". | — |

### 1.7 Conversion goals and KPIs

| Goal | Type | Website KPI (measurable now) | Business KPI (needs the founders' records) |
|---|---|---|---|
| Consultation booked | Primary | `consultation_submitted` per visitor | Consultations held, proposals sent, won |
| WhatsApp conversation started | Primary | `whatsapp_click` per visitor, by placement | Conversations that become consultations |
| Phone call | Secondary | `call_click` | Calls that become consultations |
| Starter pack interest | Secondary | `book_cta_click` with starter, `consultation_submitted` with `prefilled: true` | Starter packs sold, upgrade to larger projects |
| Founder-specific enquiry | Secondary | clicks in `placement: founder-router` | — |
| Blueprint sent | Secondary | clicks in `placement: blueprint` | — |

**North-star metric (proposed):** qualified consultations held per month. The website's job is to produce
them; everything else is a leading indicator. Baselines do not exist yet: collect four weeks of data before
setting targets.

### 1.8 Weak requirements, challenged

1. **"Show all services equally."** Eight service lines for a two-founder company risks looking stretched.
   Recommendation: lead with the two the founders' own experience proves (software/AI, hiring), and present
   marketing as support for those. Decide after A1 is answered.
2. **"No testimonials ever."** Correct while none are approved; but proof is the largest trust gap. Ask the
   five logo clients for one sentence each, in writing, with permission.
3. **Two phone lines.** Fine, but who answers which line and when is not stated. Unanswered calls cost more
   trust than a missing number.

---

## 2. UX strategy (Phase 2)

### 2.1 Personas (proto-personas: built from the brand guide, not from interviews)

| Persona | Evidence | Job they hire the site for |
|---|---|---|
| **The counter owner** (retail/trading, 30–55, runs the shop, uses WhatsApp all day, comfortable in Tamil) | Brand guide pain points; delivered textile and coconut projects | "Tell me in my words whether you can stop my billing and stock mess, and let me ask without commitment." |
| **The growing-company director** (manufacturing/engineering, team of 20–200) | Delivered HR and engineering projects | "Show me you have done this before, then let me speak to someone senior." |
| **The first-time founder** (startup, needs website + leads + first hires) | Brand guide target list | "Help me start small without wasting money." |

Validate with five interviews each (Experiment E1) before treating these as real.

### 2.2 Jobs to be done

- When my bills, stock and orders are on paper and WhatsApp, I want one system my staff can use, so I stop
  losing money and time.
- When I can't find the right people, I want a structured hiring process, so good people join and stay.
- When customers can't find me online, I want a website and steady enquiries, so I'm not dependent on
  word of mouth.
- When I don't know where to start with technology, I want someone I can talk to in my language, so I make
  one sensible first step.

### 2.3 Information architecture (as built)

```
Home ─┬─ Services (switchboard → full details)
      ├─ Industries (10 industries, before → with M2P Nexus)
      ├─ Portfolio (problem finder → case files → build from proven parts)
      ├─ About (why we exist, beliefs, mission → vision)
      ├─ Founders (paths, Japan → Madurai, who should you talk to)
      ├─ Contact (we'll write your first message, every way to reach us)
      ├─ Book (form page: free consultation)
      └─ தமிழ் (Tamil home)
Persistent: header (Book), phone contact bar (Call / WhatsApp), desktop WhatsApp button, footer.
```

### 2.4 Primary user flows

1. **Fast path (most visitors, assumed):** any page → WhatsApp or Call (one tap from anywhere on phones).
2. **Considered path:** Home → Industries or Portfolio → Book (form) → reply within one working day.
3. **Pre-qualified path:** Portfolio blueprint or Founder router or Contact composer → pre-filled WhatsApp
   or pre-filled booking form.

### 2.5 Friction and abandonment points

| Point | Risk | Status |
|---|---|---|
| Blank WhatsApp message box | Owner doesn't know what to write | Addressed: pre-filled messages everywhere; Contact composer. |
| Booking form length (9 inputs) | Drop-off | Only 4 are required: name, phone, at least one need, consent. Measure which fields `consultation_invalid` reports. |
| Very long phone Home page | Visitors never reach proof and promises | Reduced this round (scroll scene static on phones). Watch scroll depth if analytics is added. |
| Leaving the booking page | No way back | Addressed: Back link and Cancel. |
| Desktop call buttons | tel: does nothing on many computers | Addressed: tapping Call shows the number with Copy. |

---

## 3–4. Visual design and anti-slop review (Phases 3–4)

The design system is recorded in `.ux-profile.md` (palette, type, motion, banned patterns, accessibility).
Checked against the Phase 4 list on the rendered site:

| Rule | Finding |
|---|---|
| No fabricated testimonials, logos, stats | Pass for claims: logos are confirmed clients and no outcome figures are stated. Note: illustrations show sample screen figures (e.g. "₹48,250 sales", "₹1,24,500 today") that are not labelled as samples on the page. They read as interface mock-ups, not results, but adding "sample screen" captions would remove any doubt. |
| No glassmorphism / rainbow gradients | Pass (the conic "orb" is decorative only, never a button). |
| No meaningless statistics | Pass. Counts shown are literal ("10 industries", "10 systems"). |
| Every element has a purpose | Mostly. The Home page is long: Brand film + scroll scene + services + starters partly repeat one message (paper → system). Consider an A/B test that removes the film from Home (E4). |
| Generic hero | Pass. The hero names the customer's problem and has a working interactive bill. |

---

## 5. Conversion optimisation (Phase 5)

### 5.1 Analytics events (implemented in `src/analytics.js`)

Events are pushed to `window.dataLayer`. Nothing is sent anywhere until a tool such as Google Tag Manager
or GA4 is installed (that also needs the Content-Security-Policy in `vite.config.js` and `vercel.json` to
allow its domain). No personal details are recorded.

| Event | Fired when | Parameters |
|---|---|---|
| `whatsapp_click` | Any WhatsApp link | `placement`, `page` |
| `call_click` | Any Call button | `placement`, `line`, `page` |
| `email_click` | Any email link | `placement`, `page` |
| `book_cta_click` | Any link to the booking page | `placement`, `text`, `page` |
| `consultation_invalid` | Submit with missing fields | `fields`, `lang` |
| `consultation_submitted` | Form sent successfully | `needs`, `contact`, `lang`, `prefilled` |
| `consultation_error` | Form failed to send | same as above |
| `consultation_whatsapp_fallback` | Form opened WhatsApp instead (no endpoint) | same as above |

`placement` values: `hero`, `header`, `mobile-bar`, `floating-whatsapp`, `footer`, `closing`, `starters`,
`faq`, `composer`, `contact-cards`, `founder-router`, `blueprint`, `page`.

### 5.2 Funnel

```
Visit → engaged (scroll past hero / interact) → contact intent (whatsapp_click | call_click | book_cta_click)
      → consultation_submitted or WhatsApp conversation → consultation held → proposal → won
```

The last three steps live outside the website: log them in the enquiries sheet the form already writes to.

### 5.3 A/B test hypotheses (run one at a time, after a 4-week baseline)

| ID | Hypothesis | Change | Primary metric |
|---|---|---|---|
| E2 | Showing the founder's face next to the hero CTAs increases contact intent, because trust is personal for small-business owners. | Small founder photo + "You'll talk to Maruthu" under hero buttons | `whatsapp_click` + `book_cta_click` per visitor |
| E3 | A starting price range ("most starter packs from ₹X") increases bookings by removing the biggest unknown. | Add a range the founders choose | `consultation_submitted` per visitor |
| E4 | Removing the brand film from Home shortens the page without losing intent. | Hide film on Home | contact intent per visitor, scroll depth |
| E5 | Leading the Home hero with WhatsApp (not the form) suits phone visitors. | Swap button order on phones | `whatsapp_click` vs `consultation_submitted` |

Traffic is likely low for a local business; tests may need weeks. Prefer large, obvious changes over small
tweaks, and judge on consultations held, not clicks.

### 5.4 Validation experiments (cheap, before more design work)

| ID | Experiment | Answers |
|---|---|---|
| E1 | Interview 5–8 recent enquirers (won and lost): how they found you, what almost stopped them, what they compared you with. | A1, A2, A3, personas, objections |
| E6 | Tag every enquiry in the sheet with source (website form, WhatsApp, call, referral) and segment. | Where revenue really comes from |
| E7 | Ask the five logo clients for a one-sentence written testimonial with permission. | Biggest trust gap |
| E8 | Set up and verify the Google Business Profile; ask happy clients for reviews. | Local search + trust |

---

## 6. Engineering notes (Phase 6)

- Stack: React 19 + Vite + Tailwind 4 + React Router, JavaScript (not TypeScript). Kept as is: converting
  to TypeScript would touch every file without changing anything visitors see; consider it when the codebase
  grows or a second developer joins.
- Every page is pre-rendered to static HTML (fast first paint, SEO); CSP and security headers; fonts
  preloaded; layout shift measured at 0 on tested pages.
- States: the booking form has validation, sending, success, error and WhatsApp-fallback states; empty
  states exist for the blueprint builder.
- No new dependencies were added for analytics.

## 7. Audit log (Phase 7, this round)

Inspected the rendered site at 375px, 768px and 1280px on all nine pages.

| # | Finding | Impact | Fix |
|---|---|---|---|
| 1 | No trust signals above the fold on Home and Tamil Home | First-time visitors don't see the free consultation or reply time before deciding | Trust line under hero buttons (confirmed promises only) |
| 2 | Phone scroll scene: ~1,500px of near-empty screen | Drop-off on the longest page | Static finished grid on phones (now ~920px), heading restored, 3 columns |
| 3 | "How we work" promised a timeline (not a confirmed promise) | Inconsistent promises | Now "written scope and quotation" |
| 4 | Page titles said "From Root to Success" and ran ~90 characters | Brand typo in every tab and search result; truncated titles | Titles end "| M2P Nexus"; tagline fixed |
| 5 | Services: old breadcrumb and 42px jump links | Tap-target miss (WCAG 2.2) | Shared breadcrumb, 44px links |
| 6 | No measurement | KPIs impossible | `src/analytics.js` events |

Answers to the five first-visit questions, after fixes:

1. **What does it offer?** Clear in the hero: software, AI, hiring and marketing.
2. **Who is it for?** Clear: shops, traders, manufacturers; Industries page by sector.
3. **Why choose it?** One partner, local, Tamil or English, you own the code. Untested as a reason (A2, A3).
4. **Why trust it?** Founders, address, client logos, case files, written promises. Missing: testimonials
   and reviews (E7, E8).
5. **What next?** WhatsApp, Call or Book, one tap from every page.
