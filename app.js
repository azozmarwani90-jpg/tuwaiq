const OPENAI_API_KEY = "PASTE_API_KEY_HERE";

const bankingData = {
  customerName: "عبدالعزيز",
  balance: 42680,
  income: 25600,
  expenses: 9740,
  savings: 18900,
  healthScore: 86,
  categories: {
    المطاعم: 2440,
    التسوق: 2890,
    النقل: 1040,
    الاتصالات: 520,
    البقالة: 1375,
    الصحة: 295,
    المدفوعات: 610,
    الأقساط: 570
  },
  monthlySpending: [7100, 7350, 8120, 7860, 9020, 9740],
  incomeSeries: [24400, 25000, 24800, 25300, 25600, 25600],
  expenseSeries: [7100, 7350, 8120, 7860, 9020, 9740],
  transactions: [
    { merchant: "STC Pay", category: "الاتصالات", date: "2026-07-01", amount: -220 },
    { merchant: "Apple Pay - ستاربكس", category: "المطاعم", date: "2026-07-01", amount: -32 },
    { merchant: "تمارا", category: "الأقساط", date: "2026-06-30", amount: -310 },
    { merchant: "نون", category: "التسوق", date: "2026-06-30", amount: -185 },
    { merchant: "أمازون السعودية", category: "التسوق", date: "2026-06-29", amount: -246 },
    { merchant: "جرير", category: "التسوق", date: "2026-06-29", amount: -429 },
    { merchant: "جاهز", category: "المطاعم", date: "2026-06-28", amount: -73 },
    { merchant: "هنقرستيشن", category: "المطاعم", date: "2026-06-27", amount: -88 },
    { merchant: "محطة الدريس", category: "النقل", date: "2026-06-27", amount: -164 },
    { merchant: "إكسترا", category: "التسوق", date: "2026-06-26", amount: -1199 },
    { merchant: "إيكيا", category: "التسوق", date: "2026-06-25", amount: -690 },
    { merchant: "صيدلية النهدي", category: "الصحة", date: "2026-06-25", amount: -142 },
    { merchant: "بنده", category: "البقالة", date: "2026-06-24", amount: -327 },
    { merchant: "كارفور", category: "البقالة", date: "2026-06-24", amount: -412 },
    { merchant: "أرامكس", category: "المدفوعات", date: "2026-06-23", amount: -47 },
    { merchant: "البيك", category: "المطاعم", date: "2026-06-23", amount: -54 },
    { merchant: "رسوم بطاقة", category: "المدفوعات", date: "2026-06-22", amount: -75 },
    { merchant: "كودو", category: "المطاعم", date: "2026-06-21", amount: -61 },
    { merchant: "ساسكو", category: "النقل", date: "2026-06-20", amount: -151 },
    { merchant: "ساكو", category: "التسوق", date: "2026-06-19", amount: -235 },
    { merchant: "كريم", category: "النقل", date: "2026-06-18", amount: -48 },
    { merchant: "أوبر", category: "النقل", date: "2026-06-17", amount: -56 },
    { merchant: "نتفلكس", category: "المدفوعات", date: "2026-06-16", amount: -43 },
    { merchant: "شاهد VIP", category: "المدفوعات", date: "2026-06-15", amount: -39 },
    { merchant: "سبوتيفاي", category: "المدفوعات", date: "2026-06-14", amount: -21 },
    { merchant: "أسواق التميمي", category: "البقالة", date: "2026-06-13", amount: -306 },
    { merchant: "دانكن", category: "المطاعم", date: "2026-06-12", amount: -28 },
    { merchant: "تحويل إلى المحفظة الاستثمارية", category: "الاستثمار", date: "2026-06-10", amount: -1500 },
    { merchant: "تحويل ادخار تلقائي", category: "الادخار", date: "2026-06-05", amount: -2200 },
    { merchant: "راتب شهر يونيو", category: "الدخل", date: "2026-06-01", amount: 25600 }
  ]
};

const money = new Intl.NumberFormat("ar-SA", {
  style: "currency",
  currency: "SAR",
  maximumFractionDigits: 0
});

function formatMoney(value) {
  return money.format(Math.abs(value));
}

function renderSummary() {
  document.querySelector("#currentBalance").textContent = money.format(bankingData.balance);
  document.querySelector("#incomeValue").textContent = money.format(bankingData.income);
  document.querySelector("#expensesValue").textContent = money.format(bankingData.expenses);
  document.querySelector("#savingsValue").textContent = money.format(bankingData.savings);
  document.querySelector("#healthValue").textContent = `${bankingData.healthScore}/100`;
  document.querySelector("#healthMeter").style.width = `${bankingData.healthScore}%`;
}

function renderTransactions() {
  const list = document.querySelector("#transactionsList");
  list.innerHTML = bankingData.transactions.map((transaction) => {
    const isIncome = transaction.amount > 0;
    const initials = transaction.merchant.replace("Apple Pay - ", "").slice(0, 2);

    return `
      <article class="transaction">
        <span class="merchant-badge">${initials}</span>
        <div class="transaction-main">
          <strong>${transaction.merchant}</strong>
          <small>${transaction.category} · ${transaction.date}</small>
        </div>
        <span class="amount ${isIncome ? "income" : "expense"}">
          ${isIncome ? "+" : "-"} ${formatMoney(transaction.amount)}
        </span>
      </article>
    `;
  }).join("");
}

function setupCharts() {
  Chart.defaults.font.family = "Tajawal";
  Chart.defaults.color = "#7a6a5f";

  const months = ["فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو"];
  const gridColor = "rgba(107, 75, 62, 0.08)";

  new Chart(document.querySelector("#monthlySpendingChart"), {
    type: "line",
    data: {
      labels: months,
      datasets: [{
        data: bankingData.monthlySpending,
        borderColor: "#6B4B3E",
        backgroundColor: "rgba(198, 161, 91, 0.18)",
        fill: true,
        tension: 0.42,
        pointRadius: 4,
        pointBackgroundColor: "#C6A15B"
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false } },
        y: { grid: { color: gridColor } }
      }
    }
  });

  new Chart(document.querySelector("#categoryChart"), {
    type: "doughnut",
    data: {
      labels: Object.keys(bankingData.categories),
      datasets: [{
        data: Object.values(bankingData.categories),
        backgroundColor: ["#6B4B3E", "#C6A15B", "#9A7C68", "#D8C29A", "#8C684F", "#B98F50", "#4F3A31", "#E7D8BF"],
        borderColor: "#ffffff",
        borderWidth: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "66%",
      plugins: { legend: { position: "bottom" } }
    }
  });

  new Chart(document.querySelector("#incomeExpenseChart"), {
    type: "bar",
    data: {
      labels: months,
      datasets: [
        { label: "الدخل", data: bankingData.incomeSeries, backgroundColor: "#6B4B3E", borderRadius: 12 },
        { label: "المصروف", data: bankingData.expenseSeries, backgroundColor: "#C6A15B", borderRadius: 12 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: "bottom" } },
      scales: {
        x: { grid: { display: false } },
        y: { grid: { color: gridColor } }
      }
    }
  });
}

function bankingContext() {
  return {
    currentBalance: bankingData.balance,
    monthlyIncome: bankingData.income,
    monthlyExpenses: bankingData.expenses,
    savings: bankingData.savings,
    financialHealth: bankingData.healthScore,
    expenseCategories: bankingData.categories,
    last30Transactions: bankingData.transactions.map(({ merchant, category, date, amount }) => ({
      merchant,
      category,
      date,
      amount
    }))
  };
}

function buildPrompt(question) {
  return `
You are an expert Saudi financial advisor working inside Alinma Bank.
Analyze the customer's banking transactions.
Always answer in Arabic.
Provide:
- Summary
- Financial weaknesses
- Financial strengths
- Savings opportunities
- Risk analysis
- Practical recommendations
Do not answer outside financial topics unless the user explicitly asks.

Customer banking data:
${JSON.stringify(bankingContext(), null, 2)}

User question:
${question}
`;
}

function fallbackAnswer(question) {
  return `ملخص:
من خلال آخر 30 عملية، يظهر أن أعلى إنفاق لديك يتركز في التسوق والمطاعم، مع وجود اشتراكات متكررة مثل نتفلكس وشاهد وسبوتيفاي.

نقاط القوة:
دخلك الشهري مستقر، ولديك ادخار قائم بقيمة ${money.format(bankingData.savings)}، إضافة إلى تحويل ادخار تلقائي.

نقاط الضعف:
مصروفات الطلبات والتسوق متكررة خلال فترات قصيرة، وقد تؤثر على هدف الادخار إذا استمرت بنفس المعدل.

فرص الادخار:
تقليل طلبات المطاعم بنسبة 20٪ ومراجعة الاشتراكات يمكن أن يوفر بين 450 و700 ريال شهرياً.

تحليل المخاطر:
لا تظهر عملية غير طبيعية بشكل حاد، لكن كثافة عمليات التسوق الصغيرة والمتوسطة تستحق وضع حد أسبوعي.

توصية عملية:
ابدأ بسقف أسبوعي للمطاعم والتسوق، وحوّل أي فائض نهاية كل أسبوع إلى الادخار أو المحفظة الاستثمارية.

سؤالك: ${question}`;
}

function addMessage(role, content, isTyping = false) {
  const log = document.querySelector("#chatLog");
  const message = document.createElement("div");
  message.className = `message ${role}`;

  if (isTyping) {
    message.innerHTML = '<span class="typing"><span></span><span></span><span></span></span>';
  } else {
    message.textContent = content;
  }

  log.appendChild(message);
  log.scrollTop = log.scrollHeight;
  return message;
}

async function askOpenAI(question) {
  if (!OPENAI_API_KEY || OPENAI_API_KEY === "PASTE_API_KEY_HERE") {
    return fallbackAnswer(question);
  }

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are an expert Saudi financial advisor working inside Alinma Bank. Always answer in Arabic."
        },
        {
          role: "user",
          content: buildPrompt(question)
        }
      ],
      temperature: 0.35
    })
  });

  if (!response.ok) {
    throw new Error("تعذر إكمال الطلب حالياً. يرجى التحقق من مفتاح OpenAI ثم المحاولة مرة أخرى.");
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || fallbackAnswer(question);
}

function setupAdvisor() {
  addMessage(
    "assistant",
    "أهلاً عبدالعزيز، أستطيع تحليل آخر 30 عملية وربطها برصيدك ودخلك ومدخراتك. اسألني عن الإنفاق، الاشتراكات، المخاطر، أو فرص الادخار."
  );

  document.querySelectorAll(".suggestions button").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelector("#advisorInput").value = button.textContent;
      document.querySelector("#advisorForm").requestSubmit();
    });
  });

  document.querySelector("#advisorForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const input = document.querySelector("#advisorInput");
    const question = input.value.trim();

    if (!question) return;

    input.value = "";
    addMessage("user", question);
    const typingMessage = addMessage("assistant", "", true);

    try {
      typingMessage.textContent = await askOpenAI(question);
    } catch (error) {
      typingMessage.textContent = `${error.message}\n\n${fallbackAnswer(question)}`;
    }
  });
}

function init() {
  renderSummary();
  renderTransactions();
  setupCharts();
  setupAdvisor();
}

init();
