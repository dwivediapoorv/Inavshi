// ===== Business contact details — edit these =====
const CONFIG = {
  email: "hello@inavshi.com",
  // WhatsApp number with country code, digits only, e.g. "919876543210". Leave empty to hide the link.
  whatsapp: "",
};

// Contact links
const mailLink = document.getElementById("mailLink");
const waLink = document.getElementById("waLink");
mailLink.href = `mailto:${CONFIG.email}`;
mailLink.textContent = CONFIG.email;
if (CONFIG.whatsapp) {
  waLink.href = `https://wa.me/${CONFIG.whatsapp}`;
} else {
  waLink.hidden = true;
}
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Mug studio =====
const state = { text: "Aarav", mug: "#FFFFFF", pattern: "confetti", textColor: "#2A0E4A" };
const el = {
  svg: document.querySelector(".mug-studio"),
  body: document.getElementById("sBody"),
  handle: document.getElementById("sHandle"),
  rim: document.getElementById("sRim"),
  pattern: document.getElementById("sPattern"),
  plate: document.getElementById("sPlate"),
  text: document.getElementById("sText"),
  input: document.getElementById("inText"),
};

const names = {
  "#FFFFFF": "White", "#2A0E4A": "Plum", "#FF3E8A": "Pink",
  "#2B4BFF": "Blue", "#22D3A0": "Mint", "#FFC21A": "Yellow",
};

function fitText() {
  // shrink long names so they stay on the mug
  let size = 34;
  el.text.setAttribute("font-size", size);
  while (el.text.getComputedTextLength() > 150 && size > 14) {
    size -= 1;
    el.text.setAttribute("font-size", size);
  }
}

function render() {
  el.body.setAttribute("fill", state.mug);
  el.rim.setAttribute("fill", state.mug);
  el.handle.style.stroke = state.mug;
  const hasPattern = state.pattern !== "none";
  el.pattern.setAttribute("fill", hasPattern ? `url(#pat-${state.pattern})` : "transparent");
  el.plate.setAttribute("fill", state.textColor === "#FFFFFF" ? "#2A0E4A" : "#FFFFFF");
  el.plate.style.display = hasPattern ? "" : "none";
  el.text.setAttribute("fill", state.textColor);
  el.text.textContent = state.text || "Your name";
  fitText();
}

function bump() {
  el.svg.classList.remove("bump");
  void el.svg.getBBox(); // restart animation
  el.svg.classList.add("bump");
}

el.input.addEventListener("input", (e) => {
  state.text = e.target.value.trim();
  render();
});

document.querySelectorAll("[data-target]").forEach((group) => {
  group.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    group.querySelectorAll("button").forEach((b) => {
      b.classList.toggle("is-on", b === btn);
      b.setAttribute("aria-pressed", b === btn);
    });
    const key = { mug: "mug", pattern: "pattern", text: "textColor" }[group.dataset.target];
    state[key] = btn.dataset.v;
    render();
    bump();
  });
});

// Fonts load async; refit once ready
if (document.fonts) document.fonts.ready.then(fitText);
render();

// ===== Order form =====
const form = document.getElementById("orderForm");
const msg = document.getElementById("formMsg");

function setType(type) {
  const radio = form.querySelector(`input[name="type"][value="${type}"]`);
  if (radio) radio.checked = true;
  if (type === "Bulk" && Number(form.qty.value) < 10) form.qty.value = 50;
  if (type === "Single" && Number(form.qty.value) >= 10) form.qty.value = 1;
}

document.querySelectorAll("[data-type]").forEach((a) =>
  a.addEventListener("click", () => setType(a.dataset.type))
);
form.querySelectorAll('input[name="type"]').forEach((r) =>
  r.addEventListener("change", () => setType(r.value))
);

document.getElementById("useDesign").addEventListener("click", () => {
  const patternName = state.pattern === "none" ? "plain" : state.pattern;
  form.details.value =
    `Designed on the website: "${state.text || "(no text)"}" in ${names[state.textColor]} text, ` +
    `${names[state.mug]} mug, ${patternName} pattern.`;
  document.getElementById("order").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => form.name.focus({ preventScroll: true }), 600);
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  msg.classList.remove("err");
  let ok = true;
  ["name", "phone"].forEach((n) => {
    const field = form[n].closest(".field");
    const empty = !form[n].value.trim();
    field.classList.toggle("invalid", empty);
    if (empty) ok = false;
  });
  if (!ok) {
    msg.textContent = "Add your name and phone number so we can reach you.";
    msg.classList.add("err");
    return;
  }
  const d = Object.fromEntries(new FormData(form));
  const subject = `${d.type} mug order — ${d.name}`;
  const body = [
    `Order type: ${d.type}`,
    `Name: ${d.name}`,
    `Phone: ${d.phone}`,
    `Mug: ${d.mug}`,
    `Quantity: ${d.qty}`,
    ``,
    `Design: ${d.details || "-"}`,
  ].join("\n");
  window.location.href =
    `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  msg.textContent = "Your email app is opening with the order filled in. Hit send and we'll reply with a proof.";
});
