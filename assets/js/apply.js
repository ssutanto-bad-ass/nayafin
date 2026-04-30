let currentStep = 0;
const totalSteps = 5;
const stepNames = ['Pre-qualification', 'Company Profile', 'Financial Context', 'Documentation', 'Final Review'];

function updateRevenue(v) {
  const fmt = parseInt(v).toLocaleString();
  document.getElementById('revenueVal').textContent = '$' + fmt + (parseInt(v) >= 500000 ? '+' : '');
}
function updateYears(v) {
  const n = parseFloat(v);
  document.getElementById('yearsVal').textContent = n === 0 ? 'Just started' : (n === 1 ? '1 year' : n + ' years');
}
function updateCredit(v) {
  const n = parseInt(v);
  const label = n >= 750 ? 'Excellent' : n >= 700 ? 'Good' : n >= 650 ? 'Fair' : 'Building';
  document.getElementById('creditVal').textContent = n + ' (' + label + ')';
}

function goStep(n) {
  document.getElementById('step' + currentStep).classList.remove('active');
  currentStep = n;
  document.getElementById('step' + currentStep).classList.add('active');
  updateUI();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (n === 4) populateReview();
}

function updateUI() {
  const pct = Math.round(((currentStep + 1) / totalSteps) * 100);
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('progressBar').setAttribute('aria-valuenow', pct);
  document.getElementById('progressPct').textContent = 'Step ' + (currentStep + 1) + ' of ' + totalSteps + ' — ' + pct + '%';
  document.getElementById('headerStep').textContent = 'Step ' + (currentStep + 1) + ' of ' + totalSteps + ': ' + stepNames[currentStep];

  document.querySelectorAll('.step-row').forEach(function(row, i) {
    row.classList.remove('active');
    var dot = row.querySelector('.step-dot');
    dot.classList.remove('done', 'current', 'pending');
    if (i < currentStep) dot.classList.add('done');
    else if (i === currentStep) { dot.classList.add('current'); row.classList.add('active'); }
    else dot.classList.add('pending');
  });
}

function populateReview() {
  var firstName = document.getElementById('firstName').value || '—';
  var lastName = document.getElementById('lastName').value || '';
  var email = document.getElementById('businessEmail').value || '—';
  var bizName = document.getElementById('businessName').value || '—';
  var city = document.getElementById('bizCity').value || '';
  var state = document.getElementById('bizState').value || '';
  var industry = document.getElementById('industry').value || '—';
  var revenue = document.getElementById('revenueSlider').value || '25000';
  var years = document.getElementById('yearsSlider').value || '2';

  document.getElementById('rev-name').textContent = firstName + ' ' + lastName;
  document.getElementById('rev-email').textContent = email;
  document.getElementById('rev-biz').textContent = bizName;
  document.getElementById('rev-loc').textContent = city && state ? city + ', ' + state : '—';
  document.getElementById('rev-industry').textContent = industry;
  document.getElementById('rev-revenue').textContent = '$' + parseInt(revenue).toLocaleString() + '/mo';
  document.getElementById('rev-years').textContent = parseFloat(years) === 0 ? 'Just started' : parseFloat(years) + ' year(s)';

  document.getElementById('isAuthorized').addEventListener('change', function() {
    document.getElementById('submitBtn').disabled = !this.checked;
  });
}

async function submitApp() {
  var btn = document.getElementById('submitBtn');
  btn.disabled = true;
  btn.textContent = 'Submitting...';
  await new Promise(function(r) { setTimeout(r, 1800); });
  document.getElementById('step4').classList.remove('active');
  document.getElementById('successView').classList.add('show');
  document.getElementById('progressFill').style.width = '100%';
  document.getElementById('progressPct').textContent = 'Complete!';
}

updateUI();