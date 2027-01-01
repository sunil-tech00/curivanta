import { Link } from 'react-router-dom';
import { I, NxFoot, NxNav, START_URL, TRY_URL, useSamplePage } from './next/Chrome';
import './next/next.css';

// Sample pricing page (/new/pricing, 2026-11-21). Plan details as on the live homepage (Nov 21 plans:
// shared allowance 700 / 1,300 / 1,800; Light 30 AI minutes then $10 per 40 up to a limit; Pro 200 then $10 per 50).

const PLANS = [
  { key: 'starter', name: 'Starter', for: 'For solo stylists and booth renters', price: 49, cta: 'Start with Starter', url: START_URL + '?plan=starter',
    allow: '700 texts and call minutes a month, any mix.',
    items: ['A separate business number, so your cell stays private', 'Calls ring your cell and the app during your hours', 'Call clients from the app, hold and transfer', 'Missed-call text-back, with voicemails as text', 'Your greeting in a natural voice, or your own recording', 'Texting that answers questions and books into SalonUltimate or Square, or sends your booking link', 'Catch the Opening, your waitlist: a client who can\'t get the time they want is texted when a spot opens (with SalonUltimate or Square)', 'English and Spanish', 'Review requests: 5 a day', 'Google review replies drafted for you to approve', 'Owner app with phone alerts and a morning email', 'Curi: ask anything or change settings in plain English, typed or spoken', 'Add a walk-in and text them', 'Cover the Chair: out sick? Every client that day is texted and moved in one tap (with SalonUltimate or Square)'] },
  { key: 'light', name: 'Light', for: 'For salons with a team', price: 99, cta: 'Start with Light', url: START_URL, main: true,
    allow: '1,300 texts and call minutes a month, any mix, plus 30 minutes of calls answered for you.',
    items: ['Everything in Starter, and you keep your salon number: missed calls forward to Curivanta', 'Books straight into SalonUltimate or Square, and can let clients move or cancel', 'Review requests: 10 a day', 'Team logins for managers and front desk; billing stays with you', 'Your salon name on caller ID', 'One login for several salons', 'A suggested reply ready for everything that needs you', '30 minutes a month of calls answered for you, then more only up to a limit you choose', 'Nightly sales close and this month\'s sales forecast, with SalonUltimate'] },
  { key: 'pro', name: 'Pro', for: 'For salons that want calls answered', price: 149, cta: 'Start with Pro', url: START_URL + '?plan=pro',
    allow: '1,800 texts and call minutes a month, any mix, plus 200 minutes of calls answered for you.',
    items: ['Everything in Light, plus:', 'Calls nobody picks up answered: 200 minutes a month, about 100 calls', 'Answers questions, books, moves and cancels, and texts a confirmation', 'Knows returning clients and what they usually book', 'Takes messages, or asks you to call back', 'English or Spanish, and offers to finish by text on a bad line', 'Calls it answers are recorded, with a transcript in your app', 'You choose when it answers: always, or only when closed', 'Review requests: 20 a day', 'Payroll data from your booking system: hours, sales and tips for each pay period, with SalonUltimate', 'Connect your AI: ask Claude or ChatGPT about your salon'] },
];

const ROWS: [string, string, string, string][] = [
  ['Monthly price', '$49', '$99', '$149'],
  ['Texts and call minutes a month (shared)', '700', '1,300', '1,800'],
  ['Calls answered for you', '–', '30 min', '200 min'],
  ['Extra texts or call minutes', '$10 per 250', '$10 per 250', '$10 per 250'],
  ['Extra minutes of calls answered', '–', '$10 per 40, up to a limit you pick ($10 to $50 a month)', '$10 per 50'],
  ['Unused minutes of calls answered cover extra texts first', '–', 'Yes', 'Yes'],
  ['Phone number', 'New business number', 'Keep yours', 'Keep yours'],
  ['Own texting number, registered in your business name, never shared', '✓', '✓', '✓'],
  ['Missed-call text-back', '✓', '✓', '✓'],
  ['Texting and booking', '✓', '✓', '✓'],
  ['Catch the Opening, a waitlist: clients get a text when a spot opens (SalonUltimate or Square)', '✓', '✓', '✓'],
  ['Review requests a day', '5', '10', '20'],
  ['Google review replies', '✓', '✓', '✓'],
  ['Curi: ask or change settings in plain English, typed or spoken', '✓', '✓', '✓'],
  ['Add clients and text them', '✓', '✓', '✓'],
  ['Suggested replies for everything that needs you', '–', '✓', '✓'],
  ['Cover the Chair: you or a stylist can\'t come in, clients texted in one tap (SalonUltimate or Square)', '✓', '✓', '✓'],
  ['Call from the app, hold and transfer', '✓', '✓', '✓'],
  ['Team logins', '–', '✓', '✓'],
  ['Several salons, one login', '–', '✓', '✓'],
  ['Nightly sales close and this month\'s sales forecast (SalonUltimate)', '–', '✓', '✓'],
  ['Payroll data from your booking system (SalonUltimate)', '–', '–', '✓'],
  ['Connect your AI: ask Claude or ChatGPT about your salon', '–', '–', '✓'],
];

const FAQ: [string, string][] = [
  ['When does my monthly plan start?', 'When texting goes live, usually a few days after you sign up, once the phone carriers approve your number. There\'s no setup fee, and your first month is free.'],
  ['What counts as a text or a call minute?', 'Texts are the messages Curivanta sends for you: replies, text-backs, confirmations and review requests. Call minutes are the time calls spend on your Curivanta number. Calls you pick up on your own salon phone don\'t count. Texts and minutes share one allowance, and unused ones don\'t carry over.'],
  ['Is it worth it for my salon?', 'At the salons using it, an appointment the assistant books is worth about $36 at their own prices. Light ($99) pays for itself with 3 of those a month and Pro ($149) with about 4, before counting the missed calls texted back and the new Google reviews.'],
  ['What if I go over?', 'On Light and Pro, unused AI minutes (calls answered for you) cover extra texts first: each one covers 5 texts or call minutes. On Pro it works the other way too: every 5 unused texts cover 1 extra AI minute. It happens by itself when your bill is made. After that, extra texts or call minutes are $10 per 250. Extra AI minutes are $10 per 50 on Pro, and $10 per 40 on Light, only up to a monthly limit you pick. Extras are added to your next bill. We email you at 80%, so it\'s never a surprise.'],
  ['Can I use just one feature, like review requests only?', 'Yes. Curivanta Reviews is $49 a month for review requests only, for salons with a team that keep their own phone line, on SalonUltimate or Square: 10 a day, with replies to your Google reviews drafted for you. See curivanta.com/reviews. For other features on their own, pick a plan and switch off what you don\'t need in the app.'],
  ['Reviews or Starter?', 'Both are $49 a month. Curivanta Reviews is for salons with several stylists that keep their own phone line: 10 review requests a day from your SalonUltimate or Square checkouts, and replies to your Google reviews drafted for you. Starter is for a solo stylist: your own business number, missed-call text-back and booking by text, with 5 review requests a day.'],
  ['Can I change plans?', 'Move up any time from Billing in the app; the difference is prorated. Moving down is there too, and starts on your next billing date.'],
  ['What is Curi?', 'The assistant in your app. Ask it anything about Curivanta, or tell it what to change: "turn on the AI for calls all day", "Maya is off today", "add a client and text her". Every change shows as a card you confirm with a tap, and most can be undone.'],
  ['Where will this month end?', 'On Light and Pro with SalonUltimate, the Sales page shows this month\'s sales forecast and its likely range, worked out from your own sales last year and how this month is going. Each night, 30 minutes after closing, owners also get the day\'s sales, the month so far and the same days last year.'],
  ['Can I ask Claude or ChatGPT about my salon?', 'Yes, on Pro. Connect your AI app once, then ask about calls, clients, reviews, openings, sales and payroll in your own words. It can book, text a client or reply to a review only after you say yes. Owners only.'],
  ['How do I cancel?', 'From Billing in the app. It ends at the end of the month you\'ve paid for. No contract.'],
];

const PricingNext = () => {
  useSamplePage('Pricing | Curivanta');
  return (
    <div className="nx">
      <NxNav />
      <main>
        <section className="nx-hero nx-hero-sm">
          <div className="nx-wrap nx-hero-in">
            <h1>Simple plans with clear prices.</h1>
            <p className="nx-lede nx-lede-wide">Per location, month to month. No setup fee, and your first month is free.<br />Your monthly plan starts only when texting goes live.</p>
          </div>
        </section>

        <section className="nx-wrap">
          <div className="nx-prices full">
            {PLANS.map(p => (
              <div className={'nx-price' + (p.main ? ' main' : '')} key={p.key}>
                {p.main && <span className="nx-tag">Most salons</span>}
                <h3>{p.name}</h3><p className="nx-for">{p.for}</p>
                <div className="nx-amt">${p.price}<small>/month</small></div>
                <p className="nx-allow">{p.allow}</p>
                <a className={'nx-btn' + (p.main ? '' : ' nx-btn-ghost')} href={p.url}>{p.cta}</a>
                <ul className="nx-checks sm">{p.items.map(x => <li key={x}>{I.check}{x}</li>)}</ul>
              </div>
            ))}
          </div>
          <p className="nx-price-try">Only want Google review requests? <Link to="/reviews">Curivanta Reviews is $49 a month</Link>: 10 a day for salons on SalonUltimate or Square that keep their own phone line.</p>
          <p className="nx-price-try">Not sure yet? <a href={TRY_URL} data-umami-event="try_preview" data-umami-event-where="pricing">Hear it answer as your salon first</a>: find your salon and call.</p>
          {/* Real average: 82 bookings made by the assistant at the four live salons, Nov 15 - Dec 18, 2026, $2,963 at listed prices. */}
          <p className="nx-price-try">At our salons, an appointment the assistant books is worth about $36. Light pays for itself with 3 bookings a month, Pro with about 4.</p>
          <p className="nx-center"><Link to="/roi">Or see what missed calls cost your salon →</Link> &nbsp;·&nbsp; <Link to="/results">See what three salons got →</Link></p>
        </section>

        <section className="nx-sec">
          <div className="nx-wrap">
            <div className="nx-head"><h2>Compare plans</h2></div>
            <div className="nx-tablewrap">
              <table className="nx-compare">
                <thead><tr><th></th><th>Starter</th><th className="main">Light</th><th>Pro</th></tr></thead>
                <tbody>{ROWS.map(([l, a, b, c]) => <tr key={l}><td>{l}</td><td>{a}</td><td className="main">{b}</td><td>{c}</td></tr>)}</tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="nx-sec nx-soft">
          <div className="nx-wrap nx-faq">
            <div><h2>Billing questions</h2><p>Anything else: <a href="mailto:hello@curivanta.com">hello@curivanta.com</a></p></div>
            <div>{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
          </div>
        </section>

        <section className="nx-final">
          <div className="nx-wrap nx-final-in">
            <h2>Pick a plan and change it any time.</h2>
            <p>Set up in about 15 minutes. Your monthly plan starts only when texting goes live.</p>
            <div className="nx-ctas"><a className="nx-btn" href={START_URL}>Get started</a><a className="nx-btn nx-btn-ghost" href="mailto:hello@curivanta.com">Email us</a></div>
          </div>
        </section>
      </main>
      <NxFoot />
    </div>
  );
};

export default PricingNext;
