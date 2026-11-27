// main.js — the router and the controls. One job: put the right view on screen and
// make every control on it do what it says — the month switcher, the add-expense
// form, the bills page's mark-paid buttons and the goals calculator.

import { MONTH_KEYS, store } from './data.js';
import { monthLabel } from './format.js';
import { viewDashboard, viewBudget, viewBills, viewGoals, viewGuide, goalCalcText } from './views.js';

const ROUTES = {
  '': { name: 'dashboard', view: viewDashboard },
  'budget': { name: 'budget', view: viewBudget },
  'bills': { name: 'bills', view: viewBills },
  'goals': { name: 'goals', view: viewGoals },
  'guide': { name: 'guide', view: viewGuide },
};

const app = document.getElementById('app');
const monthSelect = document.getElementById('month-select');

for (const key of MONTH_KEYS) {
  const opt = document.createElement('option');
  opt.value = key;
  opt.textContent = monthLabel(key);
  if (key === store.month) opt.selected = true;
  monthSelect.appendChild(opt);
}

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return ROUTES[hash] || ROUTES[''];
}

export function render() {
  const route = currentRoute();
  app.innerHTML = route.view();
  document.querySelectorAll('.site-nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === route.name);
  });
  window.scrollTo(0, 0);
  if (route.name === 'goals') updateCalc();
}

function updateCalc() {
  const goalSel = document.getElementById('calc-goal');
  const extra = document.getElementById('calc-extra');
  const out = document.getElementById('calc-out');
  if (!goalSel || !extra || !out) return;
  document.getElementById('calc-extra-label').textContent = '$' + extra.value;
  out.textContent = goalCalcText(goalSel.value, Number(extra.value));
}

monthSelect.addEventListener('change', () => {
  store.month = monthSelect.value;
  render();
});

window.addEventListener('hashchange', render);

// One delegated listener set for every control in every view.
document.addEventListener('submit', (event) => {
  if (event.target.id !== 'add-expense-form') return;
  event.preventDefault();
  const form = new FormData(event.target);
  const amount = Number(form.get('amount'));
  const label = String(form.get('label') || '').trim();
  if (!label || !(amount > 0)) return;
  store.addedExpenses.push({ month: store.month, categoryId: String(form.get('category')), label, amount });
  render();
});

document.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-action="pay-bill"]');
  if (!btn) return;
  store.paidBills[btn.dataset.id] = true;
  render();
});

document.addEventListener('input', (event) => {
  if (event.target.id === 'calc-extra' || event.target.id === 'calc-goal') updateCalc();
});
document.addEventListener('change', (event) => {
  if (event.target.id === 'calc-goal') updateCalc();
});

render();
