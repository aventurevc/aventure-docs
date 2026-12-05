// The delegated listener also handles panels mounted by client navigation.
(() => {
  const COPIED = "Prompt copied to clipboard";
  const timers = new WeakMap();
  const selector = '.agent-setup-copy[hidden]';
  const reveal = (button) => { button.hidden = false; };
  new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node.matches?.(selector)) reveal(node);
        node.querySelectorAll?.(selector).forEach(reveal);
      }
    }
  }).observe(document.documentElement, { childList: true, subtree: true });
  document.querySelectorAll(selector).forEach(reveal);
  document.addEventListener("click", async (event) => {
    const button = event.target.closest?.("button.agent-setup-copy");
    if (!button) return;
    const panel = button.closest(".agent-setup");
    const prompt = panel.querySelector(".agent-setup-source pre").textContent.trimEnd();
    const label = button.querySelector("span");
    const manual = panel.querySelector(".agent-setup-manual");
    const status = panel.querySelector(".agent-setup-status");
    try {
      await navigator.clipboard.writeText(prompt);
      clearTimeout(timers.get(button));
      button.setAttribute("data-copied", "");
      label.textContent = "Copied";
      manual.removeAttribute("data-shown");
      // A repeat copy alternates a zero-width space so screen readers announce it again.
      status.textContent = status.textContent === COPIED ? `${COPIED}\u200B` : COPIED;
      timers.set(button, setTimeout(() => {
        button.removeAttribute("data-copied");
        label.textContent = "Copy prompt";
        status.textContent = "";
      }, 2000));
    } catch {
      clearTimeout(timers.get(button));
      button.removeAttribute("data-copied");
      label.textContent = "Copy prompt";
      status.textContent = "Copy failed. Select the prompt and copy it manually.";
      const code = manual.querySelector("code");
      code.textContent = prompt;
      manual.replaceChildren(document.createTextNode(status.textContent), code);
      manual.setAttribute("data-shown", "");
    }
  });
})();
