const animations = {
  up: ["motion-safe:animate-fade-in"],
  left: ["motion-safe:animate-fade-in-left"],
  right: ["motion-safe:animate-fade-in-right"],
  "left.md": [
    "motion-safe:max-md:animate-fade-in",
    "motion-safe:md:animate-fade-in-left",
  ],
  "right.md": [
    "motion-safe:max-md:animate-fade-in",
    "motion-safe:md:animate-fade-in-right",
  ],
};

const elementAnimations = new WeakMap();

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.remove("opacity-0");
      target.classList.add(...elementAnimations.get(target));
      observer.unobserve(target);
    });
  },
  { threshold: 0.2 },
);

export default {
  mounted(el, { arg = "up", modifiers }) {
    const name = modifiers.md ? `${arg}.md` : arg;
    elementAnimations.set(el, animations[name] ?? animations.up);
    el.classList.add("opacity-0");
    observer.observe(el);
  },
  unmounted(el) {
    observer.unobserve(el);
  },
};