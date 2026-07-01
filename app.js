const OPENAI_API_KEY = "";

const bankingData = {
  balance: 42680,
  savings: 18900,
  monthlySpending: 9740,
  income: 25600,
  subscriptions: 210,
  predictedEndBalance: 31450,
  categories: {
    المطاعم: 3780,
    التسوق: 2260,
    الاتصالات: 420,
    الوقود: 960,
    البقالة: 1380,
    التوصيل: 940
  },
  monthly: [6800, 7350, 8120, 7740, 9020, 9740],
  incomeSeries: [24500, 25000, 24800, 25300, 25600, 25600],
  expensesSeries: [6800, 7350, 8120, 7740, 9020, 9740],
  transactions: [
    { merchant: "HungerStation", category: "المطاعم", date: "2026-07-01", amount: -88 },
    { merchant: "STC Pay", category: "تحويلات", date: "2026-06-30", amount: -350 },
    { merchant: "Apple Pay - Starbucks", category: "المطاعم", date: "2026-06-30", amount: -32 },
    { merchant: "Jarir", category: "التسوق", date: "2026-06-29", amount: -429 },
    { merchant: "Extra", category: "التسوق", date: "2026-06-28", amount: -1199 },
    { merchant: "Amazon.sa", category: "التسوق", date: "2026-06-27", amount: -246 },
    { merchant: "Tamara", category: "أقساط", date: "2026-06-26", amount: -310 },
    { merchant: "Noon", category: "التسوق", date: "2026-06-26", amount: -185 },
    { merchant: "Al Baik", category: "المطاعم", date: "2026-06-25", amount: -54 },
    { merchant: "Panda", category: "البقالة", date: "2026-06-24", amount: -327 },
    { merchant: "Carrefour", category: "البقالة", date: "2026-06-23", amount: -412 },
    { merchant: "Aramex", category: "الشحن", date: "2026-06-22", amount: -47 },
    { merchant: "Fuel Stations", category: "الوقود", date: "2026-06-22", amount: -161 },
    { merchant: "Jahez", category: "التوصيل", date: "2026-06-21", amount: -73 },
    { merchant: "Salary", category: "الدخل", date: "2026-06-01", amount: 25600 }
  ]
};

const money = new Intl.NumberFormat("ar-SA", {
  style: "currency",
  currency: "SAR",
  maximumFractionDigits: 0
});

const palette = {
  gold: "#d6ac56",
  goldBright: "#f0d184",
  green: "#1fb77a",
  greenDeep: "#0e6e4e",
  danger: "#ff8a70",
  text: "#f7f3e7"
};

function formatAmount(amount) {
  return money.format(Math.abs(amount));
}

function calculateHealthScore() {
  const savingsRate = Math.min((bankingData.savings / bankingData.income) * 35, 35);
  const spendingRate = Math.max(25 - (bankingData.monthlySpending / bankingData.income) * 18, 6);
  const debtScore = 18;
  const incomeScore = 18;
  return Math.round(savingsRate + spendingRate + debtScore + incomeScore);
}

function renderTransactions() {
  const list = document.querySelector("#transactionsList");
  list.innerHTML = bankingData.transactions.slice(0, 9).map((tx) => {
    const isPositive = tx.amount > 0;
    return `
      <div class="transaction">
        <div class="transaction-icon">${tx.merchant.slice(0, 2)}</div>
        <div>
          <strong>${tx.merchant}</strong>
          <small>${tx.category} · ${tx.date}</small>
        </div>
        <strong class="${isPositive ? "amount-positive" : "amount-negative"}">
          ${isPositive ? "+" : "-"} ${formatAmount(tx.amount)}
        </strong>
      </div>
    `;
  }).join("");
}

function renderAlerts() {
  const alerts = [
    ["Overspending warning", "المطاعم تمثل 38٪ من مصروفات الشهر."],
    ["Subscription detector", "تم اكتشاف 4 اشتراكات شهرية بقيمة 210 ريال."],
    ["Expense prediction", "استمرار نفس النمط قد يرفع الصرف 11٪ بنهاية الشهر."],
    ["Cashflow prediction", "الرصيد المتوقع نهاية الشهر 31,450 ريال."]
  ];
  document.querySelector("#alertsList").innerHTML = alerts.map(([title, body]) => `
    <div class="alert-item">
      <div class="transaction-icon">!</div>
      <div>
        <strong>${title}</strong>
        <small>${body}</small>
      </div>
    </div>
  `).join("");
}

function renderBudget() {
  const items = [
    ["المطاعم والتوصيل", "تقليل 20٪ يوفر تقريباً 700 ريال"],
    ["التسوق", "تحديد سقف 1,800 ريال للشهر القادم"],
    ["الوقود", "معدل ثابت ضمن الميزانية"],
    ["الاستثمار", "تحويل 12٪ من الدخل إلى محفظة منخفضة المخاطر"]
  ];
  document.querySelector("#budgetList").innerHTML = items.map(([title, body]) => `
    <div class="budget-item">
      <div class="transaction-icon">✓</div>
      <div>
        <strong>${title}</strong>
        <small>${body}</small>
      </div>
    </div>
  `).join("");
}

function chartDefaults() {
  Chart.defaults.color = getComputedStyle(document.body).getPropertyValue("--muted");
  Chart.defaults.font.family = "Tajawal";
  Chart.defaults.plugins.legend.labels.usePointStyle = true;
}

function createCharts() {
  chartDefaults();
  const months = ["فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو"];
  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: "rgba(255,255,255,.08)" } }
    }
  };

  new Chart(document.querySelector("#monthlySpendingChart"), {
    type: "line",
    data: {
      labels: months,
      datasets: [{
        data: bankingData.monthly,
        borderColor: palette.goldBright,
        backgroundColor: "rgba(214,172,86,.18)",
        fill: true,
        tension: 0.42
      }]
    },
    options: commonOptions
  });

  new Chart(document.querySelector("#incomeExpenseChart"), {
    type: "bar",
    data: {
      labels: months,
      datasets: [
        { label: "الدخل", data: bankingData.incomeSeries, backgroundColor: palette.green },
        { label: "المصروفات", data: bankingData.expensesSeries, backgroundColor: palette.gold }
      ]
    },
    options: {
      ...commonOptions,
      plugins: { legend: { display: true, position: "bottom" } }
    }
  });

  new Chart(document.querySelector("#categoryChart"), {
    type: "doughnut",
    data: {
      labels: Object.keys(bankingData.categories),
      datasets: [{
        data: Object.values(bankingData.categories),
        backgroundColor: ["#d6ac56", "#1fb77a", "#8ac7a6", "#f0d184", "#78a891", "#ff8a70"],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: "bottom" } },
      cutout: "68%"
    }
  });

  const score = calculateHealthScore();
  document.querySelector("#healthText").textContent = `Financial Health: ${score}/100`;
  document.querySelector("#sideScore").textContent = `${score}/100`;
  document.querySelector("#sideScoreBar").style.width = `${score}%`;

  new Chart(document.querySelector("#scoreChart"), {
    type: "doughnut",
    data: {
      labels: ["Score", "Remaining"],
      datasets: [{ data: [score, 100 - score], backgroundColor: [palette.green, "rgba(255,255,255,.1)"], borderWidth: 0 }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      cutout: "76%"
    }
  });
}

function buildFinancialPrompt(question) {
  return `
أنت مستشار مالي ذكي داخل تطبيق مصرفي سعودي. أجب باللغة العربية فقط وبأسلوب واضح ومهني.

بيانات العميل:
- الرصيد: ${bankingData.balance} ريال
- الدخل الشهري: ${bankingData.income} ريال
- الادخار: ${bankingData.savings} ريال
- المصروف الشهري: ${bankingData.monthlySpending} ريال
- الرصيد المتوقع نهاية الشهر: ${bankingData.predictedEndBalance} ريال
- التصنيفات: ${JSON.stringify(bankingData.categories)}
- العمليات: ${JSON.stringify(bankingData.transactions)}

يجب أن يتضمن الرد عند المناسبة:
1. تحليل الإنفاق
2. فرص الادخار
3. المخاطر المالية
4. توصيات شخصية
5. ملخص شهري
6. نصيحة مالية ذكية

سؤال المستخدم: ${question}
`;
}

function addMessage(role, content) {
  const log = document.querySelector("#chatLog");
  const message = document.createElement("div");
  message.className = `message ${role}`;
  message.textContent = content;
  log.appendChild(message);
  log.scrollTop = log.scrollHeight;
}

function localInsight(question) {
  const restaurantShare = Math.round((bankingData.categories["المطاعم"] / bankingData.income) * 100);
  return `هذا الشهر أنفقت ${restaurantShare}٪ من دخلك على المطاعم.

لديك 4 اشتراكات شهرية بقيمة ${bankingData.subscriptions} ريال.

إذا استمر نفس معدل الإنفاق فسيتبقى لديك ${money.format(bankingData.predictedEndBalance)} نهاية الشهر.

يمكنك توفير حوالي 700 ريال شهرياً بإلغاء اشتراكين وتقليل طلبات التوصيل بنسبة 20٪.

سؤالك: ${question}
توصيتي: ابدأ بسقف أسبوعي للمطاعم والتوصيل، ثم حوّل المبلغ المتبقي تلقائياً إلى هدف الادخار.`;
}

async function askOpenAI(question) {
  const savedKey = localStorage.getItem("OPENAI_API_KEY") || OPENAI_API_KEY;
  if (!savedKey) {
    return localInsight(question);
  }

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${savedKey}`
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "أنت مستشار مالي ذكي لتطبيق مصرفي سعودي. أجب بالعربية وبدون مبالغة." },
        { role: "user", content: buildFinancialPrompt(question) }
      ],
      temperature: 0.45
    })
  });

  if (!response.ok) {
    throw new Error("تعذر الاتصال بخدمة OpenAI. تحقق من المفتاح أو الاتصال.");
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || localInsight(question);
}

function setupCoach() {
  addMessage("ai", localInsight("قدم لي ملخصاً سريعاً عن وضعي المالي هذا الشهر."));
  document.querySelector("#coachForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const input = document.querySelector("#coachInput");
    const question = input.value.trim();
    if (!question) return;
    input.value = "";
    addMessage("user", question);
    addMessage("ai", "جاري تحليل الحركات والتصنيفات والتدفق النقدي...");
    const loadingMessage = document.querySelector("#chatLog .message.ai:last-child");
    try {
      loadingMessage.textContent = await askOpenAI(question);
    } catch (error) {
      loadingMessage.textContent = `${error.message}\n\n${localInsight(question)}`;
    }
  });
}

function setupSettings() {
  const input = document.querySelector("#apiKeyInput");
  const status = document.querySelector("#settingsStatus");
  const savedKey = localStorage.getItem("OPENAI_API_KEY");
  if (savedKey) {
    input.value = savedKey;
    status.textContent = "OPENAI_API_KEY saved in localStorage";
  }

  document.querySelector("#saveKey").addEventListener("click", () => {
    localStorage.setItem("OPENAI_API_KEY", input.value.trim());
    status.textContent = input.value.trim() ? "OPENAI_API_KEY saved in localStorage" : 'OPENAI_API_KEY = ""';
  });
}

function setupTheme() {
  const savedTheme = localStorage.getItem("theme") || "dark";
  document.body.classList.toggle("theme-light", savedTheme === "light");
  document.body.classList.toggle("theme-dark", savedTheme !== "light");

  document.querySelector("#themeToggle").addEventListener("click", () => {
    const isLight = document.body.classList.toggle("theme-light");
    document.body.classList.toggle("theme-dark", !isLight);
    localStorage.setItem("theme", isLight ? "light" : "dark");
  });
}

function setupPdfExport() {
  document.querySelector("#exportPdf").addEventListener("click", () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const score = calculateHealthScore();
    doc.setFont("helvetica", "bold");
    doc.text("Alinma AI Financial Coach Report", 20, 22);
    doc.setFont("helvetica", "normal");
    doc.text(`Financial Health: ${score}/100`, 20, 38);
    doc.text(`Current Balance: SAR ${bankingData.balance.toLocaleString("en-US")}`, 20, 50);
    doc.text(`Monthly Spending: SAR ${bankingData.monthlySpending.toLocaleString("en-US")}`, 20, 62);
    doc.text(`Income: SAR ${bankingData.income.toLocaleString("en-US")}`, 20, 74);
    doc.text("AI Summary:", 20, 94);
    doc.text("Restaurant spending is high. Subscription services total SAR 210.", 20, 106);
    doc.text("Estimated end-of-month balance is SAR 31,450.", 20, 118);
    doc.text("Recommended saving opportunity: SAR 700 monthly.", 20, 130);
    doc.save("alinma-ai-financial-coach-report.pdf");
  });
}

function init() {
  renderTransactions();
  renderAlerts();
  renderBudget();
  createCharts();
  setupCoach();
  setupSettings();
  setupTheme();
  setupPdfExport();
}

init();
