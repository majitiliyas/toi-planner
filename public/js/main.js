// "Copy link" buttons: copy the full link, ready to send in WhatsApp.
const copyButtons = document.querySelectorAll(".copy-link");
if (copyButtons.length > 0) {
  // The empty message box is on the page from the start, so screen readers notice the new text.
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  document.body.appendChild(toast);
  let timer;

  copyButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      const link = window.location.origin + button.dataset.link;
      try {
        await navigator.clipboard.writeText(link);
        toast.textContent = "Link copied";
        clearTimeout(timer);
        timer = setTimeout(() => {
          toast.textContent = "";
        }, 2000);
      } catch (error) {
        // The browser can forbid access to the clipboard, then we show the link to copy by hand.
        window.prompt("Copy this link:", link);
      }
    });
  });
}

// "-" and "+" buttons next to the number fields on the RSVP page.
document.querySelectorAll(".step").forEach((button) => {
  button.addEventListener("click", () => {
    const input = button.parentElement.querySelector("input");
    const value = Number(input.value) + Number(button.dataset.step);
    if (value >= Number(input.min) && value <= Number(input.max)) {
      input.value = value;
    }
  });
});

// The number fields are hidden when the guest chooses "I can't come".
const comingFields = document.querySelector(".coming-only");
if (comingFields) {
  const declined = document.querySelector('input[value="declined"]');
  const updateFields = () => {
    comingFields.hidden = declined.checked;
  };
  document.querySelectorAll('input[name="status"]').forEach((radio) => {
    radio.addEventListener("change", updateFields);
  });
  updateFields();
}

// Screen readers should know which fields have an error.
document.querySelectorAll(".bad").forEach((field) => {
  field.setAttribute("aria-invalid", "true");
});
