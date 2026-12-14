// "Copy link" buttons: copy the full link, ready to send in WhatsApp.
// The empty box is on the page from the start, so screen readers notice the new text.
const toastBox = document.createElement("div");
toastBox.setAttribute("role", "status");
document.body.appendChild(toastBox);
let timer;

document.querySelectorAll(".copy-link").forEach((button) => {
  button.addEventListener("click", async () => {
    const link = window.location.origin + button.dataset.link;
    try {
      await navigator.clipboard.writeText(link);
      toastBox.innerHTML = '<div class="toast"><svg class="ic"><use href="#i-check"/></svg>Link copied</div>';
      clearTimeout(timer);
      timer = setTimeout(() => {
        toastBox.innerHTML = "";
      }, 2000);
    } catch (error) {
      // The browser can forbid access to the clipboard, then we show the link to copy by hand.
      window.prompt("Copy this link:", link);
    }
  });
});

// "-" and "+" buttons next to the number fields.
document.querySelectorAll("[data-step]").forEach((button) => {
  button.addEventListener("click", () => {
    const input = button.parentElement.querySelector("input");
    const value = Number(input.value) + Number(button.dataset.step);
    // A wrong number (for example 12) goes back inside the limits.
    input.value = Math.min(Math.max(value, Number(input.min)), Number(input.max));
    // Removing and adding the class again restarts the small "bump" animation.
    input.classList.remove("bump");
    void input.offsetWidth;
    input.classList.add("bump");
  });
});

// On the invitation the guest must choose "I will come" or "I can't come".
const rsvpForm = document.querySelector(".rform");
if (rsvpForm) {
  rsvpForm.addEventListener("submit", (event) => {
    if (!rsvpForm.querySelector('input[name="status"]:checked')) {
      event.preventDefault();
      rsvpForm.classList.add("need");
    }
  });
  rsvpForm.addEventListener("change", () => {
    rsvpForm.classList.remove("need");
  });
}

// Delete buttons ask first.
const dialog = document.querySelector("#confirm");
let formToSend;

document.querySelectorAll("form[data-confirm-title]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    formToSend = form;
    document.querySelector("#confirm-title").textContent = form.dataset.confirmTitle;
    document.querySelector("#confirm-text").textContent = form.dataset.confirmText;
    document.querySelector("#confirm-yes").textContent = form.dataset.confirmButton;
    dialog.showModal();
  });
});

document.querySelector("#confirm-no").addEventListener("click", () => dialog.close());
// form.submit() sends the form without asking again.
document.querySelector("#confirm-yes").addEventListener("click", () => formToSend.submit());

// Screen readers should know which fields have an error.
document.querySelectorAll(".err .inp").forEach((field) => {
  field.setAttribute("aria-invalid", "true");
});
