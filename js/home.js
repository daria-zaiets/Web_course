import { fetchReviews } from "./api.js";

const STORAGE_KEY = "filterTopReviewsOnly";

const reviewsSection = document.querySelector("#reviews");

const templateEl = reviewsSection.querySelector("#review-card-template");
const listEl = reviewsSection.querySelector("#reviews-list");
const statusEl = reviewsSection.querySelector("#reviews-status");
const checkboxEl = reviewsSection.querySelector("#filter-top-reviews");

const isFilterSaved = localStorage.getItem(STORAGE_KEY) === "true";

if (checkboxEl) {
  checkboxEl.checked = isFilterSaved;

  checkboxEl.addEventListener("change", () => {
    localStorage.setItem(STORAGE_KEY, checkboxEl.checked);
    renderReviews();
  });
}

let allReviews = [];

loadReviews();

async function loadReviews() {
  try {
    statusEl.textContent = "Ladataan arvosteluja...";

    const response = await fetchReviews(statusEl);
    allReviews = response.items;

    checkboxEl.disabled = false;
    statusEl.textContent = "";

    renderReviews();
  } catch (error) {
    console.error("Failed to load reviews:", error);
    statusEl.textContent = "Arvosteluja ei voitu ladata juuri nyt";
  }
}

function renderReviews() {
  listEl.replaceChildren();

  const onlyTop = checkboxEl ? checkboxEl.checked : false;

  const filteredReviews = onlyTop
    ? allReviews.filter((item) => Number(item.rating) >= 4)
    : allReviews;

  filteredReviews.forEach((review) => {
    const card = templateEl.content.firstElementChild.cloneNode(true);

    card.dataset.id = review.id;
    card.dataset.rating = review.rating;

    const nameEl = card.querySelector(".client-name");
    nameEl.textContent =
      review.name && review.name.trim() !== "" ? review.name : "Anonyymi";

    const textEl = card.querySelector(".review-text");
    textEl.textContent = review.text ?? "";

    const starsEl = card.querySelector(".stars");
    starsEl.replaceChildren();

    const rating = Math.max(0, Math.min(5, Number(review.rating) || 0));

    for (let i = 1; i <= 5; i++) {
      const icon = document.createElement("i");
      icon.className = i <= rating ? "fa-solid fa-star" : "fa-regular fa-star";
      starsEl.appendChild(icon);
    }

    listEl.appendChild(card);
  });
}
