document.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-return-to-portfolio]");
  if (!link) return;

  let portfolioWindow = null;
  try {
    if (
      window.opener &&
      !window.opener.closed &&
      window.opener.location.origin === window.location.origin
    ) {
      portfolioWindow = window.opener;
    }
  } catch {
    // A cross-origin opener cannot be used; the normal link remains the fallback.
  }

  if (portfolioWindow) {
    event.preventDefault();
    portfolioWindow.focus();
    window.close();
    return;
  }

  event.preventDefault();
  window.location.assign(link.href);
});
