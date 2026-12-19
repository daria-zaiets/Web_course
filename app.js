const BASE_URL = "https://vectorsigma.org/briefer/api/v1";
const CUSTOMER_ID = 8;

let machineCatalog = [];

let currentNextCursor = null;

const pageId = document.querySelector("main").getAttribute("id");

switch (pageId) {
  case "contact-page":
    handleContactPage();
    break;

  case "listing-page":
    handleListingPage();
    break;

  default:
    break;
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithRetry(url, statusElement = null, maxTries = 3) {
  for (let attempt = 1; attempt <= maxTries; attempt++) {
    try {
      const res = await fetch(url);

      if (!res.ok) {
        const error = new Error(`HTTP ${res.status}`);
        error.status = res.status;
        error.retryAfter = Number(res.headers.get("Retry-After")) || 3;

        throw error;
      }

      return await res.json();
    } catch (error) {
      if (error.status !== 429 || attempt === maxTries) {
        throw error;
      }

      if (statusElement) {
        statusElement.textContent = `Palvelin on ruuhkautunut. Yritetään uudelleen ${error.retryAfter} s kuluttua... (${attempt}/${maxTries - 1})`;
      }

      await wait(error.retryAfter * 1000);
    }
  }
}

async function fetchItems(cursor = null, statusElement = null) {
  const url = new URL(`${BASE_URL}/items`);
  url.searchParams.set("customer", CUSTOMER_ID);

  if (cursor) {
    url.searchParams.set("cursor", cursor);
  }

  return await fetchWithRetry(url, statusElement);
}

async function handleListingPage() {
  const statusLine = document.querySelector("#status-line");
  const tableBody = document.querySelector("tbody");
  const loadMoreBtn = document.querySelector("#load-more-btn");
  const sortBtns = document.querySelectorAll(".sortable button");

  for (const sortBtn of sortBtns) {
    sortBtn.addEventListener("click", () =>
      clickSort(tableBody, sortBtn, statusLine),
    );
  }

  handleTableData(currentNextCursor, statusLine, tableBody, loadMoreBtn);

  loadMoreBtn.addEventListener("click", () => {
    if (currentNextCursor) {
      handleTableData(currentNextCursor, statusLine, tableBody, loadMoreBtn);
    }
  });
}

async function handleTableData(cursor, statusLine, tableBody, loadMoreBtn) {
  statusLine.textContent = "Ladataan...";
  tableBody.setAttribute("aria-busy", "true");
  loadMoreBtn.disabled = true;

  try {
    const data = await fetchItems(cursor, statusLine);

    machineCatalog = cursor ? [...machineCatalog, ...data.items] : data.items;

    if (machineCatalog.length === 0) {
      statusLine.textContent = "Ei tuotteita saatavilla";
      tableBody.replaceChildren();
      return;
    }

    tableBody.replaceChildren(...createTableRows(machineCatalog));

    statusLine.textContent = `Näytetään ${machineCatalog.length}/${data.total} tuotetta (ei lajiteltu)`;

    currentNextCursor = data.next;
    loadMoreBtn.hidden = !currentNextCursor;
  } catch (error) {
    console.error(error);
    statusLine.textContent =
      "Tietojen lataaminen epäonnistui. Yritä myöhemmin uudelleen.";
  } finally {
    tableBody.removeAttribute("aria-busy");
    loadMoreBtn.disabled = false;
  }
}

function clickSort(tbody, sortBtn, statusLine) {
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

  sortedCatalog = sortCatalog(machineCatalog, key, order);
  tbody.replaceChildren(...createTableRows(sortedCatalog));

  statusLine.textContent = getTextToStatusLine(
    machineCatalog.length,
    order,
    key,
  );
}

function getTextToStatusLine(catalogSize, order, sortKey) {
  if (order === "none" || !sortKey) {
    return `Näytetään ${catalogSize} tuotetta (ei lajiteltu)`;
  }

  const columnTitleMap = {
    weight_kg: "painon",
    price_day: "hinnan",
  };

  const orderMap = {
    asc: "nouseva",
    desc: "laskeva",
  };

  return `Näytetään ${catalogSize} tuotetta — lajiteltu ${columnTitleMap[sortKey]} mukaan (${orderMap[order]})`;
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

    tr.querySelector(".type").textContent = item.type ?? "-";
    tr.querySelector(".name").textContent = item.name ?? "-";

    tr.querySelector(".weight_kg").textContent =
      item.weight_kg != null ? `${item.weight_kg} kg` : "-";

    tr.querySelector(".price_day").textContent =
      item.price_day === null
        ? "Kysy hintaa"
        : item.price_day.toLocaleString("fi-FI", {
            style: "currency",
            currency: "EUR",
          });

    tr.querySelector(".available_from").textContent = !item.available_from
      ? "Ei tiedossa"
      : new Date(item.available_from + "T12:00").toLocaleDateString("fi-FI", {
          day: "numeric",
          month: "numeric",
          year: "2-digit",
        });

    const accessoriesText =
      Array.isArray(item.accessories) && item.accessories.length > 0
        ? item.accessories.join(", ")
        : "-";
    tr.querySelector(".accessories").textContent = accessoriesText;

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
