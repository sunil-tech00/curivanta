import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bubbles, I, NxFoot, SaidLine, Wave, NxNav, Ph, START_URL, TRY_URL, useSamplePage, type Line, YT_WALKTHROUGH } from './next/Chrome';
import './next/next.css';

// Sample homepage (2026-11-21, branch homepage-human), take 3: Weave's simple structure plus LendAPI's best
// devices: a tabbed product demo in the hero with a live "today" feed, numbers right under it, a grid of
// product cards (each will open its own page), a step-by-step client journey, dated setup, an FAQ before
// the final ask. Served at /new, noindex. <Ph> marks placeholders.

// The hero phone is the client's iPhone: the salon's texts are gray on the left, the client's are green (SMS) on
// the right. The Calls tab is the iPhone call screen with what's being said. "done" shows beside the phone.
type Msg = { from: 'salon' | 'me'; t: string };
const DEMO: { key: string; tab: string; icon: JSX.Element; kind: 'sms' | 'call'; when: string; msgs: Msg[]; done: string }[] = [
  // Cover the Chair first (2026-12-27): the one thing other front-desk products don't show.
  { key: 'cover', tab: 'Stylist out', icon: I.scissors, kind: 'sms', when: 'Today 8:02 AM', done: 'Kept the 2 PM, now with Sam', msgs: [
    { from: 'salon', t: "Hi, it's Glow Studio. So sorry, Maya can't come in today. We can keep your 2 PM cut at that time with Sam, or move it to another day with Maya. Reply 1 for Sam, 2 for another day." },
    { from: 'me', t: '1' },
    { from: 'salon', t: 'Done! Your 2 PM cut is with Sam today. See you soon.' },
  ] },
  { key: 'calls', tab: 'Calls', icon: I.headset, kind: 'call', when: '0:48', done: 'Booked Sat 10:00 · confirmation texted', msgs: [
    { from: 'salon', t: "Hi, thanks for calling Glow Studio. I'm the salon's automated assistant, and this call is recorded and transcribed. How can I help?" },
    { from: 'me', t: 'Can Maya do a trim Saturday morning?' },
    { from: 'salon', t: 'She has ten or eleven thirty. Which works?' },
  ] },
  { key: 'textback', tab: 'Text-back', icon: I.missed, kind: 'sms', when: 'Today 2:14 PM', done: 'Missed call texted back in 38 seconds', msgs: [
    { from: 'salon', t: "Hi, it's Glow Studio. Sorry we missed your call! How can we help? You can book right here." },
    { from: 'me', t: 'Hi! Can I get in Saturday?' },
  ] },
  // A returning client (2026-12-05, Sunil: show what only Curivanta does): known from the booking software by phone.
  { key: 'booking', tab: 'Your regulars', icon: I.user, kind: 'sms', when: 'Today 2:15 PM', done: 'Knew Dana · booked in SalonUltimate', msgs: [
    { from: 'me', t: 'Hi! Can I get in Saturday?' },
    { from: 'salon', t: 'Hi Dana! Another cut and color with Maya, like last time? She has 10:00 or 1:30.' },
    { from: 'me', t: '10 please!' },
    { from: 'salon', t: "You're booked: Sat 10:00 AM, cut and color with Maya. See you then!" },
  ] },
  { key: 'reviews', tab: 'Reviews', icon: I.star, kind: 'sms', when: 'Sat 12:20 PM', done: 'New 5-star Google review', msgs: [
    { from: 'salon', t: 'Hi Dana, hope your visit with Maya at Glow Studio was a hit! A quick Google review would mean the world to us: g.page/r/glow If anything was not perfect, just reply here. We\'ll make it right.' },
    { from: 'me', t: 'Done! She was amazing' },
  ] },
];



// Each bubble appears in order, STEP seconds apart; the result note after the last one (2026-11-22: the
// "Today 2:15 PM" line counted as a bubble in the old CSS delays, so Booking's last text showed first).
const STEP = 0.7;

const IPhone = ({ d }: { d: typeof DEMO[number] }) => (
  <div className={'nx-iphone ' + d.kind}>
    <div className="nx-iscr">
      <div className="nx-istatus"><b>9:41</b><i className="nx-island" /><span className="nx-ibars"><i /><i /><i /><i /></span><span className="nx-ibatt" /></div>
      {d.kind === 'sms' ? (<>
        <div className="nx-ihead"><span className="nx-iback">‹</span><span className="nx-iav">G</span><small>Glow Studio ›</small></div>
        <div className="nx-ibody" key={d.key}>
          <p className="nx-iwhen"><b>Text Message</b><br />{d.when}</p>
          {d.msgs.map((m, i) => <p key={i} className={'nx-ib ' + m.from} style={{ animationDelay: `${i * STEP}s` }}>{m.t}</p>)}
        </div>
        <div className="nx-iinput"><span className="nx-iplus">+</span><span className="nx-ifield">Text Message</span></div>
      </>) : (<>
        <div className="nx-icall-top"><small>Glow Studio</small><b>{d.when}</b><Wave /></div>
        <div className="nx-ibody call" key={d.key}>{d.msgs.map((m, i) => <SaidLine key={i} s={{ who: m.from === 'salon' ? 'ai' : 'caller', t: m.t }} delay={i * STEP} />)}</div>
        <div className="nx-ikeys">{['speaker', 'FaceTime', 'mute', 'more', 'end', 'keypad'].map(k => <span key={k} className={k === 'end' ? 'end' : ''}>{k === 'end' ? <i>{I.phone}</i> : <i />}<small>{k === 'end' ? 'End' : k}</small></span>)}</div>
      </>)}
      <i className="nx-ihome" />
    </div>
  </div>
);

const FEED = [
  ['blue', 'Texted back (949) 555-0142', '2m'],
  ['green', 'Booked Dana, Sat 10:00 with Maya', '4m'],
  ['amber', 'Review request sent to Priya', '12m'],
  ['green', 'New 5-star Google review', '25m'],
  ['blue', 'Answered: "Do you take walk-ins?"', '31m'],
  ['blue', "Maya is out: 6 clients texted, 5 settled", '2h'],
];

// Grouped by what the owner gets, not by tool (2026-12-27, after Weave and Podium). AI calls come first in 'Win the client' and in the hero text, but aren't the headline (Sunil).
type Card = { icon: JSX.Element; t: string; to: string; d: string };
const GOALS: { key: string; h: string; p: string; cards: Card[] }[] = [
  { key: 'win', h: 'Win the client', p: 'Someone wants an appointment and nobody can get to the phone. They still get an answer, and a time.', cards: [
    { icon: I.headset, t: 'AI receptionist', to: '/phone', d: 'Answers when nobody can pick up, and books the client. 30 minutes a month on Light, 200 on Pro.' },
    { icon: I.missed, t: 'Missed-call text-back', to: '/missed-calls', d: 'A text within a minute. Left a voicemail? The text answers it.' },
    { icon: I.chat, t: 'Booking by text', to: '/missed-calls', d: 'Real open times, booked straight into SalonUltimate or Square.' },
    { icon: I.user, t: 'Knows your regulars', to: '/salonultimate', d: 'Who is on that phone, their usual stylist and what they had last time.' },
    { icon: I.star, t: 'Google review requests', to: '/reviews', d: 'One short text after a visit, with your Google link.' },
    { icon: I.reply, t: 'Google review replies', to: '/reviews', d: 'A reply drafted for every new review. You approve it.' },
  ] },
  { key: 'save', h: 'Save the day', p: 'A stylist is sick, or a client needs to change plans. The texting back and forth is done for you.', cards: [
    { icon: I.scissors, t: 'Cover the Chair', to: '/cover-the-chair', d: "Pick who's out. Their clients are texted and moved to another stylist or day." },
    { icon: I.cal, t: 'Move or cancel by text', to: '/missed-calls', d: 'Clients change their own appointment, up to the cutoff you set.' },
    { icon: I.reply, t: 'Catch the Opening', to: '/missed-calls#waitlist', d: 'Your waitlist. No good time? The client gets a text when a spot opens, and a yes books it.' },
    { icon: I.chat, t: 'Suggested replies', to: '/owner-app#needs-you', d: 'When something needs you, the reply is already written.' },
    { icon: I.bolt, t: 'Curi, your assistant', to: '/owner-app#curi', d: 'Tell it "Maya is off today" and confirm with a tap.' },
  ] },
  { key: 'know', h: 'Know your numbers', p: "See how the salon did without driving over or asking anyone.", cards: [
    { icon: I.chart, t: 'Your day by email', to: '/owner-app', d: 'Yesterday in one email each morning, and what still needs you.' },
    { icon: I.star, t: 'Your Google reviews', to: '/reviews', d: 'Every new review and your average, with a reply ready to approve.' },
    { icon: I.chart, t: 'Sales and forecast', to: '/numbers', d: "The day's sales after closing, and where the month is heading. With SalonUltimate." },
    { icon: I.chat, t: 'Connect your AI', to: '/mcp', d: 'Ask Claude or ChatGPT how your salon is doing. On Pro.' },
  ] },
];

const JOURNEY: { step: string; title: string; text: string; card: Line[]; link?: [string, string] }[] = [
  { step: 'Missed call', title: "You're with a client and the phone rings", text: 'Callers hear your greeting, in your words or your own voice. On Light and Pro, the call can be answered for you instead.', card: [{ who: 'note', t: 'Missed call from Dana · 2:14 PM' }] },
  { step: 'Text back', title: 'Dana gets a text within a minute', text: "Most people would rather text than leave a voicemail. If she did leave one, it's in your app as text.", card: [{ who: 'us', t: "Hi, it's Glow Studio. Sorry we missed your call! How can we help?" }] },
  { step: 'Booked', title: 'She books by text into your calendar', text: 'Only times that are really open. SalonUltimate and Square bookings go straight in; anything else gets your booking link.', card: [{ who: 'them', t: 'Saturday at 10?' }, { who: 'ok', t: 'Booked Sat 10:00 with Maya' }] },
  { step: 'Visit', title: 'She comes in and checks out as usual', text: 'Nothing changes at the desk. The checkout adds to her client page: visits, usual stylist, what she books.', card: [{ who: 'note', t: 'Checkout · cut and color with Maya · $140' }] },
  { step: 'Review request', title: 'One short text asks for a review', text: 'Every request includes your Google link, happy client or not. You set how many go out each day.', card: [{ who: 'us', t: 'Hope your visit with Maya was a hit! A quick Google review would mean the world to us.' }] },
  { step: 'Feedback', title: "If anything wasn't right, she just replies", text: 'The review text invites it. A complaint comes straight to you, so you can make it right.', card: [{ who: 'us', t: "If anything was not perfect, just reply here. We'll make it right." }] },
  { step: 'Google reply', title: 'Her Google review gets a thank-you', text: 'A reply is drafted in your salon\'s voice. Approve it with one tap, and it posts on Google.', card: [{ who: 'ok', t: 'New 5-star review · reply ready to approve' }] },
  { step: 'Next visit', title: 'Curivanta remembers her', text: 'Her name, her usual stylist and what she booked last time are already there, so booking again takes one reply.', link: ['/owner-app#client-page', "See a client's page"], card: [{ who: 'them', t: 'Can I get in next week?' }, { who: 'us', t: 'Hi Dana! Another cut and color with Maya? She has Thursday at 4.' }] },
];

const FAQ = [
  ['Do I have to change my phone number?', 'No. Salons keep their number and forward the calls they miss to Curivanta, which you can undo any time. Solo stylists on Starter get a separate business number, so their cell stays private.'],
  ['Is the texting number shared with other businesses?', 'No. Each location gets its own local number, registered with the phone carriers in your business\'s name. Put it on Google, your website or Instagram, and calls and texts to it come to the app.'],
  ['Which booking software does it work with?', 'It books straight into SalonUltimate and Square, and knows your returning clients from them: who is on that phone, their usual stylist and what is booked. With anything else, it sends clients your own online booking link.'],
  ['How long does setup take?', 'About 15 minutes of your time. Calls work the same day. Texting goes live once the phone carriers approve your number, usually within a few days.'],
  ['Is there a contract?', 'No. Plans are month to month. Your monthly plan starts only when texting goes live, and if you cancel it ends at the end of the month you paid for.'],
  ['What if a client asks something it can\'t handle?', 'Complaints, unusual requests and anything unclear come to you with the whole conversation, as a notification on your phone.'],
];

const HomeNext = () => {
  useSamplePage("AI front desk for salons: we keep your chairs full | Curivanta");
  const { hash } = useLocation();
  useEffect(() => { if (hash) document.getElementById(hash.slice(1))?.scrollIntoView(); }, [hash]);

  // The hero demo moves on by itself until someone picks a tab.
  const [demo, setDemo] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setDemo(d => (d + 1) % DEMO.length), 5000);
    return () => clearInterval(t);
  }, [auto]);
  const [step, setStep] = useState(0);
  const d = DEMO[demo], j = JOURNEY[step];

  return (
    <div className="nx">
      <NxNav />
      <main id="top">
        <section className="nx-hero">
          <div className="nx-wrap nx-hero-in">
            <h1>We keep your chairs full.</h1>
            <p className="nx-lede">
              When nobody can pick up, Curivanta answers the call or texts back within a minute. It knows your regulars, so they're offered their usual stylist and
              booked straight into SalonUltimate or Square. When a stylist calls out sick, it texts their clients and
              helps each one keep the time or pick another. Built by a salon owner.
            </p>
            <div className="nx-ctas">
              <a className="nx-btn" href={START_URL}>Get started</a>
              <a className="nx-btn nx-btn-ghost" href={TRY_URL} data-umami-event="try_preview" data-umami-event-where="home_hero">Hear it answer as your salon</a>
            </div>
            <p className="nx-hear">On SalonUltimate? <Link to="/salonultimate">See how it works with your appointment book →</Link></p>
            <p className="nx-hear">On Square? <Link to="/square">See how it works with Square Appointments →</Link></p>
            <p className="nx-hear">Or call our demo salon now: <a href="tel:+19495231889">(949) 523-1889</a></p>
            <p className="nx-fine">From $49/month · AI call answering on Light and Pro · Set up in about 15 minutes · No contract · iPhone and Android app</p>
          </div>

          <div className="nx-wrap">
            <div className="nx-demo">
              <div className="nx-demo-tabs" role="tablist" aria-label="See it work">
                {DEMO.map((x, i) => (
                  <button key={x.key} role="tab" aria-selected={i === demo} className={i === demo ? 'on' : ''}
                    onClick={() => { setDemo(i); setAuto(false); }}>{x.icon}<span>{x.tab}</span></button>
                ))}
              </div>
              <div className="nx-demo-stage">
                <div className="nx-iwrap" aria-live="polite">
                  <IPhone d={d} />
                  <div className="nx-done" key={d.key} style={{ animationDelay: `${d.msgs.length * STEP}s` }}>{I.check}{d.done}</div>
                </div>
                <div className="nx-feed" aria-label="Sample of what Curivanta did today">
                  <div className="nx-feed-h"><b>Today at Glow Studio</b><span className="nx-live"><i />Live</span></div>
                  <ul>{FEED.map(([c, t, w]) => <li key={t}><span className={'nx-tl ' + c} />{t}<time>{w}</time></li>)}</ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="nx-statband">
          <div className="nx-wrap">
            {/* Real totals from six live salons, Nov 15, 2026 - Jan 1, 2027 (prod query; demo salon, previews and our own test numbers left out;
                Bloomfield Hills left out until its owner agrees), rounded down: 53 new 5-star Google reviews since each salon's first review request
                (11 more at Woodinville and Auburn not counted: 4 Main Street was still asking there); 407 missed calls texted back; 133 AI calls;
                133 new bookings (67 moves and later cancellations left out). Requests sent left out (Sunil, 2026-12-18). */}
            <div className="nx-statpanel">
            <p className="nx-statband-h">As of January 1</p>
            <div className="nx-statcards">
              <div><b><small>Over</small> 50</b><span>new 5-star Google reviews</span></div>
              <div><b><small>Over</small> 400</b><span>missed calls texted back</span></div>
              <div><b><small>Over</small> 130</b><span>calls answered by the AI</span></div>
              <div><b><small>Over</small> 130</b><span>appointments booked by the assistant</span></div>
            </div>
            </div>
            <p className="nx-center"><Link to="/results">See three salons' results →</Link></p>
            <p className="nx-works">Books straight into <Link to="/salonultimate">SalonUltimate</Link> and <Link to="/square">Square</Link> · Google · any online booking link</p>
          </div>
        </section>

        <section className="nx-sec nx-watch-sec" id="watch">
          <div className="nx-wrap">
            <div className="nx-head">
              <h2>See it work in 45 seconds</h2>
              <p>A missed call texted back, a booking by text, a call the AI answers, a new review, and your day in the app.</p>
            </div>
            <WatchVideo />
            <p className="nx-watch-more">
              <a href={YT_WALKTHROUGH} target="_blank" rel="noopener" data-umami-event="youtube_walkthrough">
                Watch the full walkthrough on YouTube (1:24)</a>
            </p>
          </div>
        </section>

        <section className="nx-sec" id="product">
          <div className="nx-wrap">
            <div className="nx-head">
              <h2>What it does for your salon</h2>
              <p>Pick what you need and switch the rest off.</p>
            </div>
            {GOALS.map(g => (
              <div className="nx-goal" key={g.key}>
                <div className="nx-goal-h"><h3>{g.h}</h3><p>{g.p}</p></div>
                <ul className="nx-goal-cards">
                  {g.cards.map(c => (
                    <li key={c.t}><Link to={c.to}>
                      <span className="nx-ic">{c.icon}</span>
                      <span><b>{c.t}</b><span>{c.d}</span></span>
                    </Link></li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="nx-center nx-goal-more">Also in the app: <Link to="/phone">calls from your salon number, with hold and transfer</Link>, and <Link to="/owner-app#client-page">every client on one page</Link>.</p>
          </div>
        </section>

        <section className="nx-sec nx-soft" id="journey">
          <div className="nx-wrap">
            <div className="nx-head">
              <h2>Follow a client through Curivanta</h2>
              <p>From the call you missed to her next booking. Pick a step.</p>
            </div>
            <div className="nx-steps" role="tablist">
              {JOURNEY.map((x, i) => (
                <button key={x.step} role="tab" aria-selected={i === step} className={(i === step ? 'on' : '') + (i < step ? ' done' : '')} onClick={() => setStep(i)}>
                  <small>{String(i + 1).padStart(2, '0')}</small>{x.step}
                </button>
              ))}
            </div>
            <div className="nx-jpanel" role="tabpanel">
              <div>
                <h3>{j.title}</h3>
                <p>{j.text}</p>
                {j.link && <p className="nx-jlink"><Link to={j.link[0]}>{j.link[1]} →</Link></p>}
                <div className="nx-jnav">
                  <button disabled={step === 0} onClick={() => setStep(step - 1)}>← Back</button>
                  <button disabled={step === JOURNEY.length - 1} onClick={() => setStep(step + 1)}>Next step →</button>
                </div>
              </div>
              <div className="nx-card nx-jcard" key={step}><Bubbles lines={j.card} /></div>
            </div>
          </div>
        </section>

        <section className="nx-sec nx-soft">
          <div className="nx-wrap nx-easy">
            <div>
              <h2>Set up in about 15 minutes</h2>
              <p className="nx-lede">No tech skills needed. Paste your website or booking page link. Curivanta reads it and fills in the rest, so you don't have to type in your menu.</p>
              <ul className="nx-checks">
                <li>{I.check}Your services, prices, hours and stylists come from your website or booking software</li>
                <li>{I.check}SalonUltimate: add one email as a receptionist. Square: sign in and tap Allow</li>
                <li>{I.check}The only things you type are your legal business name and EIN</li>
                <li>{I.check}Your own number, registered with the phone carriers in your business name. We do the paperwork</li>
                <li>{I.check}Stop any time and pick up where you left off, then change anything later in the app</li>
              </ul>
            </div>
            <div className="nx-easy-art" aria-hidden="true">
              <div className="nx-card nx-easy-step">
                <p className="nx-easy-n">Step 1 of 5</p>
                <h3>Paste your website or booking page link</h3>
                <p className="nx-easy-s">Your own website, or your Booksy, Square, Vagaro or Google page.</p>
                <div className="nx-easy-in"><span>glowstudio.com</span><b>Continue</b></div>
              </div>
              <div className="nx-card nx-easy-found">
                <p className="nx-easy-n">Found on your page</p>
                <ul>
                  <li>{I.check}<span>6 services, with prices</span></li>
                  <li>{I.check}<span>4 stylists</span></li>
                  <li>{I.check}<span>Hours and address</span></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="nx-sec">
          <div className="nx-wrap">
            <div className="nx-head"><h2>Live within days</h2><p>From sign-up to texting clients, usually within a few days.</p></div>
            <ol className="nx-timeline">
              <li><small>Today · 15 minutes</small><h3>Sign up and paste one link</h3><p>Your website or booking page. We fill in your services, hours and stylists, and connect your booking software.</p></li>
              <li><small>Same day</small><h3>Your number works for calls</h3><p>Answer in the app, voicemails arrive as text. Salons forward the calls they miss.</p></li>
              <li><small>A few days later</small><h3>Texting goes live</h3><p>Once carriers approve your number: text-back, booking by text and review requests switch on.</p></li>
              <li><small>Go-live</small><h3>Your monthly plan starts</h3><p>Not before, and your first month is free. No setup fee.</p></li>
            </ol>
          </div>
        </section>

        <section className="nx-wrap" id="story">
          <div className="nx-founder">
            <div className="nx-founder-copy">
              <p className="nx-quote">"I own salons and can't stand behind every front desk. I built Curivanta so a missed call or a sick stylist doesn't have to mean an empty chair. It runs in my own salons every day."</p>
              <p className="nx-who"><b>Salon owner</b> · Founder, Curivanta</p>
              <a className="nx-btn nx-btn-light" href={START_URL}>Get started</a>
            </div>
            <div className="nx-try" id="demo-line">
              <p className="nx-try-k">Hear it for yourself</p>
              <p className="nx-try-h">Call our demo salon</p>
              <p className="nx-try-n"><a href="tel:+19495231889">(949) 523-1889</a></p>
              <p className="nx-try-s">The AI answers in its natural voice. Ask about prices or hours, or book a pretend appointment. It's our demo salon, so nothing is really booked.</p>
              <p className="nx-try-or"><b>Or hear it as your own salon.</b> Find your salon, call, and see the text your client would get and what you would see.</p>
              <a className="nx-btn nx-btn-light nx-btn-sm" href={TRY_URL} data-umami-event="try_preview" data-umami-event-where="home_demo_card">Hear it as your salon</a>
            </div>
          </div>
        </section>

        <section className="nx-sec" id="pricing">
          <div className="nx-wrap">
            <div className="nx-head"><h2>Simple plans with clear prices</h2><p>Per location, month to month. No setup fee, and your first month is free.</p></div>
            <div className="nx-prices">
              <div className="nx-price"><h3>Starter</h3><p className="nx-for">For solo stylists</p><div className="nx-amt">$49<small>/month</small></div><p>Your own business number, text-back, booking by text and review requests.</p><a className="nx-btn nx-btn-ghost" href={START_URL + '?plan=starter'}>Start with Starter</a></div>
              <div className="nx-price main"><span className="nx-tag">Most salons</span><h3>Light</h3><p className="nx-for">For salons with a team</p><div className="nx-amt">$99<small>/month</small></div><p>Keep your salon number. Team logins, one login for several salons, and 30 minutes a month of calls answered for you.</p><a className="nx-btn" href={START_URL}>Start with Light</a></div>
              <div className="nx-price"><h3>Pro</h3><p className="nx-for">Calls answered for you</p><div className="nx-amt">$149<small>/month</small></div><p>Everything in Light, and calls nobody picks up answered for you: 200 minutes a month.</p><a className="nx-btn nx-btn-ghost" href={START_URL + '?plan=pro'}>Start with Pro</a></div>
            </div>
            <div className="nx-revstrip">
              <div><b>Just want more Google reviews?</b><span>After every checkout, your client gets a text naming their stylist, with your Google link. Up to 10 a day, $49 a month, first month free.</span></div>
              <Link className="nx-btn nx-btn-ghost" to="/reviews" data-umami-event="reviews_strip">See Curivanta Reviews</Link>
            </div>
            <p className="nx-price-try">Not sure yet? <a href={TRY_URL} data-umami-event="try_preview" data-umami-event-where="home_pricing">Hear it answer as your salon first</a>: find your salon and call.</p>
            <ul className="nx-nosurprise">
              <li>{I.check}Prices on the page, no sales call</li>
              <li>{I.check}No contract. Cancel from the app</li>
              <li>{I.check}Nothing monthly until your texting is live</li>
              <li>{I.check}A real person answers at hello@curivanta.com</li>
            </ul>
            <p className="nx-center"><Link to="/pricing">Compare plans in detail →</Link> &nbsp;·&nbsp; <Link to="/roi">Will it pay for itself? →</Link></p>
          </div>
        </section>

        <section className="nx-sec nx-soft" id="faq">
          <div className="nx-wrap nx-faq">
            <div><h2>Before you sign up</h2><p>The questions salon owners ask us first. Anything else: <a href="mailto:hello@curivanta.com">hello@curivanta.com</a></p></div>
            <div>{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
          </div>
        </section>

        <section className="nx-final">
          <div className="nx-wrap nx-final-in">
            <h2>Ready to keep your chairs full?</h2>
            <p>Set up in about 15 minutes. Your monthly plan starts only when texting goes live.</p>
            <div className="nx-ctas"><a className="nx-btn" href={START_URL}>Get started</a><Link className="nx-btn nx-btn-ghost" to="/roi">Try the ROI calculator</Link></div>
          </div>
        </section>
      </main>
      <NxFoot />
    </div>
  );
};

export default HomeNext;

// The 45-second walkthrough (made with Remotion in video/, 2026-11-26). Nothing downloads until it's near the
// screen; it plays muted while in view and pauses when scrolled away. With reduced motion it waits for a tap.
const cvTrack = (name: string, data?: Record<string, string | number | boolean>) =>
  (window as Window & { cvTrack?: (n: string, d?: Record<string, string | number | boolean>) => void }).cvTrack?.(name, data);

function WatchVideo() {
  const box = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState(false);          // the file is only requested once the video is close
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);    // the visitor paused it: don't restart on scroll
  const sent = useRef({ play: false, full: false });
  // Phones get the 4:5 cut (bigger phone and captions, 1.7 MB); wider screens the 16:9 one (3.8 MB).
  const [narrow, setNarrow] = useState(false);
  useEffect(() => { setNarrow(window.matchMedia('(max-width: 700px)').matches); }, []);
  const file = narrow ? '/video/curivanta-45s-phone' : '/video/curivanta-45s';

  useEffect(() => {
    const el = box.current;
    if (!el || !('IntersectionObserver' in window)) { setSrc(true); return; }
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSrc(true); near.disconnect(); } }, { rootMargin: '600px 0px' });
    const seen = new IntersectionObserver(([e]) => {
      const v = vid.current;
      if (!v) return;
      if (e.isIntersecting && !calm && !paused) v.play().catch(() => {});
      else if (!e.isIntersecting) v.pause();
    }, { threshold: 0.5 });
    near.observe(el); seen.observe(el);
    return () => { near.disconnect(); seen.disconnect(); };
  }, [paused, src]);

  const toggle = () => {
    const v = vid.current;
    if (!v) return;
    if (v.paused) { setPaused(false); setSrc(true); v.play().catch(() => {}); } else { setPaused(true); v.pause(); }
  };
  const onPlay = () => {
    setPlaying(true);
    if (!sent.current.play) { sent.current.play = true; cvTrack('video_play', { video: narrow ? 'home-45s-phone' : 'home-45s' }); }
  };
  const onTime = () => {
    const v = vid.current;
    if (v && !sent.current.full && v.duration && v.currentTime > v.duration - 1.5) {
      sent.current.full = true; cvTrack('video_watched', { video: narrow ? 'home-45s-phone' : 'home-45s' });
    }
  };

  return (
    <div className={'nx-watch' + (narrow ? ' tall' : '')} ref={box}>
      <video ref={vid} muted playsInline loop preload="none" poster={`${file}-poster.jpg`}
        onPlay={onPlay} onPause={() => setPlaying(false)} onTimeUpdate={onTime} onClick={toggle}
        aria-label="A 45-second walkthrough of Curivanta at a sample salon. Captions on screen; no sound.">
        {src && <source src={`${file}.mp4`} type="video/mp4" />}
      </video>
      <button type="button" className={'nx-watch-btn' + (playing ? ' small' : '')} onClick={toggle}
        aria-label={playing ? 'Pause the video' : 'Play the video'}>
        {playing
          ? <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
          : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" /></svg>}
      </button>
    </div>
  );
}
