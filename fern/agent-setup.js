// The delegated listener also handles panels mounted by client navigation.
(() => {
  const timers = new WeakMap();
  const reveal = () => document.querySelectorAll('.agent-setup-copy[hidden]').forEach((button) => {
    button.hidden = false;
  });
  new MutationObserver(reveal).observe(document.documentElement, { childList: true, subtree: true });
  reveal();
  document.addEventListener("click", async (event) => {
    const button = event.target.closest?.("button.agent-setup-copy");
    if (!button) return;
    const panel = button.closest(".agent-setup");
    const prompt = panel.querySelector(".agent-setup-source pre").textContent.trimEnd();
    const label = button.querySelector("span");
    const manual = panel.querySelector(".agent-setup-manual");
    const status = panel.querySelector(".agent-setup-status");
    clearTimeout(timers.get(button));
    try {
      await navigator.clipboard.writeText(prompt);
      button.setAttribute("data-copied", "");
      label.textContent = "Copied";
      manual.removeAttribute("data-shown");
      status.textContent = "Prompt copied to clipboard";
    } catch {
      button.removeAttribute("data-copied");
      label.textContent = "Copy prompt";
      manual.querySelector("code").textContent = prompt;
      manual.setAttribute("data-shown", "");
      status.textContent = "Copy failed. Select the prompt and copy it manually.";
    }
    timers.set(button, setTimeout(() => {
      button.removeAttribute("data-copied");
      label.textContent = "Copy prompt";
      status.textContent = "";
    }, 2000));
  });
})();
