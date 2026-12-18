const machineCatalog = [
  {
    type: "Minikaivuri",
    model: "Kubota KX019-4",
    weight: 1900,
    price: 95,
    isAvailiable: true,
  },
  {
    type: "Minikaivuri",
    model: "Bobcat E20",
    weight: 1980,
    price: 100,
    isAvailiable: false,
  },
  {
    type: "Tärylevy",
    model: "Husqvarna LF75",
    weight: 92,
    price: 35,
    isAvailiable: true,
  },
  {
    type: "Tärylevy",
    model: "Wacker Neuson WP1550",
    weight: 84,
    price: 40,
    isAvailiable: true,
  },
  {
    type: "Halkomakone",
    model: "Lumag HEZ 30",
    weight: 240,
    price: 45,
    isAvailiable: false,
  },
];

const pageId = document.querySelector("main").getAttribute("id");

switch (pageId) {
  case "contact-page":
    handleContactPage();

  case "listing-page":
    handleListingPage(machineCatalog);

  default:
    break;
}

function handleListingPage(catalog) {
  const tbody = document.querySelector("tbody");
  const sortBtns = document.querySelectorAll(".sortable button");

  for (const sortBtn of sortBtns) {
    sortBtn.addEventListener("click", () =>
      clickSort(tbody, sortBtn, [...catalog]),
    );
  }

  tbody.append(...createTableRows(catalog));
}

function clickSort(tbody, sortBtn, catalog) {
  const key = sortBtn.dataset.sortKey;
  const order = sortBtn.dataset.order;

  let sortCatalogParams = { catalog, key, order };

  if (order === "none") {
    sortBtn.dataset.order = "asc";
    sortCatalogParams = { ...sortCatalogParams, order: "asc" };

    sortBtn.querySelector("svg").classList.remove("fa-up-down");
    sortBtn.querySelector("svg").classList.add("fa-arrow-down-1-9");
  } else if (order === "asc") {
    sortBtn.dataset.order = "desc";
    sortCatalogParams = { ...sortCatalogParams, order: "desc" };

    sortBtn.querySelector("svg").classList.remove("fa-arrow-down-1-9");
    sortBtn.querySelector("svg").classList.add("fa-arrow-up-9-1");
  } else if (order === "desc") {
    sortBtn.dataset.order = "none";
    sortCatalogParams = { ...sortCatalogParams, order: "none" };

    sortBtn.querySelector("svg").classList.remove("fa-arrow-up-9-1");
    sortBtn.querySelector("svg").classList.add("fa-up-down");
  }

  sortedCatalog = sortCatalog(sortCatalogParams);
  tbody.replaceChildren(...createTableRows(sortedCatalog));
}

function sortCatalog({ catalog, key, order }) {
  let sortedCatalog = [...catalog];

  if (order === "none") return sortedCatalog;

  sortedCatalog.sort((a, b) => {
    if (order === "asc") return a[key] - b[key];
    if (order === "desc") return b[key] - a[key];
  });

  return sortedCatalog;
}

function createTableRows(catalog) {
  const template = document.querySelector("#machine-item-template");

  return catalog.map((item) => {
    const tr = template.content.firstElementChild.cloneNode(true);

    const className = item.isAvailiable ? "available" : "unavailable";
    tr.classList.add(className);

    for (const property in item) {
      if (property == "isAvailiable") break;

      td = tr.querySelector(`td.${property}`);
      td.textContent = item[property];
    }

    return tr;
  });
}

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
