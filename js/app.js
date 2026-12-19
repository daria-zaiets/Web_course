const pageId = document.querySelector("main")?.getAttribute("id");

switch (pageId) {
  case "contact-page":
    import("./contact.js"); // Завантажиться і виконається ТІЛЬКИ на сторінці контактів
    break;

  case "listing-page":
    import("./listing.js"); // Завантажиться і виконається ТІЛЬКИ на сторінці каталогу
    break;

  default:
    break;
}
