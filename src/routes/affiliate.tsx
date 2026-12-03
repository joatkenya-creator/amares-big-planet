import { useId, useState, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { APP_STORE_URL, GAME_TITLE, playStoreUrl } from "@/lib/game";
import siteHome from "@/assets/affiliate/site-home.webp";
import siteShop from "@/assets/affiliate/site-shop.webp";
import siteLearn from "@/assets/affiliate/site-learn.webp";

/**
 * Amare's Big Planet partner programme terms. The single place to change them.
 * Source (2 Dec 2026): live `affiliate_programs` row "amare" (commission_rate
 * 0.08, attribution_window_days 30, last_touch, hold_days 30) and the portal
 * terms (§2 18+, §5 basis and payouts). No minimum payout exists in the code.
 * Rate ladder (3 Dec 2026): portal TIERS in src/portal/hub-content.ts of the
 * JOAT repo; ambassadors move up based on performance (no set criteria yet).
 */
const PROGRAMME = {
  id: "amare",
  ratePct: 8,
  maxRatePct: 20, // tiers set by staff based on performance, confirmed in writing
  ladder: "8% Launch, 10% Orbit, 15% Galaxy and 20% Supernova",
  cookieDays: 30,
  holdDays: 30,
  payoutSchedule: "Monthly",
  payoutMethods: "M-Pesa or bank transfer",
  minimumPayout: "No minimum",
  costToJoin: "$0",
  minAge: 18,
};

/** Typical shop prices in US dollars, as listed on 2 December 2026, before discounts. */
const PRICE_BANDS = [
  { label: "Baby bodysuit", price: 19.99 },
  { label: "Kids' tee", price: 22.99 },
  { label: "Adult tee", price: 27.99 },
  { label: "Kids' hoodie", price: 34.99 },
  { label: "Adult sweatshirt or hoodie", price: 44.99 },
];

const SHOP_URL = "https://amares-big-planet.myshopify.com/";
const PORTAL = "https://partners.joat-global.com";
const UTM = "utm_source=amaresbigplanet.com&utm_medium=affiliate_page&utm_campaign=partner_signup";
const LINKS = {
  apply: `${PORTAL}/apply?program=${PROGRAMME.id}&${UTM}`,
  login: `${PORTAL}/login?${UTM}`,
  terms: `${PORTAL}/terms?${UTM}`,
};

const usd = (n: number, cents = false) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: cents ? 2 : 0,
  }).format(n);

const commissionOn = (price: number) => Math.round(price * PROGRAMME.ratePct) / 100;
const EXAMPLE = PRICE_BANDS[4];

const faqs = [
  {
    q: "Who can become a partner?",
    a: `Grown-ups only: you must be ${PROGRAMME.minAge} or over. The programme suits parents, teachers, homeschool networks, parenting creators and early-years educators. Every application is reviewed by our team.`,
  },
  {
    q: "What earns commission?",
    a: `Purchases from the Amare's Big Planet Shopify store, and nothing else. You earn ${PROGRAMME.ratePct}% of the amount paid for products, after discounts and excluding shipping and tax. Watching videos, downloading the free app or donating doesn't earn commission.`,
  },
  {
    q: "How is a purchase credited to me?",
    a: `When a grown-up clicks your link and accepts cookies, purchases in the next ${PROGRAMME.cookieDays} days are credited to you. If they decline cookies, the visit still counts, but the purchase can only be credited if they enter your partner code in the shop. If someone uses more than one partner's link, the most recent counts.`,
  },
  {
    q: "Can my children help share my link?",
    a: "No. Please share with adults only. Don't ask children to share links, and don't place links or sales messages in content made for children.",
  },
  {
    q: "When and how am I paid?",
    a: `Commission is held for ${PROGRAMME.holdDays} days after the order is paid, then approved by our team. Payouts are ${PROGRAMME.payoutSchedule.toLowerCase()}, in US dollars, by ${PROGRAMME.payoutMethods}. Refunds reduce commission. There's no minimum payout.`,
  },
  {
    q: "Can my rate go up?",
    a: `Everyone starts at ${PROGRAMME.ratePct}%. There are four rates: ${PROGRAMME.ladder}. We move partners up based on their performance and confirm any change in writing. If you reach ${PROGRAMME.maxRatePct}% Supernova within your first year, you keep ${PROGRAMME.maxRatePct}% for as long as you post at least twice a month and share a Family Connection video each quarter.`,
  },
  {
    q: "Does it cost anything, or do I have to buy?",
    a: "No. Joining is free, no purchase is needed, and there are no targets. Your own purchases don't earn commission.",
  },
  {
    q: "Do I have to say I'm a partner?",
    a: "Yes, every time, next to your link. The partner resources include ready-made disclosure lines.",
  },
];

export const Route = createFileRoute("/affiliate")({
  component: AffiliatePage,
  head: () => ({
    meta: [
      { title: "Partner Program for Parents & Educators | Amare's Big Planet" },
      {
        name: "description",
        content: `For grown-ups: recommend Amare's Big Planet and earn ${PROGRAMME.ratePct}% on purchases from the Amare's Big Planet shop. Free to join, 18+ only.`,
      },
      { property: "og:title", content: "Amare's Big Planet Partner Program" },
      {
        property: "og:description",
        content: `For parents, teachers and educators: earn ${PROGRAMME.ratePct}% on Amare's Big Planet shop purchases you recommend.`,
      },
      { property: "og:url", content: "https://amaresbigplanet.com/affiliate" },
      { property: "og:image", content: "https://amaresbigplanet.com/og/affiliate.png" },
      { property: "og:image:type", content: "image/png" },
      { name: "twitter:image", content: "https://amaresbigplanet.com/og/affiliate.png" },
    ],
    links: [{ rel: "canonical", href: "https://amaresbigplanet.com/affiliate" }],
  }),
});

/* ─── Shared pieces ─────────────────────────────────────────────────────── */

const ink = "text-[#1a1a2e]";
const body = "text-[#4a4a5e]";
const focus =
  "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2a2a6e]";
const btnPrimary = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#e02020] px-7 py-3 font-bold text-white transition-colors hover:bg-[#c01818] ${focus}`;
const btnSecondary = `inline-flex min-h-11 items-center justify-center rounded-full border-2 border-[#2a2a6e] bg-white px-7 py-3 font-bold text-[#2a2a6e] transition-colors hover:bg-[#eef0ff] ${focus}`;

function ApplyButton({ className = "" }: { className?: string }) {
  return (
    <a href={LINKS.apply} className={`${btnPrimary} ${className}`}>
      Become a partner <span aria-hidden="true">→</span>
    </a>
  );
}

function SectionHead({
  eyebrow,
  title,
  intro,
  action,
  light = false,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
  light?: boolean;
}) {
  return (
    <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p
          className={`text-sm font-bold uppercase tracking-widest ${light ? "text-[var(--sunshine)]" : "text-[#2a2a6e]"}`}
        >
          {eyebrow}
        </p>
        <h2
          className={`mt-2 font-display text-3xl font-extrabold sm:text-5xl ${light ? "text-white" : ink}`}
        >
          {title}
        </h2>
        {intro && <p className={`mt-4 text-lg ${light ? "text-white/85" : body}`}>{intro}</p>}
      </div>
      {action}
    </div>
  );
}

/** Mock-up frame: illustration only, hidden from screen readers. */
function Mock({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border-2 border-[#BDEAF2] bg-[#f3fbfd] p-4">
      <span className="mb-3 ml-auto block w-fit rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#4a4a5e]">
        {label}
      </span>
      <div aria-hidden="true">{children}</div>
    </div>
  );
}

const card = "rounded-3xl bg-white p-6 shadow-soft";

/* ─── Page ──────────────────────────────────────────────────────────────── */

function AffiliatePage() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <Stats />
        <Calculator />
        <Why />
        <HowItWorks />
        <Recommending />
        <WhoFor />
        <Toolkit />
        <AtAGlance />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}

function Hero() {
  return (
    <section
      className="overflow-hidden py-14 sm:py-20"
      style={{ background: "var(--gradient-hero)" }}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <span className="inline-block rounded-full bg-white px-5 py-2 font-bold text-[#2a2a6e] shadow-soft">
            Partner Program · for grown-ups
          </span>
          <h1
            className={`mt-6 font-display text-4xl font-extrabold leading-[1.1] sm:text-6xl ${ink}`}
          >
            Recommend Amare's Big Planet.{" "}
            <em className="text-[#c81e1e]">Earn when families shop.</em>
          </h1>
          <p className={`mt-6 max-w-xl text-lg ${body}`}>
            If you're a parent, teacher or educator who already loves Amare's Big Planet, you can
            share it with other grown-ups and earn {PROGRAMME.ratePct}% when they buy from the
            Amare's Big Planet shop. Your link, sales and payouts all live in your own partner
            dashboard.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ApplyButton />
            <a href={LINKS.login} className={btnSecondary}>
              Partner login
            </a>
          </div>
          <a
            href="#calculator"
            className={`mt-5 inline-block font-bold text-[#2a2a6e] underline underline-offset-4 ${focus}`}
          >
            See what you could earn ↓
          </a>
          <ul className={`mt-8 grid gap-2 font-semibold sm:grid-cols-3 ${ink}`}>
            {[
              `Free to join, ${PROGRAMME.minAge}+ only`,
              "Commission on shop purchases",
              "No targets, no pressure",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2">
                <span aria-hidden="true" className="text-[#15803d]">
                  ✓
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Floating visual: example link chip and example commission toast. */}
        <div className="relative mx-auto w-full min-w-0 max-w-md pb-36" aria-hidden="true">
          <div className="rounded-[1.75rem] bg-white p-6 shadow-soft">
            <p className="text-xs font-bold uppercase tracking-wider text-[#4a4a5e]">
              Example · your partner link
            </p>
            <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl border-2 border-[#BDEAF2] bg-[#f3fbfd] px-4 py-3 font-mono text-sm text-[#1a1a2e]">
              <span className="min-w-0 truncate">amaresbigplanet.com/?ref=YOURCODE</span>
              <span>⧉</span>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs font-semibold text-[#1a1a2e]">
              {["🎵 Songs", "🔤 Letters", "👕 Shop"].map((t) => (
                <div key={t} className="rounded-2xl bg-[#fdf6e0] px-2 py-3">
                  {t}
                </div>
              ))}
            </div>
          </div>
          <div className="absolute bottom-0 -left-2 w-64 rounded-3xl bg-[#1a1a2e] p-4 text-white shadow-soft sm:-left-8">
            <p className="text-[11px] font-bold uppercase tracking-wider text-white/80">Example</p>
            <p className="mt-1 font-semibold">New commission</p>
            <p className="font-display text-3xl font-extrabold text-[var(--sunshine)]">
              +{usd(commissionOn(EXAMPLE.price), true)}
            </p>
            <p className="text-sm text-white/80">
              {EXAMPLE.label} order, {usd(EXAMPLE.price, true)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    {
      v: `${PROGRAMME.ratePct}%`,
      l: "Commission",
      s: `Up to ${PROGRAMME.maxRatePct}%, based on performance`,
    },
    { v: "Shop orders", l: "Commission applies to", s: "Amare's Big Planet shop only" },
    { v: `${PROGRAMME.cookieDays} days`, l: "Referral window", s: "When cookies are accepted" },
    { v: PROGRAMME.costToJoin, l: "Cost to join", s: "No purchase, no targets" },
  ];
  return (
    <section aria-labelledby="stats-title" className="bg-white py-12">
      <h2 id="stats-title" className="sr-only">
        The programme in numbers
      </h2>
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 sm:gap-4 sm:px-6 lg:grid-cols-4">
        {stats.map((x) => (
          <div key={x.l} className="rounded-3xl border-2 border-[#BDEAF2] p-5 sm:p-6">
            <p className="text-sm font-semibold text-[#4a4a5e]">{x.l}</p>
            <p className={`mt-1 font-display text-2xl font-extrabold sm:text-3xl ${ink}`}>{x.v}</p>
            <p className="mt-1 text-sm text-[#4a4a5e]">{x.s}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Calculator() {
  const [band, setBand] = useState(PRICE_BANDS.length - 1);
  const [perMonth, setPerMonth] = useState(3);
  const ids = useId();
  const price = PRICE_BANDS[band].price;
  const perOrder = commissionOn(price);
  const perYear = perMonth * 12;

  return (
    <section
      id="calculator"
      className="scroll-mt-24 py-16 sm:py-20"
      style={{ background: "linear-gradient(135deg, #fdf6e0, #fce4b8, #fde8d0)" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead
          eyebrow="Earnings calculator"
          title="See what you could earn."
          intro="Pick a typical shop item and how many orders your recommendations might lead to each month."
        />
        <div className="grid gap-5 lg:grid-cols-2">
          <div className={`${card} space-y-8 sm:p-8`}>
            <div>
              <label htmlFor={`${ids}-band`} className={`block font-bold ${ink}`}>
                Typical item
              </label>
              <select
                id={`${ids}-band`}
                value={band}
                onChange={(e) => setBand(Number(e.target.value))}
                className={`mt-2 min-h-11 w-full rounded-2xl border-2 border-[#BDEAF2] bg-white px-3 text-lg ${ink} ${focus}`}
              >
                {PRICE_BANDS.map((b, i) => (
                  <option key={b.label} value={i}>
                    {b.label} ({usd(b.price, true)})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <label htmlFor={`${ids}-n`} className={`font-bold ${ink}`}>
                  Referrals per month
                </label>
                <span className={`font-display text-2xl font-extrabold ${ink}`}>{perMonth}</span>
              </div>
              <p className={`text-sm ${body}`}>Shop orders from grown-ups you recommend.</p>
              <input
                id={`${ids}-n`}
                type="range"
                min={1}
                max={50}
                value={perMonth}
                aria-valuetext={`${perMonth} orders per month`}
                onChange={(e) => setPerMonth(Number(e.target.value))}
                className="mt-4 min-h-11 w-full accent-[#e02020]"
              />
              <div className="flex justify-between text-sm text-[#4a4a5e]">
                <span>1</span>
                <span>50</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col rounded-3xl bg-[#1a1a2e] p-6 text-white sm:p-8">
            <p className="text-white/80">Estimated commission per year</p>
            <output
              htmlFor={`${ids}-band ${ids}-n`}
              className="mt-1 block font-display text-5xl font-extrabold text-[var(--sunshine)] sm:text-6xl"
            >
              {usd(perOrder * perYear)}
            </output>
            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-white/20 pt-6">
              <div>
                <dt className="text-sm text-white/80">Per order</dt>
                <dd className="mt-1 font-display text-2xl font-extrabold">{usd(perOrder, true)}</dd>
              </div>
              <div>
                <dt className="text-sm text-white/80">Orders per year</dt>
                <dd className="mt-1 font-display text-2xl font-extrabold">{perYear}</dd>
              </div>
            </dl>
            <p className="mt-6 mb-6 text-sm text-white/80">
              An illustration, not a promise. At the {PROGRAMME.ratePct}% starting rate on listed
              prices; commission is on the amount paid for products, after discounts and excluding
              shipping and tax. We make no guarantee of income.
            </p>
            <ApplyButton className="mt-auto self-start" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Why() {
  const cards = [
    {
      title: "Simple, honest commission",
      text: `${PROGRAMME.ratePct}% to start, rising to ${PROGRAMME.maxRatePct}%, of what's paid for products in the Amare's Big Planet shop.`,
      mock: (
        <Mock label="Example">
          <div className="space-y-2 text-sm text-[#1a1a2e]">
            <div className="flex justify-between">
              <span>{EXAMPLE.label}</span>
              <span className="font-bold">{usd(EXAMPLE.price, true)}</span>
            </div>
            <div className="flex justify-between">
              <span>Your rate</span>
              <span className="font-bold">{PROGRAMME.ratePct}%</span>
            </div>
            <div className="flex justify-between border-t-2 border-[#BDEAF2] pt-2">
              <span className="font-bold">You earn</span>
              <span className="font-extrabold">{usd(commissionOn(EXAMPLE.price), true)}</span>
            </div>
          </div>
        </Mock>
      ),
    },
    {
      title: `A ${PROGRAMME.cookieDays}-day window`,
      text: "Families take their time. When cookies are accepted, purchases within 30 days of the click are yours. Your partner code works too.",
      mock: (
        <Mock label="Illustration">
          <svg viewBox="0 0 120 120" className="mx-auto h-28 w-28">
            <circle cx="60" cy="60" r="50" fill="none" stroke="#BDEAF2" strokeWidth="10" />
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke="#2a2a6e"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray="314"
              strokeDashoffset="78"
              transform="rotate(-90 60 60)"
            />
            <text x="60" y="60" textAnchor="middle" fill="#1a1a2e" fontSize="28" fontWeight="800">
              {PROGRAMME.cookieDays}
            </text>
            <text x="60" y="80" textAnchor="middle" fill="#4a4a5e" fontSize="12">
              days
            </text>
          </svg>
        </Mock>
      ),
    },
    {
      title: "Easy to recommend",
      text: "Families already enjoy the free songs, videos and letter-tracing app. The shop adds soft apparel, printed with kid-safe inks, for the whole family.",
      mock: (
        <Mock label="Amare's Big Planet">
          <div className="flex flex-wrap gap-1.5 text-xs font-semibold text-[#1a1a2e]">
            {["🎵 Learning songs", "🔤 Letter tracing", "👕 Kids' tees", "🧥 Family hoodies"].map(
              (t) => (
                <span key={t} className="rounded-full bg-white px-2.5 py-1">
                  {t}
                </span>
              ),
            )}
          </div>
        </Mock>
      ),
    },
    {
      title: "See everything in one place",
      text: "Your dashboard shows clicks, shop orders, commission on hold and payouts.",
      mock: (
        <Mock label="Sample data">
          <div className="flex h-16 items-end gap-1.5">
            {[25, 40, 30, 55, 45, 70, 60].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-[#2a2a6e]/70"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-[11px] text-[#4a4a5e]">
            <span>Clicks</span>
            <span>Last 7 days</span>
          </div>
        </Mock>
      ),
    },
  ];
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead eyebrow="Why partner with us" title="Gentle to share. Clear to earn." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <div
              key={c.title}
              className="flex flex-col gap-5 rounded-3xl border-2 border-[#BDEAF2] p-5"
            >
              {c.mock}
              <div>
                <h3 className={`font-display text-xl font-bold ${ink}`}>{c.title}</h3>
                <p className={`mt-2 ${body}`}>{c.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      title: "Apply",
      text: `Create a free account and tell us how you'd share Amare's Big Planet. You must be ${PROGRAMME.minAge} or over, and our team reviews every application.`,
      mock: (
        <Mock label="Example">
          <div className="flex items-center gap-2 rounded-xl border-2 border-[#2a2a6e] bg-white p-2.5 text-sm text-[#1a1a2e]">
            <span className="flex h-4 w-4 items-center justify-center rounded bg-[#2a2a6e] text-[10px] text-white">
              ✓
            </span>
            Amare's Big Planet
          </div>
        </Mock>
      ),
    },
    {
      title: "Share your link",
      text: "Once approved, share your link or code with other grown-ups, with a clear note that you're a partner.",
      mock: (
        <Mock label="Example">
          <div className="flex items-center justify-between gap-2 rounded-xl border-2 border-[#BDEAF2] bg-white px-2.5 py-2 font-mono text-xs text-[#1a1a2e]">
            <span className="min-w-0 truncate">?ref=YOURCODE</span>
            <span>⧉</span>
          </div>
        </Mock>
      ),
    },
    {
      title: "Get paid",
      text: `After a ${PROGRAMME.holdDays}-day hold from payment, our team approves your commission and pays ${PROGRAMME.payoutSchedule.toLowerCase()} by ${PROGRAMME.payoutMethods}.`,
      mock: (
        <Mock label="Example">
          <div className="flex items-center justify-between text-sm text-[#1a1a2e]">
            <span>Payout · bank transfer</span>
            <span className="font-bold">{usd(43.2, true)}</span>
          </div>
        </Mock>
      ),
    },
  ];
  return (
    <section className="py-16 sm:py-20" style={{ background: "var(--gradient-sky)" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead eyebrow="How it works" title="Three calm steps." action={<ApplyButton />} />
        <ol className="grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className={`${card} flex flex-col gap-5`}>
              {s.mock}
              <div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2a2a6e] font-display text-lg font-extrabold text-white">
                  {i + 1}
                </span>
                <h3 className={`mt-4 font-display text-2xl font-bold ${ink}`}>{s.title}</h3>
                <p className={`mt-2 ${body}`}>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Recommending() {
  const shots = [
    {
      src: siteShop,
      alt: "The Amare's Big Planet shop homepage: 'Every mind matters. Wear it proud.' with autism acceptance apparel for kids and families",
    },
    {
      src: siteHome,
      alt: "The Amare's Big Planet homepage, with kids learning songs and videos",
    },
    {
      src: siteLearn,
      alt: "Amare's Learning Hub for parents, with learning paths for ABCs and reading, autism and sensory, space adventures and parent activities",
    },
  ];
  return (
    <section className="bg-[#1a1a2e] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead
          light
          eyebrow="What you'll be recommending"
          title="A brand families already trust."
          intro="Commission comes from the Amare's Big Planet shop: soft cotton apparel printed with kid-safe inks, for children and grown-ups, including autism acceptance designs. Around it sit the free learning songs, videos and letter-tracing app that bring families to Amare in the first place."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {shots.map((s) => (
            <img
              key={s.src}
              src={s.src}
              alt={s.alt}
              width={960}
              height={525}
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-2xl border-2 border-white/15"
            />
          ))}
        </div>
        <ul className="mt-8 flex flex-wrap gap-2">
          {[
            "Kids' tees & hoodies",
            "Baby bodysuits",
            "Family sweatshirts",
            "Autism acceptance designs",
            "Seasonal collections",
          ].map((t) => (
            <li
              key={t}
              className="rounded-full border-2 border-white/25 px-4 py-1.5 text-sm font-semibold"
            >
              {t}
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl text-white/85">
          {GAME_TITLE}, our free letter-tracing app, is on the{" "}
          <a href={APP_STORE_URL} className={`font-bold text-[var(--sunshine)] underline ${focus}`}>
            App Store
          </a>{" "}
          and{" "}
          <a
            href={playStoreUrl("affiliate_page")}
            className={`font-bold text-[var(--sunshine)] underline ${focus}`}
          >
            Google Play
          </a>
          . It's a lovely thing to recommend, but it's free, so it doesn't earn commission.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={SHOP_URL}
            className={`font-bold text-[var(--sunshine)] underline underline-offset-4 ${focus}`}
          >
            Browse the shop →
          </a>
          <Link
            to="/"
            className={`font-bold text-[var(--sunshine)] underline underline-offset-4 ${focus}`}
          >
            Visit Amare's Big Planet →
          </Link>
        </div>
      </div>
    </section>
  );
}

function WhoFor() {
  const people = [
    {
      icon: "👪",
      title: "Parents and parenting creators",
      idea: "A calm look at your family's screen time that teaches: which Amare songs you play, and the shop tee your little one asks to wear.",
    },
    {
      icon: "🍎",
      title: "Teachers and early-years educators",
      idea: "Share with parents how alphabet songs and letter tracing support early reading, with a link to the shop for family gifts.",
    },
    {
      icon: "🏡",
      title: "Homeschool networks",
      idea: "A simple weekly letters routine (a song, then tracing), and a Little Explorer tee as a gentle milestone gift.",
    },
    {
      icon: "💙",
      title: "Autism and neurodiversity parent communities",
      idea: "The sensory-friendly songs your family relies on, and the acceptance designs from the shop that you wear with pride.",
    },
  ];
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead
          eyebrow="Who it's for"
          title="For the grown-ups who guide little learners."
          intro={`Partners must be ${PROGRAMME.minAge} or over and share with other adults only.`}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {people.map((p) => (
            <div key={p.title} className="rounded-3xl border-2 border-[#BDEAF2] p-6">
              <span aria-hidden="true" className="text-4xl">
                {p.icon}
              </span>
              <h3 className={`mt-3 font-display text-xl font-bold ${ink}`}>{p.title}</h3>
              <p className={`mt-3 ${body}`}>
                <strong className={ink}>Content idea:</strong> {p.idea}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Toolkit() {
  const tools = [
    {
      icon: "🎨",
      title: "Brand kit",
      text: "Download the Amare's Big Planet logo, with simple rules for using it.",
    },
    {
      icon: "📝",
      title: "Ready-to-post copy",
      text: "Talking points and disclosure lines written for grown-ups, ready to copy and make your own.",
    },
    {
      icon: "🔗",
      title: "Share buttons and your code",
      text: "Your own link and partner code, with one-tap sharing to WhatsApp, Facebook, Telegram, X and more.",
    },
    {
      icon: "📊",
      title: "Live dashboard",
      text: "Clicks, shop orders, commission on hold and payouts, updated as they happen.",
    },
  ];
  return (
    <section
      className="py-16 sm:py-20"
      style={{ background: "linear-gradient(135deg, #fdf6e0, #fce4b8, #fde8d0)" }}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHead eyebrow="Partner toolkit" title="Everything you need, in the portal." />
        <div className="grid gap-5 sm:grid-cols-2">
          {tools.map((t) => (
            <div key={t.title} className={`${card} flex gap-4`}>
              <span aria-hidden="true" className="text-3xl">
                {t.icon}
              </span>
              <div>
                <h3 className={`font-display text-xl font-bold ${ink}`}>{t.title}</h3>
                <p className={`mt-2 ${body}`}>{t.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AtAGlance() {
  const rows: [string, string][] = [
    [
      "Commission",
      `${PROGRAMME.ratePct}% to start; four rates (${PROGRAMME.ladder}), moved up based on performance and confirmed in writing`,
    ],
    [
      "Applies to",
      "Purchases from the Amare's Big Planet Shopify store only: the amount paid for products, after discounts, excluding shipping and tax",
    ],
    [
      "Referral window",
      `${PROGRAMME.cookieDays} days from the click when cookies are accepted; your partner code also credits a purchase; the most recent counts`,
    ],
    ["Review period", `${PROGRAMME.holdDays}-day hold after the order is paid, then team approval`],
    [
      "Payouts",
      `${PROGRAMME.payoutSchedule}, in US dollars, by ${PROGRAMME.payoutMethods}; refunds reduce commission`,
    ],
    ["Minimum payout", PROGRAMME.minimumPayout],
    ["Who can join", `Adults ${PROGRAMME.minAge}+; every application is reviewed by our team`],
    ["Self-referrals", "Your own purchases don't earn commission"],
  ];
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHead eyebrow="Programme at a glance" title="The rules, in plain words." />
        <div className="overflow-hidden rounded-3xl border-2 border-[#BDEAF2]">
          <table className="w-full text-left">
            <caption className="sr-only">Amare's Big Planet partner programme rules</caption>
            <tbody>
              {rows.map(([k, v]) => (
                <tr key={k} className="border-b-2 border-[#BDEAF2] align-top last:border-0">
                  <th scope="row" className={`w-2/5 p-4 font-bold sm:w-1/3 sm:p-5 ${ink}`}>
                    {k}
                  </th>
                  <td className={`p-4 sm:p-5 ${body}`}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <a
          href={LINKS.terms}
          className={`mt-6 inline-block font-bold text-[#2a2a6e] underline underline-offset-4 ${focus}`}
        >
          Read the full programme terms →
        </a>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <section className="py-16 sm:py-20" style={{ background: "var(--gradient-sky)" }}>
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHead eyebrow="FAQ" title="Questions, answered." />
        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="rounded-3xl bg-white shadow-soft">
                <h3 className="font-body text-lg font-semibold">
                  <button
                    type="button"
                    id={`${base}-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${base}-a${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className={`flex min-h-11 w-full items-center justify-between gap-4 rounded-3xl p-5 text-left ${ink} ${focus}`}
                  >
                    {f.q}
                    <span
                      aria-hidden="true"
                      className={`shrink-0 transition-transform motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`}
                    >
                      ▾
                    </span>
                  </button>
                </h3>
                <div
                  id={`${base}-a${i}`}
                  role="region"
                  aria-labelledby={`${base}-q${i}`}
                  hidden={!isOpen}
                  className={`px-5 pb-5 ${body}`}
                >
                  {f.a}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-[2rem] bg-[#2a2a6e] px-6 py-14 text-center text-white sm:px-12">
          <h2 className="font-display text-3xl font-extrabold sm:text-5xl">
            Love Amare's Big Planet?{" "}
            <em className="text-[var(--sunshine)]">Share it with other grown-ups.</em>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/85">
            Free to join, {PROGRAMME.minAge}+ only. Earn {PROGRAMME.ratePct}% on Amare's Big Planet
            shop purchases you recommend.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ApplyButton />
            <a
              href={LINKS.login}
              className={`inline-flex min-h-11 items-center justify-center rounded-full border-2 border-white px-7 py-3 font-bold text-white hover:bg-white/10 ${focus}`}
            >
              Partner login
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
