const formatCurrency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

const controls = [
  { id: "leads", label: "Monthly inbound leads", suffix: "", value: 80 },
  { id: "job", label: "Average job value", suffix: "", value: 850 },
  { id: "slow", label: "Slow response rate", suffix: "%", value: 35 },
  { id: "unreached", label: "Leads never followed up", suffix: "%", value: 18 },
  { id: "noshow", label: "No-show or ghost rate", suffix: "%", value: 20 },
  { id: "booking", label: "Current booking rate", suffix: "%", value: 25 }
];

function getValue(id) {
  const input = document.querySelector(`#${id}`);
  return Number(input?.value || 0);
}

function setText(id, value) {
  const el = document.querySelector(`#${id}`);
  if (el) el.textContent = value;
}

function setBar(id, value) {
  const el = document.querySelector(`#${id}`);
  if (el) el.style.setProperty("--bar-width", `${Math.max(6, Math.min(100, value))}%`);
}

function updateAudit() {
  const leads = getValue("leads");
  const job = getValue("job");
  const slow = getValue("slow") / 100;
  const unreached = getValue("unreached") / 100;
  const noshow = getValue("noshow") / 100;
  const booking = getValue("booking") / 100;

  controls.forEach((control) => {
    const value = getValue(control.id);
    const display = control.id === "job" ? formatCurrency.format(value) : `${value}${control.suffix}`;
    setText(`${control.id}Value`, display);
  });

  const responseLeak = leads * slow * booking * job * 0.4;
  const followupLeak = leads * unreached * booking * job * 0.55;
  const showLeak = leads * booking * noshow * job * 0.35;
  const totalLeak = Math.round(responseLeak + followupLeak + showLeak);
  const recoverable = Math.round(totalLeak * 0.42);
  const annualRecoverable = recoverable * 12;

  const risk = Math.min(82, Math.round(slow * 38 + unreached * 42 + noshow * 20));
  const score = Math.max(18, Math.min(94, 100 - risk));
  const angle = Math.round((score / 100) * 360);

  document.documentElement.style.setProperty("--score-angle", `${angle}deg`);
  setText("score", score);
  setText("monthlyLeak", formatCurrency.format(totalLeak));
  setText("recoverable", formatCurrency.format(recoverable));
  setText("annualRecoverable", formatCurrency.format(annualRecoverable));
  setText("responseLeak", formatCurrency.format(responseLeak));
  setText("followupLeak", formatCurrency.format(followupLeak));
  setText("showLeak", formatCurrency.format(showLeak));
  setBar("responseBar", slow * 100);
  setBar("followupBar", unreached * 100);
  setBar("showBar", noshow * 100);

  const recommendation = document.querySelector("#recommendation");
  if (recommendation) {
    if (unreached > slow && unreached > noshow) {
      recommendation.textContent = "Recommended first operator: follow-up and reactivation layer.";
    } else if (slow >= unreached && slow >= noshow) {
      recommendation.textContent = "Recommended first operator: instant capture and speed-to-lead layer.";
    } else {
      recommendation.textContent = "Recommended first operator: booking confirmation and no-show recovery layer.";
    }
  }
}

document.querySelectorAll("input[type='range']").forEach((input) => {
  input.addEventListener("input", updateAudit);
});

updateAudit();

const auditRequest = document.querySelector("#auditRequest");
if (auditRequest) {
  auditRequest.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(auditRequest);
    const snapshot = {
      name: data.get("name") || "",
      email: data.get("email") || "",
      website: data.get("website") || "",
      score: document.querySelector("#score")?.textContent || "",
      monthlyLeak: document.querySelector("#monthlyLeak")?.textContent || "",
      recoverable: document.querySelector("#recoverable")?.textContent || "",
      recommendation: document.querySelector("#recommendation")?.textContent || ""
    };
    localStorage.setItem("leadLeakAuditRequest", JSON.stringify(snapshot));

    const status = document.querySelector("#leadStatus");
    if (status) {
      status.classList.add("visible");
      status.textContent = `Audit snapshot saved for ${snapshot.name || "this business"}. Next production step: connect this form to Jon's CRM, email, or calendar.`;
    }
  });
}
