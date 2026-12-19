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
    break;

  case "listing-page":
    handleListingPage(machineCatalog);
    break;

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

  setTextToStatusLine(catalog.length, "none");
  tbody.append(...createTableRows(catalog));
}

function clickSort(tbody, sortBtn, catalog) {
  const key = sortBtn.dataset.sortKey;
  let order = sortBtn.dataset.order;

  let classToRemove = "";
  let classToAdd = "";

  if (order === "none") {
    order = "asc";
    classToRemove = "fa-up-down";
    classToAdd = "fa-arrow-down-1-9";
  } else if (order === "asc") {
    order = "desc";
    classToRemove = "fa-arrow-down-1-9";
    classToAdd = "fa-arrow-up-9-1";
  } else if (order === "desc") {
    order = "none";
    classToRemove = "fa-arrow-up-9-1";
    classToAdd = "fa-up-down";
  }

  sortBtn.dataset.order = order;

  sortBtn.querySelector("svg").classList.remove(classToRemove);
  sortBtn.querySelector("svg").classList.add(classToAdd);

  sortedCatalog = sortCatalog(catalog, key, order);
  tbody.replaceChildren(...createTableRows(sortedCatalog));

  setTextToStatusLine(catalog.length, order, key);
}

function setTextToStatusLine(catalogSize, order, sortKey) {
  const statusLine = document.querySelector("#status-line");

  if (order === "none" || !sortKey) {
    statusLine.textContent = `Näytetään ${catalogSize} tuotetta (ei lajiteltu)`;
    return;
  }

  const columnTitleMap = {
    weight: "painon",
    price: "hinnan",
  };

  const orderMap = {
    asc: "nouseva",
    desc: "laskeva",
  };

  statusLine.textContent = `Näytetään ${catalogSize} tuotetta — lajiteltu ${columnTitleMap[sortKey]} mukaan (${orderMap[order]})`;
}

function sortCatalog(catalog, key, order) {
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

  initializeSelect(form, machineCatalog);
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

function initializeSelect(form, catalog) {
  const select = form.elements["rental-item"];

  const template = document.querySelector("#rental-option-template");

  for (const item of catalog) {
    const option = template.content.firstElementChild.cloneNode(true);

    option.value = item.model;
    option.textContent = `${item.type} - ${item.model}`;
    option.disabled = !item.isAvailiable;

    select.appendChild(option);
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
