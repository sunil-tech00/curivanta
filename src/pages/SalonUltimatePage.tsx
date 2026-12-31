import { useEffect, useRef, useState } from 'react';
import { ProductPage, type PageDef } from './NextPages';
import { I, START_URL, TRY_URL } from './next/Chrome';
import { Payback } from './next/Payback';
import { SampleCall, tryUrl } from './next/SampleCall';

// curivanta.com/salonultimate (2026-12-31, Sunil: lead with value like the home page, not features: full book, proof,
// bookings that cover the plan, then the home page's three goals; how it connects comes after).
// (Rewritten 2026-12-05, Sunil: show a SalonUltimate owner what only Curivanta does, not
// the missed-call/AI-receptionist pitch every front desk makes). Each claim follows curivanta-app:
// booking.known (the caller's names, upcoming and past year of appointments, usual stylist, from the first words),
// client_names (names for numbers; kids salons get "<name>'s family"), booking.move/cancel + features "changes" and
// "change_hours" (24 h by default, same day 4/2/1 h), voicemail.py (the voicemail answered in the first text),
// cover.py, visits.py, su_invites.py, online_booking.py, golive carrier_check, preview.py (real BookedBy openings).

// The Meta ad "She called. It booked." (video/out/ad-she-called-4x5.mp4, 2026-12-03): the AI answers, checks openings,
// and the booking lands in the appointment book. In the hero (Sunil, 2026-12-05): plays muted while in view, tap for sound.
const BookedVideo = () => {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.4 });
    o.observe(v);
    return () => o.disconnect();
  }, []);
  return (
    <figure className="nx-su-fig">
      <video ref={ref} className="nx-su-video" muted playsInline loop controls preload="metadata"
        poster="/video/she-called-booked-4x5-poster.jpg"
        aria-label="A 19-second example at a sample salon: the AI answers a call, checks openings and books into the appointment book.">
        <source src="/video/she-called-booked-4x5.mp4" type="video/mp4" />
      </video>
      <figcaption>A call answered and booked into the appointment book, in 19 seconds. Tap for sound.</figcaption>
    </figure>
  );
};

// The hero: the ad video, with what Curivanta found in SalonUltimate for that caller beside it (same caller, Dana Reyes,
// women's cut with Maya, as in the video).
const HeroArt = () => (
  <div className="nx-su-hero">
    <BookedVideo />
    <div className="nx-card nx-su-float" aria-label="What Curivanta found in SalonUltimate for this caller">
      <div className="nx-card-h">{I.phone}Incoming call · (949) 555-0142</div>
      <div className="nx-su-found">
        <p className="nx-su-k">Found in SalonUltimate</p>
        <ul>
          <li><b>Dana Reyes</b><span>client since 2023</span></li>
          <li><b>Usual</b><span>women's cut with Maya</span></li>
          <li><b>Last visit</b><span>Oct 14</span></li>
        </ul>
      </div>
    </div>
  </div>
);

// The closing buttons: the preview first (it carries this browser's id so the funnel follows), sign-up second.
const FinalCtas = () => {
  const [href, setHref] = useState(TRY_URL);
  useEffect(() => setHref(tryUrl()), []);
  return (
    <div className="nx-ctas">
      <a className="nx-btn" href={href} data-umami-event="try_preview" data-umami-event-where="salonultimate_final">Hear it as your salon</a>
      <a className="nx-btn nx-btn-ghost" href={START_URL}>Get started</a>
    </div>
  );
};

const SALONULTIMATE: PageDef = {
  title: 'AI front desk for SalonUltimate salons | Curivanta',
  plan: 'Made for SalonUltimate salons',
  h1: 'Keep your SalonUltimate book full.',
  lede: "When nobody can pick up, Curivanta answers the call or texts back within a minute. It already knows your SalonUltimate clients, so it offers their usual stylist and books them into your appointment book. When a stylist calls out sick, it texts their clients and helps each one keep the time or pick another.",
  // Get started = Light (the sign-up default); Pro has its own link. Same plans and minutes as /pricing.
  // Ad traffic (TX, 2026-12-08): talk to the demo AI first, then the preview; signing up is the second step (nav, the end).
  hero: <SampleCall page="salonultimate" />,
  fine: <>Light $99/month includes 30 minutes a month of calls answered by the AI · <a href={START_URL + '?plan=pro'}>Pro $149/month</a> includes 200 · No setup fee, first month free</>,
  finalCtas: <FinalCtas />,
  art: { el: <HeroArt /> },
  rows: [
    { goal: ['Win the client', 'Someone wants an appointment and nobody can get to the phone. They still get an answer, and a time.'], h: "A missed call can still be a booking", p: "The AI answers, or a text goes out within a minute. It looks the number up in SalonUltimate first, so a regular hears their own name and their usual stylist, and doesn't have to call another salon.",
      points: ["The AI answers calls on Light and Pro; every plan texts back", "A family on one phone: it books the person they ask about", "Left a voicemail? The text back answers what they said"],
      art: { su: {
        head: 'Incoming call · (571) 555-0142',
        rows: [['Dana Reyes', 'client since 2023'], ['Usual', "women's cut with Maya, about every 8 weeks"], ['Last visit', 'Oct 14 with Maya']],
        call: [
          { who: 'caller', t: 'Hi, I need a haircut this weekend.' },
          { who: 'ai', t: "Hi Dana! Another women's cut with Maya? She has Saturday at ten or eleven." },
          { who: 'caller', t: 'Ten is perfect.' },
        ],
        done: 'Booked in SalonUltimate: Dana, Sat 10:00 with Maya',
      } } },
    { h: "Your regulars book with one reply", p: "Returning clients are offered their usual service with their usual stylist, at times that are really open. They can do it at 9 PM from the couch, and nobody at your desk has to stop for it.",
      points: ["Real open times from your SalonUltimate online booking", "In English or Spanish, whichever the client uses"],
      art: { head: 'Sarah · text', chat: [{ who: 'them', t: 'Anything Saturday?' }, { who: 'us', t: 'Hi Sarah! Another root touch-up with Jess, like last time? She has 10:00 or 1:30.' }, { who: 'them', t: '10' }, { who: 'ok', t: 'Booked in SalonUltimate: root touch-up with Jess' }] } },
    { h: "New clients land in your book too", p: "A first-time caller gets the same quick answer. The booking goes into SalonUltimate with the client, service and stylist, and their phone number is saved so they're a regular the next time they call.",
      points: ["Your front desk keeps working in SalonUltimate", "A notification for every booking"],
      art: { head: 'Booked by Curivanta · Saturday', list: [['green', 'Dana Reyes · cut and color with Maya', '10:00 AM'], ['green', 'Sarah Whitman · root touch-up with Jess', '1:30 PM'], ['green', 'New client: Priya N. · blowout with Sam', '3:15 PM']] } },
    { h: "Every visit is a chance at a Google review", p: "People choose a salon by its reviews. After a SalonUltimate checkout, the client gets a short text that names their stylist and carries your Google link.",
      points: ["You choose how many go out a day", "If something wasn't right, they just reply and you hear about it", "A reply is drafted for each new review, and you approve it"],
      art: { head: 'Dana · after the visit', chat: [{ who: 'note', t: 'Checkout in SalonUltimate · cut and color with Maya' }, { who: 'us', t: 'Hi Dana, hope your visit with Maya at Glow Studio was a hit! A quick Google review would mean the world to us: g.page/r/glow If anything was not perfect, just reply here. We\'ll make it right.' }, { who: 'them', t: 'Done, thank you!' }] } },
    { goal: ['Save the day', 'A stylist is sick, or a client needs to change plans. The texting back and forth is done for you.'], id: 'cover', h: "Keep the day when a stylist calls out sick", p: "Pick the stylist and the day. Curivanta reads their appointments from SalonUltimate, finds who else is free for the same service and texts each client. When they say yes, it moves the appointment.",
      points: ["A family on one phone gets one text", "The stylist's times aren't offered while they're out"],
      note: "Cover the Chair is on every plan from $49, with SalonUltimate connected.",
      art: { head: "Maya's appointments · today", list: [['green', 'Ava · haircut · Sam is free', '10:00 AM'], ['green', "Noah · men's cut · Jordan is free", '11:30 AM'], ['amber', 'Leo · cut and color · nobody free', '2:00 PM']] } },
    { h: "Fill the spot when someone cancels", p: "When no open time works, Curivanta offers to text the client if one opens up. When a spot opens, it asks one client at a time and books the one who says yes.",
      points: ["Whoever has waited longest is asked first", "No answer in 10 minutes, and the next client gets the offer"],
      note: "The waitlist is on every plan from $49, with SalonUltimate connected.",
      art: { head: 'Priya · text', chat: [{ who: 'us', t: "Hi, it's Glow Studio. A spot just opened for Priya: Saturday at 11:30 AM with Maya. Want it? Reply YES in the next 10 minutes and we'll book it if it's still open." }, { who: 'them', t: 'Yes please' }, { who: 'ok', t: 'Booked in SalonUltimate: Sat 11:30 with Maya' }] } },
    { h: "A client who can't make it picks another time", p: "Turn this on and clients can move or cancel their own appointment by text or phone, without waiting for someone to pick up. You find out early, while there's still time to fill the spot.",
      points: ["You set the cutoff: 24 hours, or the same day up to 4, 2 or 1 hour before", "A move books the new time first, then cancels the old one"],
      art: { head: 'Mark · text', chat: [{ who: 'them', t: 'Can I move my appointment to next week?' }, { who: 'us', t: "Sure! You're booked for a men's cut Thursday at 3:30 with Sam. Sam has next Tuesday at 4:00 or next Thursday at 3:30. Which works?" }, { who: 'them', t: 'Next Thursday' }, { who: 'ok', t: 'Moved in SalonUltimate: next Thursday, 3:30 PM' }] } },
    { goal: ['Know your numbers', 'See how the salon did without driving over or asking anyone.'], h: "See the day's sales after closing", p: "Owners on Light and Pro get the day's sales 30 minutes after closing, the month so far, and the same days last year. The Sales page shows where the month is heading, while you can still do something about it.",
      points: ["Read from SalonUltimate's own sales report, so the numbers match", 'Yesterday in one email each morning, with what still needs you', "On Pro, each person's hours, sales and tips for the pay period"],
      art: { head: 'Glow Studio · sample numbers', tiles: [['$2,140', 'sales today'], ['31', 'visits'], ['$38,400', 'month so far'], ['+6%', 'vs last year']] } },
  ],
  // All six live salons were on SalonUltimate, so these are the home page's totals (HomeNext.tsx says how they were counted).
  lead: (
    <>
      <section className="nx-statband">
        <div className="nx-wrap"><div className="nx-statpanel">
          <p className="nx-statband-h">At salons on SalonUltimate, as of December 25</p>
          <div className="nx-statcards">
            <div><b><small>Over</small> 100</b><span>appointments booked by the assistant</span></div>
            <div><b><small>Over</small> 300</b><span>missed calls texted back</span></div>
            <div><b><small>Over</small> 100</b><span>calls answered by the AI</span></div>
            <div><b><small>Over</small> 45</b><span>new 5-star Google reviews</span></div>
          </div>
        </div></div>
      </section>
      <Payback />
    </>
  ),
  after: (
    <section className="nx-sec nx-soft" id="first-week">
      <div className="nx-wrap">
        <div className="nx-head"><h2>Your first week</h2><p>You don't share your password or install anything. Your staff keeps using SalonUltimate the same way.</p></div>
        <ol className="nx-timeline">
          <li><small>Day 1 · about 15 minutes</small><h3>Sign up and add one receptionist</h3><p>In SalonUltimate, add a new employee named Curivanta Assistant with the email we give you. On the Employment tab, under Security, set Role to Receptionist and Remote Access to Full, then Save. We accept the invite for you.</p></li>
          <li><small>Day 1</small><h3>We import your menu</h3><p>Your services, prices and stylists, and live openings from your SalonUltimate online booking. On a franchise site, we find your store.</p></li>
          <li><small>Same day</small><h3>Your number works for calls</h3><p>Answer in the app, and voicemails arrive as text. You forward the calls you miss to your Curivanta number.</p></li>
          <li><small>A few days later</small><h3>Texting goes live</h3><p>Once the phone carriers approve your number and a real test text gets through, text-back, booking, AI call answering and review requests switch on. Your plan starts then, and the first month is free.</p></li>
        </ol>
        <p className="nx-center nx-su-help">Stuck on a step? Email <a href="mailto:hello@curivanta.com">hello@curivanta.com</a> and a real person helps you finish. To disconnect later, remove the receptionist in SalonUltimate.</p>
      </div>
    </section>
  ),
  facts: [[I.user, 'Known by phone', 'Name, usual stylist, next visit'], [I.cal, 'Books straight in', 'No second calendar'], [I.scissors, 'Cover the Chair', "Reads the day's book"], [I.star, 'Every checkout', 'History and review requests']],
  faq: [
    ['Is this SalonUltimate\'s own AI?', "No. Curivanta is an independent AI front desk built for SalonUltimate salons, by a salon owner who runs SalonUltimate in his own salons. It connects as a receptionist login and works inside your appointment book: it knows who is calling, books, moves and cancels, covers a stylist's day and asks for reviews after checkout."],
    ['Does Curivanta book directly into SalonUltimate?', 'Yes. It books straight into your SalonUltimate appointment book by text, and by phone when the AI answers. Your staff sees the booking like any other; there is no second calendar.'],
    ['What does Curivanta read from SalonUltimate?', 'Your services, prices and stylists, live openings from your SalonUltimate online booking, and your checkouts. When a number calls or texts, it looks up the clients on that phone: their names, their appointments coming up and from the past year, and who they usually see. It changes an appointment only when the client asks and says yes.'],
    ['How does it know a returning client?', "By their phone number. SalonUltimate already has it, so Curivanta knows the names on that phone, each person's usual service and stylist, and what's booked. If a family shares one phone, it books the person they ask about."],
    ['How does Curivanta connect to SalonUltimate?', "You add Curivanta's email address as a Receptionist in SalonUltimate, like adding a new front-desk employee. No owner password is shared, and you can remove that employee any time to disconnect."],
    ['Where do the openings come from?', 'From your SalonUltimate online booking (BookedBy), the same live openings your clients see when they book online. Curivanta finds and sets that up for you.'],
    ['Can clients move or cancel by themselves?', 'Only if you switch it on, and only their own appointments. You choose the cutoff: 24 hours, or same day up to 4, 2 or 1 hour before. Anything closer goes to your front desk.'],
    ['We run several locations on one franchise site. Does that work?', 'Yes. Curivanta picks your location by store number, ZIP code and phone number, so each location has its own setup, openings, bookings and checkouts.'],
    ['Can I hear it before I sign up?', 'Yes. Tap Try a sample call at the top to talk to our demo salon in your browser. Or find your salon on our preview page and call: the AI answers as your salon. If your salon books online through SalonUltimate, it offers your real open times. Nothing is booked during a preview.'],
    ['Is anyone actually using it on SalonUltimate?', "Yes. Curivanta runs every day in our founder's own SalonUltimate salons: texting clients, booking into SalonUltimate, sending review requests and answering calls."],
    ['Can I see my sales without opening SalonUltimate?', "Yes, on Light and Pro. Every night, 30 minutes after closing, owners get the day's sales, the month so far and the same days last year, and the Sales page shows where the month will likely end. On Pro, payroll data too: each person's hours, sales and tips for the pay period. Curivanta reads SalonUltimate's own sales report, so the numbers match."],
    ['Can I ask Claude or ChatGPT about my salon?', 'Yes, on Pro. Connect your AI app once and ask about calls, clients, reviews, openings, sales and payroll in your own words. It changes things only after you say yes.'],
    ['How much does it cost?', "Light is $99 a month for salons with a team and includes 30 minutes a month of calls answered by the AI. Pro is $149 a month with 200 minutes, for salons that want the AI answering most missed calls. Starter is $49 for solo stylists, without AI call answering. There's no setup fee, your first month is free, and the monthly plan starts only when your texting goes live."],
  ],
  next: [['/numbers', 'Sales forecast and payroll data'], ['/cover-the-chair', 'Cover the Chair'], ['/mcp', 'Connect your AI']],
  final: ['Hear it answer as your own SalonUltimate salon.', 'Find your salon and call: the AI answers with your name, services and real open times. Free, nothing is booked. When you\'re ready, setup is adding one receptionist.'],
};

const SalonUltimatePage = () => <ProductPage page={SALONULTIMATE} />;
export default SalonUltimatePage;
