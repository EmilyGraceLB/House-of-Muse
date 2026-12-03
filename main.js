const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

gsap.registerPlugin(ScrollTrigger);

const tl = gsap.timeline({
  scrollTrigger: {
    trigger: "#stageWrapper",
    start: "top top",
    end: "bottom bottom",
    scrub: 0.9
  }
});

tl.to("#beat1", { opacity: 0, y: -28, duration: 1 })
  .to("#beat2", { opacity: 1, y: 0, duration: 1.1 })
  .to("#beat2", { opacity: 0, y: -24, duration: 1 }, "+=0.45")
  .to("#beat3", { opacity: 1, scale: 1, pointerEvents: "auto", duration: 1.1 });
