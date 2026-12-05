for (const event of ["gesturestart", "gesturechange"]) {
  document.addEventListener(event, (e) => e.preventDefault(), { passive: false });
}
document.addEventListener("touchstart", (event) => {
  if (event.touches.length > 1) event.preventDefault();
}, { passive: false });
for (const event of ["contextmenu", "selectstart", "dragstart"]) {
  document.addEventListener(event, (e) => {
    const target = e.target;
    if (!(target instanceof Element && target.closest("input, textarea, [contenteditable=true]"))) {
      e.preventDefault();
    }
  });
}
