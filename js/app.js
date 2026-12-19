import { fetchCustomer } from "./api.js";
import { renderOpeningHours } from "./utils.js";

const pageId = document.querySelector("main")?.getAttribute("id");

const customer = await loadCustomerInfo();
renderFooter(customer);

switch (pageId) {
  case "contact-page":
    const { renderContactInfo } = await import("./contact.js");
    renderContactInfo(customer);
    break;

  case "listing-page":
    import("./listing.js");
    break;

  default:
    break;
}

async function loadCustomerInfo() {
  try {
    return await fetchCustomer();
  } catch (error) {
    console.error("Failed to load customer info:", error);
    return null;
  }
}

function renderFooter(customer) {
  const statusEl = document.querySelector("#customer-status");
  if (!statusEl) return;

  if (!customer) {
    statusEl.textContent = "Aukioloaikojen lataus epäonnistui.";
    return;
  }

  statusEl.textContent = "";

  const addressEl = document.querySelector("#footer-address");
  const hoursList = document.querySelector("#footer-hours");
  const copyrightEl = document.querySelector(".copyright");

  if (addressEl) {
    addressEl.textContent = customer.address ?? "";
  }

  if (hoursList) {
    renderOpeningHours(hoursList, customer.hours);
  }

  if (copyrightEl && customer.company) {
    copyrightEl.textContent = `\u00A9 2026 ${customer.company}`;
  }
}
