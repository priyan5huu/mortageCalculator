/* =============================================
   SVG GRADIENT DEFS (injected at runtime)
   ============================================= */

// Inject SVG gradient defs into the page
document.addEventListener('DOMContentLoaded', () => {
  const svgDefs = `
    <svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden">
      <defs>
        <linearGradient id="grad-principal" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#4f8ef7"/>
          <stop offset="100%" stop-color="#22d3ee"/>
        </linearGradient>
        <linearGradient id="grad-interest" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#a855f7"/>
          <stop offset="100%" stop-color="#f59e0b"/>
        </linearGradient>
      </defs>
    </svg>`;
  document.body.insertAdjacentHTML('afterbegin', svgDefs);

  // Initial calculation on load
  calculate();
  setupSliders();
});

/* =============================================
   SLIDER ↔ INPUT SYNC
   ============================================= */
function setupSliders() {
  syncSlider('principal', 'principal-slider');
  syncSlider('interest-rate', 'interest-slider');
  syncSlider('loan-term', 'term-slider');
}

function syncSlider(inputId, sliderId) {
  const input  = document.getElementById(inputId);
  const slider = document.getElementById(sliderId);

  input.addEventListener('input', () => {
    slider.value = input.value;
    calculate();
  });
  slider.addEventListener('input', () => {
    input.value = slider.value;
    updateSliderFill(slider);
    calculate();
  });
  updateSliderFill(slider);
}

function updateSliderFill(slider) {
  const min = parseFloat(slider.min);
  const max = parseFloat(slider.max);
  const val = parseFloat(slider.value);
  const pct = ((val - min) / (max - min)) * 100;
  slider.style.background = `linear-gradient(90deg, #4f8ef7 ${pct}%, rgba(255,255,255,0.08) ${pct}%)`;
}

/* =============================================
   CORE CALCULATION (mirrors mortage.java logic)
   ============================================= */
function calculate() {
  const principal    = parseFloat(document.getElementById('principal').value)    || 0;
  const annualRate   = parseFloat(document.getElementById('interest-rate').value) || 0;
  const years        = parseInt(document.getElementById('loan-term').value)       || 0;

  // Update slider fills
  ['principal-slider', 'interest-slider', 'term-slider'].forEach(id => {
    updateSliderFill(document.getElementById(id));
  });

  if (principal <= 0 || annualRate <= 0 || years <= 0) {
    resetUI();
    return;
  }

  const MONTHS_IN_A_YEAR  = 12;
  const monthlyRate       = annualRate / 100 / MONTHS_IN_A_YEAR;
  const numberOfPayments  = years * MONTHS_IN_A_YEAR;

  // Mortgage formula (identical to Java)
  const monthlyPayment =
    principal *
    (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
    (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

  const totalAmount   = monthlyPayment * numberOfPayments;
  const totalInterest = totalAmount - principal;

  updateUI(principal, monthlyPayment, totalAmount, totalInterest, numberOfPayments, monthlyRate, years);
  buildSchedule(principal, monthlyRate, numberOfPayments, monthlyPayment, years);
}

/* =============================================
   UI UPDATES
   ============================================= */
function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR', maximumFractionDigits: 0
  }).format(amount);
}

function animateEl(el) {
  el.classList.remove('flash');
  void el.offsetWidth; // reflow
  el.classList.add('flash');
}

function updateUI(principal, monthly, total, interest, numPayments, monthlyRate, years) {
  const principalPct = (principal / total * 100).toFixed(1);
  const interestPct  = (interest  / total * 100).toFixed(1);

  // Monthly payment
  const mpEl = document.getElementById('monthly-payment');
  mpEl.textContent = formatINR(monthly);
  animateEl(mpEl);

  document.getElementById('total-payments-count').textContent =
    `${numPayments} monthly payments over ${years} year${years > 1 ? 's' : ''}`;

  // Stats
  document.getElementById('stat-principal').textContent = formatINR(principal);
  document.getElementById('stat-interest').textContent  = formatINR(interest);
  document.getElementById('stat-total').textContent     = formatINR(total);
  document.getElementById('stat-ratio').textContent     = `${interestPct}%`;

  // Donut chart
  document.getElementById('donut-total').textContent = formatINR(total);
  updateDonut(parseFloat(principalPct), parseFloat(interestPct));

  // Legend
  document.getElementById('legend-principal-pct').textContent = `${principalPct}%`;
  document.getElementById('legend-interest-pct').textContent  = `${interestPct}%`;

  // Progress bars
  document.getElementById('pb-principal').style.width = `${principalPct}%`;
  document.getElementById('pb-interest').style.width  = `${interestPct}%`;
  document.getElementById('pb-principal-val').textContent = formatINR(principal);
  document.getElementById('pb-interest-val').textContent  = formatINR(interest);
}

function resetUI() {
  document.getElementById('monthly-payment').textContent     = '₹0';
  document.getElementById('total-payments-count').textContent = '0 payments';
  document.getElementById('stat-principal').textContent = '₹0';
  document.getElementById('stat-interest').textContent  = '₹0';
  document.getElementById('stat-total').textContent     = '₹0';
  document.getElementById('stat-ratio').textContent     = '0%';
  document.getElementById('donut-total').textContent    = '₹0';
  document.getElementById('legend-principal-pct').textContent = '0%';
  document.getElementById('legend-interest-pct').textContent  = '0%';
  document.getElementById('pb-principal').style.width = '0%';
  document.getElementById('pb-interest').style.width  = '0%';
  updateDonut(0, 0);
}

/* =============================================
   DONUT CHART
   ============================================= */
function updateDonut(principalPct, interestPct) {
  const CIRCUMFERENCE = 2 * Math.PI * 80; // r=80
  const gap = 2; // small gap between segments in px

  const principalLen = (principalPct / 100) * CIRCUMFERENCE;
  const interestLen  = (interestPct  / 100) * CIRCUMFERENCE;

  const dPrincipal = document.getElementById('donut-principal');
  const dInterest  = document.getElementById('donut-interest');

  // Start at top (offset = 0, rotation is handled by CSS rotate(-90deg))
  dPrincipal.setAttribute('stroke-dasharray', `${principalLen > 0 ? principalLen - gap : 0} ${CIRCUMFERENCE}`);
  dPrincipal.setAttribute('stroke-dashoffset', '0');

  dInterest.setAttribute('stroke-dasharray', `${interestLen > 0 ? interestLen - gap : 0} ${CIRCUMFERENCE}`);
  dInterest.setAttribute('stroke-dashoffset', `${-(principalLen)}`);
}

/* =============================================
   AMORTIZATION SCHEDULE
   ============================================= */
function buildSchedule(principal, monthlyRate, numberOfPayments, monthlyPayment, years) {
  const tbody = document.getElementById('schedule-body');
  tbody.innerHTML = '';

  let balance = principal;
  let yearlyRows = [];

  for (let month = 1; month <= numberOfPayments; month++) {
    const interestCharge = balance * monthlyRate;
    const principalCharge = monthlyPayment - interestCharge;
    balance -= principalCharge;

    const year = Math.ceil(month / 12);
    if (!yearlyRows[year - 1]) {
      yearlyRows[year - 1] = { year, principalPaid: 0, interestPaid: 0, balance: 0 };
    }
    yearlyRows[year - 1].principalPaid += principalCharge;
    yearlyRows[year - 1].interestPaid  += interestCharge;
    yearlyRows[year - 1].balance        = Math.max(0, balance);
  }

  yearlyRows.forEach((row, i) => {
    const progressPct = ((principal - row.balance) / principal * 100).toFixed(0);
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><span class="year-badge">${row.year}</span></td>
      <td style="color:#22d3ee">${formatINR(row.principalPaid)}</td>
      <td style="color:#a855f7">${formatINR(row.interestPaid)}</td>
      <td style="color:#f1f3f9">${formatINR(row.balance)}</td>
      <td>
        <div class="mini-progress-track">
          <div class="mini-progress-fill" style="width:${progressPct}%"></div>
        </div>
      </td>
    `;
    // Staggered animation
    tr.style.opacity = '0';
    tr.style.transform = 'translateY(6px)';
    tbody.appendChild(tr);
    setTimeout(() => {
      tr.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      tr.style.opacity = '1';
      tr.style.transform = 'translateY(0)';
    }, i * 30);
  });
}

/* =============================================
   SCHEDULE TOGGLE
   ============================================= */
function toggleSchedule() {
  const wrapper = document.getElementById('schedule-wrapper');
  const btn     = document.getElementById('toggle-schedule');
  const isHidden = wrapper.style.display === 'none';

  wrapper.style.display = isHidden ? 'block' : 'none';
  btn.textContent = isHidden ? 'Hide Schedule' : 'Show Schedule';
  btn.classList.toggle('active', isHidden);

  if (isHidden) {
    wrapper.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}
