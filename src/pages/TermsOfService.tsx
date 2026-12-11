import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ThemeToggle } from '../components/ThemeToggle';
import { SiteFooter } from '../components/SiteFooter';
import { NxShell, useIsNew } from './next/Chrome';
import './next/next.css';

// Terms for the Curivanta app (Starter, Light and Pro plans).
// Keep plan facts in step with curivanta-app (app/plans.py, app/config.py).
const UPDATED = 'December 11, 2026';

const H = ({ children }: { children: React.ReactNode }) => (
  <h3 style={{ color: 'var(--bone)', marginTop: '16px' }}>{children}</h3>
);
const mail = <a href="mailto:hello@curivanta.com" style={{ color: 'var(--brass)' }}>hello@curivanta.com</a>;

const TermsOfService = () => {
  useEffect(() => { document.title = 'Terms of Service | Curivanta'; }, []);
  const isNew = useIsNew();
  const body = (
      <section style={{ paddingTop: '160px', paddingBottom: '100px', minHeight: '80vh' }}>
        <div className="wrap" style={{ maxWidth: '800px' }}>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '32px' }}>Terms of Service</h1>
          <div style={{ color: 'var(--bone-dim)', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <p>Last updated: {UPDATED}</p>
            <p>These terms are an agreement between you and AUM SL LLC, a California limited liability company doing business as Curivanta ("Curivanta", "we", "us"), for using curivanta.com and the Curivanta app (app.curivanta.com). By signing up for or using Curivanta, you agree to them. If you sign up for a business, you confirm you are allowed to agree on its behalf and are at least 18.</p>

            <H>The service</H>
            <p>Curivanta helps salons and solo stylists answer missed calls and clients' texts. It texts back missed callers, answers clients' questions and books appointments by text using AI (and, on Light and Pro, by phone), asks clients for Google reviews, drafts replies to Google reviews for you to approve, and shows you everything in the app. Each plan covers one salon location.</p>
            <p><strong>Starter</strong> is for one person, such as a solo stylist or booth renter. It includes a Curivanta business number, and when a client wants to book, the AI books into SalonUltimate or Square if you use one of them, or sends your own online booking link. <strong>Light</strong> is for salons with a team. You keep your salon's number and forward missed calls to Curivanta, your team can have their own sign-ins, and the AI books straight into your booking software (currently SalonUltimate or Square). <strong>Pro</strong> includes everything in Light, and when nobody can pick up, an AI assistant answers the call: it tells the caller it is the salon's automated assistant and that the call is recorded and transcribed, answers questions, books appointments, takes messages, and lets the caller ask for a person or leave a voicemail. You choose when it answers. Light includes 30 minutes a month of the same assistant. <strong>Reviews</strong> is for salons that use SalonUltimate or Square and only want review requests: it sends up to 10 a day from a number registered in your salon's name, with one sign-in; it does not text back missed callers or answer clients.</p>

            <H>Plans, billing and usage</H>
            <p><strong>Setup fee.</strong> A $49 setup fee is charged when you sign up, on every plan. It covers setting up your account, your number and your carrier registration. When your texting goes live, the $49 is credited toward your first monthly fee. It is not refundable, including if you cancel before going live. When the sign-up page offers no setup fee or a free first month, those terms apply to your account instead.</p>
            <p><strong>Monthly fee.</strong> Your monthly fee ($49 for Starter, $99 for Light, $149 for Pro, $49 for Reviews) starts on the day your texting goes live, after the phone carriers approve your salon, which usually takes a few days after sign-up. It is then charged automatically each month, on that date, to the card you provided, through our payment processor, Stripe. Prices are shown on our website and at sign-up.</p>
            <p><strong>Included usage.</strong> Each billing month, texts and call minutes share one allowance, used in any mix: 700 on Starter, 1,300 on Light and 1,800 on Pro. Reviews includes 700 texts. Light also includes 30 minutes of the AI assistant answering calls, and Pro includes 200. Extra texts and call minutes are $10 for each 250, or part of 250. Extra assistant minutes on Pro are $10 for each 50, or part of 50. On Light, the assistant answers past its 30 minutes only if you choose a monthly limit for it in the app; extra assistant minutes are then $10 for each 40, or part of 40, and we never charge more than the limit you chose for that month. We email you when you reach 80% of your texts and minutes, and extra usage is added to your next monthly invoice. Unused texts and minutes don't carry over to the next month. Texting back missed callers never stops because of usage.</p>
            <p><strong>What counts.</strong> Texts are the messages Curivanta sends from your number: replies, text-backs, confirmations, review requests and messages you send from the app. A long text can count as more than one text. Call minutes are the time calls spend on your Curivanta number, added up to the second over the month: calls you answer or make in the app (and, on Starter, calls you answer on your cell), and calls that go to your greeting and voicemail, including the time they ring before that. Calls you answer on your own salon phone never reach Curivanta and don't count. On Light and Pro, the time the AI assistant spends on a call counts as assistant minutes instead of call minutes.</p>
            <p><strong>Changing plans.</strong> You can move from Starter to Light or Pro, or from Light to Pro, at any time from the billing page. If you are already live, you pay the difference for the rest of that month on your next bill. You can also move to a smaller plan from the billing page; the change starts on your next billing date, and nothing already paid is refunded.</p>
            <p><strong>Taxes.</strong> Prices do not include sales tax or similar taxes. Where the law requires us to charge tax on Curivanta, we add it to your invoice.</p>
            <p><strong>Price changes.</strong> If we change our prices, we will tell you at least 30 days before the new price applies to you.</p>
            <p><strong>Failed payments.</strong> If a payment fails, Stripe tries again over the following days and your service keeps working meanwhile. If every attempt fails, your plan ends and texting stops.</p>

            <H>No contract; cancelling</H>
            <p>Plans are month to month. You can cancel at any time from the billing page in the app, or by emailing {mail}. If you cancel after going live, your service continues until the end of the month you have paid for, and we do not charge you again. If you cancel before going live, we stop setup and do not charge a monthly fee. Monthly fees already paid are not refunded for partial months.</p>

            <H>Your responsibilities</H>
            <p><strong>Accurate information.</strong> You give us accurate details about your business, including the legal name, tax ID and contact details the phone carriers require. We submit these to the carriers for you. Carriers decide whether and when to approve texting.</p>
            <p><strong>Permission to text your clients.</strong> Curivanta texts people who have called or texted your business, or who have visited you, about their calls, appointments and visits. You are responsible for having your clients' permission to be contacted this way and for following the laws that apply to business texting and calls. When you add a client by hand or text a client from the app, you confirm they gave you their number and are OK with texts from your salon. Curivanta is registered for customer care messages: do not use it to send promotions or marketing messages.</p>
            <p><strong>Reviews.</strong> Curivanta asks every client the same way and gives everyone your Google link. Do not use it to filter who is asked for a review, or to offer anything in exchange for a review. We cannot remove or guarantee reviews, and what clients write is up to them.</p>
            <p><strong>Your accounts.</strong> Keep your sign-in email secure, add only people you trust to your team, and keep the access you gave us to your booking software and Google working. If that access stops, some features stop until it is restored.</p>
            <p><strong>Your team and your records.</strong> If you turn on sales or payroll, Curivanta reads those reports from your booking software, including each team member's hours, sales and tips, and shows them only to owners. You are responsible for how you use them with your team. If your salon serves children, the details parents give about their children (such as a first name, age or service) are handled the same way as other client information.</p>
            <p><strong>Fair use.</strong> Do not use Curivanta to send spam, to harass anyone, to break the law, or to try to get around usage limits or security.</p>

            <H>AI and the service</H>
            <p>The AI answers from the information about your salon that you and your website provide, only offers appointment times that are open in your booking system, and hands conversations it is unsure about to you. Like any person or software, it can make mistakes. You remain responsible for your appointments, prices, policies and client relationships, and should review conversations the app flags for you. Review replies are posted only after you approve them. When a conversation is waiting for your team, the AI may suggest a reply for you to edit and send, and if a client writes again and nobody at the salon answers within 30 minutes while you are open, the AI may pick the conversation back up, except complaints and urgent matters, which always wait for you. Curi, the assistant in the app, changes a setting only after you confirm it. On Pro, you can see every call the assistant answered, with a summary and what was said, and listen to its recording for 90 days; speech recognition can mishear, so check calls the app flags.</p>
            <p>We work to keep Curivanta running at all times, but it depends on phone carriers, our providers and your connected accounts, and may sometimes be unavailable or delayed. We may update and improve features over time.</p>
            <p><strong>Connecting other AI apps.</strong> If you connect an AI app such as Claude or ChatGPT to your salon, that app can look up your salon's information and, after you confirm each one, make changes. What you share with that app is also covered by its provider's terms. You can disconnect it at any time in the app.</p>
            <p><strong>Support access.</strong> To help you and to fix problems, Curivanta's team can view your salon's account the way you see it, including messages, calls, call recordings and transcripts. We do this only to run, support and improve the service, and we keep what we see confidential.</p>
            <p><strong>No emergency calls.</strong> Curivanta is not a replacement for a regular phone line and cannot be used to call 911 or other emergency services.</p>

            <H>Your data</H>
            <p>Your salon's information and your clients' information, including call transcripts, belong to you. We use it only to provide the service, as described in our <Link to="/privacy" style={{ color: 'var(--brass)' }}>Privacy Policy</Link>. You can ask us to export or delete it at any time.</p>
            <p><strong>We handle your clients' information for you.</strong> For your clients' information, we act on your behalf: we use it only to provide Curivanta to you as these terms and our Privacy Policy describe, keep it confidential, limit who on our team can see it, and use only the service providers listed in our Privacy Policy, who are bound to protect it. If we learn that your salon's information was accessed without permission, we will tell you promptly and help you with any notices the law requires. When your account closes, we delete your salon's information when you ask, except records the law requires us to keep.</p>

            <H>Ending the service</H>
            <p>We may suspend or end your account if payment fails, if you break these terms, or if a phone carrier requires it. Where we can, we will tell you first and give you a chance to fix the problem.</p>

            <H>Disclaimers and limits</H>
            <p>Curivanta is provided "as is". To the extent the law allows, we do not promise that it will be error-free or uninterrupted, or that it will produce any particular number of bookings or reviews. Our total liability for any claim relating to Curivanta is limited to the fees you paid us in the 12 months before the claim, and we are not liable for indirect or lost-profit damages. You agree to cover claims made against us that arise from how you use Curivanta to contact your clients. These terms are governed by the laws of the State of California.</p>

            <H>Changes to these terms</H>
            <p>If we change these terms, we will update the date at the top. If a change is significant, we will tell you by email or in the app before it takes effect.</p>

            <H>Website content</H>
            <p>The content on curivanta.com and in the app, including text, design and software, belongs to AUM SL LLC or its licensors. Curivanta is a trade name of AUM SL LLC.</p>

            <H>Contact us</H>
            <p>Questions about these terms: {mail}.</p>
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
            <Link className="navlink" to="/privacy">Privacy</Link>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      {body}

      <SiteFooter />
    </div>
  );
};

export default TermsOfService;
