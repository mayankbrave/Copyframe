const form = document.getElementById("extract-form");
const urlInput = document.getElementById("url");
const message = document.getElementById("message");
const result = document.getElementById("result");
const resultSite = document.getElementById("result-site");
const audienceForm = document.getElementById("audience-form");
const roleSelect = document.getElementById("role");
const audienceMessage = document.getElementById("audience-message");
const yearNode = document.getElementById("year");

yearNode.textContent = String(new Date().getFullYear());

function normalizeUrl(value) {
  const trimmed = value.trim();
  if (!trimmed) return "";
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const normalized = normalizeUrl(urlInput.value);
  if (!normalized) {
    message.textContent = "Enter a website URL first.";
    result.hidden = true;
    return;
  }

  try {
    const parsed = new URL(normalized);
    message.textContent = "Extracting design signature...";

    setTimeout(() => {
      message.textContent = "Done. Minimal export created.";
      resultSite.textContent = `Source: ${parsed.origin}`;
      result.hidden = false;
    }, 850);
  } catch {
    message.textContent = "Please enter a valid URL (example.com or https://example.com).";
    result.hidden = true;
  }
});

audienceForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const role = roleSelect.value;
  if (!role) {
    audienceMessage.textContent = "Please choose your role first.";
    return;
  }

  const payload = {
    role,
    at: new Date().toISOString()
  };

  // Keeps the latest audience signal locally until a backend endpoint is added.
  localStorage.setItem("copyframe_audience", JSON.stringify(payload));
  audienceMessage.textContent = "Thank you. Your input helps shape this for the right people.";
  audienceForm.reset();
});
