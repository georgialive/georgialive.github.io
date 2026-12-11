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
