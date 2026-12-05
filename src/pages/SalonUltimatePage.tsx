import { useEffect, useRef } from 'react';
import { ProductPage, type PageDef } from './NextPages';
import { I, TRY_URL } from './next/Chrome';

// curivanta.com/salonultimate (rewritten 2026-12-05, Sunil: show a SalonUltimate owner what only Curivanta does, not
// the missed-call/AI-receptionist pitch every front desk makes). Each claim follows curivanta-app:
// booking.known (the caller's names, upcoming and past year of appointments, usual stylist, from the first words),
// client_names (names for numbers, kids salons "Elena's family"), booking.move/cancel + features "changes" and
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

const SALONULTIMATE: PageDef = {
  title: 'AI front desk for SalonUltimate: knows your clients, books into your appointment book | Curivanta',
  plan: 'Made for SalonUltimate salons',
  h1: 'It knows your clients the way your front desk does.',
  lede: "Curivanta works inside SalonUltimate. When a client calls or texts, it already knows who's on that phone, who they usually see and what's booked. Then it books, moves or cancels right in your appointment book.",
  ctas: <a className="nx-btn nx-btn-ghost" href={TRY_URL} data-umami-event="try_preview" data-umami-event-where="salonultimate_hero">Hear it as your salon</a>,
  art: { el: <BookedVideo /> },
  rows: [
    { h: 'It knows who is calling', p: "The moment a call or text comes in, Curivanta looks the number up in SalonUltimate: the names on that phone, a year of visits, each person's usual stylist and what's already booked. Your clients don't have to explain who they are.",
      points: ['A parent with three kids on one phone? It knows all three, and books the right one', 'Works for texts, and for calls the AI answers', 'Numbers you only knew as numbers get a name in your app, like "Elena & Max\'s family"'],
      art: { su: {
        head: 'Incoming call · (571) 555-0142',
        rows: [['Dana Lopez', 'mom of Elena and Max'], ['Elena', 'kids cut with Jess, about every 6 weeks'], ['Max', 'booked Thu 4:00 PM with Sam']],
        call: [
          { who: 'caller', t: 'Hi, I need to get Elena in for a haircut.' },
          { who: 'ai', t: 'Hi Dana! Another kids cut with Jess for Elena? She has Saturday at ten or eleven thirty.' },
          { who: 'caller', t: 'Ten is perfect.' },
        ],
        done: 'Booked in SalonUltimate: Elena, Sat 10:00 with Jess',
      } } },
    { h: 'It offers the usual', p: 'Because it reads the same history your front desk does, a returning client books in one reply. It only offers times that are really open, from the same live openings as your SalonUltimate online booking.',
      points: ['Their usual service with their usual stylist', 'Real open times, spread across the day', 'Booked by text, or by phone when the AI answers'],
      art: { head: 'Sarah · text', chat: [{ who: 'them', t: 'Anything Saturday?' }, { who: 'us', t: 'Hi Sarah! Another root touch-up with Jess, like last time? She has 10:00 or 1:30.' }, { who: 'them', t: '10' }, { who: 'ok', t: 'Booked in SalonUltimate: root touch-up with Jess' }] } },
    { h: 'Straight into your appointment book', p: 'No second calendar to watch. The booking lands in SalonUltimate with the right client, service and stylist, and your desk sees it like any other. New clients are added with their phone number, so next time they are known too.',
      points: ['Your front desk keeps working in SalonUltimate', 'A notification for every booking', 'Nothing booked until the client says yes'],
      art: { head: 'Booked by Curivanta · Saturday', list: [['green', 'Elena Lopez · kids cut with Jess', '10:00 AM'], ['green', 'Sarah Whitman · root touch-up with Jess', '1:30 PM'], ['green', 'New client: Priya N. · cut with Maya', '3:15 PM']] } },
    { h: 'Moves and cancels, within your rules', p: 'Switch it on and clients can move or cancel their own appointments by text or by phone. You choose how close is too close: 24 hours, or same day up to 4, 2 or 1 hour before. Anything closer goes to your desk with what to do.',
      points: ["Only the client's own appointments", 'A move books the new time first, then cancels the old one', 'The client says yes before anything changes'],
      art: { head: "Leo's dad · text", chat: [{ who: 'them', t: 'Can we move Leo to next week?' }, { who: 'us', t: 'Sure! Leo has a boys cut Thursday at 3:30 with Sam. Sam has next Tuesday at 4:00 or next Thursday at 3:30. Which works?' }, { who: 'them', t: 'Next Thursday' }, { who: 'ok', t: 'Moved in SalonUltimate: next Thursday, 3:30 PM' }] } },
    { h: 'It understands the voicemail', p: 'When a caller leaves a voicemail, Curivanta reads it and answers it in the first text, instead of a generic "sorry we missed you". Your desk sees exactly what to do.',
      art: { head: 'Voicemail · 8:12 AM', chat: [
        { who: 'note', t: '"Hi, Elena has a cut at 3:30 today and she\'s sick, so we can\'t make it."' },
        { who: 'us', t: "Hi, this is Glow Studio. So sorry Elena isn't feeling well! We got your message about her 3:30 today and will let the team know." },
        { who: 'ok', t: "Needs you: cancel Elena's 3:30 PM today, wants to rebook" },
      ] } },
    { h: 'A stylist calls out? It reads her day', id: 'cover', p: 'Pick the stylist and the day. Curivanta reads her appointments from SalonUltimate, checks who else is free for the same service, and texts each client. The AI handles the replies and moves or cancels on a yes.',
      points: ['Brothers and sisters on one phone get one text', "Her times aren't offered while she's out"],
      note: 'This is Cover the Chair, on Light and Pro.',
      art: { head: "Maya's appointments · today", list: [['green', 'Ava · kids cut · Sam is free', '10:00 AM'], ['green', 'Noah · boys cut · Jordan is free', '11:30 AM'], ['amber', 'Leo · cut and color · nobody free', '2:00 PM']] } },
    { h: 'Every checkout counts, no exports', p: "Curivanta reads your SalonUltimate checkouts through the day. Each one adds to the client's history, with visit counts and their usual stylist, and can start a review request that names their stylist.",
      points: ['Ratings and Google reviews by stylist', 'You choose how many review requests go out a day'],
      art: { head: 'Dana · after the visit', chat: [{ who: 'note', t: 'Checkout in SalonUltimate · kids cut with Jess' }, { who: 'us', t: "Hi Dana, hope Elena's visit with Jess at Glow Studio was a hit! A quick Google review would mean the world to us: g.page/r/glow Or reply 1-5 to rate Jess." }, { who: 'them', t: '5!' }] } },
  ],
  after: (
    <section className="nx-sec nx-soft">
      <div className="nx-wrap">
        <div className="nx-head"><h2>Connected by adding one receptionist</h2><p>No owner password, nothing to install. Your staff keeps working in SalonUltimate exactly as today.</p></div>
        <ol className="nx-timeline">
          <li><small>About 5 minutes</small><h3>Add Curivanta as a Receptionist</h3><p>In SalonUltimate, add the email address shown in setup as a new employee. We accept the invite for you.</p></li>
          <li><small>Automatic</small><h3>We bring everything in</h3><p>Your services, prices and stylists, and live openings from your SalonUltimate online booking. On a franchise site, we find your store.</p></li>
          <li><small>A few days</small><h3>Texting goes live</h3><p>We register your number with the phone carriers, and check a real text gets through before you go live.</p></li>
          <li><small>Any time</small><h3>Disconnect in one step</h3><p>Remove the receptionist in SalonUltimate and Curivanta can no longer see or change anything.</p></li>
        </ol>
        {/* Real totals from the two pilot salons, both on SalonUltimate, Nov 14-22, 2026 (same as the homepage). */}
        <div className="nx-statpanel" style={{ marginTop: 56 }}>
          <p className="nx-statband-h">The first week live at two SalonUltimate salons</p>
          <div className="nx-statcards">
            <div><b>17</b><span>missed calls texted back</span></div>
            <div><b>23</b><span>calls answered by the AI</span></div>
            <div><b>11</b><span>new Google reviews, all 5 stars</span></div>
            <div><b>4.4 → 4.5</b><span>Google rating in one week</span></div>
          </div>
        </div>
      </div>
    </section>
  ),
  facts: [[I.user, 'Known by phone', 'Names, kids, usual stylist'], [I.cal, 'Books straight in', 'No second calendar'], [I.scissors, 'Cover the Chair', "Reads the day's book"], [I.star, 'Every checkout', 'History and review requests']],
  faq: [
    ['Does Curivanta book directly into SalonUltimate?', 'Yes. It books straight into your SalonUltimate appointment book by text, and by phone when the AI answers. Your staff sees the booking like any other; there is no second calendar.'],
    ['What does Curivanta read from SalonUltimate?', 'Your services, prices and stylists, live openings from your SalonUltimate online booking, and your checkouts. When a number calls or texts, it looks up the clients on that phone: their names, their appointments coming up and from the past year, and who they usually see. It changes an appointment only when the client asks and says yes.'],
    ['How does it know a returning client?', "By their phone number. SalonUltimate already has it, so Curivanta knows the names on that phone, each person's usual service and stylist, and what's booked. A parent with several kids on one phone is handled too: it books the child they ask about."],
    ['How does Curivanta connect to SalonUltimate?', "You add Curivanta's email address as a Receptionist in SalonUltimate, like adding a new front-desk employee. No owner password is shared, and you can remove that employee any time to disconnect."],
    ['Where do the openings come from?', 'From your SalonUltimate online booking (BookedBy), the same live openings your clients see when they book online. Curivanta finds and sets that up for you.'],
    ['Can clients move or cancel by themselves?', 'Only if you switch it on, and only their own appointments. You choose the cutoff: 24 hours, or same day up to 4, 2 or 1 hour before. Anything closer goes to your front desk.'],
    ['We run several locations on one franchise site. Does that work?', 'Yes. Curivanta picks your location by store number, ZIP code and phone number, so each location has its own setup, openings, bookings and checkouts.'],
    ['Can I hear it before I sign up?', 'Yes. Find your salon on our preview page and call: the AI answers as your salon. If your salon books online through SalonUltimate, it offers your real open times. Nothing is booked during a preview.'],
    ['Is anyone actually using it on SalonUltimate?', "Yes. Curivanta runs every day in our founder's own SalonUltimate salons: texting clients, booking into SalonUltimate, sending review requests and answering calls."],
    ['How much does it cost?', "Starter is $49 a month for solo stylists, Light is $99 for salons with a team, and Pro is $149 with AI phone answering. There's no setup fee, your first month is free, and the monthly plan starts only when your texting goes live."],
  ],
  next: [['/cover-the-chair', 'Cover the Chair'], ['/missed-calls', 'Missed calls and texts'], ['/square', 'Square']],
  final: ['Give your SalonUltimate salon a front desk that knows your clients.', 'Add one receptionist and Curivanta does the rest. Your monthly plan starts only when texting goes live.'],
};

const SalonUltimatePage = () => <ProductPage page={SALONULTIMATE} />;
export default SalonUltimatePage;
