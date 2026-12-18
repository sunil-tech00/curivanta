// A live sample call to Glow Studio, Curivanta's demo salon, from the browser (2026-12-08, for ad traffic: the first
// thing a visitor can do is talk to the AI, with nothing to fill in). The app (curivanta-app app/owner/try_page.py)
// gives a short calling token for the demo salon only; Twilio's calling script is loaded on the first tap. Each step
// is counted in the app's /try funnel under this page's name, with a random id kept in this browser (no personal
// details); "Hear it as your salon" carries that id to the preview page.
import { useEffect, useRef, useState } from 'react';
import { TRY_URL } from './Chrome';

const APP = 'https://app.curivanta.com';
const SDK = APP + '/static/twilio-voice-2.18.5.min.js';
const DEMO_TEL = '+19495231889';
const DEMO = '(949) 523-1889';

type TwilioCall = { on: (e: string, f: (x?: { code?: number }) => void) => void; disconnect: () => void; parameters?: { CallSid?: string } };
type TwilioDevice = { on: (e: string, f: (x?: { code?: number }) => void) => void; connect: (o: object) => Promise<TwilioCall>; destroy: () => void };
declare global { interface Window { Twilio?: { Device: { new (t: string, o: object): TwilioDevice; isSupported: boolean } } } }

let memoryId = '';
export const visitorId = (): string => {
  const make = () => 's' + Array.from(crypto.getRandomValues(new Uint8Array(12)), b => (b % 36).toString(36)).join('');
  try {
    let v = localStorage.getItem('cv_v');
    if (!v) { v = make(); localStorage.setItem('cv_v', v); }
    return v;
  } catch { return memoryId || (memoryId = make()); }
};

const step = (page: string, e: string, extra: object = {}) => {
  try {
    fetch(APP + '/try/event', { method: 'POST', headers: { 'Content-Type': 'application/json' }, keepalive: true,
      body: JSON.stringify({ e, v: visitorId(), page, ...extra }) }).catch(() => {});
  } catch { /* counting never gets in the way */ }
};

const loadSdk = () => new Promise<void>((ok, fail) => {
  if (window.Twilio?.Device) return ok();
  const s = document.createElement('script');
  s.src = SDK; s.onload = () => ok(); s.onerror = () => fail(new Error('sdk'));
  document.head.appendChild(s);
});

const mmss = (s: number) => { s = Math.max(0, s); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const MIC = "Your browser didn't allow the microphone. Allow it and tap again, or call " + DEMO + '.';
const NOPE = "The call couldn't connect. Please try again, or call " + DEMO + '.';

export const tryUrl = () => TRY_URL + '?v=' + encodeURIComponent(visitorId());

// page: how this page shows up in the funnel (admin > Previews), e.g. "salonultimate".
export const SampleCall = ({ page }: { page: string }) => {
  const [state, setState] = useState<'idle' | 'starting' | 'live' | 'done'>('idle');
  const [note, setNote] = useState<{ t: string; err?: boolean } | null>(null);
  const [left, setLeft] = useState('');
  const [preview, setPreview] = useState(TRY_URL);
  const [sid, setSid] = useState('');
  const [mail, setMail] = useState('');
  const [mailNote, setMailNote] = useState<{ t: string; sent?: boolean }>({ t: 'One email with what was said, nothing more.' });
  const r = useRef<{ device?: TwilioDevice; call?: TwilioCall; timer?: number; started: number; limit: number; over: boolean }>({ started: 0, limit: 180, over: false });

  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { step(page, 'view'); setPreview(tryUrl()); }, [page]);
  useEffect(() => {                    // did they see the button at all? (once, when most of it is on screen)
    const el = box.current?.querySelector('button');
    if (!el || !('IntersectionObserver' in window)) return;
    const o = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { o.disconnect(); step(page, 'saw_button'); } }, { threshold: 0.6 });
    o.observe(el);
    return () => o.disconnect();
  }, [page]);
  useEffect(() => () => { const x = r.current; window.clearInterval(x.timer); x.call?.disconnect(); x.device?.destroy(); }, []);

  const cleanup = () => {
    const x = r.current;
    window.clearInterval(x.timer); x.timer = undefined;
    try { x.device?.destroy(); } catch { /* already gone */ }
    x.device = undefined; x.call = undefined;
  };
  const fail = (t: string, why: string) => { cleanup(); setState('idle'); setNote({ t, err: true }); step(page, 'sample_failed', { why }); };
  const finished = () => {
    const x = r.current;
    if (x.over) return;
    x.over = true;
    const secs = x.started ? Math.round((Date.now() - x.started) / 1000) : 0;
    cleanup();
    if (secs >= 30) step(page, 'sample_done', { s: secs });
    setState(x.started ? 'done' : 'idle');
    setNote(x.started ? null : { t: NOPE, err: true });
  };
  const connected = () => {
    const x = r.current;
    setSid(x.call?.parameters?.CallSid || '');
    x.started = Date.now(); setState('live'); setLeft(mmss(x.limit) + ' left');
    step(page, 'sample_connected');
    x.timer = window.setInterval(() => {
      const s = Math.round((Date.now() - x.started) / 1000);
      setLeft(mmss(x.limit - s) + ' left');
      if (s > x.limit + 30) x.call?.disconnect();          // the AI wraps up at the limit; this is the backstop
    }, 500);
  };

  const start = async () => {
    const x = r.current;
    x.over = false; x.started = 0; setSid('');
    setState('starting'); setNote({ t: 'Your browser will ask to use your microphone.' });
    let d: { ok: boolean; token?: string; seconds?: number; error?: string };
    try {
      d = await (await fetch(APP + '/try/sample', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ v: visitorId(), page }) })).json();
    } catch { return fail(NOPE, 'network'); }
    if (!d.ok || !d.token) { setState('idle'); setNote({ t: (d.error || "The sample call isn't available right now.").replace('below', 'on the preview page'), err: true }); return; }
    x.limit = d.seconds || 180;
    try { await loadSdk(); } catch { return fail(NOPE, 'sdk'); }
    const T = window.Twilio!;
    if (!T.Device.isSupported) return fail("This browser can't make calls. Try Chrome or Safari, or call " + DEMO + '.', 'unsupported');
    const device = new T.Device(d.token, { codecPreferences: ['opus', 'pcmu'], closeProtection: false });
    x.device = device;
    device.on('error', e => {
      const c = e?.code;
      if (c === 31401 || c === 31402 || c === 31208) fail(MIC, 'mic'); else fail(NOPE, 'error ' + c);
    });
    try {
      const call = await device.connect({ params: { To: 'glow' } });
      x.call = call;
      call.on('accept', connected);
      call.on('disconnect', finished); call.on('cancel', finished); call.on('reject', finished);
      call.on('error', e => {
        if (x.started) return;
        const c = e?.code;
        if (c === 31401 || c === 31402 || c === 31208) fail(MIC, 'mic'); else fail(NOPE, 'call ' + c);
      });
    } catch (e) {
      const n = (e as { name?: string })?.name || '';
      fail(n === 'NotAllowedError' || n === 'PermissionDeniedError' ? MIC : NOPE, n === 'NotAllowedError' ? 'mic' : 'connect');
    }
  };

  const sendMail = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setMailNote({ t: 'Sending...' });
    try {
      const d = await (await fetch(APP + '/try/sample/email', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ v: visitorId(), page, email: mail, call: sid }) })).json();
      setMailNote(d.ok ? { t: 'Sent. Check your inbox.', sent: true } : { t: d.error || "That didn't work. Please try again." });
    } catch { setMailNote({ t: "That didn't work. Please try again." }); }
  };

  return (
    <div className="nx-sample" ref={box}>
      {state === 'live' || state === 'starting' ? (
        <div className="nx-sample-live" role="status">
          <span className="nx-sample-dot" aria-hidden="true" />
          <span className="nx-sample-txt"><b>{state === 'live' ? "You're talking to Glow Studio" : 'Connecting...'}</b>{state === 'live' && <span>{left}</span>}</span>
          <button type="button" className="nx-sample-end" onClick={() => { if (r.current.call) r.current.call.disconnect(); else finished(); }}>Hang up</button>
        </div>
      ) : (
        <div className="nx-ctas left">
          {state === 'done' ? (
            <>
              <a className="nx-btn" href={preview} data-umami-event="try_preview" data-umami-event-where={page + '_after_sample'}>Hear it as your salon</a>
              <button type="button" className="nx-btn nx-btn-ghost" onClick={start}>Call again</button>
            </>
          ) : (
            <>
              <button type="button" className="nx-btn" onClick={start} data-umami-event="sample_call" data-umami-event-where={page}>Try a sample call</button>
              <a className="nx-btn nx-btn-ghost" href={preview} data-umami-event="try_preview" data-umami-event-where={page + '_hero'}>Hear it as your salon</a>
            </>
          )}
        </div>
      )}
      <p className={'nx-sample-note' + (note?.err ? ' err' : '')}>
        {state === 'done' && !note ? "That's what your clients would hear. Now hear it answer as your own salon, with your services and open times."
          : note ? note.t
          : <>Talk to Glow Studio, our demo salon, right here in your browser. Ask for a haircut on Saturday. Up to 3 minutes, nothing to fill in. Prefer to call? <a href={'tel:' + DEMO_TEL} data-umami-event="demo_call" data-umami-event-where={page + '_hero'}>{DEMO}</a></>}
      </p>
      {state === 'done' && sid && (
        <form className="nx-sample-mail" onSubmit={sendMail}>
          <label htmlFor="nx-sample-mail-in">Want the conversation by email?</label>
          {!mailNote.sent && (
            <div className="nx-sample-mail-row">
              <input id="nx-sample-mail-in" type="email" autoComplete="email" required placeholder="you@yoursalon.com" value={mail} onChange={e => setMail(e.target.value)} />
              <button type="submit" className="nx-btn nx-btn-ghost">Email it to me</button>
            </div>
          )}
          <p className="nx-sample-note">{mailNote.t}</p>
        </form>
      )}
    </div>
  );
};
