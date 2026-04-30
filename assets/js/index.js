document.getElementById('yr').textContent = new Date().getFullYear();

function toggleLoan(btn) {
  const item = btn.closest('.loan-item');
  const wasOpen = item.classList.contains('open');
  document.querySelectorAll('.loan-item').forEach(i => {
    i.classList.remove('open');
    i.querySelector('.loan-trigger').setAttribute('aria-expanded', 'false');
  });
  if (!wasOpen) {
    item.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
  }
  const activeItem = document.querySelector('.loan-item.open') || document.querySelector('.loan-item');
  const img = document.getElementById('loanPanelImg');
  const title = document.getElementById('loanPanelTitle');
  const summary = document.getElementById('loanPanelSummary');
  const cta = document.getElementById('loanPanelCta');
  if (img && activeItem) {
    img.src = activeItem.dataset.img;
    img.alt = activeItem.dataset.title;
    title.textContent = activeItem.dataset.title;
    summary.textContent = activeItem.dataset.summary;
    cta.href = 'chat.html?q=' + encodeURIComponent(activeItem.dataset.title);
  }
}

function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  item.classList.toggle('open', !isOpen);
  btn.setAttribute('aria-expanded', String(!isOpen));
}

function checkMobile() {
  const isMobile = window.innerWidth < 1024;
  document.querySelectorAll('.loan-cta-mobile').forEach(el => {
    el.style.display = isMobile ? 'block' : 'none';
  });
}
checkMobile();
window.addEventListener('resize', checkMobile);