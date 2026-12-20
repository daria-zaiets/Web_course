import { fetchCustomer } from "./api.js";
import { renderOpeningHours } from "./utils.js";

const pageId = document.querySelector("main")?.getAttribute("id");

const contactStatusEl = document.querySelector("#contact-status");
const footerStatusEl = document.querySelector("#customer-status");
footerStatusEl.closest(".footer-customer").hidden = false;

if (footerStatusEl) {
  footerStatusEl.textContent = "Ladataan...";
}

if (contactStatusEl) {
  contactStatusEl.textContent = "Ladataan yhteystietoja...";
}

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

  case "index-page":
    import("./home.js");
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
  if (!customer) {
    footerStatusEl.textContent = "Aukioloaikojen lataus epäonnistui.";
    return;
  }

  footerStatusEl.textContent = "";

  const addressEl = document.querySelector("#footer-address");
  const hoursList = document.querySelector("#footer-hours");

  if (addressEl) {
    addressEl.textContent = customer.address ?? "";
  }

  if (hoursList) {
    renderOpeningHours(hoursList, customer.hours);
  }
}
