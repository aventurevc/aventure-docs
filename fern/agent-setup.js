// Delegated on document: the docs site is a client-navigated React app, so the
// panel's button is mounted and unmounted without a page load.
(() => {
  const timers = new WeakMap();
  document.addEventListener("click", async (event) => {
    const button = event.target.closest?.("button[data-agent-setup-prompt]");
    if (!button) return;
    const prompt = button.getAttribute("data-agent-setup-prompt");
    const label = button.querySelector("span");
    const manual = button.parentElement.querySelector(".agent-setup-manual");
    try {
      await navigator.clipboard.writeText(prompt);
      button.setAttribute("data-copied", "");
      label.textContent = "Copied";
      manual?.removeAttribute("data-shown");
      clearTimeout(timers.get(button));
      timers.set(button, setTimeout(() => {
        button.removeAttribute("data-copied");
        label.textContent = "Copy prompt";
      }, 2000));
    } catch {
      if (!manual) return;
      manual.querySelector("code").textContent = prompt;
      manual.setAttribute("data-shown", "");
    }
  });
})();
