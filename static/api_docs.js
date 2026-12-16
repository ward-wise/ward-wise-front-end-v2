// The "Get a key" form on /api-docs. The API emails a link; the key itself never passes through here.
(function () {
  "use strict";

  const form = document.getElementById("api-key-request-form");
  const status = document.getElementById("api-key-request-status");
  if (!form || !status) return;
  const button = form.querySelector("button[type=submit]");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    button.disabled = true;
    status.hidden = false;
    status.textContent = "Sending…";
    try {
      const response = await fetch("/api/keys/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        const fields = Object.values(payload.fields || {}).join(" ");
        throw new Error(fields || payload.error || "Something went wrong. Try again in a few minutes.");
      }
      form.reset();
      status.textContent = "Check your email for a link to your key. We send one a day to each address, "
        + "so if you asked earlier today, use the email you already have.";
    } catch (error) {
      status.textContent = error instanceof TypeError
        ? "We couldn't reach the server. Check your connection and try again." : error.message;
    } finally {
      button.disabled = false;
    }
  });
})();
