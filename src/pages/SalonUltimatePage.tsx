import { useEffect, useRef, useState } from 'react';
import { ProductPage, type PageDef } from './NextPages';
import { I, START_URL, TRY_URL } from './next/Chrome';
import { SampleCall, tryUrl } from './next/SampleCall';

// curivanta.com/salonultimate (rewritten 2026-12-05, Sunil: show a SalonUltimate owner what only Curivanta does, not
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
  h1: 'The front desk that knows your SalonUltimate clients.',
  lede: "Curivanta connects to SalonUltimate. When a client calls or texts, it looks up their number and sees who they are, who they usually see and when they're booked next. Bookings go into the same appointment book your front desk uses.",
  // Get started = Light (the sign-up default); Pro has its own link. Same plans and minutes as /pricing.
  // Ad traffic (TX, 2026-12-08): talk to the demo AI first, then the preview; signing up is the second step (nav, the end).
  hero: <SampleCall page="salonultimate" />,
  fine: <>Light $99/month includes 30 minutes a month of calls answered by the AI · <a href={START_URL + '?plan=pro'}>Pro $149/month</a> includes 200 · No setup fee, first month free</>,
  finalCtas: <FinalCtas />,
  art: { el: <HeroArt /> },
  rows: [
    { h: 'Recognizes clients by their phone number', p: "When a call or text comes in, Curivanta looks the number up in SalonUltimate. It sees the names on that phone, the last year of visits, who each person usually sees and anything already booked, so clients don't have to repeat themselves.",
      points: ['A family on one phone: it books the person they ask about', 'Texts, and calls the AI answers (Light and Pro)', 'Numbers that had no name in your app get one'],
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
    { h: 'Their usual stylist, offered first', p: 'Returning clients are offered their usual service with their usual stylist, so most book with one reply. The times come from your SalonUltimate online booking, so only open times are offered.',
      points: ['By text, or by phone when the AI answers', 'If they ask for a different stylist, it checks that stylist', 'In English or Spanish, whichever the client uses'],
      art: { head: 'Sarah · text', chat: [{ who: 'them', t: 'Anything Saturday?' }, { who: 'us', t: 'Hi Sarah! Another root touch-up with Jess, like last time? She has 10:00 or 1:30.' }, { who: 'them', t: '10' }, { who: 'ok', t: 'Booked in SalonUltimate: root touch-up with Jess' }] } },
    { h: 'Bookings show up in SalonUltimate', p: 'The booking goes into SalonUltimate with the client, service and stylist, and your front desk sees it like any other booking. New clients are saved with their phone number, so they are recognized next time.',
      points: ['Your front desk keeps working in SalonUltimate', 'A notification for every booking', 'Nothing booked until the client says yes'],
      art: { head: 'Booked by Curivanta · Saturday', list: [['green', 'Dana Reyes · cut and color with Maya', '10:00 AM'], ['green', 'Sarah Whitman · root touch-up with Jess', '1:30 PM'], ['green', 'New client: Priya N. · blowout with Sam', '3:15 PM']] } },
    { h: 'Clients can move or cancel, if you allow it', p: 'Turn this on and clients can move or cancel their own appointments by text or phone. You set the cutoff: 24 hours, or the same day up to 4, 2 or 1 hour before. Anything later goes to your front desk.',
      points: ["Only the client's own appointments", 'A move books the new time first, then cancels the old one', 'The client says yes before anything changes'],
      art: { head: 'Mark · text', chat: [{ who: 'them', t: 'Can I move my appointment to next week?' }, { who: 'us', t: "Sure! You're booked for a men's cut Thursday at 3:30 with Sam. Sam has next Tuesday at 4:00 or next Thursday at 3:30. Which works?" }, { who: 'them', t: 'Next Thursday' }, { who: 'ok', t: 'Moved in SalonUltimate: next Thursday, 3:30 PM' }] } },
    { h: 'A waitlist that fills open spots', p: "When the open times don't work, Curivanta offers to text the client if something opens up. It watches your SalonUltimate online booking, asks one client at a time, and books the one who says yes.",
      points: ['Whoever has waited longest is asked first', 'No answer in 10 minutes, and the next client gets the offer'],
      note: 'The waitlist is on every plan from $49, with SalonUltimate connected.',
      art: { head: 'Priya · text', chat: [{ who: 'us', t: "Hi, it's Glow Studio. A spot just opened for Priya: Saturday at 11:30 AM with Maya. Want it? Reply YES in the next 10 minutes and we'll book it if it's still open." }, { who: 'them', t: 'Yes please' }, { who: 'ok', t: 'Booked in SalonUltimate: Sat 11:30 with Maya' }] } },
    { h: 'The text back answers the voicemail', p: 'When someone leaves a voicemail, the text they get back answers what they said. If you let clients cancel, the text asks them to confirm and then cancels it in SalonUltimate. Otherwise it goes to Needs you with what to do.',
      art: { head: 'Voicemail · 8:12 AM', chat: [
        { who: 'note', t: '"Hi, it\'s Rosa. I have a color at 3:30 today but I\'m sick and can\'t make it."' },
        { who: 'us', t: "Hi, this is Glow Studio. So sorry you're not feeling well, Rosa! We got your message about your 3:30 today and will let the team know." },
        { who: 'ok', t: "Needs you: cancel Rosa's 3:30 PM today, wants to rebook" },
      ] } },
    { h: 'When a stylist calls out sick', id: 'cover', p: 'Pick the stylist and the day. Curivanta pulls her appointments from SalonUltimate, finds who else is free for the same service, and texts each client. When a client replies, the AI moves or cancels the appointment once they say yes.',
      points: ['A family on one phone gets one text', "Her times aren't offered while she's out"],
      note: 'Cover the Chair is on every plan from $49, with SalonUltimate connected.',
      art: { head: "Maya's appointments · today", list: [['green', 'Ava · haircut · Sam is free', '10:00 AM'], ['green', "Noah · men's cut · Jordan is free", '11:30 AM'], ['amber', 'Leo · cut and color · nobody free', '2:00 PM']] } },
    { h: 'Checkouts build the client history', p: "Curivanta reads your SalonUltimate checkouts during the day. Each one is added to the client's history, which is how it knows their usual stylist and how often they come in. A checkout can also send a review request that mentions their stylist.",
      points: ["If something wasn't right, the client just replies and you hear about it", 'You choose how many review requests go out a day'],
      art: { head: 'Dana · after the visit', chat: [{ who: 'note', t: 'Checkout in SalonUltimate · cut and color with Maya' }, { who: 'us', t: 'Hi Dana, hope your visit with Maya at Glow Studio was a hit! A quick Google review would mean the world to us: g.page/r/glow If anything was not perfect, just reply here. We\'ll make it right.' }, { who: 'them', t: 'Done, thank you!' }] } },
  ],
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
