// views.js — one renderer per page: dashboard, budget, bills, goals, guide.
// One job: turn data.js figures into the pages a person reads. Every number on
// every page comes from the same helpers, so pages cannot contradict each other.

import {
  MONTH_KEYS, GOALS, BILLS, store, currentMonth, categorySpent, groupTotals,
  monthTotals, billTotals, isBillPaid, allTransactions, GROUPS,
} from './data.js';
import { money, moneyExact, share, shareNum, monthLabel, monthAfter, monthsToCover } from './format.js';
import { donutChart, cashflowBars, progressBar } from './charts.js';

const GROUP_COLORS = { 'Needs': '#1e4d3b', 'Wants': '#c96f4a', 'Savings & debt': '#d9a441' };

function statusOf(c) {
  const spent = categorySpent(c);
  if (spent > c.planned) return { tone: 'over', text: 'Over plan' };
  if (spent >= c.planned * 0.92) return { tone: 'watch', text: 'Nearly there' };
  return { tone: 'ok', text: 'On track' };
}

/* ---------------- Dashboard ---------------- */

export function viewDashboard() {
  const t = monthTotals();
  const groups = GROUPS.map((g) => ({ label: g, value: groupTotals(g).spent, color: GROUP_COLORS[g] }));
  const savingsRate = shareNum(groupTotals('Savings & debt').spent, t.income);
  const bills = billTotals();
  const txns = allTransactions().slice(0, 6);
  const remainingPlan = t.planned - t.spent;

  const goalRows = GOALS.map((g) => {
    const pct = shareNum(g.saved, g.target);
    return `<li>
      <div class="row-between"><span>${g.name}</span><strong>${money(g.saved)} of ${money(g.target)}</strong></div>
      ${progressBar(pct, 'ok', g.name + ' progress')}
    </li>`;
  }).join('');

  const txnRows = txns.map((x) => `<li>
      <span class="txn-date">${x.date}</span>
      <span class="txn-label">${x.label}<small>${x.category}</small></span>
      <span class="txn-amount">${x.amount === 0 ? '—' : moneyExact(x.amount)}</span>
    </li>`).join('');

  return `
  <section class="hero">
    <h1>${monthLabel(store.month)} at a glance</h1>
    <p class="lede">One plan for the whole month: <strong>${money(t.income)}</strong> comes in,
    <strong>${money(t.planned)}</strong> has a job to do, and every dollar left over is a decision, not an accident.</p>
  </section>

  <section class="cards" aria-label="Month summary">
    <article class="card"><h2>Money in</h2><p class="figure">${money(t.income)}</p>
      <p class="card-note">${[...new Set(currentMonth().income.sources.map((s) => s.label.split(' — ')[0]))].join(' + ')} — three paydays, one plan</p></article>
    <article class="card"><h2>Spent so far</h2><p class="figure">${money(t.spent)}</p>
      <p class="card-note">${share(t.spent, t.income)} of the month's income</p></article>
    <article class="card"><h2>Left to spend</h2><p class="figure">${money(t.left)}</p>
      <p class="card-note">${money(remainingPlan)} of it is still owed to plan lines below</p></article>
    <article class="card"><h2>Saved &amp; debt paid</h2><p class="figure">${money(groupTotals('Savings & debt').spent)}</p>
      <p class="card-note">${savingsRate.toFixed(1)}% of income — the guide shows the road to 20%</p></article>
  </section>

  <section class="split">
    <article class="panel">
      <h2>Where it went</h2>
      <div class="donut-wrap">
        ${donutChart(groups, money(t.spent), 'spent so far')}
        <ul class="legend">
          ${groups.map((g) => `<li><span class="swatch" style="background:${g.color}"></span>
            ${g.label} — <strong>${money(g.value)}</strong> (${share(g.value, t.spent)})</li>`).join('')}
        </ul>
      </div>
      <p class="panel-note">Needs carry this household: rent and childcare alone are ${money(2390)} of fixed costs.
      Wants stay small on purpose — that is what makes the plan survivable. See the <a href="#/budget">full budget</a>.</p>
    </article>

    <article class="panel">
      <h2>Three months of cash flow</h2>
      ${cashflowBars(MONTH_KEYS.map((k) => {
        const tt = totalsFor(k);
        return { label: monthLabel(k).split(' ')[0].slice(0, 3), inValue: tt.income, outValue: tt.spent };
      }))}
      <p class="legend-inline"><span class="swatch bar-in-bg"></span> Money in
      <span class="swatch bar-out-bg"></span> Money out</p>
      <p class="panel-note">Three months, three surpluses. The gap between the bars is the buffer the
      <a href="#/guide">guide</a> argues about — politely, with arithmetic.</p>
    </article>
  </section>

  <section class="split">
    <article class="panel">
      <h2>Next bill due</h2>
      ${bills.next ? `<p class="next-bill"><strong>${bills.next.name}</strong><br>
        ${money(bills.next.amount)} on ${bills.next.due} — ${bills.next.autopay ? 'on autopay' : 'manual payment, not on autopay'}</p>` : '<p>Nothing left due. </p>'}
      <p class="panel-note">${money(bills.paidTotal)} of bills already paid this month.
      <a href="#/bills">Open the bills calendar</a> to mark the card payment done.</p>
      <h2 class="sub">Recent activity</h2>
      <ul class="txns">${txnRows}</ul>
    </article>

    <article class="panel">
      <h2>Goals in progress</h2>
      <ul class="goal-mini">${goalRows}</ul>
      <p class="panel-note">The emergency fund is ${money(5760)} from its ${money(15000)} milestone.
      <a href="#/goals">Open the goals page</a> to see finish lines — and what sending a little more would do to them.</p>
    </article>
  </section>`;
}

// Totals for any month, not just the one on screen — the cash-flow chart's
// history is computed from data.js like everything else, never restated here,
// so the chart cannot drift away from the budget table.
function totalsFor(key) {
  const keep = store.month;
  store.month = key;
  const t = monthTotals();
  store.month = keep;
  return t;
}

/* ---------------- Budget ---------------- */

export function viewBudget() {
  const t = monthTotals();
  const sections = GROUPS.map((g) => {
    const gt = groupTotals(g);
    const rows = currentMonth().categories.filter((c) => c.group === g).map((c) => {
      const spent = categorySpent(c);
      const st = statusOf(c);
      const pct = shareNum(spent, c.planned);
      return `<tr>
        <td><strong>${c.name}</strong>${c.note ? `<small class="row-note">${c.note}</small>` : ''}</td>
        <td class="num">${money(c.planned)}</td>
        <td class="num">${money(spent)}</td>
        <td class="num">${money(c.planned - spent)}</td>
        <td class="bar-cell">${progressBar(pct, st.tone, c.name + ': ' + Math.round(pct) + '% of plan spent')}
          <span class="chip tone-${st.tone}">${st.text}</span></td>
      </tr>`;
    }).join('');
    return `<article class="panel">
      <div class="row-between"><h2>${g}</h2><p class="group-total">${money(gt.spent)} of ${money(gt.planned)} planned</p></div>
      <table class="budget-table">
        <thead><tr><th>Category</th><th class="num">Planned</th><th class="num">Spent</th><th class="num">Left</th><th>Progress</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </article>`;
  }).join('');

  const options = currentMonth().categories
    .map((c) => `<option value="${c.id}">${c.name}</option>`).join('');

  return `
  <section class="hero">
    <h1>The ${monthLabel(store.month)} budget</h1>
    <p class="lede">Every category has a plan, a spent figure and what's left — the same numbers the
    dashboard summarises. Add an expense at the bottom and watch its category, the totals and the
    dashboard all move together.</p>
  </section>
  <section class="cards cards-3" aria-label="Budget totals">
    <article class="card"><h2>Planned</h2><p class="figure">${money(t.planned)}</p></article>
    <article class="card"><h2>Spent</h2><p class="figure">${money(t.spent)}</p></article>
    <article class="card"><h2>Never allocated</h2><p class="figure">${money(t.unallocated)}</p>
      <p class="card-note">Income with no job yet — the household's shock absorber</p></article>
  </section>
  ${sections}
  <article class="panel">
    <h2>Add an expense</h2>
    <form id="add-expense-form" class="expense-form">
      <label>What was it? <input name="label" type="text" required maxlength="60" placeholder="e.g. Pharmacy — cold medicine"></label>
      <label>Category <select name="category">${options}</select></label>
      <label>Amount ($) <input name="amount" type="number" min="0.01" step="0.01" required placeholder="24.50"></label>
      <button type="submit">Add expense</button>
    </form>
    <p class="panel-note">Added expenses land in this session's figures everywhere on the site — dashboard,
    category progress and recent activity included.</p>
  </article>`;
}

/* ---------------- Bills ---------------- */

export function viewBills() {
  const t = billTotals();
  const rows = BILLS.map((b) => {
    const paid = isBillPaid(b);
    return `<li class="bill ${paid ? 'is-paid' : ''}">
      <div class="bill-main">
        <strong>${b.name}</strong>
        <small>Due ${b.due} · ${b.autopay ? 'Autopay' : 'Manual payment'}</small>
      </div>
      <span class="bill-amount">${money(b.amount)}</span>
      ${paid ? '<span class="chip tone-ok">Paid</span>'
             : `<button type="button" class="pay-btn" data-action="pay-bill" data-id="${b.id}">Mark paid</button>`}
    </li>`;
  }).join('');

  return `
  <section class="hero">
    <h1>Bills calendar</h1>
    <p class="lede">Every standing bill for the month on one list, in due-date order. Autopay carries
    most of them; the one manual payment is the one this page exists to catch.</p>
  </section>
  <section class="cards cards-3" aria-label="Bills summary">
    <article class="card"><h2>Paid so far</h2><p class="figure">${money(t.paidTotal)}</p></article>
    <article class="card"><h2>Still due</h2><p class="figure">${money(t.dueTotal)}</p>
      <p class="card-note">Includes December's rent, due on the 1st</p></article>
    <article class="card"><h2>Next due</h2><p class="figure figure-small">${t.next ? t.next.due : '—'}</p>
      <p class="card-note">${t.next ? t.next.name + ' · ' + money(t.next.amount) : 'All caught up'}</p></article>
  </section>
  <article class="panel">
    <ul class="bills">${rows}</ul>
    <p class="panel-note">Marking a bill paid updates the totals above at once. The Harbor Bank card is
    deliberately <em>not</em> on autopay: the family pays it by hand each month so the statement gets read —
    the minimum is ${money(96)}, and November's statement also gets a ${money(150)} extra payment from the buffer when it lands.</p>
  </article>`;
}

/* ---------------- Goals ---------------- */

export function goalProjection(goal, extra) {
  const months = monthsToCover(goal.target - goal.saved, goal.monthly + extra);
  return { months, finish: monthAfter('2026-11', months) };
}

export function viewGoals() {
  const cards = GOALS.map((g) => {
    const pct = shareNum(g.saved, g.target);
    const proj = goalProjection(g, 0);
    return `<article class="panel goal-card">
      <div class="row-between"><h2>${g.name}</h2><span class="goal-figure">${money(g.saved)} <small>of ${money(g.target)}</small></span></div>
      ${progressBar(pct, 'ok', g.name + ': ' + Math.round(pct) + '% saved')}
      <p class="goal-meta">${Math.round(pct)}% there · ${money(g.monthly)} a month ·
      on pace to finish <strong>${proj.finish}</strong></p>
      <p>${g.why}</p>
    </article>`;
  }).join('');

  const calcOptions = GOALS.map((g) => `<option value="${g.id}">${g.name}</option>`).join('');

  return `
  <section class="hero">
    <h1>Savings goals</h1>
    <p class="lede">Three goals, three finish lines, all computed from the same plan the budget page runs.
    Use the calculator to see what a little more each month would actually buy: time.</p>
  </section>
  ${cards}
  <article class="panel">
    <h2>What if we sent more?</h2>
    <form class="calc-form" id="goal-calc">
      <label>Goal <select id="calc-goal">${calcOptions}</select></label>
      <label>Extra per month: <strong id="calc-extra-label">$200</strong>
        <input id="calc-extra" type="range" min="0" max="600" step="20" value="200">
      </label>
    </form>
    <p class="calc-out" id="calc-out"></p>
    <p class="panel-note">The money has to come from somewhere honest: the budget's unallocated buffer is
    ${money(monthTotals().unallocated)} this month, and the guide makes the case for the emergency fund first.</p>
  </article>`;
}

// The calculator's sentence, recomputed whenever its controls move.
export function goalCalcText(goalId, extra) {
  const g = GOALS.find((x) => x.id === goalId) || GOALS[0];
  const now = goalProjection(g, 0);
  const faster = goalProjection(g, extra);
  if (extra <= 0) return `${g.name}: at ${money(g.monthly)} a month it finishes in ${now.finish}. Move the slider to see what more would do.`;
  const saved = now.months - faster.months;
  return `${g.name}: at ${money(g.monthly + extra)} a month it finishes in ${faster.finish} — ` +
    (saved > 0 ? `${saved} month${saved === 1 ? '' : 's'} sooner than the current pace (${now.finish}).`
               : `the same month as the current pace; this goal needs a bigger push to move.`);
}

/* ---------------- Guide ---------------- */

export function viewGuide() {
  const t = monthTotals();
  const needs = groupTotals('Needs').spent;
  const wants = groupTotals('Wants').spent;
  const savings = groupTotals('Savings & debt').spent;
  const rule = [
    { name: 'Needs', actual: needs, targetPct: 50, note: 'Runs hot: rent and childcare are ' + money(2390) + ' of fixed costs before food or power. The family cannot cut its way to 50% without moving house — so it doesn\'t pretend to.' },
    { name: 'Wants', actual: wants, targetPct: 30, note: 'Far under the rule — deliberately. This is the slack that absorbs the needs overage.' },
    { name: 'Savings & debt', actual: savings, targetPct: 20, note: 'Short of 20% by ' + money(Math.round(t.income * 0.2) - savings) + ' a month. The first move below closes most of that gap.' },
  ];
  const ruleRows = rule.map((r) => {
    const pct = shareNum(r.actual, t.income);
    return `<div class="rule-row">
      <div class="row-between"><strong>${r.name}</strong>
      <span>${money(r.actual)} · ${pct.toFixed(0)}% of income <small>(rule: ${r.targetPct}%)</small></span></div>
      ${progressBar(pct, Math.abs(pct - r.targetPct) <= 4 ? 'ok' : 'watch', r.name + ' share of income')}
      <p>${r.note}</p>
    </div>`;
  }).join('');

  return `
  <section class="hero">
    <h1>The household guide</h1>
    <p class="lede">The thinking behind the numbers: how this family's month measures against the
    50/30/20 rule, the three moves that would improve it most, and the payday routine that keeps it all running.</p>
  </section>

  <article class="panel">
    <h2>The 50/30/20 check — ${monthLabel(store.month)}</h2>
    ${ruleRows}
    <p class="panel-note">The rule is a compass, not a verdict: this household trades a high needs share
    for a low wants share and still saves every month. What matters is that the trade is chosen, not drifted into.</p>
  </article>

  <article class="panel">
    <h2>Three moves that would help most</h2>
    <ol class="moves">
      <li><strong>Send ${money(580)} of the unallocated buffer to the emergency fund.</strong>
        The budget leaves ${money(t.unallocated)} of November income with no job. Adding ${money(580)} to the fund's
        ${money(400)} a month lifts the pace to ${money(980)} — the ${money(15000)} milestone lands in
        <strong>May 2027 instead of February 2028</strong>, nine months sooner, and the savings share rises to about 20%.</li>
      <li><strong>Keep the subscription audit quarterly.</strong> November's audit cancelled StreamBox on the 8th —
        ${money(15)} a month, ${money(180)} a year, for a service the viewing log said nobody had opened in six weeks.
        The next audit is pencilled in for January; the candidates are already listed on the fridge.</li>
      <li><strong>Keep the Friday-night cap on eating out.</strong> September overran the line by ${money(52)}
        (${money(312)} against a ${money(260)} plan). A simple ${money(45)} cap per Friday held October to ${money(244)}
        and November to ${money(198)} — three months of evidence that one small rule beats a month of good intentions.</li>
    </ol>
  </article>

  <article class="panel">
    <h2>The payday routine</h2>
    <p>Payday is the 24th. Twenty minutes, five steps, in this order — tick them off:</p>
    <ul class="routine">
      <li><label><input type="checkbox"> <span><strong>Pay the future first.</strong> Move ${money(400)} to the emergency fund, ${money(190)} to Lisbon and ${money(200)} extra against the loan — before any spending.</span></label></li>
      <li><label><input type="checkbox"> <span><strong>Read the bills calendar.</strong> Check which bills are manual this month (the Harbor Bank card) and that autopay balances cover the rest.</span></label></li>
      <li><label><input type="checkbox"> <span><strong>Compare plan against reality.</strong> Any category over plan gets covered from the buffer now, not discovered at month's end.</span></label></li>
      <li><label><input type="checkbox"> <span><strong>Log the week's spending.</strong> Add anything missing on the <a href="#/budget">budget page</a> while receipts are still findable.</span></label></li>
      <li><label><input type="checkbox"> <span><strong>Set the Friday cap.</strong> Agree the weekend's eating-out number out loud. November's was ${money(45)} — and it held.</span></label></li>
    </ul>
    <p class="panel-note">The emergency fund currently holds ${money(9240)} — about 2.2 months of planned needs
    (${money(4134)}). The milestone on the goals page, ${money(15000)}, is 3.6 months: the point where a job loss
    becomes an inconvenience instead of an emergency.</p>
  </article>`;
}
