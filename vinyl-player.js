document.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-return-to-portfolio]");
  if (!link) return;

  const portfolioWindow = window.opener;
  if (!portfolioWindow || portfolioWindow.closed) return;

  try {
    if (portfolioWindow.location.origin !== window.location.origin) return;
  } catch {
    return;
  }

  event.preventDefault();
  portfolioWindow.focus();
  window.close();
});
