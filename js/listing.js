import { fetchItems } from "./api.js";

let items = [];
let itemsTotal = 0;
let nextCursor = null;
let activeSortKey = null;
let activeSortOrder = "none";

const statusLine = document.querySelector("#status-line");
const tableBody = document.querySelector("tbody");
const loadMoreBtn = document.querySelector("#load-more-btn");
const sortBtns = document.querySelectorAll(".sortable button");
const rowTemplate = document.querySelector("#machine-item-template");
const tableWrapper = document.querySelector(".table-wrapper");

tableWrapper.classList.remove("no-js");

const SORT_CYCLE = {
  none: { next: "asc", icon: "fa-arrow-down-1-9" },
  asc: { next: "desc", icon: "fa-arrow-up-9-1" },
  desc: { next: "none", icon: "fa-up-down" },
};

const LABELS = {
  columns: { weight_kg: "painon", price_day: "hinnan" },
  orders: { asc: "nouseva", desc: "laskeva" },
};

sortBtns.forEach((btn) => btn.addEventListener("click", () => handleSort(btn)));

loadMoreBtn.addEventListener("click", () => {
  if (nextCursor) loadMoreItems(nextCursor);
});

loadMoreItems();

async function loadMoreItems(cursor = null) {
  setLoadingState(true);

  try {
    const data = await fetchItems(cursor, statusLine);

    items = cursor ? [...items, ...data.items] : data.items;
    itemsTotal = data.total;
    nextCursor = data.next;

    if (items.length === 0) {
      statusLine.textContent = "Ei tuotteita saatavilla";
      tableBody.replaceChildren();
      return;
    }

    const itemsToRender = getSortedItems(items, activeSortKey, activeSortOrder);
    renderTable(itemsToRender);
    updateStatusLine(activeSortOrder, activeSortKey);

    loadMoreBtn.hidden = !nextCursor;
  } catch (error) {
    console.error(error);
    statusLine.textContent =
      "Tietojen lataaminen epäonnistui. Yritä myöhemmin uudelleen";
  } finally {
    setLoadingState(false);
  }
}

function setLoadingState(isLoading) {
  if (isLoading) statusLine.textContent = "Ladataan...";

  tableBody.setAttribute("aria-busy", String(isLoading));
  loadMoreBtn.disabled = isLoading;
}

function handleSort(clickedBtn) {
  const key = clickedBtn.dataset.sortKey;
  const currentOrder = clickedBtn.dataset.order;
  const { next: nextOrder, icon: nextIcon } = SORT_CYCLE[currentOrder];

  sortBtns.forEach((btn) => {
    if (btn !== clickedBtn) updateSortButtonUI(btn, "none", "fa-up-down");
  });

  updateSortButtonUI(clickedBtn, nextOrder, nextIcon);

  activeSortKey = nextOrder === "none" ? null : key;
  activeSortOrder = nextOrder;

  const sortedItems = getSortedItems(items, key, nextOrder);
  renderTable(sortedItems);
  updateStatusLine(nextOrder, key);
}

function updateSortButtonUI(btn, order, iconClass) {
  btn.dataset.order = order;

  const svg = btn.querySelector("svg");
  svg.classList.remove("fa-up-down", "fa-arrow-down-1-9", "fa-arrow-up-9-1");
  svg.classList.add(iconClass);
}

function getSortedItems(list, key, order) {
  if (order === "none") return [...list];

  return [...list].sort((a, b) => {
    if (a[key] == null) return 1;
    if (b[key] == null) return -1;

    return order === "asc" ? a[key] - b[key] : b[key] - a[key];
  });
}

function renderTable(list) {
  const rows = list.map(createRow);
  tableBody.replaceChildren(...rows);
}

function createRow(item) {
  const tr = rowTemplate.content.firstElementChild.cloneNode(true);

  tr.querySelector(".type").textContent = item.type ?? "-";
  tr.querySelector(".name").textContent = item.name ?? "-";
  tr.querySelector(".weight_kg").textContent =
    item.weight_kg != null ? `${item.weight_kg} kg` : "-";
  tr.querySelector(".price_day").textContent = formatPrice(item.price_day);
  tr.querySelector(".available_from").textContent = formatDate(
    item.available_from,
  );
  tr.querySelector(".accessories").textContent = formatList(item.accessories);

  return tr;
}

function updateStatusLine(order = "none", sortKey = null) {
  const countText = `Näytetään ${items.length}/${itemsTotal} tuotetta`;

  if (order === "none" || !sortKey) {
    statusLine.textContent = `${countText} (ei lajiteltu)`;
    return;
  }

  const column = LABELS.columns[sortKey];
  const direction = LABELS.orders[order];
  statusLine.textContent = `${countText} — lajiteltu ${column} mukaan (${direction})`;
}

function formatPrice(price) {
  if (price == null) return "Kysy hintaa";

  return price.toLocaleString("fi-FI", { style: "currency", currency: "EUR" });
}

function formatDate(dateStr) {
  if (!dateStr) return "Ei tiedossa";

  return new Date(`${dateStr}T12:00`).toLocaleDateString("fi-FI", {
    day: "numeric",
    month: "numeric",
    year: "2-digit",
  });
}

function formatList(arr) {
  return Array.isArray(arr) && arr.length > 0 ? arr.join(", ") : "-";
}
