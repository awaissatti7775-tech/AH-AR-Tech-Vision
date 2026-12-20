const WHATSAPP = "923394157775";
const EMAIL = "arahtechvision@gmail.com";
const form = document.getElementById("quote-form");
const statusEl = document.getElementById("q-status");

// Show only the sections for the selected services
document.querySelectorAll("#services input").forEach((cb) => {
  cb.addEventListener("change", () => {
    const sec = form.querySelector('[data-s="' + cb.dataset.sec + '"]');
    sec.hidden = !cb.checked;
    sec.disabled = !cb.checked;
  });
});

// Collect all visible, enabled fields as {label: value}
function collect() {
  const out = {};
  form.querySelectorAll("input, select, textarea").forEach((el) => {
    if (!el.name || el.name === "_honey" || el.disabled) return;
    if (el.closest("fieldset") && el.closest("fieldset").disabled) return;
    if (el.type === "checkbox") {
      if (el.checked) out[el.name] = out[el.name] ? out[el.name] + ", " + el.value : el.value;
    } else if (el.value.trim()) {
      out[el.name] = el.value.trim();
    }
  });
  return out;
}

function valid(d) {
  if (!d.Name || !d.Phone || !d.Location) { statusEl.className = "err"; statusEl.textContent = "Please fill in name, phone and city."; return false; }
  if (!d.Services) { statusEl.className = "err"; statusEl.textContent = "Please select at least one service."; return false; }
  statusEl.textContent = ""; return true;
}

function toText(d) {
  return "New quote request - AH & AR Tech Vision\n\n" +
    Object.entries(d).map(([k, v]) => k + ": " + v).join("\n");
}
const waLink = (d) => "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(toText(d));

document.getElementById("wa-btn").addEventListener("click", () => {
  const d = collect();
  if (valid(d)) window.open(waLink(d), "_blank");
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const hp = form.querySelector('[name="_honey"]').value;
  const d = collect();
  if (hp || !valid(d)) return;
  const btn = document.getElementById("send-btn");
  btn.disabled = true; btn.textContent = "Sending...";
  try {
    const r = await fetch("https://formsubmit.co/ajax/" + EMAIL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ ...d, _subject: "New Quote Request - " + d.Name, _template: "table" })
    });
    if (!r.ok) throw new Error();
    form.hidden = true;
    document.getElementById("wa-done").href = waLink(d);
    document.getElementById("q-done").hidden = false;
    window.scrollTo(0, 0);
  } catch (err) {
    statusEl.className = "err";
    statusEl.innerHTML = 'Could not send by email. Please use "Send on WhatsApp instead" or <a href="mailto:' + EMAIL +
      "?subject=Quote%20Request&body=" + encodeURIComponent(toText(d)) + '">email us directly</a>.';
  }
  btn.disabled = false; btn.textContent = "Send quote request";
});
