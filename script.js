(function () {
  var NS = "http://www.w3.org/2000/svg";
  var stack = document.getElementById("stack");
  for (var i = 0; i < 12; i++) {
    var t = i / 11, w = 150 + 60 * Math.cos(i * 0.55);
    var r = document.createElementNS(NS, "rect");
    r.setAttribute("x", (110 - w / 2).toFixed(1));
    r.setAttribute("y", 128 - i * 11);
    r.setAttribute("width", w.toFixed(1));
    r.setAttribute("height", 9);
    r.setAttribute("rx", 3);
    r.setAttribute("fill", "hsl(" + (345 - 10 * t) + "," + (83 + 17 * t) + "%," + (28 + 40 * t) + "%)");
    r.style.animationDelay = (i * 0.1).toFixed(1) + "s";
    stack.appendChild(r);
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  document.querySelectorAll(".rv, .stack").forEach(function (el) { io.observe(el); });

  var bar = document.getElementById("bar"), tl = document.getElementById("tl");
  function onScroll() {
    var max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
    var b = tl.getBoundingClientRect();
    var p = Math.min(1, Math.max(0, (innerHeight * 0.65 - b.top) / b.height));
    tl.style.setProperty("--p", p);
  }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();
})();
