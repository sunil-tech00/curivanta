import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { NxFoot, NxNav } from './next/Chrome';
import './next/next.css';
import './home/home.css';

// curivanta.com/reviews: Curivanta Reviews, the $49 reviews-only plan (2026-11-30, curivanta-app docs/reviews-plan.md).
// Its own page and its own sign-up (app.curivanta.com/start?plan=reviews), kept apart from the front-desk story.
// Every claim matches curivanta-app: app/reviews.py (default message, 9 AM to 8 PM, 90-day cooldown, random picks,
// 1-5 replies), app/human.py (replies that sound like the salon), app/plans.py REVIEWS (700 texts, 10 a day included, up to 20 billed as extra texts).

const START_URL = 'https://app.curivanta.com/start?plan=reviews';

const TEXT = "Hi Maya, hope your visit with Jess at Glow Studio was a hit! A quick Google review would mean the world to us: g.page/r/GlowStudio/review Or reply 1-5 to rate Jess. Anything not perfect? We'll make it right.";

const STEPS = [
  { h: 'A client checks out', p: 'In SalonUltimate or Square, the way you already do. Nothing new at the front desk.', t: 'Your checkout' },
  { h: 'One short text goes out', p: 'About an hour later, with your Google review link and their stylist\'s name. Never before 9 AM or after 8 PM.', t: 'Automatic' },
  { h: 'They tap and review', p: 'Straight to your Google listing. Or they reply 1 to 5, and anything 1 to 3 shows up in your app so you can call them back.', t: 'One tap' },
];

const RULES = [
  { h: 'Every client gets your link', p: 'No filtering out unhappy clients first. Google\'s rules require it, and it keeps your reviews real.' },
  { h: 'Never pesters', p: 'Nobody is asked twice within 90 days, no texts at night, and STOP always works.' },
  { h: 'Picked at random', p: 'Spread across the day, up to your daily number. Never chosen by stylist or by mood.' },
  { h: 'Your link, your number', p: 'Texts come from a number registered with the carriers in your salon\'s name, with your own Google link. Never a third-party review page.' },
];

const FAQ = [
  { q: 'What do my clients receive?', a: 'One short text after their visit, with your Google review link and their stylist\'s name. You can change the wording in the app. The first text a client ever gets from you also says how to opt out.' },
  { q: 'Which booking software does it work with?', a: 'SalonUltimate and Square. Review requests follow the checkouts there, so there are no lists to upload or names to type.' },
  { q: 'Does it text from my salon\'s number?', a: 'From its own local number, registered with the phone carriers in your salon\'s name. Clients don\'t need to call it: if someone texts it, they get an automatic answer with your salon\'s phone number and booking link.' },
  { q: 'What if a client is unhappy?', a: 'They still get your Google link like everyone else. If they reply with a 1, 2 or 3, it shows up in your app and your Monday email so you can call them and make it right.' },
  { q: 'Can it reply to my Google reviews?', a: 'Connect Google and every new review gets a reply already written, in your salon\'s voice, for you to approve. Nothing is posted until you say so.' },
  { q: 'How many requests go out?', a: '10 a day are included, picked at random from the day\'s checkouts. Busy salon? You can choose 15 or 20 a day in Settings, and the extra texts are added to your bill. You can also lower it or pause any time.' },
  { q: 'How much does it cost?', a: '$49 a month per location, plus $49 setup that\'s taken off your first month. It includes 700 texts a month, enough for 10 requests a day. No contract, and the monthly plan starts only when your texts go live, usually a few days after sign-up.' },
  { q: 'Can I add the full front desk later?', a: 'Yes, in one tap from Billing: missed-call text-back, the AI that answers texts and books, and on Pro the AI answering your calls. Same number, nothing to set up again.' },
];

const Phone = () => (
  <div style={{ width: '100%', maxWidth: 360, margin: '0 auto', background: 'var(--surface, #fff)', borderRadius: 34, border: '1px solid var(--line, #e3e8f2)', boxShadow: '0 20px 50px rgba(13,35,80,.14)', padding: '22px 16px 26px' }}>
    <div style={{ textAlign: 'center', fontWeight: 700, fontSize: 15 }}>Glow Studio</div>
    <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--muted, #7b879d)', margin: '2px 0 14px' }}>Text Message · Today 2:41 PM</div>
    <div style={{ background: '#e9ecf2', color: '#0d1526', borderRadius: '20px 20px 20px 6px', padding: '11px 14px', fontSize: 15, lineHeight: 1.45, maxWidth: '92%' }}>{TEXT}</div>
    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12 }}>
      <div style={{ background: '#1460d4', color: '#fff', borderRadius: '20px 20px 6px 20px', padding: '9px 14px', fontSize: 15 }}>5! Jess was amazing</div>
    </div>
    <div style={{ marginTop: 16, background: 'var(--soft, #f4f6fb)', borderRadius: 16, padding: '12px 14px', fontSize: 13.5, lineHeight: 1.4 }}>
      <b>★★★★★ New Google review</b><br />
      <span style={{ color: 'var(--muted, #47536b)' }}>"Jess was so patient with my daughter. Best cut she's had."</span>
    </div>
  </div>
);

const ReviewsPage = () => {
  useEffect(() => { document.title = 'Google review requests for salons on SalonUltimate and Square | Curivanta Reviews'; }, []);
  return (
    <div className="nx">
      <NxNav />
      <div className="cvh nx-type">
        <main id="top">
          <section className="h-hero">
            <style>{'.rv-hero{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:48px;align-items:center}@media (max-width:860px){.rv-hero{grid-template-columns:1fr;gap:32px}}'}</style>
            <div className="h-wrap rv-hero">
              <div>
                <div className="h-kicker">Curivanta Reviews</div>
                <h1>Get more Google reviews from the clients you already have.</h1>
                <p className="h-sub">For salons on SalonUltimate or Square. After each checkout, your client gets one short text with your Google review link. Every client gets it, nobody gets pestered, and anyone who rates you 1 to 3 by text shows up in your app so you can make it right.</p>
                <ul className="h-does">
                  <li>Works with SalonUltimate and Square</li><li>10 a day included</li><li>Every client gets your link</li><li>Replies to your Google reviews</li>
                </ul>
                <div className="h-ctas">
                  <a className="h-btn h-btn-primary" href={START_URL} data-umami-event="cta_get_started" data-umami-event-where="reviews_hero">Get started: $49/month</a>
                  <a className="h-btn h-btn-ghost" href="#how">How it works</a>
                </div>
                <div className="h-notes"><span>$49 setup, taken off your first month</span><span>No contract</span><span>Built by a salon owner</span></div>
              </div>
              <Phone />
            </div>
          </section>

          <section className="h-block flush" id="how">
            <div className="h-wrap">
              <div className="h-head"><div className="h-kicker">How it works</div><h2>It starts from your checkout</h2>
                <p>Set up once in about 5 minutes: find your salon on Google, connect SalonUltimate or Square, and you're done. Nothing to remember at the front desk.</p></div>
              <div className="h-steps">
                {STEPS.map((s, i) => <div className="h-step" key={s.h}><div className="n">{i + 1}</div><h3>{s.h}</h3><p>{s.p}</p><span className="t">{s.t}</span></div>)}
              </div>
            </div>
          </section>

          <section className="h-block flush">
            <div className="h-wrap">
              <div className="h-head"><div className="h-kicker">The rules</div><h2>Every client is asked, and nobody is asked twice in 90 days</h2>
                <p>Review tools that pick only happy clients or text people again and again get reviews removed and clients annoyed. These rules are built in, not settings.</p></div>
              <div className="h-points h-points4">
                {RULES.map(r => <div className="h-pt" key={r.h}><h3>{r.h}</h3><p>{r.p}</p></div>)}
              </div>
            </div>
          </section>

          <section className="h-block flush">
            <div className="h-wrap">
              <div className="h-head"><div className="h-kicker">Google review replies</div><h2>Replies to your Google reviews, written the way you'd write them</h2>
                <p>Connect Google and every new review gets a reply already written: short, specific to what they said, in your salon's own voice. It learns from the replies you've already posted, stays away from the stock phrases that make a reply sound canned, and nothing goes up until you approve it.</p></div>
              <div className="h-points h-points4">
                <div className="h-pt"><h3>"Thanks Jen, Maria will love hearing that. See you next month."</h3><p>Not "We're thrilled you had a wonderful experience!"</p></div>
                <div className="h-pt"><h3>Unhappy review?</h3><p>A real apology and your salon's number, never excuses and never an argument.</p></div>
                <div className="h-pt"><h3>Your weekly picture</h3><p>Every Monday: requests sent, ratings, new Google reviews and who to call back.</p></div>
                <div className="h-pt"><h3>In your pocket</h3><p>The Curivanta app on your phone, with a notification when someone needs a call back.</p></div>
              </div>
            </div>
          </section>

          <section className="h-block flush" id="price">
            <div className="h-wrap">
              <div className="h-head"><div className="h-kicker">Price</div><h2>$49 a month per location</h2>
                <p>No contract. Your monthly plan starts only when your texts go live, usually a few days after you sign up.</p></div>
              <style>{'.rv-price{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px}.rv-price>div{border:1px solid var(--line,#e3e8f2);border-radius:18px;padding:22px 24px}.rv-price ul{margin:10px 0 0;padding-left:18px;line-height:1.7}.rv-price .big{font-size:40px;font-weight:800;line-height:1}.rv-price .big small{font-size:16px;font-weight:500;opacity:.7}.rv-price table{width:100%;border-collapse:collapse;margin-top:10px;font-size:15px}.rv-price td{padding:9px 0;border-top:1px solid var(--line,#e3e8f2)}.rv-price td:last-child{text-align:right;font-weight:600}@media (max-width:760px){.rv-price{grid-template-columns:1fr}}'}</style>
              <div className="rv-price">
                <div>
                  <div className="big">$49<small>/month</small></div>
                  <ul>
                    <li>10 review requests a day (700 texts a month)</li>
                    <li>Every client gets your Google link</li>
                    <li>Ratings by text, and who to call back</li>
                    <li>Replies to your Google reviews, drafted for you</li>
                    <li>The Curivanta app and a Monday email</li>
                    <li>$49 setup, taken off your first month</li>
                  </ul>
                  <div className="h-ctas" style={{ marginTop: 18 }}><a className="h-btn h-btn-primary" href={START_URL} data-umami-event="cta_get_started" data-umami-event-where="reviews_price">Get started</a></div>
                </div>
                <div>
                  <h3 style={{ margin: 0 }}>Busy salon? Ask more clients.</h3>
                  <p style={{ margin: '6px 0 0' }}>Choose 15 or 20 a day in Settings. The extra texts are added to your bill at $10 per 250.</p>
                  <table>
                    <tbody>
                      <tr><td>10 a day</td><td>Included</td></tr>
                      <tr><td>15 a day</td><td>About $20 more a month</td></tr>
                      <tr><td>20 a day</td><td>About $40 more a month</td></tr>
                    </tbody>
                  </table>
                  <p style={{ margin: '12px 0 0', fontSize: 14, opacity: .75 }}>Want missed calls and texts answered too? <Link to="/pricing" style={{ color: 'inherit' }}>See the front desk plans</Link>.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="h-block flush" id="faq">
            <div className="h-wrap">
              <div className="h-head center"><div className="h-kicker">Questions</div><h2>Asked by owners like you</h2></div>
              <div className="h-faq">{FAQ.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
            </div>
          </section>
        </main>
      </div>
      <section className="nx-final">
        <div className="nx-wrap nx-final-in">
          <h2>Start asking every client for a review.</h2>
          <p>$49 a month, set up in about 5 minutes. Want missed calls and texts answered too? <Link to="/pricing" style={{ color: 'inherit' }}>See the front desk plans</Link>.</p>
          <div className="nx-ctas"><a className="nx-btn" href={START_URL} data-umami-event="cta_get_started" data-umami-event-where="reviews_final">Get started</a></div>
        </div>
      </section>
      <NxFoot />
    </div>
  );
};

export default ReviewsPage;
