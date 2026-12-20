import { fetchAllItems } from "./api.js";
import { renderOpeningHours } from "./utils.js";

const STORAGE_KEY = "request-form";
let availableMachines = [];

const form = document.forms[STORAGE_KEY];

const fieldset = document.querySelector("#form-fieldset");

const select = form.elements["rental-item"];
const startDateInput = form.elements["start-date"];
const endDateInput = form.elements["end-date"];

const optionTemplate = document.querySelector("#rental-option-template");
const successPopup = document.querySelector("#success-popup");

form.classList.remove("no-js");
form.noValidate = true;

await initSelectOptions();
restoreFormData();
updateMinDates();

form.addEventListener("input", handleInput);
form.addEventListener("submit", handleSubmit);
select.addEventListener("change", handleMachineChange);
startDateInput.addEventListener("change", handleStartDateChange);

function handleInput(event) {
  saveFormData();

  const field = event.target;
  if (field.getAttribute("aria-invalid") === "true" && field.validity.valid) {
    clearError(field);
  }
}

function handleMachineChange() {
  updateMinDates();

  if (startDateInput.value && !startDateInput.validity.valid) {
    showError(startDateInput, getErrorMessage(startDateInput));
  }

  if (endDateInput.value && !endDateInput.validity.valid) {
    showError(endDateInput, getErrorMessage(endDateInput));
  }
}

function handleStartDateChange() {
  updateMinDates();

  if (endDateInput.value && !endDateInput.validity.valid) {
    showError(endDateInput, getErrorMessage(endDateInput));
  }
}

function handleSubmit(event) {
  event.preventDefault();

  if (!form.checkValidity()) {
    showFormErrors();
    return;
  }

  const data = Object.fromEntries(new FormData(form));
  localStorage.setItem(`${STORAGE_KEY}-submitted`, JSON.stringify(data));
  console.log(data);

  showSuccessPopup();

  localStorage.removeItem(STORAGE_KEY);
  form.reset();
  updateMinDates();
}

async function initSelectOptions() {
  const placeholderOption = select.options[0];

  if (placeholderOption) placeholderOption.textContent = "Ladataan koneita...";
  fieldset.disabled = true;

  try {
    availableMachines = await fetchAllItems();

    if (!availableMachines || availableMachines.length === 0) {
      if (placeholderOption)
        placeholderOption.textContent = "Ei koneita saatavilla";
      return;
    }

    if (placeholderOption) {
      placeholderOption.textContent = "Valitse kone...";
    }

    const options = availableMachines.map((item) => {
      const option = optionTemplate.content.firstElementChild.cloneNode(true);
      option.value = item.id;
      option.textContent = [item.type, item.name].filter(Boolean).join(" - ");
      return option;
    });

    select.append(...options);
    fieldset.disabled = false;
  } catch (error) {
    console.error("Failed to load items for select:", error);
    if (placeholderOption) {
      placeholderOption.textContent = "Koneiden lataus epäonnistui";
    }
  }
}

function updateMinDates() {
  const today = new Date().toISOString().split("T")[0];

  const selectedMachine = availableMachines.find(
    (item) => item.id === select.value,
  );

  const machineDate = selectedMachine?.available_from;
  const minStartDate = machineDate && machineDate > today ? machineDate : today;

  startDateInput.min = minStartDate;
  endDateInput.min =
    startDateInput.value && startDateInput.value > minStartDate
      ? startDateInput.value
      : minStartDate;
}

function saveFormData() {
  const data = Object.fromEntries(new FormData(form));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function restoreFormData() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  if (!saved) return;

  for (const [name, value] of Object.entries(saved)) {
    if (form.elements[name]) {
      form.elements[name].value = value;
    }
  }
}

function showFormErrors() {
  for (const element of form.elements) {
    if (!element.validity.valid) {
      showError(element, getErrorMessage(element));
    }
  }

  fieldset.querySelector(":invalid")?.focus();
}

function showError(field, message) {
  const errorEl = document.querySelector(`#${field.id} + .error-msg`);
  if (errorEl) errorEl.textContent = message;
  field.setAttribute("aria-invalid", "true");
}

function clearError(field) {
  const errorEl = document.querySelector(`#${field.id} + .error-msg`);
  if (errorEl) errorEl.textContent = "";
  field.removeAttribute("aria-invalid");
}

function getErrorMessage(field) {
  const { validity, labels, min } = field;
  const label = labels?.[0]?.textContent ?? "Kenttä";

  if (validity.valueMissing) {
    return `${label} on pakollinen`;
  }
  if (validity.typeMismatch) {
    return "Syötä kelvollinen sähköpostiosoite (esim. nimi@esimerkki.fi)";
  }
  if (validity.patternMismatch) {
    return "Syötä kelvollinen puhelinnumero (esim. 040 123 4567)";
  }
  if (validity.rangeUnderflow && field.type === "date") {
    const formattedMin = new Date(`${min}T12:00`).toLocaleDateString("fi-FI");
    return `Valitse päivämäärä aikaisintaan ${formattedMin}`;
  }

  return "Tarkista kentän arvo";
}

function showSuccessPopup() {
  const formStatus = document.querySelector("#form-status");

  successPopup.showPopover();

  formStatus.textContent = "Vuokrauskysely on valmis!";

  setTimeout(() => successPopup.hidePopover(), 5000);
}

export function renderContactInfo(customer) {
  const statusEl = document.querySelector("#contact-status");
  const addressEl = document.querySelector("#contact-address");
  const personEl = document.querySelector("#contact-person");
  const hoursList = document.querySelector("#contact-hours");

  if (!customer) {
    if (statusEl) statusEl.textContent = "Yhteystietojen lataus epäonnistui.";
    if (addressEl) addressEl.textContent = "kysy asiakaspalvelusta";
    if (personEl) personEl.textContent = "asiakaspalvelumme";

    if (hoursList) {
      const li = document.createElement("li");
      li.textContent = "Tarkista ajantasaiset aukioloajat ottamalla yhteyttä";
    }
    return;
  }

  if (statusEl) {
    statusEl.textContent = "";
  }

  if (addressEl) {
    addressEl.textContent = customer.address ?? "kysy asiakaspalvelusta";
  }

  if (personEl) {
    personEl.textContent = customer.contact ?? "asiakaspalvelumme";
  }

  if (hoursList) {
    renderOpeningHours(hoursList, customer.hours);
  }
}
