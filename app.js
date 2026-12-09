const form = document.forms["request-form"];
form.noValidate = true;

const startDateInput = form.elements["sart-date"];
const endDateInput = form.elements["end-date"];

const today = new Date().toISOString().split("T")[0];
startDateInput.min = today;
endDateInput.min = today;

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

form.addEventListener("input", (event) => {
  const field = event.target;
  if (field.getAttribute("aria-invalid") === "true" && field.validity.valid) {
    clearError(field);
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    for (const element of form.elements) {
      if (!element.validity.valid) {
        showError(element, getMessage(element));
      }
    }

    form.querySelector(":invalid").focus();
    return;
  }

  const data = Object.fromEntries(new FormData(form));

  console.log(data);
});
