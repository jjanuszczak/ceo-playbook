(() => {
  const visitKey = "signals:prompt-handled";
  const dismissedKey = "signals:dismissed-until";
  const subscribedKey = "signals:signup-accepted";
  const dismissalDuration = 30 * 24 * 60 * 60 * 1000;

  function getPreference(storage, key) {
    try {
      return window[storage].getItem(key);
    } catch {
      return null;
    }
  }

  function setPreference(storage, key, value) {
    try {
      window[storage].setItem(key, value);
    } catch {
      // The form and dialog still work when the browser blocks storage.
    }
  }

  let handledThisVisit = getPreference("sessionStorage", visitKey) === "1";
  function markVisitHandled() {
    handledThisVisit = true;
    setPreference("sessionStorage", visitKey, "1");
  }

  for (const form of document.querySelectorAll("[data-kit-subscribe]")) {
    const submitButton = form.querySelector('button[type="submit"]');
    const success = form.parentElement.querySelector("[data-kit-success]");
    const error = form.querySelector("[data-kit-error]");
    const dialog = form.closest(".subscribe-dialog");

    if (!dialog) {
      form.addEventListener("focusin", markVisitHandled, { once: true });
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (submitButton.disabled) return;

      markVisitHandled();
      const formData = new FormData(form);
      submitButton.disabled = true;
      error.textContent = "";

      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        });
        if (!response.ok) throw new Error("Kit did not accept the signup");
        const result = await response.json();
        if (result.status !== "success") throw new Error("Kit did not accept the signup");

        const focusWasInForm = form.contains(document.activeElement);
        setPreference("localStorage", subscribedKey, "1");
        success.textContent = "Check your email to confirm your Signals subscription.";
        form.hidden = true;
        if (focusWasInForm || dialog?.open) success.focus({ preventScroll: true });
      } catch {
        error.textContent = "We couldn’t submit your email. Please try again.";
      } finally {
        submitButton.disabled = false;
      }
    });
  }

  const dialog = document.querySelector(".subscribe-dialog");
  const article = document.querySelector(".article-content");
  if (!dialog?.showModal || !article) return;

  for (const button of dialog.querySelectorAll("[data-subscribe-close]")) {
    button.addEventListener("click", () => dialog.close());
  }

  dialog.addEventListener("close", () => {
    setPreference("localStorage", dismissedKey, String(Date.now() + dismissalDuration));
  });

  function showAtMidpoint() {
    if (
      handledThisVisit ||
      getPreference("localStorage", subscribedKey) === "1" ||
      Number(getPreference("localStorage", dismissedKey)) > Date.now()
    ) {
      window.removeEventListener("scroll", showAtMidpoint);
      return;
    }

    const bounds = article.getBoundingClientRect();
    const midpoint = (bounds.top + bounds.bottom) / 2;
    if (midpoint > window.innerHeight / 2 || bounds.bottom <= 0) return;

    dialog.showModal();
    markVisitHandled();
    window.removeEventListener("scroll", showAtMidpoint);
  }

  window.addEventListener("scroll", showAtMidpoint, { passive: true });
})();
