import IntegrationPage, { type Integration } from './IntegrationPage';
import { useIsNew } from './next/Chrome';

// curivanta.com/square. Facts from curivanta-app: app/providers/square.py (buyer-level booking, works on Square's free
// Appointments plan, follows the salon's online booking settings), app/visits.py (checkouts), app/reviews.py.
const SQUARE: Integration = {
  key: 'square',
  title: 'AI receptionist for Square salons: books into Square Appointments | Curivanta',
  kicker: 'Curivanta for Square',
  h1: <>The AI receptionist that books straight into <em>Square Appointments</em>.</>,
  sub: "Curivanta texts back every missed call, answers your clients' texts around the clock, and books them into your Square Appointments calendar, with the real openings your clients would see online. On Light and Pro, it answers the phone when you can't. Every Square checkout adds the client to your list and can send a Google review request.",
  does: ['Books into Square Appointments', "Works on Square's free plan", 'Knows returning clients by phone', 'Texts in English and Spanish', 'Texts back missed calls', 'Review requests that name the stylist', 'Answers calls on Light and Pro'],
  points: [
    { h: 'Books into your Square calendar', p: "The AI checks your real Square openings, offers only times that are free, confirms with the client, and books the appointment. It shows up in Square Appointments like any online booking, and the client is found or added in your Square customers." },
    { h: "Knows your services and stylists", p: "Your services, prices, lengths and team come straight from Square. Clients' own words (\"boys cut\", \"trim\") are matched to your menu, and returning clients are offered their usual service with their usual stylist." },
    { h: 'Every checkout counts', p: "Each completed Square checkout is saved to the client's history: who came in, the service and the stylist. That builds your client list and visit counts, and can trigger a Google review request about an hour later that names the stylist they saw." },
    { h: 'Missed calls become bookings', p: "Square doesn't answer your phone. Forward the calls you miss to Curivanta: the caller gets a text within about a minute, and on Light and Pro the AI picks up, answers questions and books by voice." },
    { h: 'A waitlist that texts back', p: "When the open times don't work, the AI offers to text the client if something opens up. When a spot comes free in Square, it asks one client at a time and books the one who says yes. On every plan from $49." },
    { h: 'Cover the Chair: someone out sick', p: "Pick the stylist, or yourself, and the day. Curivanta reads the day's Square bookings, texts each client, and the AI moves or cancels each appointment in Square once they say yes. On every plan from $49." },
  ],
  stepsTitle: 'Connect Square in about a minute',
  stepsLede: "No passwords to share and no new booking system. Curivanta books the same way your Square online booking page does, so it follows the rules you've already set there.",
  steps: [
    { h: 'Sign in to Square and tap Allow', p: "On the booking step of setup, choose Square, sign in, and allow Curivanta. You can remove its access from your Square account any time.", t: 'About 1 minute' },
    { h: 'We bring in your menu and team', p: 'Services, prices, lengths and the stylists clients can book online come in from Square automatically. Nothing to type.', t: 'Automatic' },
    { h: 'Texting goes live', p: 'We register your number with the phone carriers. Once they approve, usually within a few days, text-back, AI booking and review requests switch on.', t: 'A few days' },
  ],
  faq: [
    { q: 'Does Curivanta work with Square Appointments?', a: "Yes. Curivanta connects to your Square account, recognizes returning clients by their phone number, reads your real openings, and books appointments into Square Appointments by text, and by phone on Light and Pro. Light includes 30 minutes a month of AI phone answering, Pro includes 200. Bookings appear in your Square calendar like any online booking." },
    { q: "Does it work on Square's free Appointments plan?", a: "Yes. Curivanta books the same way your Square online booking page does, which works on the free plan. You don't need Appointments Plus or Premium. Your Square online booking needs to be turned on." },
    { q: 'Which services and stylists can the AI book?', a: "The ones you've set as bookable online in Square. It follows your online booking rules too, such as how far ahead clients can book, so it never offers something your booking page wouldn't." },
    { q: 'Will clients get double-booked?', a: "No. The AI checks your live Square availability before offering a time and again when it books. If the slot was taken in the meantime, it tells the client and offers another time." },
    { q: 'Can it text back missed calls for my Square salon?', a: "Yes. Forward the calls you miss to your Curivanta number and every caller gets a text within about a minute. Solo stylists can use Curivanta's business number instead, which rings their own cell." },
    { q: 'Does it send Google review requests after Square checkouts?', a: "Yes. After each completed checkout, Curivanta can text the client about an hour later with your Google review link. Everyone gets the link, you choose how many go out a day, and nobody is asked more than once in 90 days." },
    { q: 'Do I need anything besides Square?', a: "No new hardware or booking system. You keep running your salon in Square; Curivanta adds the AI receptionist: texting in English and Spanish, missed-call text-back, review requests naming the stylist, and, on Light and Pro, phone answering." },
    { q: 'How much does it cost?', a: "Starter is $49 a month for solo stylists, without AI call answering. Light is $99 for salons with a team and includes 30 minutes a month of AI phone answering. Pro is $149 with 200 minutes. There's no setup fee, your first month is free, and the monthly plan starts only when your texting goes live." },
  ],
  other: { to: '/salonultimate', label: 'SalonUltimate' },
  compare: { to: '/best-ai-receptionist-square', label: 'Four AI receptionists for Square, compared with prices →' },
};

// The /new preview's wording (2026-11-22): no "every", and a detail of its own (free plan, sign-in connect). The live
// page keeps its wording until the switch-over.
const fix = (s: string) => s.replace('texts back every missed call', 'texts back the calls you miss').replace('and every caller gets a text', 'and callers get a text');
const SQUARE_NEW: Integration = {
  ...SQUARE,
  sub: fix(SQUARE.sub).replace('Every Square checkout', "It works on Square's free Appointments plan, and you connect it by signing in to Square: no password to share. Every Square checkout"),
  faq: SQUARE.faq.map(f => ({ ...f, a: fix(f.a) })),
  other: { to: '/salonultimate', label: 'SalonUltimate' },
};

const SquarePage = () => <IntegrationPage page={useIsNew() ? SQUARE_NEW : SQUARE} />;
export default SquarePage;
