const form = document.querySelector("#request-form");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.querySelector(":invalid").focus();
    return;
  }

  const data = Object.fromEntries(new FormData(form));

  console.log(data);
});
