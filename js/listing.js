import { fetchItems } from "./api.js";

let machineCatalog = [];
let currentNextCursor = null;

const statusLine = document.querySelector("#status-line");
const tableBody = document.querySelector("tbody");
const loadMoreBtn = document.querySelector("#load-more-btn");
const sortBtns = document.querySelectorAll(".sortable button");

handleTableData();

for (const sortBtn of sortBtns) {
  sortBtn.addEventListener("click", () =>
    clickSort(tableBody, sortBtn, statusLine),
  );
}

loadMoreBtn.addEventListener("click", () => {
  if (currentNextCursor) {
    handleTableData(currentNextCursor);
  }
});

async function handleTableData(cursor = null) {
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

  const sortedCatalog = sortCatalog(machineCatalog, key, order);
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
  const sortedCatalog = [...catalog];
  if (order === "none") return sortedCatalog;

  sortedCatalog.sort((a, b) => {
    if (a[key] == null) return 1;
    if (b[key] == null) return -1;
    return order === "asc" ? a[key] - b[key] : b[key] - a[key];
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
      item.price_day == null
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
