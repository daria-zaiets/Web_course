const BASE_URL = "https://vectorsigma.org/briefer/api/v1";
const CUSTOMER_ID = 8;

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchWithRetry(url, statusElement = null, maxTries = 3) {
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

export async function fetchItems(cursor = null, statusElement = null) {
  const url = new URL(`${BASE_URL}/items`);
  url.searchParams.set("customer", CUSTOMER_ID);
  url.searchParams.set("lang", "fi");

  if (cursor) {
    url.searchParams.set("cursor", cursor);
  }

  return await fetchWithRetry(url, statusElement);
}

export async function fetchAllItems(statusElement = null) {
  let allItems = [];
  let cursor = null;

  do {
    const data = await fetchItems(cursor, statusElement);

    allItems = [...allItems, ...(data.items ?? [])];
    cursor = data.next;
  } while (cursor);

  return allItems;
}

export async function fetchCustomer(statusElement = null) {
  const url = new URL(`${BASE_URL}/customer`);
  url.searchParams.set("customer", CUSTOMER_ID);
  url.searchParams.set("lang", "fi");

  return await fetchWithRetry(url, statusElement);
}

export async function fetchReviews(statusElement = null) {
  const url = new URL(`${BASE_URL}/reviews`);

  url.searchParams.set("customer", CUSTOMER_ID);
  url.searchParams.set("lang", "fi");

  return await fetchWithRetry(url, statusElement);
}
