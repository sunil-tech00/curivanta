import { Link } from 'react-router-dom';

// What a plan costs in bookings (2026-12-31, /salonultimate and /square): plan price / average ticket, rounded up.
// Plain arithmetic, the same rule as /roi. Prices as on /pricing.
const PLANS: [string, number][] = [['Starter', 49], ['Light', 99], ['Pro', 149]];
const TICKETS = [30, 65, 120];
const need = (price: number, ticket: number) => Math.max(1, Math.ceil(price / ticket));

export const Payback = () => (
  <section className="nx-sec nx-soft" id="payback">
    <div className="nx-wrap">
      <div className="nx-head"><h2>How many bookings cover the plan</h2><p>Count the appointments a month you'd need to win back for each plan to pay for itself.</p></div>
      <table className="nx-payback">
        <thead><tr><th scope="col">Your average ticket</th>{PLANS.map(([n, p]) => <th scope="col" key={n}>{n}<small>${p} a month</small></th>)}</tr></thead>
        <tbody>{TICKETS.map(t => (
          <tr key={t}><th scope="row">${t}</th>{PLANS.map(([n, p]) => <td key={n}><b>{need(p, t)}</b><span>{need(p, t) === 1 ? 'booking' : 'bookings'}</span></td>)}</tr>
        ))}</tbody>
      </table>
      <p className="nx-center nx-payback-more">Put in your own missed calls and prices in the <Link to="/roi">ROI calculator</Link>, or <Link to="/results">see what three salons got</Link>.</p>
    </div>
  </section>
);
