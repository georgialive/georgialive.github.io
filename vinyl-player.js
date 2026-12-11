document.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-return-to-portfolio]");
  if (!link) return;

  event.preventDefault();
  const destination = link.href;
  window.close();

  window.setTimeout(() => {
    if (!window.closed) window.location.assign(destination);
  }, 120);
});
