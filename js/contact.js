import { fetchItems } from "./api.js";

const FORM_KEY = "request-form";
const form = document.forms[FORM_KEY];

form.noValidate = true;

initializeSelect(form);
initializeDateFields(form);

const saved = JSON.parse(localStorage.getItem(FORM_KEY));

if (saved) {
  for (const [name, value] of Object.entries(saved)) {
    if (form.elements[name]) {
      form.elements[name].value = value;
    }
  }
}

form.addEventListener("input", () => {
  const data = Object.fromEntries(new FormData(form));
  localStorage.setItem(FORM_KEY, JSON.stringify(data));
});

form.addEventListener("input", (event) => {
  const field = event.target;
  if (field.getAttribute("aria-invalid") === "true" && field.validity.valid) {
    clearError(field);
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    handleFormErrors(form);
    return;
  }

  submitFormData(form, FORM_KEY);
});
function submitFormData(form, formKey) {
  const data = Object.fromEntries(new FormData(form));

  localStorage.setItem(`${formKey}-submitted`, JSON.stringify(data));
  console.log(data);

  localStorage.removeItem(formKey);
  form.reset();

  showPopup();
}

function initializeDateFields(form) {
  const startDateInput = form.elements["sart-date"];
  const endDateInput = form.elements["end-date"];

  const today = new Date().toISOString().split("T")[0];
  startDateInput.min = today;
  endDateInput.min = today;
}

async function initializeSelect(form) {
  const select = form.elements["rental-item"];
  const template = document.querySelector("#rental-option-template");

  try {
    const data = await fetchItems();

    for (const item of data.items) {
      const option = template.content.firstElementChild.cloneNode(true);
      option.value = item.id;
      option.textContent = `${item.type ?? ""} - ${item.name ?? ""}`;
      select.appendChild(option);
    }
  } catch (error) {
    console.error("Failed to load items for select:", error);
  }
}

function showPopup() {
  const popup = document.getElementById("success-popup");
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
