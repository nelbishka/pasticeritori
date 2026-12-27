// Height of 100svh in px. Unlike window.innerHeight it stays the same while the
// mobile address bar hides and shows, so scroll lengths based on it never shift.
export function stableViewportHeight() {
  const probe = document.createElement("div");
  probe.style.cssText = "position:fixed;top:0;height:100svh;width:0;visibility:hidden;pointer-events:none";
  document.body.appendChild(probe);
  const height = probe.offsetHeight;
  probe.remove();
  return height || window.innerHeight;
}
