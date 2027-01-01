import { Fragment } from 'react';
import { useParams, Link } from 'react-router-dom';
import { APP_STORE_URL, CallCard, Bubbles, I, ListCard, NxFoot, NxNav, PLAY_URL, PlayBadge, SaidLine, START_URL, useSamplePage, type Line, type Said } from './next/Chrome';
import NotFound from './NotFound';

const REVIEWS_START = 'https://app.curivanta.com/start?plan=reviews';
import { Anywhere } from './next/FrontDesk';
import ClientCard from './next/ClientCard';
import './next/next.css';

// Sample product and "who it's for" pages (2026-11-21), one template: hero with a product card, feature
// rows that alternate sides, a strip of smaller facts, questions, and the closing ask. Served at
// /new/<slug>, noindex. Facts follow curivanta-app (CLAUDE.md) and the current homepage FAQ.

// su: what Curivanta finds in SalonUltimate for a phone number, then the call or text that follows (salonultimate page).
export type SuFound = { head: string; rows: [string, string][]; call?: Said[]; chat?: Line[]; done?: string };
type Art = { client: true } | { su: SuFound } | { el: JSX.Element } | { call: Said[]; head: string; sub: string; done?: string; ended?: string } | { img: string; frame: 'browser' | 'phone'; alt: string } | { chat: Line[]; head?: string } | { list: [string, string, string][]; head: string } | { tiles: [string, string][]; head: string };
type Row = { goal?: [string, string]; h: string; p: string; points?: string[]; note?: string; id?: string; art: Art };
export type PageDef = {
  title: string; h1: string; lede: string; plan?: string | JSX.Element; art: Art; badges?: boolean;
  rows: Row[]; facts: [JSX.Element, string, string][]; faq: [string, React.ReactNode][];
  next: [string, string][];
  reads?: [string, string][];       // blog articles on the same subject, linked under See also
  extra?: JSX.Element;
  price?: JSX.Element;               // a price block between the facts and the questions
  ctas?: JSX.Element;                // an extra button beside Get started (instead of See pricing)
  hero?: JSX.Element;                // the hero's buttons, in place of Get started + ctas (salonultimate: the sample call)
  start?: string;                    // where every Get started on the page goes (top bar, hero, closing)
  finalCtas?: JSX.Element;           // the closing section's buttons, in place of Get started + ctas
  lead?: JSX.Element;                // right under the hero: what a booking is worth (salonultimate, square)
  after?: JSX.Element;               // a section after the feature rows
  final?: [string, string];          // closing heading and line, instead of the generic ones
  fine?: JSX.Element;                // a small line under the hero buttons (plans and prices)
};

// What Curivanta finds in SalonUltimate for the number calling, then what happens next.
const SuCard = ({ su }: { su: SuFound }) => (
  <div className={su.call ? "nx-callcard nx-sucard dark" : "nx-card nx-sucard"}>
    <div className="nx-card-h">{I.phone}{su.head}</div>
    <div className="nx-su-found">
      <p className="nx-su-k">Found in SalonUltimate</p>
      <ul>{su.rows.map(([b, t]) => <li key={b + t}><b>{b}</b><span>{t}</span></li>)}</ul>
    </div>
    {su.call && <div className="nx-call-lines">{su.call.map((x, i) => <SaidLine key={i} s={x} delay={0.4 + i * 0.6} />)}</div>}
    {su.chat && <div className="nx-su-chat"><Bubbles lines={su.chat} /></div>}
    {su.done && <div className="nx-call-done">{I.check}{su.done}</div>}
  </div>
);

const ArtCard = ({ art }: { art: Art }) => {
  if ('client' in art) return <ClientCard />;
  if ('su' in art) return <SuCard su={art.su} />;
  if ('el' in art) return art.el;
  if ('call' in art) return <CallCard head={art.head} sub={art.sub} said={art.call} done={art.done} ended={art.ended} />;
  if ('img' in art) return art.frame === 'browser'
    ? <div className="nx-browser"><div className="nx-browser-bar"><i /><i /><i /><span>app.curivanta.com</span></div><img src={art.img} alt={art.alt} /></div>
    : <div className="nx-handset solo"><img src={art.img} alt={art.alt} /></div>;
  if ('chat' in art) return <div className="nx-card nx-chatcard">{art.head && <div className="nx-card-h">{art.head}</div>}<Bubbles lines={art.chat} /></div>;
  if ('list' in art) return <ListCard head={art.head} rows={art.list} />;
  return (
    <div className="nx-card nx-tilecard"><div className="nx-feed-h"><b>{art.head}</b></div>
      <div className="nx-dash-tiles">{art.tiles.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div></div>
  );
};

// Real results on /reviews (2026-12-25). No salon names. Ratings are from the salons' own Google reviews, read from
// Curivanta's records on the date in RESULTS_DATE. Card 2 (Lake Forest) says 4.3 at Sunil's request; our records
// average 4.37 (shows as 4.4): needs a Google screenshot showing 4.3 before publishing. The brow studios aren't in Curivanta: their ratings and November 2026
// review counts (La Mesa 24, Chula Vista 16) are Sunil's, not checked by us.
const RESULTS_DATE = 'January 1, 2027';
const RESULTS: { big: string; label: string; who: string; p: string }[] = [
  { big: '3.7 → 4.1', label: 'Google rating, in three weeks', who: 'A family salon in Southern California',
    p: '28 new Google reviews, and 25 of them are 5 stars.' },
  { big: '4.3 → 4.5', label: 'Google rating, within 1 month', who: 'A salon in Southern California',
    p: '22 new Google reviews, all 5 stars.' },
  { big: '18 new', label: 'Google reviews, 15 of them 5 stars', who: 'A salon in the Seattle area',
    p: 'In its first four weeks on Curivanta.' },
  { big: '4.3 → 4.4', label: 'Google rating, in one month', who: 'Two brow studios in the San Diego area',
    p: '40 new Google reviews between them: 24 at one, 16 at the other.' },
];
const ReviewResults = () => (
  <section className="nx-sec nx-soft" id="results">
    <div className="nx-wrap">
      <h2 className="nx-rr-h">What salons have seen</h2>
      <div className="nx-rr-grid">
        {RESULTS.map(r => (
          <div className="nx-rr-card" key={r.who}>
            <b>{r.big}</b><span>{r.label}</span>
            <h3>{r.who}</h3>
            <p>{r.p}</p>
          </div>
        ))}
      </div>
      <p className="nx-rr-note">As of {RESULTS_DATE}. Results vary by salon. <Link to="/results">See three salons' calls, bookings and reviews →</Link></p>
    </div>
  </section>
);

export const PAGES: Record<string, PageDef> = {
  'missed-calls': {
    title: 'Missed-call text-back and booking by text for salons | Curivanta',
    h1: 'Turn missed calls into bookings.',
    lede: 'When nobody can pick up, the caller gets a text from your salon within a minute. Curivanta answers their questions and books them into your calendar, day or night.',
    art: { head: 'Missed call · 2:14 PM', chat: [
      { who: 'note', t: 'Missed call from (949) 555-0142' },
      { who: 'us', t: "Hi, it's Glow Studio. Sorry we missed your call! How can we help? You can book right here." },
      { who: 'them', t: 'Any openings Saturday for a cut and color?' },
      { who: 'us', t: 'Maya has 10:00 or 1:30 on Saturday. Which works?' },
      { who: 'them', t: '10 please!' },
      { who: 'ok', t: 'Booked Sat 10:00 with Maya' },
    ] },
    rows: [
      { h: 'A text within a minute of a missed call', p: 'Most people would rather text than leave a voicemail. Callers hear your greeting first, and get a text from your salon number right after.',
        points: ['Your greeting in your own words, or your own recording', 'Left a voicemail? The first text answers it, and you see what to do', 'Voicemails arrive as text you can read, and audio you can play', 'Every call is logged on the client\'s page'],
        art: { head: 'Calls today', list: [['red', 'Missed: (949) 555-0142 · texted back', '2:14 PM'], ['blue', 'Voicemail from Rosa, as text', '1:02 PM'], ['green', 'Answered in the app by Jess', '12:40 PM'], ['red', 'Missed: Dana · texted back', '11:15 AM']] } },
      { h: 'Answers questions from your own menu', p: 'Curivanta learns your services, prices and policies from your website, and your hours, holidays included, from your Google profile. Teach it once: save one of your replies with a tap and it answers that question next time.',
        points: ['Prices, parking, walk-ins, what to bring', 'Answers in Spanish when clients text in Spanish', 'Complaints and anything unclear come to you, with the whole conversation'],
        art: { head: 'Client · text', chat: [{ who: 'them', t: 'How much is a balayage? And do you have parking?' }, { who: 'us', t: 'Balayage starts at $180 with Maya or Jess. There\'s free parking behind the building. Want me to find you a time?' }] } },
      { h: 'Books real open times in your calendar', p: 'Only times that are really free. On SalonUltimate or Square, bookings go straight into your appointment book. On anything else, it sends your own online booking link.',
        points: ['Knows returning clients and what they usually book', 'Clients can move or cancel by text, if you switch it on, never closer than the cutoff you choose', 'You get a notification for every booking'],
        art: { head: 'Sarah · text', chat: [{ who: 'them', t: 'Anything Saturday?' }, { who: 'us', t: 'Hi Sarah! Another root touch-up with Jess, like last time? She has 10:00 or 1:30.' }, { who: 'them', t: '10' }, { who: 'ok', t: 'Booked in SalonUltimate' }] } },
      { h: 'Catch the Opening: a waitlist for when you\'re full', id: 'waitlist', p: 'When the open times don\'t work, Curivanta offers to text the client if something opens up. It watches your calendar, and when a spot they want comes free, it texts them and books it once they say yes.',
        points: ['One client is asked at a time, whoever has waited longest first', 'No answer in 10 minutes, and the next client gets the offer', 'With SalonUltimate or Square, on every plan from $49'],
        art: { head: 'Dana · text', chat: [{ who: 'us', t: "Hi, it's Glow Studio. A spot just opened for Dana: today at 2:15 PM with Maya. Want it? Reply YES in the next 10 minutes and we'll book it if it's still open." }, { who: 'them', t: 'Yes!' }, { who: 'ok', t: 'Booked today 2:15 PM with Maya' }] } },
    ],
    facts: [[I.missed, 'Within a minute', 'Missed calls, day or night'], [I.cal, 'Straight in', 'SalonUltimate and Square bookings'], [I.chat, 'English and Spanish', 'Answers in the client\'s language'], [I.user, 'Hands off to you', 'Anything it can\'t handle']],
    faq: [
      ['Do I need a new booking system?', 'No. On SalonUltimate or Square, bookings go straight into your calendar. On any other system, Curivanta sends your online booking link when a client wants to book.'],
      ['Can I keep my phone number?', 'Yes. Salons forward the calls they miss to Curivanta, and you can undo that any time. Solo stylists get a new business number that rings their cell.'],
      ['What if I reply to a client myself?', 'Once you reply, Curivanta stays out of that conversation for the rest of the day.'],
      ['Why does texting take a few days to go live?', 'US phone carriers approve every business that texts customers. We prepare and submit the paperwork for you, and your monthly plan starts only when they approve.'],
    ],
    reads: [['/blog/missed-calls-salon', 'How many clients missed calls cost'], ['/blog/salon-front-desk-spanish', 'Does your front desk speak Spanish?'], ['/blog/salon-client-rebooking', 'Your salon already has its next 50 bookings']],
    next: [['/reviews', 'Reviews'], ['/phone', 'Phone']],
  },

  reviews: {
    title: 'Google review requests for salons, $49/mo | Curivanta',
    plan: 'On their own for $49 a month, or on every plan',
    // One way forward (Sunil, 2026-12-08): every button goes to the Reviews plan's own sign-up.
    start: REVIEWS_START,
    extra: <ReviewResults />,
    final: ['Start asking every client for a Google review.', 'Set up in about 5 minutes. No setup fee, and your first month is free. Your monthly plan starts only when texting goes live.'],
    hero: <div className="nx-ctas left"><a className="nx-btn" href={REVIEWS_START} data-umami-event="cta_get_started" data-umami-event-where="reviews_hero">Get started: $49/month</a></div>,
    finalCtas: <div className="nx-ctas"><a className="nx-btn" href={REVIEWS_START} data-umami-event="cta_get_started" data-umami-event-where="reviews_final">Get started: $49/month</a></div>,
    price: <section className="nx-sec" id="price"><div className="nx-wrap">
      <style>{'.nx .rv-price{display:grid;grid-template-columns:1.15fr 1fr;gap:20px;max-width:960px;margin:0 auto}.nx .rv-price .nx-checks{margin:22px 0 26px}.nx .rv-price .big{font-size:48px;font-weight:800;line-height:1;letter-spacing:-.03em}.nx .rv-price .big small{font-size:16px;font-weight:500;letter-spacing:0;color:var(--ink2);margin-left:4px}.nx .rv-price .nx-btn{margin-top:auto;text-align:center}.nx .rv-price .soft{background:var(--accent-soft);border-color:transparent;justify-content:center;gap:14px}.nx .rv-price .soft p{flex:none;margin:0;font-size:16.5px}@media (max-width:860px){.nx .rv-price{grid-template-columns:1fr}}'}</style>
      <div className="nx-head"><h2>$49 a month per location</h2><p>No contract. Your monthly plan starts only when your texts go live, usually a few days after you sign up.</p></div>
      <div className="rv-price">
        <div className="nx-price main">
          <div className="big">$49<small>/month</small></div>
          <ul className="nx-checks">
            <li>{I.check}10 review requests a day (700 texts a month)</li>
            <li>{I.check}Everyone we ask gets your Google link</li>
            <li>{I.check}Ratings by text, and who to call back</li>
            <li>{I.check}Replies to your Google reviews, drafted for you</li>
            <li>{I.check}The Curivanta app and a Monday email</li>
            <li>{I.check}No setup fee, and your first month free</li>
          </ul>
          <a className="nx-btn" href={REVIEWS_START} data-umami-event="cta_get_started" data-umami-event-where="reviews_price">Get started</a>
        </div>
        <div className="nx-price soft">
          <h3>One price, nothing to work out</h3>
          <p>700 texts a month is enough for 10 review requests a day and the replies that come back. Choose fewer, or pause, any time.</p>
          <p>Already on Light or Pro? Review requests are included in your plan.</p>
          <p>A solo stylist? Starter, also $49, gives you your own business number, text-back and texting, with review requests too.</p>
        </div>
      </div>
    </div></section>,
    h1: 'Get more 5-star Google reviews.',
    lede: 'After a visit, clients get one short text asking for a review. Every review request includes your Google link. Anything less than great also comes to you privately, so you can make it right.',
    art: { head: 'Dana · after her visit', chat: [
      { who: 'us', t: 'Hi Dana, hope your visit with Maya at Glow Studio was a hit! A quick Google review would mean the world to us: g.page/r/glow Or reply 1-5 to rate Maya.' },
      { who: 'them', t: '5! She was amazing' },
      { who: 'ok', t: 'New 5-star Google review' },
    ] },
    rows: [
      { h: 'One short text after checkout', p: 'Curivanta reads your SalonUltimate or Square checkouts and texts clients about an hour later. You choose how many go out a day, and clients are picked at random across the day.',
        points: ['Texts go out only between 9 AM and 8 PM', 'Nobody is asked more than once in 90 days', 'Your wording, or ours', 'Up to 10 a day, or fewer if you like'],
        art: { head: 'Review requests today', list: [['green', 'Priya · replied 5', '3:40 PM'], ['amber', 'Mark · sent', '2:15 PM'], ['green', 'Dana · left a Google review', '1:05 PM'], ['red', 'Lena · rated 3, with a note', '11:30 AM']] } },
      { h: 'Every request includes your Google link', p: 'No review gating: happy client or not, the request has your Google link, as Google\'s rules require. Clients can also reply 1 to 5. A low rating or a note comes straight to you, so you can make it right.',
        points: ['A rating of 1 to 3 shows you who to call back', 'New Google reviews show up in the same place'],
        art: { head: 'This month', tiles: [['186', 'review requests'], ['23', 'new Google reviews'], ['4.9 ★', 'average on Google'], ['2', 'to call back']] } },
      { h: 'A reply ready for every new Google review', p: 'Connect your Google Business Profile and new reviews show up in your app with a reply drafted in your salon\'s voice. Approve it with one tap and it posts on Google.',
        art: { head: 'New Google review', chat: [{ who: 'them', t: '★★★★★ "Booked by text in two minutes. Maya is the best!"' }, { who: 'us', t: 'Thank you, Dana! Maya loved having you. See you next time!' }, { who: 'ok', t: 'Reply ready to approve' }] } },
    ],
    facts: [[I.star, 'No gating', 'Every request has your Google link'], [I.phone, 'Call back', 'Low ratings come straight to you'], [I.reply, 'One tap', 'Approve a drafted Google reply'], [I.cal, 'You set the pace', 'How many requests a day']],
    faq: [
      ['What do my clients receive?', 'One short text after their visit, with your Google review link and their stylist\'s name. You can change the wording in the app. The first text a client ever gets from you also says how to opt out.'],
      ['Which booking software does it work with?', 'SalonUltimate and Square. Review requests follow the checkouts there, so there are no lists to upload or names to type.'],
      ['Does it text from my salon\'s number?', 'From its own local number, registered with the phone carriers in your salon\'s name. Clients don\'t need to call it: if someone texts it, they get an automatic answer with your salon\'s phone number and booking link.'],
      ['What if a client is unhappy?', 'They still get your Google link like everyone else. If they reply with a 1, 2 or 3, it shows up in your app and your Monday email so you can call them and make it right.'],
      ['Can it reply to my Google reviews?', 'Connect Google and every new review gets a reply already written, in your salon\'s voice, for you to approve. Nothing is posted until you say so.'],
      ['How many requests go out?', '10 a day, picked at random from the day\'s checkouts. You can choose fewer or pause any time.'],
      ['Will clients get asked more than once?', 'No more than once in 90 days, whatever they book.'],
      ['Can I change the text?', 'Yes. Edit the wording any time, or ask for a new draft. The first text a client gets from you ends with "Reply STOP to opt out"; later ones leave it off.'],
      ['How much does it cost?', '$49 a month per location, with no setup fee and your first month free. It includes 700 texts a month, enough for 10 requests a day. No contract, and the monthly plan starts only when your texts go live, usually a few days after sign-up.'],
      ['Reviews or Starter?', 'Both are $49 a month. Curivanta Reviews is for salons with several stylists that keep their own phone line: 10 review requests a day from your SalonUltimate or Square checkouts, and replies to your Google reviews drafted for you. Starter is for a solo stylist: your own business number, missed-call text-back and booking by text, with 5 review requests a day.'],
      ['Can I add the full front desk later?', 'Yes, from Billing: missed-call text-back, the AI that answers texts and books, and the AI answering your calls (30 minutes a month on Light, 200 on Pro). Same number, nothing to set up again.'],
    ],
    reads: [['/blog/salon-google-reviews', 'How to get more Google reviews'], ['/blog/salon-google-review-replies', 'Replying to every Google review']],
    next: [['/missed-calls', 'Missed calls and texts'], ['/owner-app', 'Owner app']],
  },

  phone: {
    title: 'A phone system for salons, in the app | Curivanta',
    h1: 'Answer your salon calls from anywhere.',
    lede: 'Call clients from the app with your salon\'s number, put calls on hold or transfer them, and have calls nobody picks up answered and booked for you: 30 minutes a month on Light, 200 on Pro.',
    plan: 'Calls answered for you: Pro, or 30 minutes a month on Light',
    art: { head: 'Glow Studio', sub: 'On a call · 7:42 PM, after hours', done: 'Booked Sat 10:00 · confirmation texted', call: [
      { who: 'ai', t: "Hi, thanks for calling Glow Studio. I'm the salon's automated assistant, and this call is recorded and transcribed. How can I help?" },
      { who: 'caller', t: 'Can Maya do a trim Saturday morning?' },
      { who: 'ai', t: 'She has ten or eleven thirty. Which works?' },
      { who: 'caller', t: 'Ten, please.' },
    ] },
    rows: [
      { h: 'Your salon line in the app', p: 'Call clients from your phone or computer and they see your salon\'s number. Incoming calls ring whoever has the Phone screen open. In the iPhone and Android app, calls can ring your phone even when the app is closed.',
        points: ['Hold, and pick up from another phone', 'Transfer to a team member or a cell', 'Your salon name on caller ID'],
        art: { head: 'Phone', list: [['green', 'Dana · outgoing, 3 min', '4:10 PM'], ['amber', 'On hold for Jess', '3:58 PM'], ['blue', 'Transferred to the back desk', '3:20 PM'], ['red', 'Missed · texted back', '2:14 PM']] } },
      { h: 'Calls answered when nobody can pick up', p: 'On Light and Pro, the assistant answers when nobody can. It says up front that it\'s automated and the call is recorded, answers questions from your menu, and books real open times.',
        points: ['Knows returning clients and their usual', 'Takes a message, or asks you to call back', 'Switches to Spanish when the caller does', 'On a bad line, offers to finish by text'],
        art: { head: 'Call with Dana', sub: 'Answered by the AI receptionist · 2 min', ended: '2:04', done: 'Booked a trim with Maya, Sat 10:00', call: [
          { who: 'caller', t: 'Is there parking near you?' },
          { who: 'ai', t: 'Yes, there is free parking right behind the salon.' },
        ] } },
      { h: 'You choose when it answers', p: 'Always, or only when you\'re closed. Every call it took is in your app: play the recording or read what was said. Callers can ask for a person or leave a voicemail any time.',
        art: { head: 'Calls and texts settings', tiles: [['Always', 'or only when closed'], ['200 min', 'a month on Pro'], ['30 min', 'a month on Light'], ['$10', 'per 50 more on Pro']] } },
    ],
    facts: [[I.phone, 'Your number', 'Calls show your salon number'], [I.headset, 'Answered', '200 minutes on Pro, 30 on Light'], [I.chat, 'Recorded', 'With a transcript in the app'], [I.user, 'Hold and transfer', 'On every plan']],
    faq: [
      ['Does an AI answer my phone?', 'On Light and Pro, yes, when nobody picks up. It says it\'s the salon\'s automated assistant and that the call is recorded and transcribed. Light includes 30 minutes a month and Pro 200. On Starter, callers hear your greeting, can leave a voicemail, and get a text right away.'],
      ['How many calls does Pro cover?', '200 minutes a month, around 100 typical booking calls. Extra minutes are $10 per 50, and we let you know at 80%.'],
      ['Can I move my existing number to Curivanta?', 'Not yet. For now, salons keep their number and forward the calls they miss to Curivanta.'],
    ],
    next: [['/missed-calls', 'Missed calls and texts'], ['/owner-app', 'Owner app']],
  },

  'owner-app': {
    title: 'The salon owner app: calls, bookings, reviews | Curivanta',
    h1: 'See how your salon is doing.',
    lede: 'Calls, bookings and reviews on one screen, on your phone or computer. What needs you is at the top, and a short email lands every morning.',
    badges: true,
    art: { head: 'Today at Glow Studio', tiles: [['21', 'calls'], ['7', 'missed, 6 texted back'], ['6', 'booked · $540'], ['2', 'new Google reviews']] },
    rows: [
      { h: 'Your numbers for any day, week or month', p: 'Every number compared with the same stretch before, and a chart that follows the dates you pick.',
        points: ['"Needs you" first: the conversations waiting for a person', '"Since you started": what Curivanta has done for you so far'],
        art: { head: 'Needs you', list: [['amber', 'Kim B. asked for a call back', '12m'], ['amber', 'Refund question from Lena', '38m'], ['red', 'Voicemail from Priya, call back', '1h']] } },
      { h: 'Every client remembered', id: 'client-page', p: 'Most salons keep these in separate places: texts on one phone, reviews in Google, bookings in the calendar. Curivanta puts each client\'s whole story on one page, so you and the AI both know who you\'re talking to.',
        points: ['One timeline: calls, voicemails, texts, visits, review requests and Google reviews, in order', 'The basics at a glance: visits, usual stylist, next visit', 'Google reviews matched to the client, with your reply', 'Reply or call from the same page. Your salon number shows, not your cell'],
        note: 'This is also why the AI can say "another root touch-up with Jess, like last time?" It reads the same history you do.',
        art: { client: true } },
      { h: 'Only the notifications that matter', p: 'Only what needs you, on your phone: hand-offs, voicemails, new reviews and bookings. Quiet from 9 PM to 8 AM. Plus a morning email with yesterday\'s numbers.',
        points: ['Team logins: managers run the day, front desk handles clients', 'Billing and plan settings stay with you', 'One login for several salons'],
        art: { head: 'Morning email · 8:00 AM', tiles: [['14', 'calls, ▲ 3'], ['5', 'booked, ▲ 2'], ['4', 'review requests'], ['2', 'new Google reviews']] } },
      { h: 'Curi: ask, or tell it what to change', id: 'curi', p: 'Curi is the assistant in your app. Ask it anything about Curivanta, or say what you want in your own words, typed or spoken. Every change shows as a card with what it is now and what it will be. Nothing happens until you tap Confirm, and most changes can be undone.',
        points: ['"Turn on the AI for calls all day", "pause review requests"', '"We\'re closed on Thanksgiving, tell clients who ask"', '"Add Dana, 555-0142, and text her hello", with her OK', '"Maya is off today" opens Cover the Chair'],
        note: 'Front desk can only do what their login allows. Plans and billing are never changed by chat.',
        art: { head: 'Curi', chat: [{ who: 'them', t: 'Turn on the AI for calls all day' }, { who: 'us', t: "Here's the change: tap Confirm." }, { who: 'ok', t: 'AI answers every call nobody picks up' }] } },
      { h: 'The reply is already written', id: 'needs-you', p: 'When a client needs a person, Curivanta writes a suggested reply before you open it. It checks real open times and the client\'s appointments first, and leaves a blank for anything only you know. Edit it or tap send. On Light and Pro.',
        points: ['Shown in the notification too', 'A short note for you, kept out of the text', 'Never sent without you'],
        art: { head: 'Needs you · Leo\'s mom', chat: [{ who: 'them', t: 'Can we move Leo to the afternoon?' }, { who: 'note', t: 'Suggested reply' }, { who: 'us', t: 'Hi! Sam has 3:30 or 4:15 today. Which works?' }] } },
    ],
    facts: [[I.chart, 'Home', 'What needs you, first'], [I.user, 'Clients', 'Every call, text, visit, review'], [I.phone, 'Phone and computer', 'Same app everywhere'], [I.bolt, 'Morning email', 'Yesterday at a glance']],
    faq: [
      ['Is there a phone app?', <>Yes, for iPhone and Android: <a href={APP_STORE_URL} target="_blank" rel="noopener" data-umami-event="app_store_faq">get Curivanta on the App Store</a> or <a href={PLAY_URL} target="_blank" rel="noopener" data-umami-event="play_faq">on Google Play</a>. Sign in with your email code and allow notifications.</>],
      ['Can my front desk use it?', 'Yes, on Light and Pro. Front-desk logins see clients, messages, calls and reviews, but not usage, billing or settings. Replies show who sent them.'],
      ['What is Curi?', 'The assistant in your app: ask it anything, or tell it what to change. You confirm every change with a tap.'],
      ['Can I add a walk-in and text them?', 'Yes, from Clients ("+ Add a client") or by asking Curi. Tick that they gave you their number and are OK with texts; your salon\'s name and "Reply STOP to opt out" are added for you.'],
    ],
    reads: [['/blog/salon-client-rebooking', 'Your salon already has its next 50 bookings'], ['/blog/ai-for-salons', '5 ways salons can use AI this week']],
    next: [['/cover-the-chair', 'Cover the Chair'], ['/reviews', 'Reviews']],
    extra: <Anywhere />,
  },

  'cover-the-chair': {
    title: 'When a stylist calls out: text their clients in one tap | Curivanta',
    h1: 'A stylist called out? Cover the chair in minutes.',
    lede: 'Pick the stylist and the day. Curivanta lists their appointments, finds who else is free at the same time, and texts each client. The AI handles the answers.',
    plan: 'Starter $49/month · Light $99/month · Pro $149/month',
    art: { head: 'Ava\'s mom · 7:42 AM', chat: [
      { who: 'us', t: "Hi, it's Glow Studio. So sorry, Maya can't come in today. We can keep Ava's 2 PM cut at that time with Sam, or move it to another day with Maya. Reply 1 for Sam, 2 for another day, or tell us what works." },
      { who: 'them', t: '1' },
      { who: 'us', t: "Done! Ava's 2 PM cut is with Sam today. See you soon." },
      { who: 'ok', t: 'Kept the time with Sam' },
    ] },
    rows: [
      { h: 'Their whole day, in one list', p: 'Tap the stylist and the day. Coming in late or leaving early? Cover just that part of the day. Curivanta reads their appointments from SalonUltimate or Square and checks who else is free at the same time for the same service.',
        points: ['Untick anyone you\'d rather call yourself', 'See each client\'s text before anything goes out', 'Brothers and sisters on one phone get one text'],
        art: { head: "Maya's appointments · today", list: [['green', 'Ava · kids cut · Sam is free', '10:00 AM'], ['green', 'Noah · boys cut · Jordan is free', '11:30 AM'], ['amber', 'Leo · cut and color · nobody free', '2:00 PM']] } },
      { h: 'The answers are handled for you', p: 'Each reply goes to Curivanta\'s AI. "1" keeps the time with the other stylist, "2" finds another day with the same stylist, and it can cancel too. It changes only the appointments you texted about, and only after the client says yes.',
        points: ['Books the new time first, then cancels the old one', 'Spanish-speaking clients get it in Spanish', 'Anything unclear comes to you, with a suggested reply'],
        art: { head: "Leo's dad", chat: [{ who: 'them', t: '2, maybe Thursday?' }, { who: 'us', t: 'Maya has Thursday at 3:30 or 5:00. Which works?' }, { who: 'them', t: '3:30' }, { who: 'ok', t: 'Moved to Thu 3:30 PM with Maya' }] } },
      { h: 'Nobody slips through', p: 'One page shows who\'s settled and who\'s still waiting. If someone hasn\'t answered an hour before their appointment, they land in Needs you so the front desk can call. While the stylist is out, the AI never offers their times.',
        points: ['Texts wait for 8 AM during quiet hours', 'Close it when the stylist is back: their times show again'],
        art: { head: 'Maya out today', tiles: [['6', 'clients texted'], ['5', 'settled'], ['1', 'waiting'], ['0', 'need a call']] } },
      { h: 'Working on your own? It covers you too', p: 'Wake up sick, or the car won\'t start? Pick yourself and the day. Every client booked that day gets a text offering another time with you, and the AI moves them in SalonUltimate or Square as they answer. No calls from bed.',
        points: ['On the $49 Starter plan, with SalonUltimate or Square connected', 'Clients pick their own new time from your real openings', 'Using a booking link from another system? It can\'t see your appointments, so this isn\'t available'],
        art: { head: 'Out sick · today', tiles: [['8', 'clients texted'], ['6', 'moved'], ['1', 'cancelled'], ['1', 'waiting']] } },
    ],
    facts: [[I.scissors, 'One tap', 'Every client texted'], [I.chat, 'AI replies', 'Moves or cancels on a yes'], [I.user, 'Siblings', 'One text per phone'], [I.bolt, 'Curi', '"Maya is off today"']],
    faq: [
      ['Does it change my booking software?', 'Yes, when a client agrees: the new time is booked first, then the old one is cancelled. Mark the stylist off in your booking software too, so online booking stops offering their times.'],
      ['What if nobody else is free at that time?', 'The text asks the client what works instead, and the AI offers real open times.'],
      ['Which plans include it?', 'Starter, Light and Pro, with SalonUltimate or Square connected: it reads the day\'s appointments there and moves them. If you only share a booking link from another system, Cover the Chair isn\'t available. On Starter you cover your own day.'],
      ['Can I start it by just saying it?', 'Yes. Tell Curi "Maya is off today" and it opens Cover the Chair filled in.'],
    ],
    reads: [['/blog/stylist-calls-out-sick', 'When your stylist calls out sick'], ['/blog/salon-last-minute-cancellations', 'Filling last-minute cancellations']],
    next: [['/owner-app', 'Owner app'], ['/missed-calls', 'Missed calls and texts']],
  },

  salons: {
    title: 'Curivanta for salons with a team | Curivanta',
    h1: 'For salons where everyone is busy with a client.',
    lede: 'Keep your salon number. Curivanta catches the calls your team can\'t get to, books them into SalonUltimate or Square, and asks clients for reviews.',
    plan: 'Light $99/month · Pro $149/month',
    art: { head: 'Today at Glow Studio', list: [['red', 'Missed: (949) 555-0142 · texted back', '2m'], ['green', 'Booked Dana, Sat 10:00 with Maya', '4m'], ['amber', 'Review request sent to Priya', '12m'], ['green', 'New 5-star Google review', '25m']] },
    rows: [
      { h: 'Keep your number', p: 'You forward the calls you miss to Curivanta, and can undo it any time. Your clients keep calling the number they know.',
        art: { head: 'Missed call', chat: [{ who: 'note', t: 'Forwarded from your salon line' }, { who: 'us', t: "Hi, it's Glow Studio. Sorry we missed your call! How can we help?" }] } },
      { h: 'The whole team in one app', p: 'Managers run the salon day to day, the front desk handles clients, and billing stays with you. Replies show who sent them.',
        points: ['One login for several salons', 'Call from the app with your salon number, hold and transfer'],
        art: { head: 'This month', tiles: [['212', 'calls'], ['58', 'missed, texted back'], ['46', 'booked by Curivanta'], ['12', 'new Google reviews']] } },
    ],
    facts: [[I.phone, 'Caller ID', 'Your salon name shows when you call'], [I.user, 'Team logins', 'Roles for managers and front desk'], [I.cal, 'Books in', 'SalonUltimate and Square'], [I.headset, 'Pro', 'Calls answered for you, 200 minutes a month']],
    faq: [['Light or Pro?', 'Light covers texting, booking and reviews, with 30 minutes a month of calls answered for you. Pro includes 200 minutes a month of calls answered for you, about 100 calls, then $10 per 50 more minutes.']],
    next: [['/pricing', 'Pricing'], ['/locations', 'Several locations']],
  },

  solo: {
    title: 'Curivanta for solo stylists and booth renters | Curivanta',
    h1: 'Take your personal number off your business cards.',
    lede: 'Starter gives you a separate business number that rings your cell during your hours, texts back the calls you miss, and books clients while you work.',
    plan: 'Starter $49/month',
    art: { head: 'Business number · after hours', chat: [{ who: 'note', t: 'Missed call · 9:40 PM' }, { who: 'us', t: "Hi, it's Ana Hair. Sorry I missed you! Want to book? Here's my calendar, or tell me what you need." }, { who: 'them', t: 'Do you do curly cuts?' }] },
    rows: [
      { h: 'Your cell stays yours', p: 'Calls to your business number ring your cell during your hours (press 1 to answer) and the app. After hours, callers get your greeting and voicemail, and your phone stays quiet.',
        points: ['Text and call clients from the app with your business number', 'Work lives in one app, not mixed in with family texts'],
        art: { head: 'Your hours', tiles: [['9-6', 'calls ring your cell'], ['After', 'greeting and voicemail'], ['1 min', 'text back'], ['$49', 'a month']] } },
      { h: 'Books clients while you work', p: 'Clients text questions and book real open times. On SalonUltimate or Square it books straight in; otherwise it sends your booking link.',
        art: { head: 'Client · text', chat: [{ who: 'them', t: 'Do you do curly cuts?' }, { who: 'us', t: 'Yes! Curly cuts are $85. I have Thursday at 2:00 or Friday at 11:00.' }] } },
    ],
    facts: [[I.phone, 'Business number', 'Rings your cell in your hours'], [I.missed, 'Text-back', 'For missed calls'], [I.cal, 'Booking', 'By text, into your calendar'], [I.tag, 'No EIN needed', 'Register as a sole proprietor']],
    faq: [['Do I need an EIN?', 'No. Solo stylists can register as a sole proprietor: you reply YES to one text from the carriers.'], ['Can I move up later?', 'Yes. Move to Light or Pro any time from Billing.']],
    next: [['/pricing', 'Pricing'], ['/missed-calls', 'Missed calls and texts']],
  },

  numbers: {
    title: "SalonUltimate sales forecast and payroll data | Curivanta",
    h1: 'Your sales forecast and nightly close, from SalonUltimate.',
    lede: "After closing, owners get the day's sales next to the same days last year. The Sales page in the app shows where the month is likely to end.",
    plan: 'Light $99/month · Pro $149/month (payroll data on Pro)',
    art: { head: 'December at Glow Studio', tiles: [['$48,200', 'forecast for December'], ['$46k to $50k', 'likely range'], ['▲ 6%', 'vs last December'], ['$31,700', 'so far']] },
    rows: [
      { h: 'A forecast for the rest of the month', p: "Each day left in the month is matched to the same weekday last year, then adjusted for how this month is going so far. The range shows how far off it could be. A salon that wasn't open last year gets a forecast from its last 8 weeks.",
        points: ['Each month next to the same month last year', 'Year to date next to the same days last year', 'Holidays on a fixed date are matched by date'],
        art: { head: 'Sales · this year', list: [['green', 'November: $45,900 · ▲ 4% vs last year', ''], ['green', 'October: $47,300 · ▲ 9%', ''], ['amber', 'September: $41,200 · ▼ 2%', '']] } },
      { h: "The day's sales, after closing", p: "Thirty minutes after closing, owners get a phone notification with the day's sales, the month so far and the same days last year. The numbers come from SalonUltimate's own sales report.",
        points: ['Visits, service, retail, total and tips', 'Owners only, never managers or front desk', 'Or in the 8 AM morning email instead'],
        art: { head: 'Sales close · 7:30 PM', tiles: [['$1,840', 'today'], ['32', 'visits'], ['$31,700', 'month so far'], ['▲ 6%', 'vs same days last year']] } },
      { h: 'Payroll data for each pay period', p: "On the last day of each pay period, Curivanta reads each person's hours, service, retail and tips from SalonUltimate and sends owners a notification. Pay periods can be every week, every 2 weeks, or the 1st to 15th and 16th to month end. On Pro.",
        points: ['A spreadsheet download for whoever runs your payroll', 'Recent pay periods on one page'],
        note: 'Curivanta gives you the numbers from your booking system. It does not run payroll or pay anyone.',
        art: { head: 'Pay period · Dec 1 to 14', list: [['green', 'Maya · 61h 20m · $3,180 service · $412 tips', ''], ['green', 'Sam · 54h 05m · $2,760 service · $350 tips', ''], ['green', 'Jordan · 38h 40m · $1,940 service · $205 tips', '']] } },
      { h: 'Ask Curi about your sales', p: 'Curi, the assistant in the app, answers from the same numbers: "How did last Saturday compare to last year?", "What will December end at?", "Who worked the most hours this pay period?"',
        art: { head: 'Curi', chat: [{ who: 'them', t: 'What will December end at?' }, { who: 'us', t: 'About $48,200, likely between $46,000 and $50,000. That would be 6% more than last December.' }] } },
    ],
    facts: [[I.chart, 'Forecast', 'Rest of the month'], [I.bolt, 'Sales close', '30 min after closing'], [I.user, 'Payroll data', 'Hours, sales, tips (Pro)'], [I.chat, 'Curi', 'Questions about your sales']],
    faq: [
      ['Which booking software does it work with?', 'SalonUltimate. Curivanta reads its sales report with the same login it uses for booking, so there is nothing new to install.'],
      ['How is the forecast worked out?', "Each day left in the month is matched to the same weekday last year, then scaled by how this month is running against those days. The range comes from how steady the last 8 weeks have been. If you weren't open last year, it uses your last 8 weeks instead, once you have 3 weeks of sales."],
      ['Who sees the numbers?', 'Owners only. Managers and front desk never see sales or payroll data.'],
      ['Does Curivanta run payroll?', 'No. It gives you each person\'s hours, sales and tips from SalonUltimate for the pay period, for whoever runs your payroll.'],
      ['How do I switch it on?', 'In the app: More, Settings, Sales and payroll. Curivanta reads the report once to check it can, then the first close comes that night.'],
    ],
    next: [['/owner-app', 'Owner app'], ['/mcp', 'Connect your AI']],
    final: ['Sales forecast and payroll data', 'On Light and Pro with SalonUltimate. Switch it on in the app under More, Settings, Sales and payroll.'],
  },

  mcp: {
    title: 'Connect Claude or ChatGPT to your salon | Curivanta',
    h1: 'Connect Claude or ChatGPT to your salon.',
    lede: 'Owners on Pro can connect their own AI app to Curivanta. Ask about the salon in plain English, and have it make changes in Curivanta after you say yes.',
    plan: 'Pro $149/month',
    art: { head: 'Your AI app', chat: [{ who: 'them', t: "We're short two stylists today. Have the AI answer every call until we close." }, { who: 'note', t: 'AI answering calls: after hours → all day, back to after hours at 7 PM today. Confirm?' }, { who: 'them', t: 'Yes' }, { who: 'ok', t: 'The AI answers every call nobody picks up until 7 PM' }] },
    rows: [
      { h: 'What it can look up', p: 'Calls and voicemails, clients and their visits, who is waiting in Needs you, Google reviews and review requests, open times, how much of your plan is used, and sales and payroll data where they are on.',
        points: ['"How did we do this month compared to last year?"', '"What did clients say about Jess this week?"', '"Any openings Saturday morning?"'],
        art: { head: 'Your AI app', chat: [{ who: 'them', t: "Who's waiting on a call back?" }, { who: 'us', t: "Two people: Kim B. asked about a refund, and Leo's mom wants to move to Thursday." }] } },
      { h: 'What it can do in Curivanta', p: 'The same changes Curi makes in the app, plus booking and replying to reviews. Changes can switch back by themselves, like "until we close" or "just for the weekend".',
        points: ['Turn the AI on calls to all day, after hours or off', 'Text a client: "Tell Dana her color is ready to book"', 'Book an appointment in SalonUltimate or Square', 'Post a reply to a Google review, or ask a client for one', 'Pause text-back or review requests, or change how many go out a day', 'Teach the assistant: "We\'re closed Christmas Eve"', 'Take someone out of Needs you, or change the cancel cutoff'],
        art: { head: 'Your AI app', chat: [{ who: 'them', t: 'Text Dana that Maya has Saturday at 9:30 open if she wants it' }, { who: 'note', t: 'Text to Dana (…0142): "Hi Dana, it\'s Glow Studio. Maya has Saturday at 9:30 open if you\'d like it. Reply here to book." Send?' }, { who: 'them', t: 'Send it' }, { who: 'ok', t: 'Sent from your salon number' }] } },
      { h: 'Every change waits for your yes', p: 'Before changing anything, your AI app shows exactly what will happen: the text word for word, the booking, or the setting before and after. Nothing happens until you say yes. It cannot change your plan or billing, add new clients, or see other salons.',
        points: ['Owners only, never managers or front desk', 'A limit of 60 lookups and 30 changes an hour'],
        art: { head: 'Your AI app', chat: [{ who: 'them', t: 'Book Dana with Maya Saturday at 9:30' }, { who: 'note', t: 'Book Dana, Sat 9:30 AM with Maya, cut and color. Confirm?' }, { who: 'them', t: 'Yes' }, { who: 'ok', t: 'Booked in SalonUltimate' }] } },
      { h: 'Setting it up', p: 'Copy one address from the app (More, Connect your AI) into Claude or ChatGPT as a custom connector, sign in with your Curivanta email code, and tap Allow. To stop, tap Disconnect in the app.',
        points: ['Any AI app that supports custom connectors (MCP) uses the same address'],
        art: { head: 'More · Connect your AI', list: [['green', 'Claude · last used today', ''], ['green', 'ChatGPT · last used Monday', '']] } },
    ],
    facts: [[I.chat, 'Lookups', 'Calls, clients, reviews, sales'], [I.check, 'Changes', 'Only after your yes'], [I.user, 'Owners', 'On the Pro plan'], [I.bolt, 'Limit', '60 lookups, 30 changes an hour']],
    faq: [
      ['Which AI apps work?', 'Claude, ChatGPT and other AI apps that let you add a custom connector (also called MCP). You use your own account with that app.'],
      ['What is MCP?', 'Model Context Protocol, a standard way for AI apps to connect to other software. It lets your AI app look things up in Curivanta and ask to make changes.'],
      ['Can it change things without asking me?', 'No. Lookups happen as you ask. Anything that changes something, like a booking, a text to a client or a setting, is shown to you first and only happens after you say yes.'],
      ['Who can connect it?', 'Only the salon\'s owner. Managers and front desk can\'t.'],
      ['Where does my information go?', 'What you ask about is sent to the AI app you connected, under that app\'s own terms. You can disconnect it at any time.'],
      ['What does it cost?', 'It comes with Pro. Texts it sends count toward your plan like any other.'],
    ],
    next: [['/numbers', 'Sales forecast and payroll data'], ['/owner-app', 'Owner app']],
    final: ['Connect your AI', 'Included with Pro. The address is in the app under More, Connect your AI.'],
  },

  'best-ai-receptionist-salons': {
    title: 'Best AI receptionist for salons: what to look for | Curivanta',
    h1: 'The best AI receptionist for a salon books into your own calendar.',
    lede: 'It books into the booking software you already use, knows returning clients by their phone number, and answers in English and Spanish. Curivanta does this for salons on SalonUltimate and Square, from $49 a month. Below: the questions to ask any AI receptionist, and where Curivanta isn\'t the right fit.',
    plan: 'Updated December 2026',
    art: { head: 'What to look for', list: [
      ['green', 'Books into your own software', 'Must'],
      ['green', 'Knows returning clients', 'Must'],
      ['green', 'Answers calls and texts', 'Must'],
      ['green', 'Every client asked for a review', 'Must'],
      ['blue', 'English and Spanish', 'Nice'],
      ['blue', 'Handles a stylist calling out', 'Nice'],
    ] },
    rows: [
      { h: 'It books, it doesn\'t just take messages', p: 'Many AI receptionists answer the phone and then email you a message to call the client back. A salon receptionist should check real open times and put the appointment in your book, so it\'s there when the stylist looks.',
        points: ['Ask: "Does it book into my software, or send me a message?"', 'Ask: "Does it only offer times that are really open?"'],
        art: { head: 'Text · 9:40 PM', chat: [{ who: 'them', t: 'Any time Saturday for a trim?' }, { who: 'us', t: 'Maya has Saturday at 10:00 or 11:30. Which works?' }, { who: 'them', t: '10' }, { who: 'ok', t: 'Booked in your calendar: Sat 10:00 with Maya' }] } },
      { h: 'It knows your regulars', p: 'Your regulars don\'t want to spell their name and explain their usual. A good AI receptionist looks up the caller\'s phone number in your booking software and offers what they usually get, with the stylist they usually see.',
        points: ['Ask: "What does it know when a regular calls?"', 'Families: several people on one phone, each with their own stylist'],
        art: { head: 'Sarah · returning client', chat: [{ who: 'them', t: 'Hi, need my roots done this week' }, { who: 'us', t: 'Hi Sarah! Another root touch-up with Jess, like last time? She has Thursday at 2:00 or Friday at 11:00.' }] } },
      { h: 'It handles the bad days too', p: 'Answering the phone is the easy part. Ask what happens when a stylist calls out sick, a client wants to move their appointment, or someone leaves an upset voicemail. In real salons in December 2026, Curivanta booked 13 appointments in one salon\'s first 4 days, and texted a sick stylist\'s 14 clients the night before, settling 9 of them without anyone calling.',
        points: ['Ask: "Can clients move or cancel, and can I set a cutoff?"', 'Ask: "What happens when a stylist calls out?"', 'Ask: "What comes to me, and what does it handle?"'],
        art: { head: 'Stylist out tomorrow', tiles: [['14', 'clients texted'], ['9', 'settled by the AI'], ['5', 'for the front desk'], ['0', 'phone calls made']] } },
    ],
    after: (
      <>
        <section className="nx-sec nx-soft">
          <div className="nx-wrap">
            <div className="nx-head"><h2>10 questions to ask any AI receptionist</h2><p>And Curivanta's answers, so you can compare.</p></div>
            <div className="nx-tablewrap">
              <table className="nx-compare nx-qa">
                <thead><tr><th>Ask</th><th>Why it matters</th><th className="main">Curivanta</th></tr></thead>
                <tbody>{([
                  ['Does it book into my booking software?', 'Otherwise someone still has to call every client back.', 'Yes: SalonUltimate and Square. Other software: it sends your online booking link.'],
                  ['Does it know returning clients?', 'Regulars expect to be recognized.', 'Yes, by phone number: name, usual service, usual stylist, upcoming appointments.'],
                  ['Does it answer calls, texts, or both?', 'Clients do both, often after hours.', 'Both. Calls on Light (30 minutes a month) and Pro (200); texts on every plan.'],
                  ['What happens to a missed call?', 'Many callers hang up without leaving a voicemail.', 'A text from your salon within about a minute; it carries on and books.'],
                  ['Does it speak Spanish?', 'Many families text and call in Spanish.', 'Yes, by text and on calls.'],
                  ['Can clients move or cancel?', 'Changes are a big share of front-desk calls.', 'If you switch it on, with a cutoff you choose.'],
                  ['Does it ask every client for a review?', 'Asking only happy clients breaks Google\'s rules.', 'Yes, every client gets your Google link; no gating.'],
                  ['Can I hear what it said?', 'You\'re trusting it with your clients.', 'Yes: every call\'s recording and transcript, every text.'],
                  ['Will clients know it\'s AI?', 'Some states require you to say so.', 'Yes: it says it\'s the salon\'s automated assistant and that the call is recorded.'],
                  ['Is there a contract or setup fee?', 'You should be able to leave if it doesn\'t work.', 'Month to month. No setup fee and the first month free for now.'],
                ] as [string, string, string][]).map(([q, w, c]) => <tr key={q}><td><b>{q}</b></td><td>{w}</td><td className="main">{c}</td></tr>)}</tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="nx-sec">
          <div className="nx-wrap">
            <div className="nx-head"><h2>The kinds of tools you'll find</h2><p>Four kinds of tools answer a salon's phone. Each one suits a different salon.</p></div>
            <div className="nx-tablewrap">
              <table className="nx-compare nx-qa">
                <thead><tr><th>Kind</th><th>Good at</th><th>Watch out for</th></tr></thead>
                <tbody>{([
                  ['Answering services with people', 'A human voice; good for complicated calls.', 'Usually can\'t book into your software; priced per call or minute; often no texting.'],
                  ['General AI receptionists (any business)', 'Answering around the clock, taking messages.', 'Often don\'t know salon services or your booking software; may only take messages.'],
                  ['Your booking software\'s own texting', 'Reminders and confirmations, already connected.', 'Usually doesn\'t answer calls or hold a conversation.'],
                  ['A front desk made for salons (Curivanta)', 'Books into your software, knows your clients, reviews and stylist call-outs.', 'Works best on SalonUltimate or Square; other software gets your booking link.'],
                ] as [string, string, string][]).map(([k, g, w]) => <tr key={k}><td><b>{k}</b></td><td>{g}</td><td>{w}</td></tr>)}</tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="nx-sec nx-soft">
          <div className="nx-wrap">
            <div className="nx-head"><h2>Where Curivanta isn't the right fit</h2><p>Better to know before you sign up.</p></div>
            <ul className="nx-notfit">
              <li><span><b>Your booking software isn't SalonUltimate or Square.</b> The AI still answers and texts, but it sends your online booking link instead of booking for you, and Cover the Chair isn't available.</span></li>
              <li><span><b>You want to replace your phone line.</b> You keep your number and forward the calls you miss; moving your number over isn't offered yet.</span></li>
              <li><span><b>You want a person answering.</b> Curivanta is an AI; it hands anything it shouldn't handle to you.</span></li>
              <li><span><b>You're outside the US.</b> Texting and numbers are US only for now.</span></li>
            </ul>
          </div>
        </section>
      </>
    ),
    facts: [[I.cal, 'Books in', 'SalonUltimate and Square'], [I.user, 'Knows regulars', 'By phone number'], [I.chat, 'English + Spanish', 'Calls and texts'], [I.tag, 'From $49', 'Month to month']],
    faq: [
      ['What is the best AI receptionist for a hair salon?', 'One that books into the booking software you already use, knows returning clients by their phone number, answers both calls and texts, and asks every client for a review. Curivanta does this for salons on SalonUltimate and Square, from $49 a month.'],
      ['Is there an AI receptionist that works with SalonUltimate?', <>Yes. Curivanta connects to SalonUltimate as a Receptionist login, reads live openings, and books, moves and cancels in your appointment book. See <Link to="/salonultimate">Curivanta for SalonUltimate</Link>.</>],
      ['Can an AI receptionist book appointments in Square?', <>Yes. Curivanta books into Square Appointments, on Square's free plan too, and knows returning clients from Square. See <Link to="/square">Curivanta for Square</Link>, or <Link to="/best-ai-receptionist-square">four AI receptionists for Square compared, with prices</Link>.</>],
      ['How much does an AI receptionist for a salon cost?', <>Curivanta is $49 a month for solo stylists, $99 for salons with a team (30 minutes a month of AI call answering) and $149 with 200 minutes. Month to month, no setup fee for now. See <Link to="/pricing">pricing</Link>.</>],
      ['Will my clients know they are talking to AI?', 'Yes. On calls it says it is the salon\'s automated assistant and that the call is recorded and transcribed. Most clients just want their appointment booked.'],
      ['Does an AI receptionist replace my front desk?', 'No. It catches what the front desk can\'t get to: calls while everyone is with a client, texts after hours, and the changes and questions in between. Anything it shouldn\'t handle comes to you with a suggested reply.'],
      ['Can I try it before I sign up?', <>Yes. Call the demo salon, Glow Studio, at (949) 523-1889, or <a href="https://app.curivanta.com/try">hear it answer as your own salon</a>.</>],
    ],
    next: [['/salonultimate', 'SalonUltimate'], ['/square', 'Square'], ['/best-ai-receptionist-square', 'Square options compared'], ['/pricing', 'Pricing']],
    final: ['See if it fits your salon.', 'Set up in about 15 minutes. Your monthly plan starts only when texting goes live.'],
  },

  // Named comparison for salons on Square (2026-12-14). Competitor facts only from each vendor's own page, read
  // Dec 14, 2026: receptionaly.com (home), callpad.ai/post/best-ai-receptionist-for-us-salons-and-spas,
  // nextclient.ai/for/beauty. Anything a vendor page didn't state is left out, not guessed. Re-check prices every ~2 months.
  'best-ai-receptionist-square': {
    title: 'Best AI receptionist for Square salons | Curivanta',
    h1: 'AI receptionists that book into Square Appointments, compared.',
    lede: "Four AI receptionists that book straight into Square Appointments, with the price at which each one actually books, which Square plan it needs, and who each fits. Curivanta books into Square from $49 by text and from $99 by phone, on Square's free plan too. We make Curivanta, so we've said where another tool is the better pick.",
    plan: 'Prices checked December 14, 2026 · Written by Curivanta',
    art: { head: 'Live booking into Square, from', list: [
      ['green', 'Curivanta Light: calls and texts', '$99'],
      ['blue', 'ReceptionAly Pro', '$149'],
      ['blue', 'CallPad Basic', '$150'],
      ['blue', 'NextClient: needs Square Plus or Premium', 'Usage'],
    ] },
    rows: [
      { h: 'The price that matters is the one that books', p: "Several AI receptionists start cheap, but their lowest plan only texts the caller your booking link. Compare the price of the plan that puts the appointment in your Square calendar. For Curivanta that's Starter at $49 by text, or Light at $99 by phone and text.",
        points: ['ReceptionAly: $79 Starter sends your link; live Square booking starts at $149', 'CallPad: $150 a month per location, all minutes included', 'Curivanta: $49 books by text, $99 adds AI phone answering'],
        art: { head: 'Books into Square, per month', tiles: [['$49', 'Curivanta, by text'], ['$99', 'Curivanta, calls too'], ['$149', 'ReceptionAly Pro'], ['$150', 'CallPad Basic']] } },
      { h: "Check what works on Square's free plan", p: "Many salons run Square Appointments Free. Some AI receptionists only book on Plus or Premium, and on the free plan they send you a booking request to finish by hand. Curivanta books the same way your Square online booking page does, so it works on the free plan.",
        points: ['Curivanta: books on Square Free', 'ReceptionAly: new bookings on Free; cancel and reschedule need Plus or Premium', 'NextClient: booking requests on Free; booking needs Plus or Premium'],
        art: { head: 'Text · Square Appointments Free', chat: [{ who: 'them', t: 'Can I get a trim Saturday morning?' }, { who: 'us', t: 'Maya has Saturday at 10:00 or 11:30. Which works?' }, { who: 'them', t: '10 please' }, { who: 'ok', t: 'Booked in Square: Sat 10:00 with Maya' }] } },
    ],
    after: (
      <>
        <section className="nx-sec nx-soft">
          <div className="nx-wrap">
            <div className="nx-head"><h2>Side by side</h2><p>From each company's own website, read December 14, 2026. Prices change, so check before you buy.</p></div>
            <div className="nx-tablewrap">
              <table className="nx-compare nx-qa">
                <thead><tr><th></th><th className="main">Curivanta</th><th>ReceptionAly</th><th>CallPad</th><th>NextClient</th></tr></thead>
                <tbody>{([
                  ['Lowest plan that books into Square', '$49 Starter (by text); $99 Light (by phone and text)', '$149 Pro ($79 Starter texts your booking link)', '$150 Basic, per location', 'Usage-based; see their site'],
                  ["Works on Square's free Appointments plan", 'Yes', 'New bookings yes; cancel and reschedule need Plus or Premium', 'Yes, per CallPad', 'Booking requests only; booking needs Plus or Premium'],
                  ['AI phone answering', 'Light: 30 min a month. Pro ($149): 200 min', 'Pro: 600 min. Max ($249): 1,500 min', 'All minutes included', 'Yes'],
                  ['Answers texts', 'Yes, on every plan', 'Yes', 'Replies to texts; WhatsApp and email too', 'Yes, with AI Texting on'],
                  ['Extra usage', 'Only up to a limit you choose', '$0.35 a minute, $0.05 a text', 'None: minutes included', 'Usage-based'],
                  ['Trial and setup', 'No setup fee; first month free', '7-day trial with 120 call minutes', 'A free first month', '7-day trial'],
                ] as [string, string, string, string, string][]).map(([k, c, r, cp, n]) => <tr key={k}><td><b>{k}</b></td><td className="main">{c}</td><td>{r}</td><td>{cp}</td><td>{n}</td></tr>)}</tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="nx-sec">
          <div className="nx-wrap">
            <div className="nx-head"><h2>When another tool is the better pick</h2><p>We'd rather you pick the right one.</p></div>
            <ul className="nx-notfit">
              <li><span><b>Your phone rings all day.</b> Curivanta's AI answers 30 minutes of calls a month on Light and 200 on Pro, then more only up to a limit you set. CallPad includes all minutes, and ReceptionAly's Pro includes 600.</span></li>
              <li><span><b>Clients message you on WhatsApp or email.</b> CallPad answers those too. Curivanta answers calls and texts.</span></li>
              <li><span><b>You want an app listed in Square's App Marketplace.</b> NextClient is listed there. Curivanta connects through your Square sign-in, but isn't listed yet.</span></li>
              <li><span><b>You're outside the US.</b> Curivanta's texting and numbers are US only for now.</span></li>
            </ul>
            <div className="nx-head" style={{ marginTop: 48 }}><h2>When Curivanta is the better pick</h2></div>
            <ul className="nx-notfit">
              <li><span><b>You want live Square booking for under $100.</b> $49 by text, $99 with AI phone answering.</span></li>
              <li><span><b>You're on Square's free plan.</b> Curivanta books there without an upgrade. On Light and Pro, clients can also move or cancel, within a cutoff you choose.</span></li>
              <li><span><b>You want more than the phone answered.</b> Returning clients are offered their usual stylist, every Square checkout can send a Google review request, and Cover the Chair texts a sick stylist's clients and moves them in one tap.</span></li>
              <li><span><b>Your clients text in Spanish.</b> Curivanta answers calls and texts in English and Spanish.</span></li>
            </ul>
          </div>
        </section>
      </>
    ),
    facts: [[I.cal, 'Books into Square', "On the free plan too"], [I.tag, 'From $49', 'Month to month'], [I.phone, 'Calls on Light', '$99, 30 minutes a month'], [I.chat, 'English + Spanish', 'Calls and texts']],
    faq: [
      ['What is the best AI receptionist for a salon on Square Appointments?', "It depends on how many calls you get. For live Square booking at the lowest price, and on Square's free plan, Curivanta books by text from $49 and by phone from $99. If your phone rings all day, CallPad ($150, all minutes included) or ReceptionAly Pro ($149, 600 minutes) include more call time."],
      ["Which AI receptionists work on Square's free Appointments plan?", "Curivanta books on Square's free plan, the same way your Square online booking page does. ReceptionAly makes new bookings on the free plan, but needs Plus or Premium to cancel and reschedule. CallPad says it works on the free plan. NextClient sends booking requests on the free plan and books on Plus or Premium."],
      ['How much does an AI receptionist for Square cost?', <>From each company's site in December 2026: Curivanta $49 (books by text) or $99 (phone and text), ReceptionAly $149 for live Square booking, CallPad $150 per location. NextClient is usage-based. Curivanta has no setup fee and the first month is free; see <Link to="/pricing">pricing</Link>.</>],
      ['Who wrote this comparison?', "Curivanta did, so read it knowing that. Every competitor fact comes from that company's own website, read on December 14, 2026, and we've said where another tool fits better. If something is out of date, email hello@curivanta.com and we'll fix it."],
      ['What should I test in a free trial?', 'Call as a new client and book with a named stylist; text to move an appointment; ask for a fully booked time; and check that every booking appears in Square right away, with the right service, stylist and length.'],
      ['Can I hear Curivanta before I sign up?', <>Yes. Call the demo salon, Glow Studio, at (949) 523-1889, or <a href="https://app.curivanta.com/try">hear it answer as your own salon</a>. More on <Link to="/square">Curivanta for Square</Link>.</>],
    ],
    next: [['/square', 'Curivanta for Square'], ['/best-ai-receptionist-salons', 'Choosing an AI receptionist'], ['/pricing', 'Pricing']],
    final: ['See if it fits your Square salon.', 'Connect Square in about a minute. Your monthly plan starts only when texting goes live.'],
  },

  locations: {
    title: 'Curivanta for salons with several locations | Curivanta',
    h1: 'All your salons in one login.',
    lede: 'Each location gets its own number, setup and plan. You switch between them in one app, and notifications tell you which salon they\'re for.',
    plan: 'Priced per location',
    art: { head: 'Your salons', list: [['green', 'Downtown · 6 booked today', 'Live'], ['green', 'Northside · 4 booked today', 'Live'], ['amber', 'Westlake · texting goes live soon', 'Setup']] },
    rows: [
      { h: 'Each location kept separate', p: 'Each salon keeps its own number, services, stylists, openings and reviews. Switch salons from the app, and get every location\'s notifications on one phone, titled with the salon\'s name.',
        art: { head: 'Notifications', list: [['blue', 'Downtown: Kim asked for a call back', '2m'], ['green', 'Northside: New 5-star Google review', '9m'], ['blue', 'Downtown: Booked Dana, Sat 10:00', '14m']] } },
      { h: 'Franchise sites work too', p: 'On a SalonUltimate franchise site with many stores, Curivanta finds each location by store number and address, so bookings and checkouts are always that location\'s.',
        art: { head: 'SalonUltimate', tiles: [['Store 3', 'matched by number'], ['ZIP', 'and phone'], ['Own', 'openings'], ['Own', 'checkouts']] } },
    ],
    facts: [[I.user, 'One login', 'Switch salons in the app'], [I.phone, 'Own number', 'Per location'], [I.chart, 'Own numbers', 'Home per salon'], [I.cal, 'Franchise ready', 'Store matching']],
    faq: [['How is it billed?', 'Per location: each salon has its own plan, so a busy location can be on Pro and a quiet one on Light.']],
    next: [['/pricing', 'Pricing'], ['/salons', 'Salons with a team']],
  },
};

export const ProductPage = ({ page }: { page: PageDef }) => {
  useSamplePage(page.title);
  return (
    <div className="nx">
      <NxNav start={page.start} />
      <main>
        <section className="nx-hero nx-hero-sm">
          <div className="nx-wrap nx-phero">
            <div>
              {page.plan && <p className="nx-plan">{page.plan}</p>}
              <h1>{page.h1}</h1>
              <p className="nx-lede">{page.lede}</p>
              {page.hero ?? (
                <div className="nx-ctas left">
                  <a className="nx-btn" href={START_URL}>Get started</a>
                  {page.ctas ?? <Link className="nx-btn nx-btn-ghost" to="/pricing">See pricing</Link>}
                </div>
              )}
              {page.fine && <p className="nx-fine">{page.fine}</p>}
              {page.badges && <div className="nx-hero-apps"><PlayBadge /></div>}
            </div>
            <div className="nx-phero-art"><ArtCard art={page.art} /></div>
          </div>
        </section>

        {page.lead}

        {page.extra}

        <section className="nx-sec">
          <div className="nx-wrap">
            {page.rows.map((r, i) => (
              <Fragment key={r.h}>
              {r.goal && <div className="nx-head nx-goalhead"><h2>{r.goal[0]}</h2><p>{r.goal[1]}</p></div>}
              <div className={'nx-frow' + (i % 2 ? ' flip' : '')} id={r.id}>
                <div>
                  {page.rows.some(x => x.goal) ? <h3 className="nx-frow-h">{r.h}</h3> : <h2>{r.h}</h2>}
                  <p>{r.p}</p>
                  {r.points && <ul className="nx-checks">{r.points.map(p => <li key={p}>{I.check}{p}</li>)}</ul>}
                  {r.note && <p className="nx-frow-note">{r.note}</p>}
                </div>
                <div className="nx-frow-art"><ArtCard art={r.art} /></div>
              </div>
              </Fragment>
            ))}
          </div>
        </section>

        {page.after}

        <section className="nx-wrap">
          <div className="nx-facts">
            {page.facts.map(([icon, h, p]) => <div key={h}><span className="nx-ic">{icon}</span><b>{h}</b><span>{p}</span></div>)}
          </div>
        </section>

        {page.price}

        <section className="nx-sec">
          <div className="nx-wrap nx-faq">
            <div><h2>Questions</h2><p>Anything else: <a href="mailto:hello@curivanta.com">hello@curivanta.com</a></p>
              <p className="nx-seealso">See also: {page.next.map(([to, label], i) => <span key={to}>{i > 0 && ' · '}<Link to={to}>{label}</Link></span>)}</p>
              {page.reads && <p className="nx-seealso">From the blog: {page.reads.map(([to, label], i) => <span key={to}>{i > 0 && ' · '}<Link to={to}>{label}</Link></span>)}</p>}</div>
            <div>{page.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
          </div>
        </section>

        <section className="nx-final">
          <div className="nx-wrap nx-final-in">
            <h2>{page.final?.[0] ?? 'Stop losing bookings to missed calls.'}</h2>
            <p>{page.final?.[1] ?? 'Set up in about 15 minutes. Your monthly plan starts only when texting goes live.'}</p>
            {page.finalCtas ?? <div className="nx-ctas"><a className="nx-btn" href={START_URL}>Get started</a>{page.ctas ?? <Link className="nx-btn nx-btn-ghost" to="/roi">Try the ROI calculator</Link>}</div>}
          </div>
        </section>
      </main>
      <NxFoot />
    </div>
  );
};

const NextPage = () => {
  const { slug = '' } = useParams();
  const page = PAGES[slug];
  return page ? <ProductPage page={page} /> : <NotFound />;
};

export default NextPage;
