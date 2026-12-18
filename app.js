const pageId = document.querySelector("main").getAttribute("id");

switch (pageId) {
  case "contact-page":
    handleContactPage();

  case "listing-page":
    handleListingPage();

  default:
    break;
}

function handleListingPage() {}

function handleContactPage() {
  const FORM_KEY = "request-form";
  const form = document.forms[FORM_KEY];

  if (!form) {
    return;
  }

  form.noValidate = true;

  initializeDateFields(form);

  // Enter form fields from LS if any
  const saved = JSON.parse(localStorage.getItem(FORM_KEY));

  if (saved) {
    for (const [name, value] of Object.entries(saved)) {
      form.elements[name].value = value;
    }
  }

  // Save form fields to LS
  form.addEventListener("input", () => {
    const data = Object.fromEntries(new FormData(form));
    localStorage.setItem(FORM_KEY, JSON.stringify(data));
  });

  // Clear form errors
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

    submitFormData(form, FORM_KEY);
  });
}

function submitFormData(form, formKey) {
  const data = Object.fromEntries(new FormData(form));

  // store submitted data
  localStorage.setItem(`${formKey}-submitted`, JSON.stringify(data));
  console.log(data);

  // reset form fields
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
