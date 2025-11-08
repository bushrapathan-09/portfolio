/* ===== bubbles (light) ===== */
document.addEventListener("DOMContentLoaded", () => {
  // we used static <span> in HTML for bubbles; give them animation durations randomly
  const spans = document.querySelectorAll(".bubbles span");
  spans.forEach((s) => {
    s.style.animationDuration = `${Math.random() * 6 + 6}s`;
    s.style.opacity = `${0.6 + Math.random() * 0.4}`;
  });
});

/* ===== center popup (welcome / thanks) ===== */
function showCenter(msg, ms = 3000) {
  const el = document.getElementById("center-popup");
  if (!el) return;
  el.innerHTML = msg;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), ms);
}
window.addEventListener("load", () => {
  setTimeout(() => showCenter("👋 Welcome to my portfolio — I'm Bushra!"), 700);
  setTimeout(() => showCenter("💖 Thanks for visiting!"), 4200);
});

/* ===== skill click tooltip (also works with hover CSS) ===== */
(function(){
  const tip = document.createElement("div");
  tip.id = "click-tooltip";
  tip.style.position = "fixed";
  tip.style.padding = "8px 12px";
  tip.style.background = "#0b63a6";
  tip.style.color = "#fff";
  tip.style.borderRadius = "8px";
  tip.style.fontWeight = "600";
  tip.style.opacity = "0";
  tip.style.pointerEvents = "none";
  tip.style.transition = "all .18s";
  tip.style.zIndex = 9999;
  document.body.appendChild(tip);

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".skill");
    if (!btn) return;
    const text = btn.dataset.info || btn.textContent.trim();
    tip.textContent = text;
    const r = btn.getBoundingClientRect();
    let left = r.left + r.width / 2;
    let top = r.top - 44;
    if (top < 8) top = r.bottom + 12;
    tip.style.left = `${left}px`;
    tip.style.top = `${top}px`;
    tip.style.transform = "translate(-50%, 6px) scale(.96)";
    requestAnimationFrame(()=> {
      tip.style.opacity = "1";
      tip.style.transform = "translate(-50%, 0) scale(1)";
    });
    clearTimeout(tip._hide);
    tip._hide = setTimeout(()=> {
      tip.style.opacity = "0";
      tip.style.transform = "translate(-50%, 6px) scale(.96)";
    }, 2500);
  });

  window.addEventListener("resize", ()=> { tip.style.opacity = "0"; });
  window.addEventListener("scroll", ()=> { tip.style.opacity = "0"; });
})();
