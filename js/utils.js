export function renderOpeningHours(listEl, hours) {
  if (!listEl) return;

  if (!Array.isArray(hours) || hours.length === 0) {
    listEl.replaceChildren();
    return;
  }

  const items = hours.map(({ days, open, close }) => {
    const li = document.createElement("li");
    const time = open && close ? `${open}\u2013${close}` : "Suljettu";
    li.textContent = `${days ?? ""}: ${time}`;
    return li;
  });

  listEl.replaceChildren(...items);
}
