const popup = document.getElementById("success-popup");

const form = document.forms["request-form"];
form.noValidate = true;

const startDateInput = form.elements["sart-date"];
const endDateInput = form.elements["end-date"];

const today = new Date().toISOString().split("T")[0];
startDateInput.min = today;
endDateInput.min = today;

const KEY = "request-form";

// Enter form fields from LS if any
const saved = JSON.parse(localStorage.getItem(KEY));

if (saved) {
  for (const [name, value] of Object.entries(saved)) {
    form.elements[name].value = value;
  }
}

// Save form fields to LS
form.addEventListener("input", () => {
  const data = Object.fromEntries(new FormData(form));
  localStorage.setItem(KEY, JSON.stringify(data));
});

// Clear errors
form.addEventListener("input", (event) => {
  const field = event.target;
  if (field.getAttribute("aria-invalid") === "true" && field.validity.valid) {
    clearError(field);
  }
});

// Handle Submit action
form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    handleFormErrors(form);
    return;
  }

  const data = Object.fromEntries(new FormData(form));

  console.log(data);
  localStorage.setItem("requestDraft", JSON.stringify(data));

  showPopup();

  localStorage.removeItem(KEY);
  form.reset();
});

function showPopup() {
  popup.showPopover();

  setTimeout(() => {
    popup.hidePopover();
  }, 5000);
}

function handleFormErrors(form) {
  for (const element of form.elements) {
    if (!element.validity.valid) {
      showError(element, getMessage(element));
    }
  }

  form.querySelector(":invalid").focus();
}

function showError(field, message) {
  document.querySelector(`#${field.id} + .error-msg`).textContent = message;
  field.setAttribute("aria-invalid", "true");
}

function clearError(field) {
  document.querySelector(`#${field.id} + .error-msg`).textContent = "";
  field.removeAttribute("aria-invalid");
}

function getMessage(field) {
  const v = field.validity;
  const label = field.labels[0].textContent;

  if (v.valueMissing) {
    return `${label} on pakollinen`;
  }

  if (v.typeMismatch) {
    return "Syötä kelvollinen sähköpostiosoite (esim. nimi@esimerkki.fi)";
  }

  if (v.patternMismatch) {
    return "Syötä kelvollinen puhelinnumero (esim. 040 123 4567)";
  }
}
