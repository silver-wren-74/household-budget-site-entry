// data.js — the Whitfield household's own numbers: three months of income, plan and
// spending, the standing bills, and the savings goals. One job: hold the figures and
// answer totals questions about them. Every view reads from here, so the dashboard,
// the budget table and the guide can never disagree with each other.
//
// The household: Maya (nurse, salaried) and Dan (school technician, salaried, plus a
// little freelance design most months), two children, a rented house on Maple Street.
// November 2026 is the current month, shown through the 27th.

export const MONTH_KEYS = ['2026-09', '2026-10', '2026-11'];
export const CURRENT_MONTH = '2026-11';

const NEEDS = 'Needs';
const WANTS = 'Wants';
const SAVINGS = 'Savings & debt';
export const GROUPS = [NEEDS, WANTS, SAVINGS];

function cat(id, name, group, planned, spent, note) {
  return { id, name, group, planned, spent, note: note || '' };
}

export const MONTHS = {
  '2026-09': {
    income: {
      total: 6970,
      sources: [
        { label: 'Maya — nursing salary', amount: 3940 },
        { label: 'Dan — school technician salary', amount: 2610 },
        { label: 'Dan — freelance design', amount: 420 },
      ],
    },
    categories: [
      cat('rent', 'Rent — Maple Street', NEEDS, 1850, 1850, 'Fixed, due on the 1st'),
      cat('groceries', 'Groceries', NEEDS, 720, 764, 'Weekly shop plus a midweek top-up'),
      cat('utilities', 'Utilities — power, water, internet', NEEDS, 286, 301, 'A hot month: the air conditioning ran'),
      cat('transport', 'Transport — fuel & transit', NEEDS, 240, 228, ''),
      cat('insurance', 'Insurance — car & health top-up', NEEDS, 412, 412, 'Fixed premiums'),
      cat('phone', 'Phone — two lines', NEEDS, 86, 86, ''),
      cat('childcare', 'Childcare — after-school club', NEEDS, 540, 540, 'Term-time rate'),
      cat('eating-out', 'Eating out', WANTS, 260, 312, 'Two birthdays in one month'),
      cat('subscriptions', 'Subscriptions', WANTS, 64, 64, 'Music, cloud storage, one streamer'),
      cat('fun', 'Fun & outings', WANTS, 180, 205, 'The county fair weekend'),
      cat('shopping', 'Shopping — clothes & home', WANTS, 220, 264, 'School shoes for both children'),
      cat('coffee', 'Coffee & snacks', WANTS, 60, 74, ''),
      cat('emergency', 'Emergency fund transfer', SAVINGS, 400, 400, 'Paid on payday, before anything else'),
      cat('holiday', 'Lisbon holiday fund', SAVINGS, 190, 190, ''),
      cat('loan', 'Extra loan payment', SAVINGS, 200, 200, 'Personal loan, above the minimum'),
    ],
    transactions: [
      { date: 'Sep 29', label: 'GreenMart — weekly shop', category: 'Groceries', amount: -96.40 },
      { date: 'Sep 26', label: 'City Power & Light', category: 'Utilities', amount: -148.90 },
      { date: 'Sep 24', label: 'Transfer — emergency fund', category: 'Emergency fund transfer', amount: -400.00 },
      { date: 'Sep 21', label: 'Trattoria Luna — birthday dinner', category: 'Eating out', amount: -72.00 },
      { date: 'Sep 18', label: 'Shell — fuel', category: 'Transport', amount: -44.60 },
      { date: 'Sep 12', label: 'KidSteps — school shoes ×2', category: 'Shopping', amount: -118.00 },
      { date: 'Sep 05', label: 'County fair — family ticket', category: 'Fun & outings', amount: -64.00 },
      { date: 'Sep 01', label: 'Rent — Maple Street', category: 'Rent', amount: -1850.00 },
    ],
  },
  '2026-10': {
    income: {
      total: 6810,
      sources: [
        { label: 'Maya — nursing salary', amount: 3940 },
        { label: 'Dan — school technician salary', amount: 2610 },
        { label: 'Dan — freelance design', amount: 260 },
      ],
    },
    categories: [
      cat('rent', 'Rent — Maple Street', NEEDS, 1850, 1850, 'Fixed, due on the 1st'),
      cat('groceries', 'Groceries', NEEDS, 720, 701, 'Meal-planned fortnight kept this under plan'),
      cat('utilities', 'Utilities — power, water, internet', NEEDS, 286, 279, ''),
      cat('transport', 'Transport — fuel & transit', NEEDS, 240, 255, 'One extra trip to the coast'),
      cat('insurance', 'Insurance — car & health top-up', NEEDS, 412, 412, 'Fixed premiums'),
      cat('phone', 'Phone — two lines', NEEDS, 86, 86, ''),
      cat('childcare', 'Childcare — after-school club', NEEDS, 540, 540, 'Term-time rate'),
      cat('eating-out', 'Eating out', WANTS, 260, 244, 'Friday-night cap held all month'),
      cat('subscriptions', 'Subscriptions', WANTS, 64, 64, 'Music, cloud storage, one streamer'),
      cat('fun', 'Fun & outings', WANTS, 180, 162, ''),
      cat('shopping', 'Shopping — clothes & home', WANTS, 220, 187, ''),
      cat('coffee', 'Coffee & snacks', WANTS, 60, 58, ''),
      cat('emergency', 'Emergency fund transfer', SAVINGS, 400, 400, 'Paid on payday, before anything else'),
      cat('holiday', 'Lisbon holiday fund', SAVINGS, 190, 190, ''),
      cat('loan', 'Extra loan payment', SAVINGS, 200, 200, 'Personal loan, above the minimum'),
    ],
    transactions: [
      { date: 'Oct 30', label: 'GreenMart — weekly shop', category: 'Groceries', amount: -88.15 },
      { date: 'Oct 27', label: 'City Power & Light', category: 'Utilities', amount: -121.35 },
      { date: 'Oct 24', label: 'Transfer — emergency fund', category: 'Emergency fund transfer', amount: -400.00 },
      { date: 'Oct 19', label: 'Coast road — fuel & tolls', category: 'Transport', amount: -61.20 },
      { date: 'Oct 14', label: 'Noodle House — family Friday', category: 'Eating out', amount: -41.75 },
      { date: 'Oct 09', label: 'BookNest — school books', category: 'Shopping', amount: -52.40 },
      { date: 'Oct 03', label: 'Northbeam Fiber — internet', category: 'Utilities', amount: -74.00 },
      { date: 'Oct 01', label: 'Rent — Maple Street', category: 'Rent', amount: -1850.00 },
    ],
  },
  '2026-11': {
    income: {
      total: 6850,
      sources: [
        { label: 'Maya — nursing salary', amount: 3940 },
        { label: 'Dan — school technician salary', amount: 2610 },
        { label: 'Dan — freelance design', amount: 300 },
      ],
    },
    categories: [
      cat('rent', 'Rent — Maple Street', NEEDS, 1850, 1850, 'Fixed, due on the 1st'),
      cat('groceries', 'Groceries', NEEDS, 720, 688, 'Through Nov 27 — one weekly shop to go'),
      cat('utilities', 'Utilities — power, water, internet', NEEDS, 286, 264, 'All three November bills are in'),
      cat('transport', 'Transport — fuel & transit', NEEDS, 240, 231, ''),
      cat('insurance', 'Insurance — car & health top-up', NEEDS, 412, 412, 'Car premium paid early, Nov 3'),
      cat('phone', 'Phone — two lines', NEEDS, 86, 86, ''),
      cat('childcare', 'Childcare — after-school club', NEEDS, 540, 540, 'Term-time rate'),
      cat('eating-out', 'Eating out', WANTS, 260, 198, 'The Friday-night cap is working'),
      cat('subscriptions', 'Subscriptions', WANTS, 64, 49, 'StreamBox cancelled Nov 8 — $15 a month back'),
      cat('fun', 'Fun & outings', WANTS, 180, 140, ''),
      cat('shopping', 'Shopping — clothes & home', WANTS, 220, 156, ''),
      cat('coffee', 'Coffee & snacks', WANTS, 60, 47, ''),
      cat('emergency', 'Emergency fund transfer', SAVINGS, 400, 400, 'Paid on payday, before anything else'),
      cat('holiday', 'Lisbon holiday fund', SAVINGS, 190, 190, ''),
      cat('loan', 'Extra loan payment', SAVINGS, 200, 200, 'Personal loan, above the minimum'),
    ],
    transactions: [
      { date: 'Nov 26', label: 'GreenMart — weekly shop', category: 'Groceries', amount: -84.20 },
      { date: 'Nov 25', label: 'City Power & Light', category: 'Utilities', amount: -132.40 },
      { date: 'Nov 24', label: 'Shell — fuel', category: 'Transport', amount: -46.10 },
      { date: 'Nov 23', label: 'Transfer — emergency fund', category: 'Emergency fund transfer', amount: -400.00 },
      { date: 'Nov 22', label: 'Noodle House — family Friday', category: 'Eating out', amount: -38.50 },
      { date: 'Nov 21', label: 'Halo Mobile — two lines', category: 'Phone', amount: -86.00 },
      { date: 'Nov 18', label: 'Northbeam Fiber — internet', category: 'Utilities', amount: -74.00 },
      { date: 'Nov 15', label: 'Transfer — Lisbon holiday fund', category: 'Lisbon holiday fund', amount: -190.00 },
      { date: 'Nov 12', label: 'City Utilities — water', category: 'Utilities', amount: -57.60 },
      { date: 'Nov 08', label: 'StreamBox — cancelled', category: 'Subscriptions', amount: 0.00 },
      { date: 'Nov 03', label: 'Sentinel — car insurance', category: 'Insurance', amount: -212.00 },
      { date: 'Nov 01', label: 'Rent — Maple Street', category: 'Rent', amount: -1850.00 },
    ],
  },
};

// Standing bills for the current month. `paid` is the state the bills page starts
// from; toggling a bill there updates every total that reads through billTotals().
export const BILLS = [
  { id: 'rent', name: 'Rent — Maple Street', due: 'Nov 1', amount: 1850, autopay: true, paid: true },
  { id: 'car-ins', name: 'Sentinel — car insurance', due: 'Nov 3', amount: 212, autopay: true, paid: true },
  { id: 'water', name: 'City Utilities — water', due: 'Nov 12', amount: 58, autopay: true, paid: true },
  { id: 'internet', name: 'Northbeam Fiber — internet', due: 'Nov 18', amount: 74, autopay: true, paid: true },
  { id: 'phone', name: 'Halo Mobile — two lines', due: 'Nov 21', amount: 86, autopay: true, paid: true },
  { id: 'power', name: 'City Power & Light', due: 'Nov 25', amount: 132, autopay: true, paid: true },
  { id: 'card', name: 'Harbor Bank card — minimum payment', due: 'Nov 30', amount: 96, autopay: false, paid: false },
  { id: 'rent-dec', name: 'Rent — Maple Street (December)', due: 'Dec 1', amount: 1850, autopay: true, paid: false },
];

// Savings goals. `monthly` is what the plan already sends; the goals page also
// answers "what if we sent more?" from the same numbers.
export const GOALS = [
  {
    id: 'emergency', name: 'Emergency fund', target: 15000, saved: 9240, monthly: 400,
    why: 'Six months of needs ($4,134 planned) would be $24,804; the family is building to a first milestone of $15,000 — about three and a half months of needs — before stretching further.',
  },
  {
    id: 'lisbon', name: 'Lisbon holiday — July 2027', target: 3200, saved: 1875, monthly: 190,
    why: 'Flights and a week in Lisbon for four, booked early. The finish line has to land before July 2027 or the trip shrinks.',
  },
  {
    id: 'car', name: 'Car replacement fund', target: 6000, saved: 1150, monthly: 120,
    why: 'The current car is nine years old. This fund is topped up from whatever the monthly buffer leaves over, so it grows last — and the goals page shows what that costs in time.',
  },
];

// Live session state: the month on screen, expenses added on the budget page,
// and bills marked paid on the bills page. Kept in memory only.
export const store = {
  month: CURRENT_MONTH,
  addedExpenses: [], // {month, categoryId, label, amount}
  paidBills: {},     // billId -> true once marked paid on the bills page
};

export function currentMonth() {
  return MONTHS[store.month];
}

// What a category has really spent: its recorded figure plus anything added
// on the budget page this session.
export function categorySpent(category) {
  let extra = 0;
  for (const e of store.addedExpenses) {
    if (e.month === store.month && e.categoryId === category.id) extra += e.amount;
  }
  return category.spent + extra;
}

export function groupTotals(group) {
  let planned = 0, spent = 0;
  for (const c of currentMonth().categories) {
    if (c.group !== group) continue;
    planned += c.planned;
    spent += categorySpent(c);
  }
  return { planned, spent };
}

export function monthTotals() {
  let planned = 0, spent = 0;
  for (const g of GROUPS) {
    const t = groupTotals(g);
    planned += t.planned;
    spent += t.spent;
  }
  const income = currentMonth().income.total;
  return { income, planned, spent, left: income - spent, unallocated: income - planned };
}

export function isBillPaid(bill) {
  return bill.paid || store.paidBills[bill.id] === true;
}

export function billTotals() {
  let paidTotal = 0, dueTotal = 0, next = null;
  for (const b of BILLS) {
    if (isBillPaid(b)) paidTotal += b.amount;
    else {
      dueTotal += b.amount;
      if (!next) next = b;
    }
  }
  return { paidTotal, dueTotal, next };
}

export function allTransactions() {
  const base = currentMonth().transactions;
  const added = store.addedExpenses
    .filter((e) => e.month === store.month)
    .map((e) => {
      const c = currentMonth().categories.find((x) => x.id === e.categoryId);
      return { date: 'Today', label: e.label, category: c ? c.name : 'Expense', amount: -e.amount };
    });
  return added.concat(base);
}
