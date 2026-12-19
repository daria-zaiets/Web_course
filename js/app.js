import { fetchCustomer } from "./api.js";

renderFooterCustomerInfo();

const pageId = document.querySelector("main")?.getAttribute("id");

switch (pageId) {
  case "contact-page":
    import("./contact.js");
    break;

  case "listing-page":
    import("./listing.js");
    break;

  default:
    break;
}

async function renderFooterCustomerInfo() {
  const statusEl = document.querySelector("#customer-status");

  if (!statusEl) return;

  const addressEl = document.querySelector("#footer-address");
  const hoursList = document.querySelector("#footer-hours");
  const copyrightEl = document.querySelector(".copyright");

  try {
    const customer = await fetchCustomer(statusEl);

    statusEl.textContent = "";

    if (addressEl) {
      addressEl.textContent = customer.address ?? "";
    }

    if (hoursList) {
      renderOpeningHours(hoursList, customer.hours);
    }

    if (copyrightEl && customer.company) {
      copyrightEl.textContent = `\u00A9 2026 ${customer.company}`;
    }
  } catch (error) {
    console.error("Failed to load customer info:", error);
    statusEl.textContent = "Aukioloaikojen lataus epäonnistui";
  }
}

function renderOpeningHours(listEl, hours) {
  if (!Array.isArray(hours) || hours.length === 0) return;

  const items = hours.map(({ days, open, close }) => {
    const li = document.createElement("li");
    const time = open && close ? `${open}\u2013${close}` : "";
    li.textContent = `${days ?? ""} ${time}`;
    return li;
  });

  listEl.replaceChildren(...items);
}
