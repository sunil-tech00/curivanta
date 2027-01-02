import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ThemeToggle } from '../components/ThemeToggle';
import { SiteFooter } from '../components/SiteFooter';
import { NxShell, useIsNew } from './next/Chrome';
import './next/next.css';

// Covers the Curivanta app (app.curivanta.com) for salons and solo stylists, the texts and calls
// we handle for them, and this website. The old solar quote review (archived in archive/solar) had its own privacy page. Keep in step with the app
// (curivanta-app/docs/curivanta-features.md) and with the SMS wording carriers require.
const UPDATED = 'January 1, 2027';

const H = ({ children }: { children: React.ReactNode }) => (
  <h3 style={{ color: 'var(--bone)', marginTop: '16px' }}>{children}</h3>
);
const mail = <a href="mailto:hello@curivanta.com" style={{ color: 'var(--brass)' }}>hello@curivanta.com</a>;

const PrivacyPolicy = () => {
  useEffect(() => { document.title = 'Privacy Policy | Curivanta'; }, []);
  const isNew = useIsNew();
  const body = (
      <section style={{ paddingTop: '160px', paddingBottom: '100px', minHeight: '80vh' }}>
        <div className="wrap" style={{ maxWidth: '800px' }}>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '32px' }}>Privacy Policy</h1>
          <div style={{ color: 'var(--bone-dim)', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <p>Last updated: {UPDATED}</p>
            <p>Curivanta, a trade name of AUM SL LLC, a California limited liability company ("Curivanta", "we", "us"), makes software that helps salons and solo stylists answer missed calls, reply to and book clients by text and, on the Light and Pro plans, by phone, and ask clients for Google reviews. This policy explains what information we collect, how we use it, and the choices you have. It covers our website (curivanta.com), the Curivanta app (app.curivanta.com), and the texts and calls we handle for the salons that use Curivanta.</p>
            <p>If you are a client of a salon that uses Curivanta, the salon decides how your information is used, and we handle it on the salon's behalf. You can contact the salon directly, or us at {mail}.</p>

            <H>Information we collect</H>
            <p><strong>From salon owners and their team.</strong> Your name, email address and phone number; your salon's details, such as its name, legal name, tax ID (EIN), address, website, hours, services, prices and stylists; the business information phone carriers require to approve texting; and how you use the app. When you connect your booking software (such as SalonUltimate) or your Google Business Profile, we store the sign-in details or access you give us so Curivanta can work with those accounts. If an owner turns on sales or payroll, we read the salon's sales report from its booking software, including daily totals and each team member's name, hours, sales and tips, keep up to about 400 days of it, and show it only to owners. When you use Curi, the help assistant in the app, we keep the conversation so we can answer and follow up. If you use our phone app, we keep a device token so we can send you notifications and ring the app for calls. Payments are handled by Stripe; we never see or store your full card number.</p>
            <p><strong>From salon clients.</strong> When a client calls or texts a salon that uses Curivanta, visits a salon whose booking software is connected (we save each checkout: the client's name and phone number, the service, the stylist and the time), or is sent a review request, we handle: their phone number and name; the text messages exchanged, and any photos they text to the salon; call details such as time, length and outcome; voicemails they leave, including the recording and a written transcript; on the Pro plan, a recording, a written transcript and a short summary of calls the AI assistant answers; appointment details such as service, stylist and time; the rating and any private note they give about a visit; the language they prefer; and whether they have opted in or out of texts. At salons that serve children, this can include details a parent gives about their child, such as a first name, age or service; we collect these from the parent, not from the child. Calls answered by a person in the app are not recorded. When the AI assistant answers a call, it tells the caller at the start that it is the salon's automated assistant and that the call is recorded and transcribed. The recording is kept for 90 days, so the salon can check what was said, and is then deleted; the transcript and summary are kept with the salon's other call history.</p>
            <p><strong>From salon owners trying a preview.</strong> When you try "hear it answer as your salon", we keep the link you paste, what we read from it (your salon's name, services, hours, stylists and open times), your cell number, and your email and name if you give them. Preview calls are recorded and transcribed and shown only on your private preview page. Nothing is booked or texted to anyone. We may email or call you about your preview and Curivanta, and we don't text you unless you ask; every email has a link to stop them.</p>
            <p><strong>Sample calls and our demo salon.</strong> Anyone who calls our demo salon, by phone or with "Try a sample call" on our website, talks to the AI assistant and is told the call is recorded and transcribed. We keep the recording for 90 days and the transcript to check and improve how the assistant answers. Nothing is booked or texted.</p>
            <p><strong>From website visitors.</strong> We use Umami, a privacy-focused analytics service, to count page visits and actions such as clicking a button or starting a checkout. Umami does not use cookies, does not track you across other websites, and reports visits only in aggregate. Your browser also keeps, for 30 days, the site or ad that first brought you here and the first page you saw; if you start signing up, we receive that with your details so we know how salons find us. We also use the Meta (Facebook) pixel on our website and on the page where salon owners start a preview, to see which of our ads bring visitors and to show our ads to people who visited. It uses Meta's cookies, and Meta may combine it with what it knows about your Facebook or Instagram account under Meta's own privacy policy. It is never used in the owner app or on a preview's own page. You can turn off ads based on your activity in your Facebook or Instagram ad settings. On our preview and sample-call pages we also set our own cookie to count each step a visitor takes (such as starting a sample call) and note whether the visit is from a phone or a computer; we don't record your IP address with it. If you fill in a form on our website, we receive what you enter.</p>

            <H>How we use information</H>
            <p>We use it to provide the service: texting back missed callers, answering clients' questions and booking appointments, sending review requests, drafting replies to Google reviews for the owner to approve, sending owners notifications, and showing owners their calls, messages, bookings and reviews. We also use it to register salons with the phone carriers for texting, to bill for the service, to provide support, to keep the service secure, and to fix problems and improve how the service works. We do not sell personal information, and we do not use salon clients' information for our own marketing.</p>

            <H>AI</H>
            <p>Curivanta uses AI from Anthropic (Claude) to read and write text: to reply to clients' messages, to talk with callers on the Pro plan, to read a salon's website during setup, to draft review requests, review replies and suggested replies, to summarize calls and spot urgent voicemails, and to answer questions in Curi, the help assistant in the app. To do this, the relevant messages and salon details are sent to Anthropic, which processes them for us and does not use them to train its models. The AI only offers appointment times that are actually open, and hands conversations it is unsure about to the salon.</p>

            <H>Text messaging (SMS)</H>
            <p>Texts are sent on behalf of the salon a client contacted or visited. Message frequency varies. Message and data rates may apply. Reply STOP to any message to stop receiving texts from that salon, and HELP for help. Opt-outs are honored automatically.</p>
            <p>No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Text messaging originator opt-in data and consent will not be shared with any third parties, except the service providers who deliver the messages for us.</p>

            <H>Who we share information with</H>
            <p>We share information only with companies that help us run Curivanta, and only as needed for that:</p>
            <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <li>Twilio, for phone numbers, calls, texts, voicemail and carrier registration (which passes the salon's business details to the phone carriers and their registry), and, on the Pro plan, for turning callers' speech into text and the assistant's replies into speech, which Twilio does through its partners Deepgram and ElevenLabs</li>
              <li>Anthropic, for AI (see above)</li>
              <li>Stripe, for payments</li>
              <li>Brevo, for sending email</li>
              <li>Supabase and Render, for storing data and hosting the app and website</li>
              <li>Apple and Google (Firebase), for sending notifications to our phone app</li>
              <li>Sentry, for error reports, with phone numbers masked and without message contents</li>
              <li>Google Places, to look up a salon's address and its public business listing (such as hours and review link)</li>
              <li>Google, SalonUltimate, BookedBy and Square, only when a salon connects those accounts, to post review replies, to check openings and book appointments, and to read the salon's checkouts and, if the owner turns it on, its sales reports</li>
              <li>An AI app such as Claude or ChatGPT, only when an owner connects it to their salon; it then receives what the owner asks it to look up, under its provider's own privacy policy</li>
            </ul>
            <p>We may also share information if the law requires it, to protect people's safety or our rights, or as part of a sale or merger of our business, in which case this policy continues to apply.</p>

            <H>How we protect information</H>
            <p>Each salon's information is kept separate from every other salon's. Sign-in details for connected accounts, tax IDs and similar sensitive details are stored encrypted. Access is limited to the people who need it to run the service: Curivanta's own team can view a salon's account, including messages, calls, recordings and transcripts, only to support that salon or fix a problem. Owners and their team sign in with a one-time code sent to their email, and front-desk logins cannot see billing, settings, sales or payroll. If we learn that a salon's information was accessed without permission, we will tell that salon promptly and give any other notices the law requires. No system is perfectly secure, but we work to protect what you share with us.</p>

            <H>How long we keep information</H>
            <p>We keep a salon's information while its Curivanta account is open, so the service can work and owners can look back at past calls, messages and reviews. Recordings of calls the AI assistant answered, and photos clients text to a salon, are deleted after 90 days; voicemails stay with the salon's call history. Sales and payroll days are kept for about 400 days. After an account is closed, we delete the salon's information when asked, and we may keep billing records and opt-out records as long as the law requires. Previews end after 30 days: their calls, recordings, transcripts and pretend texts are deleted then, and we keep the salon's name and the owner's contact details until you ask us to delete them.</p>

            <H>Your choices</H>
            <p>Salon owners can view and update their information in the app, and can ask us to export or delete it by emailing {mail} (see <Link to="/delete-account" style={{ color: 'var(--brass)' }}>how to delete your account</Link>). Salon clients can reply STOP to stop texts, and can ask the salon or us to see, correct or delete their information. If you live in California or another place that gives you privacy rights, you can use those rights by emailing us; we will not treat you differently for doing so.</p>

            <H>Children</H>
            <p>Curivanta is a service for businesses and is not directed at children under 13. We do not knowingly collect information directly from children. Some salons that use Curivanta serve children, and their information comes from a parent, as described above.</p>

            <H>Changes to this policy</H>
            <p>If we change this policy, we will update the date at the top. If a change is significant, we will tell salon owners by email or in the app before it takes effect.</p>

            <H>Contact us</H>
            <p>Questions, requests or complaints about privacy: {mail}.</p>
          </div>
        </div>
      </section>
  );
  if (isNew) return <NxShell><div className="nx-doc">{body}</div></NxShell>;
  return (
    <div className="curivanta-theme">
      <header className="nav">
        <div className="nav-inner">
          <div className="brand">
            <Link to="/">
              <img src="/brand/logo-dark.png" alt="Curivanta" className="dark-logo" style={{ height: '32px', width: 'auto' }} />
              <img src="/brand/logo-light.png" alt="Curivanta" className="light-logo" style={{ height: '32px', width: 'auto' }} />
            </Link>
          </div>
          <nav className="links">
            <Link className="navlink" to="/terms">Terms</Link>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      {body}

      <SiteFooter />
    </div>
  );
};

export default PrivacyPolicy;
