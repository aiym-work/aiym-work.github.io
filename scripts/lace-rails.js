(() => {
  const frame = document.querySelector(".lace-frame");
  if (!frame) return;

  const updateRunLength = () => {
    frame.style.setProperty("--lace-run-length", `${Math.ceil(frame.getBoundingClientRect().height)}px`);
  };

  updateRunLength();
  if ("ResizeObserver" in window) new ResizeObserver(updateRunLength).observe(frame);
  window.addEventListener("resize", updateRunLength, { passive: true });
  if (document.fonts?.ready) document.fonts.ready.then(updateRunLength);
})();
