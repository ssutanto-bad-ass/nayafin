var responses = {
  default: "That's a great question! Based on what you've shared, I'd recommend exploring your options with Nayafin's network of lenders. The best path forward depends on a few factors specific to your business. Could you tell me more about your monthly revenue and how long you've been in business? That will help me point you to the most relevant financing options.",
  revenue: "Good news — there are options even with limited revenue. Many alternative lenders focus on time in business and your business potential rather than current revenue. Working capital loans and equipment financing through Nayafin's partners may be accessible with as little as $5,000/month in revenue and 6+ months in business. Would you like me to walk you through what typically qualifies?",
  credit: "A lower personal credit score doesn't close all doors. Merchant Cash Advances and Invoice Financing focus more on your business performance (sales volume, outstanding invoices) than your FICO score. Some lenders work with scores as low as 475 for short-term working capital. The tradeoff is higher rates. The key is matching loan type to your actual credit profile — want me to help with that?",
  documents: "For most business loans you'll typically need: (1) Government-issued ID, (2) Last 3–6 months of business bank statements, (3) Business tax returns (last 1–2 years), (4) Proof of business ownership, and (5) An equipment quote if applying for equipment financing. SBA loans require more documentation. Would you like a tailored checklist based on the loan type you're pursuing?",
  sba: "SBA loans are government-backed and offer the best rates (starting around 6–8%) and longest terms (up to 25 years). The catch: stricter eligibility. You typically need 2+ years in business, strong personal credit (680+), demonstrated cash flow, and a for-profit US business. The application process is more involved but the terms are worth it if you qualify. Want a breakdown of the main SBA loan types — 7(a), 504, and Express?",
  credit_build: "Building business credit is a strategic process. Start with: (1) Get an EIN from the IRS, (2) Open a dedicated business checking account, (3) Apply for a business credit card and pay it monthly, (4) Establish net-30 accounts with vendors who report to Dun & Bradstreet or Experian Business. Within 6–12 months of consistent activity, you can build a meaningful business credit profile. Want to know which lenders offer options for businesses actively building credit?",
  equipment: "Equipment financing is one of the most accessible loan types — the equipment itself serves as collateral, which reduces lender risk. You can typically finance 100% of the equipment value over 1–7 years. Requirements are relatively flexible: credit score 600+, equipment quote, and a decent trade record. Funding averages 2–5 days. What type of equipment are you looking to finance?",
  compare: "Great question! SBA loans offer the lowest rates (6–8%) and longest terms (up to 25 years), but they have strict requirements and a lengthy application process. Online lenders are faster (funding in 1–3 days) and more flexible on credit, but rates are higher (8–30%+). The right choice depends on your timeline, credit profile, and how much you need. Want me to help you figure out which is the better fit for your situation?",
  invoice: "Invoice financing lets you unlock cash tied up in unpaid B2B invoices. Instead of waiting 30–90 days for clients to pay, a financing company advances you 80–90% of the invoice value upfront, then collects from your client. Fees typically run 1–5% of the invoice value. It's ideal if you have creditworthy clients but need cash flow now. Minimum requirements: 3–6 months in business and primarily B2B operations.",
  mca: "A Merchant Cash Advance (MCA) gives you a lump sum upfront in exchange for a percentage of your daily credit/debit card sales. It's one of the fastest funding options (often 24–48 hours) and doesn't require strong credit. The tradeoff: it's one of the most expensive options, with factor rates typically between 1.1–1.5x. Best for businesses with strong, consistent card sales like restaurants or retail stores.",
  line_of_credit: "A business line of credit works like a credit card — you get approved for a limit and only pay interest on what you draw. It's perfect for managing cash flow gaps, seasonal fluctuations, or unexpected expenses. Requirements typically include 6+ months in business, $50k+ annual revenue, and a credit score of 600–650+. Once approved, you can draw and repay repeatedly. Want to explore whether this fits your needs?",
  working_capital: "Working capital loans are short-term financing (3–18 months) designed to cover day-to-day operations — payroll, inventory, rent, marketing. They're one of the more accessible options: many lenders require just 6+ months in business, $5k–10k+ monthly revenue, and credit scores as low as 475. Funding can happen in 1–3 days. The tradeoff is shorter terms and higher rates compared to traditional loans."
};

function getResponse(msg) {
  var m = msg.toLowerCase();
  if (m.includes('revenue') || m.includes('no revenue') || m.includes('sales')) return responses.revenue;
  if (m.includes('credit') && (m.includes('bad') || m.includes('low') || m.includes('poor'))) return responses.credit;
  if (m.includes('document') || m.includes('need to apply') || m.includes('require') || m.includes('needed')) return responses.documents;
  if (m.includes('sba') || m.includes('small business administration')) return responses.sba;
  if (m.includes('build') && m.includes('credit')) return responses.credit_build;
  if (m.includes('equipment')) return responses.equipment;
  if (m.includes('compare') || m.includes(' vs') || m.includes('versus') || m.includes('online lender')) return responses.compare;
  if (m.includes('invoice') || m.includes('factoring')) return responses.invoice;
  if (m.includes('merchant') || m.includes('mca') || m.includes('cash advance')) return responses.mca;
  if (m.includes('line of credit') || m.includes('revolving')) return responses.line_of_credit;
  if (m.includes('working capital') || m.includes('payroll') || m.includes('operational')) return responses.working_capital;
  if (m.includes('fast') || m.includes('speed') || m.includes('quick') || m.includes('how long')) return "Funding speed varies by loan type. MCAs and short-term working capital can fund in 24–48 hours. Equipment financing averages 2–5 days. Traditional term loans take 1–2 weeks. SBA loans are the slowest at 30–90 days. The fastest options tend to have higher costs. What's your timeline?";
  if (m.includes('connect') || m.includes('lender') || m.includes('match')) return "I'd be happy to help connect you with a lender! Based on our conversation, I can facilitate an introduction to a trusted partner in Nayafin's network. To get started, you can fill out a quick application — it takes about 5 minutes and won't affect your credit score. Ready to take that step?";
  return responses.default;
}

var messageCount = 0;

function addMessage(text, role) {
  var area = document.getElementById('messagesArea');
  var intro = document.getElementById('introScreen');
  if (intro) intro.remove();

  if (messageCount >= 2) document.getElementById('suggestionsWrap').style.display = 'flex';

  var wrap = document.createElement('div');
  wrap.className = 'message ' + role;

  var avatar = document.createElement('div');
  avatar.className = 'msg-avatar ' + (role === 'ai' ? 'ai-av' : 'user-av');
  avatar.setAttribute('aria-hidden', 'true');
  avatar.textContent = role === 'ai' ? '🤖' : 'You';

  var inner = document.createElement('div');
  var bubble = document.createElement('div');
  bubble.className = 'msg-bubble';
  bubble.textContent = text;
  var time = document.createElement('div');
  time.className = 'msg-time';
  time.textContent = new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
  inner.appendChild(bubble);
  inner.appendChild(time);

  wrap.appendChild(avatar);
  wrap.appendChild(inner);
  area.appendChild(wrap);
  area.scrollTop = area.scrollHeight;
  messageCount++;
}

function showTyping() {
  var area = document.getElementById('messagesArea');
  var typing = document.createElement('div');
  typing.id = 'typingIndicator';
  typing.className = 'message ai';
  typing.innerHTML = '<div class="msg-avatar ai-av" aria-hidden="true">🤖</div><div class="typing-indicator" role="status" aria-label="Naya is typing"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div>';
  area.appendChild(typing);
  area.scrollTop = area.scrollHeight;
}

function removeTyping() {
  var t = document.getElementById('typingIndicator');
  if (t) t.remove();
}

async function sendMessage(text) {
  if (!text.trim()) return;
  addMessage(text, 'user');
  showTyping();
  await new Promise(function(r) { setTimeout(r, 900 + Math.random() * 600); });
  removeTyping();
  addMessage(getResponse(text), 'ai');
}

function sendFromInput() {
  var input = document.getElementById('chatInput');
  var text = input.value.trim();
  if (!text) return;
  input.value = '';
  autoResize(input);
  sendMessage(text);
}

function handleKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendFromInput(); }
}

function autoResize(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 140) + 'px';
}

function startNewChat() {
  var area = document.getElementById('messagesArea');
  area.innerHTML = '<div class="intro-screen" id="introScreen"><div class="intro-icon" aria-hidden="true">🤖</div><h2 style="font-family:\'IBM Plex Serif\',serif;font-size:1.8rem;font-weight:700;margin-bottom:.75rem;">Hi, I\'m Naya</h2><p style="font-size:1rem;color:var(--ink-soft);max-width:420px;line-height:1.65;font-weight:300;">Your AI business loan guide. Ask me anything about small business financing.</p></div>';
  document.getElementById('suggestionsWrap').style.display = 'none';
  messageCount = 0;
}

function loadConversation(id, e) {
  e.preventDefault();
  document.querySelectorAll('.chat-history-item').forEach(function(i) { i.classList.remove('active'); });
  e.currentTarget.classList.add('active');
  startNewChat();
}

var urlQ = new URLSearchParams(window.location.search).get('q');
if (urlQ) {
  setTimeout(function() { sendMessage(decodeURIComponent(urlQ)); }, 400);
}