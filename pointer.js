const ring = document.querySelector("#pointer");
const enabled = matchMedia(
  "(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
);
// A short, recycled trail leaves the native cursor unobstructed.
const trail = Array.from({ length: 12 }, (_, i) => {
  const star = document.createElement("i");
  star.style.background = ["var(--purple)", "#f45990", "#48b59f"][i % 3];
  ring.append(star);
  return star;
});
let x = 0,
  y = 0,
  index = 0;
function hide() {
  ring.getAnimations({ subtree: true }).forEach((a) => a.cancel());
}
window.addEventListener("blur", hide);
document.documentElement.addEventListener("pointerleave", hide);
enabled.addEventListener("change", hide);
window.addEventListener("pointermove", (e) => {
  if (!enabled.matches || e.pointerType !== "mouse") return;
  if (Math.hypot(e.clientX - x, e.clientY - y) < 13) return;
  x = e.clientX;
  y = e.clientY;
  const star = trail[index++ % trail.length];
  star.getAnimations().forEach((a) => a.cancel());
  star.style.left = x + "px";
  star.style.top = y + "px";
  const size = e.target.closest("a,button") ? 1.25 : 0.83;
  star.animate(
    [
      { opacity: 0.95, transform: `scale(${size})` },
      {
        opacity: 0,
        transform: `translate(${index % 2 ? 6 : -6}px,13px) rotate(100deg) scale(0)`,
      },
    ],
    { duration: 360, easing: "ease-out" },
  );
});
window.addEventListener("pointerdown", (e) => {
  if (!enabled.matches || e.button !== 0 || e.pointerType !== "mouse") return;
  for (let i = 0; i < 7; i++) {
    const chip = document.createElement("i");
    chip.className = "chip";
    const a = (i * 2 * Math.PI) / 7,
      r = 28 + Math.random() * 20;
    chip.style.left = e.clientX + "px";
    chip.style.top = e.clientY + "px";
    chip.style.background = ["#8953ff", "#b6de36", "#ff6187"][i % 3];
    document.body.append(chip);
    chip.animate(
      [
        { transform: "scale(1)" },
        {
          transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) rotate(150deg) scale(0)`,
          opacity: 0,
        },
      ],
      { duration: 440, easing: "ease-out" },
    ).onfinish = () => chip.remove();
  }
});
