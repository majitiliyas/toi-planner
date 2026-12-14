// "Copy link" button on the guest page: copies the full link, ready to send in WhatsApp.
const copyButton = document.querySelector(".copy-link");
if (copyButton) {
  copyButton.addEventListener("click", async () => {
    const link = window.location.origin + copyButton.dataset.link;
    try {
      await navigator.clipboard.writeText(link);
      copyButton.textContent = "Copied!";
    } catch (error) {
      // The browser can forbid access to the clipboard, then we show the link to copy by hand.
      window.prompt("Copy this link:", link);
    }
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
