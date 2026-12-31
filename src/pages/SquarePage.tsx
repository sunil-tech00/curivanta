import { useEffect, useState } from 'react';
import { ProductPage, type PageDef } from './NextPages';
import { I, START_URL, TRY_URL } from './next/Chrome';
import { Payback } from './next/Payback';
import { SampleCall, tryUrl } from './next/SampleCall';

// curivanta.com/square (2026-12-31, Sunil: lead with value like the home page: a full calendar, bookings that cover the
// plan, the home page's three goals, then how it connects). Facts from curivanta-app: app/providers/square.py
// (buyer-level booking, works on Square's free Appointments plan, follows the salon's online booking settings),
// app/visits.py (checkouts), app/reviews.py, app/cover.py, app/waitlist.py. No results here: no Square salon is live yet.
const FinalCtas = () => {
  const [href, setHref] = useState(TRY_URL);
  useEffect(() => setHref(tryUrl()), []);
  return (
    <div className="nx-ctas">
      <a className="nx-btn" href={START_URL}>Get started</a>
      <a className="nx-btn nx-btn-ghost" href={href} data-umami-event="try_preview" data-umami-event-where="square_final">Hear it as your salon</a>
    </div>
  );
};

const SQUARE: PageDef = {
  title: 'AI front desk for Square salons: books into Square Appointments | Curivanta',
  plan: 'Made for salons on Square Appointments',
  h1: 'Keep your Square calendar full.',
  lede: "When nobody can pick up, Curivanta answers the call or texts back within a minute. It knows your returning clients, so it offers their usual stylist and books them into Square Appointments. When a stylist calls out sick, it texts their clients and helps each one keep the time or pick another.",
  hero: <SampleCall page="square" />,
  fine: <>From $49/month · AI call answering on <a href={START_URL}>Light</a> and <a href={START_URL + '?plan=pro'}>Pro</a> · Works on Square's free Appointments plan · First month free</>,
  finalCtas: <FinalCtas />,
  art: { head: 'Incoming call', sub: '(949) 555-0142', call: [
    { who: 'caller', t: 'Hi, I need a haircut this weekend.' },
    { who: 'ai', t: "Hi Dana! Another women's cut with Maya? She has Saturday at ten or eleven." },
    { who: 'caller', t: 'Ten is perfect.' },
  ], done: 'Booked in Square: Dana, Sat 10:00 with Maya' },
  lead: <Payback />,
  rows: [
    { goal: ['Win the client', 'Someone wants an appointment and nobody can get to the phone. They still get an answer, and a time.'], h: 'A missed call can still be a booking', p: "Square doesn't answer your phone. Forward the calls you miss, and the caller gets a text within a minute. On Light and Pro the AI can pick up, answer their questions and book them while they're still on the line.",
      points: ['You keep your salon number', 'Solo stylists get a business number that rings their own cell', 'Left a voicemail? The text back answers what they said'],
      art: { head: 'New client · text', chat: [{ who: 'us', t: "Hi, it's Glow Studio. Sorry we missed your call! How can we help?" }, { who: 'them', t: 'Do you have anything Friday for a balayage?' }, { who: 'us', t: 'Yes! Jess has Friday at 11:00 or 2:30. Which works?' }, { who: 'them', t: '11 please' }, { who: 'ok', t: 'Booked in Square: balayage with Jess, Fri 11:00' }] } },
    { h: 'Your regulars book with one reply', p: 'Curivanta finds returning clients in Square by their phone number and offers their usual service with their usual stylist, at times that are really open.',
      points: ["Your services, prices and stylists come from Square", 'It checks the time again when it books, so nobody is double-booked', 'In English or Spanish, whichever the client uses'],
      art: { head: 'Sarah · text', chat: [{ who: 'them', t: 'Anything Saturday?' }, { who: 'us', t: 'Hi Sarah! Another root touch-up with Jess, like last time? She has 10:00 or 1:30.' }, { who: 'them', t: '10' }, { who: 'ok', t: 'Booked in Square: root touch-up with Jess' }] } },
    { h: 'Every visit is a chance at a Google review', p: 'People choose a salon by its reviews. After a Square checkout, the client gets a short text that names their stylist and carries your Google link.',
      points: ['You choose how many go out a day', "If something wasn't right, they just reply and you hear about it", 'A reply is drafted for each new review, and you approve it'],
      art: { head: 'Dana · after the visit', chat: [{ who: 'note', t: 'Checkout in Square · cut and color with Maya' }, { who: 'us', t: "Hi Dana, hope your visit with Maya at Glow Studio was a hit! A quick Google review would mean the world to us: g.page/r/glow If anything was not perfect, just reply here. We'll make it right." }, { who: 'them', t: 'Done, thank you!' }] } },
    { goal: ['Save the day', 'A stylist is sick, or a client needs to change plans. The texting back and forth is done for you.'], id: 'cover', h: 'Keep the day when someone calls out sick', p: "Pick the stylist, or yourself, and the day. Curivanta reads the day's Square bookings and texts each client. When they say yes, it moves the appointment in Square.",
      points: ['Offers another stylist who is free, or another day', "The stylist's times aren't offered while they're out"],
      note: 'Cover the Chair is on every plan from $49, with Square connected.',
      art: { head: "Maya's appointments · today", list: [['green', 'Ava · haircut · Sam is free', '10:00 AM'], ['green', "Noah · men's cut · Jordan is free", '11:30 AM'], ['amber', 'Leo · cut and color · nobody free', '2:00 PM']] } },
    { h: 'Fill the spot when someone cancels', p: 'When no open time works, Curivanta offers to text the client if one opens up. When a spot opens in Square, it asks one client at a time and books the one who says yes.',
      points: ['Whoever has waited longest is asked first', 'No answer in 10 minutes, and the next client gets the offer'],
      note: 'Catch the Opening, your waitlist, is on every plan from $49, with Square connected.',
      art: { head: 'Priya · text', chat: [{ who: 'us', t: "Hi, it's Glow Studio. A spot just opened for Priya: Saturday at 11:30 AM with Maya. Want it? Reply YES in the next 10 minutes and we'll book it if it's still open." }, { who: 'them', t: 'Yes please' }, { who: 'ok', t: 'Booked in Square: Sat 11:30 with Maya' }] } },
    { goal: ['Know your numbers', 'See how the salon did without driving over or asking anyone.'], h: 'Yesterday in one email each morning', p: 'See the calls that came in, how many were texted back, what was booked and which clients still need you. Everything is in the app too, on each client\'s own page.',
      points: ["Every Square checkout is added to the client's history", 'A phone notification when something needs you'],
      art: { head: 'Glow Studio · yesterday (sample)', tiles: [['14', 'calls'], ['5', 'missed, texted back'], ['3', 'booked for you'], ['2', 'new Google reviews']] } },
  ],
  after: (
    <section className="nx-sec nx-soft" id="first-week">
      <div className="nx-wrap">
        <div className="nx-head"><h2>Your first week</h2><p>No password to share and no new booking system. Curivanta books the way your Square online booking page does, so it follows the rules you've already set.</p></div>
        <ol className="nx-timeline">
          <li><small>Day 1 · about 15 minutes</small><h3>Sign up and connect Square</h3><p>Choose Square, sign in and tap Allow. You can remove the access from your Square account any time.</p></li>
          <li><small>Day 1</small><h3>We bring in your menu and team</h3><p>Services, prices, lengths and the stylists clients can book online come from Square. Nothing to type.</p></li>
          <li><small>Same day</small><h3>Your number works for calls</h3><p>Answer in the app, and voicemails arrive as text. Salons forward the calls they miss.</p></li>
          <li><small>A few days later</small><h3>Texting goes live</h3><p>Once the phone carriers approve your number, text-back, booking and review requests switch on. Your plan starts then, and the first month is free.</p></li>
        </ol>
      </div>
    </section>
  ),
  facts: [[I.cal, 'Books straight in', 'No second calendar'], [I.bolt, 'Free plan is fine', 'No Appointments Plus needed'], [I.scissors, 'Cover the Chair', "Reads the day's bookings"], [I.star, 'Every checkout', 'History and review requests']],
  faq: [
    ['Does Curivanta work with Square Appointments?', "Yes. Curivanta connects to your Square account, recognizes returning clients by their phone number, reads your real openings, and books appointments into Square Appointments by text, and by phone on Light and Pro. Light includes 30 minutes a month of AI phone answering, Pro includes 200. Bookings appear in your Square calendar like any online booking."],
    ["Does it work on Square's free Appointments plan?", "Yes. Curivanta books the same way your Square online booking page does, which works on the free plan. You don't need Appointments Plus or Premium. Your Square online booking needs to be turned on."],
    ['Which services and stylists can the AI book?', "The ones you've set as bookable online in Square. It follows your online booking rules too, such as how far ahead clients can book, so it never offers something your booking page wouldn't."],
    ['Will clients get double-booked?', "No. The AI checks your live Square availability before offering a time and again when it books. If the slot was taken in the meantime, it tells the client and offers another time."],
    ['Can it text back missed calls for my Square salon?', "Yes. Forward the calls you miss to your Curivanta number and callers get a text within about a minute. Solo stylists can use Curivanta's business number instead, which rings their own cell."],
    ['Does it send Google review requests after Square checkouts?', "Yes. After each completed checkout, Curivanta can text the client about an hour later with your Google review link. Everyone gets the link, you choose how many go out a day, and nobody is asked more than once in 90 days."],
    ['Do I need anything besides Square?', "No new hardware or booking system. You keep running your salon in Square; Curivanta adds the AI receptionist: texting in English and Spanish, missed-call text-back, review requests naming the stylist, and, on Light and Pro, phone answering."],
    ['How much does it cost?', "Starter is $49 a month for solo stylists, without AI call answering. Light is $99 for salons with a team and includes 30 minutes a month of AI phone answering. Pro is $149 with 200 minutes. There's no setup fee, your first month is free, and the monthly plan starts only when your texting goes live."],
  ],
  next: [['/best-ai-receptionist-square', 'Four AI receptionists for Square, compared with prices'], ['/cover-the-chair', 'Cover the Chair'], ['/salonultimate', 'SalonUltimate']],
  final: ['Ready to keep your Square calendar full?', 'Set up in about 15 minutes. Your monthly plan starts only when texting goes live.'],
};

const SquarePage = () => <ProductPage page={SQUARE} />;
export default SquarePage;
