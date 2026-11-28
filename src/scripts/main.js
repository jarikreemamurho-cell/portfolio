// Matrix rain background
const canvas = document.getElementById("matrix");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canvas && !reduce) {
  const ctx = canvas.getContext("2d");
  const chars = "01アイウエオカキクケコサシスセソ<>/{}$#";
  const size = 16;
  let cols, drops;

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    cols = Math.floor(canvas.width / size);
    drops = Array.from({ length: cols }, () => Math.random() * -50);
  };
  resize();
  window.addEventListener("resize", resize);

  const draw = () => {
    ctx.fillStyle = "rgba(4, 6, 5, 0.09)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#00ff6a";
    ctx.font = size + "px monospace";
    for (let i = 0; i < cols; i++) {
      const ch = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(ch, i * size, drops[i] * size);
      if (drops[i] * size > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i] += 0.6;
    }
  };
  setInterval(draw, 50);
}

// Typing effect for roles
const typed = document.getElementById("typed");
if (typed) {
  const roles = JSON.parse(typed.dataset.roles || "[]");
  if (reduce || roles.length === 0) {
    typed.textContent = roles[0] || "";
  } else {
    let r = 0, c = 0, del = false;
    const tick = () => {
      const word = roles[r];
      typed.textContent = word.slice(0, c);
      if (!del && c === word.length) { del = true; return setTimeout(tick, 1400); }
      if (del && c === 0) { del = false; r = (r + 1) % roles.length; return setTimeout(tick, 350); }
      c += del ? -1 : 1;
      setTimeout(tick, del ? 35 : 75);
    };
    tick();
  }
}

// Reveal on scroll
const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  items.forEach((el) => io.observe(el));
} else {
  items.forEach((el) => el.classList.add("in"));
}
