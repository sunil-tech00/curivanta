import { Link } from 'react-router-dom';
import { NxFoot, NxNav, START_URL, TRY_URL, useSamplePage } from './next/Chrome';
import './next/next.css';

// Results (2026-12-21, Sunil): real numbers from live salons, no city or salon name. Every number is read
// from Curivanta's own records (scripts/prod_read.py) on the date in UPDATED; nothing estimated.
// Update them by hand, with the date. Bookings are new appointments only (moves and ones later cancelled left out);
// our own test numbers are left out of calls and bookings. Booked value: the salon's list prices.

const UPDATED = 'January 1, 2027';

type Salon = {
  who: string; since: string; plan: string;
  big: string; bigLabel: string;
  stats: [string, string][];
  story: string[];
  own?: boolean;
};

const SALONS: Salon[] = [
  {
    who: 'A family salon in Southern California', since: 'Since December 10, 2026', plan: 'Pro, on SalonUltimate',
    big: '3.7 → 4.1', bigLabel: 'Google rating, in three weeks',
    stats: [
      ['28', 'new Google reviews, 25 of them 5 stars'],
      ['106', 'missed calls texted back'],
      ['37', 'new bookings made by Curivanta'],
      ['23', 'appointments moved to a new time'],
    ],
    story: [
      'The salon had 48 Google reviews averaging 3.7, held down by a run of 1 and 2 star reviews.',
      'Now clients get a text after checkout with the salon\'s Google link, up to a daily limit. When a client replies that something wasn\'t right, the owner hears about it the same day.',
    ],
  },
  {
    who: 'A salon in the Seattle area', since: 'Since December 4, 2026', plan: 'Pro, on SalonUltimate',
    big: '64', bigLabel: 'missed calls texted back in four weeks',
    stats: [
      ['15', 'new bookings made by Curivanta'],
      ['10', 'calls answered by the AI'],
      ['18', 'new Google reviews, 15 of them 5 stars'],
      ['254', 'review requests sent after checkout'],
    ],
    story: [
      'This salon already had a 4.6 rating. What it was losing was calls: when stylists were busy and after closing, the phone just rang.',
      'Each missed call now gets a text back, the assistant books into SalonUltimate by text, and after hours the AI answers the phone.',
    ],
  },
  {
    own: true,
    who: 'Southern California', since: 'Since November 15, 2026', plan: 'Light, on SalonUltimate',
    big: '61', bigLabel: 'new bookings made by Curivanta in under seven weeks',
    stats: [
      ['$2,225', 'worth of appointments, at our list prices'],
      ['133', 'missed calls texted back'],
      ['37', 'of the bookings came from a missed call'],
      ['83', 'calls answered by the AI'],
    ],
    story: [
      'This is the salon where Curivanta was built, so read it as our longest test rather than a customer\'s word.',
      'It has used Curivanta every day since November 15, and most of what the other two salons use was first tried here.',
    ],
  },
];

// One family's visit, from a salon's own records (Dec 25-28, 2026). No names: the salon's OK is needed before this goes live.
const VISIT: [string, string][] = [
  ['Christmas Day, 10:56 AM', 'A parent calls and nobody can pick up. Curivanta texts back right away.'],
  ['Just after noon', 'Three daughters are booked for Monday at 3:00, side by side with three stylists.'],
  ['Monday, 8:57 AM', 'One of the stylists is out sick. Curivanta texts the family to change the plan.'],
  ['11:32 AM', 'New times are agreed by text. All three girls still come in that afternoon.'],
  ['5:40 PM', 'After a review request by text, the salon has a new five-star Google review.'],
];

const Card = ({ s }: { s: Salon }) => (
  <article className={'nx-rs-card' + (s.own ? ' own' : '')}>
    <header>
      {s.own && <span className="nx-rs-tag">Our own salon</span>}
      <h2>{s.who}</h2>
      <p>{s.since} · {s.plan}</p>
    </header>
    <div className="nx-rs-big"><b>{s.big}</b><span>{s.bigLabel}</span></div>
    <dl className="nx-rs-stats">
      {s.stats.map(([n, l]) => <div key={l}><dt>{n}</dt><dd>{l}</dd></div>)}
    </dl>
    <div className="nx-rs-story">{s.story.map(t => <p key={t}>{t}</p>)}</div>
  </article>
);

const ResultsPage = () => {
  useSamplePage('Results from salons using Curivanta | Curivanta');
  return (
    <div className="nx">
      <NxNav />
      <main>
        <section className="nx-hero nx-hero-sm">
          <div className="nx-wrap nx-rs-head">
            <h1>Salons on Curivanta, their first weeks</h1>
            <p className="nx-lede">Numbers from three salons, read from Curivanta's own records with nothing estimated. We leave out the salons' names and cities.</p>
            <p className="nx-fine">Updated {UPDATED}</p>
          </div>
        </section>

        <section className="nx-sec">
          <div className="nx-wrap nx-rs-grid">
            {SALONS.map(s => <Card key={s.who} s={s} />)}
          </div>
          <div className="nx-wrap">
            <p className="nx-rs-note">"Bookings made by Curivanta" counts appointments the text assistant or the AI put into the salon's own appointment book, not ones the front desk made, appointments it only moved, or ones later cancelled. Who gets a review request is picked at random, never by how the visit went.</p>
          </div>
        </section>

        <section className="nx-sec nx-rs-visit">
          <div className="nx-wrap nx-rs-visit-in">
            <div>
              <h2>One missed call, three haircuts</h2>
              <p className="nx-rs-visit-lead">What happened with one family at a salon in Southern California.</p>
              <blockquote>
                <p>"They were able to help me arrange appointments for my (3) daughters via text with no hassle."</p>
                <p className="src">From a five-star Google review of the salon, December 28, 2026</p>
              </blockquote>
            </div>
            <ol>
              {VISIT.map(([when, what]) => <li key={when}><b>{when}</b><span>{what}</span></li>)}
            </ol>
          </div>
        </section>

        <section className="nx-final">
          <div className="nx-wrap nx-final-in">
            <h2>A front desk that knows your regulars.</h2>
            <p>When a client calls or texts, Curivanta looks them up by phone number in your booking software: their name, their kids, their usual stylist and what's already booked. Try it with your salon's own services and open times first.</p>
            <div className="nx-ctas">
              <a className="nx-btn" href={TRY_URL}>Try it with your salon</a>
              <Link className="nx-btn nx-btn-ghost" to="/pricing">See pricing</Link>
            </div>
            <p className="nx-fine"><a href={START_URL}>Or get started now</a></p>
          </div>
        </section>
      </main>
      <NxFoot />
    </div>
  );
};

export default ResultsPage;
