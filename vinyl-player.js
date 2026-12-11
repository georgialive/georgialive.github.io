document.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-return-to-portfolio]");
  if (!link) return;

  const portfolioWindow = window.opener;
  if (portfolioWindow && !portfolioWindow.closed) {
    try {
      if (portfolioWindow.location.origin !== window.location.origin) return;
      event.preventDefault();
      portfolioWindow.focus();
      window.close();
      return;
    } catch {
      // Fall through to the script-opened tab check.
    }
  }

  if (window.name === "vinyl-player-project-tab") {
    event.preventDefault();
    window.close();
  }
});


function initCoffeeDialog() {
  const dialog = document.querySelector("#coffee-dialog");
  const trigger = document.querySelector("#open-coffee");
  if (!dialog || !trigger) return;
  const open = () => {
    if (dialog.showModal) dialog.showModal();
    else { dialog.setAttribute("open", ""); document.body.classList.add("coffee-open"); }
    document.querySelector("#close-coffee")?.focus();
  };
  const close = () => {
    if (dialog.close) dialog.close();
    else { dialog.removeAttribute("open"); document.body.classList.remove("coffee-open"); trigger.focus(); }
  };
  trigger.addEventListener("click", open);
  document.querySelector("#close-coffee")?.addEventListener("click", close);
  dialog.addEventListener("keydown", (event) => { if (event.key === "Escape") close(); });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close();
    }
  });
  dialog.addEventListener("close", () => trigger.focus());
}

initCoffeeDialog();
