/* ════════════════════════════════════════════════════════════
   JOHN TAMO — cinematic engine
   Three.js gold scissors · GSAP scroll choreography
   ════════════════════════════════════════════════════════════ */

import * as THREE from "three";
import { RoomEnvironment } from "../vendor/RoomEnvironment.js";

window.__appBooted = true;               // tells the inline fallback the module runs
document.documentElement.classList.remove("no-app");

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

/* ────────────────────────────────────────────────────────────
   1 · THREE.JS — the golden scissors
   ──────────────────────────────────────────────────────────── */
const canvas = $("#scene");
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 60);
camera.position.set(0, 0, 8);

/* environment reflections — machined metal needs a room to mirror */
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.05).texture;

/* cinematic three-point light rig, warm key */
const keyLight = new THREE.DirectionalLight(0xfff0d2, 2.4);
keyLight.position.set(4, 5, 6);
scene.add(keyLight);
const rimLight = new THREE.DirectionalLight(0xffd27a, 1.7);
rimLight.position.set(-5, 2, -4);
scene.add(rimLight);
const fillLight = new THREE.DirectionalLight(0xc9d2ff, 0.35);
fillLight.position.set(-3, -4, 5);
scene.add(fillLight);
scene.add(new THREE.AmbientLight(0x22190a, 0.7));

/* materials — two golds, blade brighter than handle */
const bladeMat = new THREE.MeshPhysicalMaterial({
  color: 0xd9bb62, metalness: 1, roughness: 0.13,
  clearcoat: 0.5, clearcoatRoughness: 0.22,
  envMapIntensity: 1.25, side: THREE.DoubleSide,
});
const handleMat = new THREE.MeshPhysicalMaterial({
  color: 0xa8842a, metalness: 1, roughness: 0.24,
  clearcoat: 0.35, clearcoatRoughness: 0.3,
  envMapIntensity: 1.05, side: THREE.DoubleSide,
});

/* one half of the scissors: blade up, shaft + finger ring down */
function buildHalf() {
  const half = new THREE.Group();

  const s = new THREE.Shape();
  s.moveTo(-0.16, 0);
  s.quadraticCurveTo(-0.3, 1.15, -0.06, 2.95);
  s.lineTo(0.0, 3.12);
  s.quadraticCurveTo(0.13, 1.62, 0.16, 0.28);
  s.quadraticCurveTo(0.17, 0.05, 0, 0);
  s.closePath();
  const bladeGeo = new THREE.ExtrudeGeometry(s, {
    depth: 0.05, curveSegments: 26,
    bevelEnabled: true, bevelThickness: 0.016, bevelSize: 0.02, bevelSegments: 3,
  });
  bladeGeo.translate(0, 0, -0.025);
  half.add(new THREE.Mesh(bladeGeo, bladeMat));

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 1.0, 20), handleMat);
  shaft.scale.z = 0.62;
  shaft.position.y = -0.5;
  half.add(shaft);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.062, 18, 48), handleMat);
  ring.position.y = -1.3;
  half.add(ring);

  return half;
}

const scissors = new THREE.Group();
const halfA = buildHalf();
const halfB = buildHalf();
halfB.scale.x = -1;
halfA.position.z = 0.034;
halfB.position.z = -0.034;
scissors.add(halfA, halfB);

const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.15, 24), bladeMat);
screw.rotation.x = Math.PI / 2;
scissors.add(screw);
const screwRim = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.026, 14, 32), handleMat);
scissors.add(screwRim);

const rig = new THREE.Group();          // rig: scroll position/scale
rig.add(scissors);                       // scissors: rotation + idle float
scene.add(rig);

/* choreography state — xf/yf are viewport fractions, resolved per frame */
const S = {
  xf: 0.3, yf: -0.02,
  rotY: 0.35, rotZ: -0.55, rotX: 0.12,
  open: 0.35, scale: 0.94, drift: 0,
};
const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
if (isFinePointer) {
  window.addEventListener("mousemove", (e) => {
    mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
  });
}

const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const t = clock.getElapsedTime();
  mouse.x += (mouse.tx - mouse.x) * 0.045;
  mouse.y += (mouse.ty - mouse.y) * 0.045;

  const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
  const halfW = halfH * camera.aspect;

  rig.position.x = S.xf * halfW;
  rig.position.y = S.yf * halfH + Math.sin(t * 0.9) * 0.07;
  const sc = S.scale * (window.innerWidth < 760 ? 0.62 : 1);
  rig.scale.setScalar(sc);

  scissors.rotation.y = S.rotY + S.drift + mouse.x * 0.22 + Math.sin(t * 0.5) * 0.05;
  scissors.rotation.z = S.rotZ + mouse.x * 0.04;
  scissors.rotation.x = S.rotX + mouse.y * 0.16;

  halfA.rotation.z = -S.open;
  halfB.rotation.z = S.open;

  renderer.render(scene, camera);
});

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

/* ────────────────────────────────────────────────────────────
   2 · PRELOADER — count real assets in, then raise the curtain
   ──────────────────────────────────────────────────────────── */
const preloadSrcs = [
  "assets/img/hair-1.jpg", "assets/img/hair-2.jpg", "assets/img/hair-3.jpg",
  "assets/img/hair-4.jpg", "assets/img/hair-5.jpg", "assets/img/hair-6.jpg",
  "assets/img/beard-1.jpg", "assets/img/beard-2.jpg", "assets/img/beard-3.jpg",
  "assets/img/beard-4.jpg", "assets/img/about-shop.jpg",
  "assets/img/services-tools.jpg", "assets/img/contact-ritual.jpg",
];
let loaded = 0;
const progress = { v: 0 };
const bar = $("#preloaderBar");
const count = $("#preloaderCount");

function bumpProgress() {
  loaded += 1;
  gsap.to(progress, {
    v: loaded / preloadSrcs.length,
    duration: 0.6, ease: "power2.out",
    onUpdate: () => {
      bar.style.transform = `scaleX(${progress.v})`;
      count.textContent = String(Math.round(progress.v * 100)).padStart(2, "0");
    },
  });
}
const preloadJobs = preloadSrcs.map(
  (src) => new Promise((res) => {
    const im = new Image();
    im.onload = im.onerror = () => { bumpProgress(); res(); };
    im.src = src;
  })
);

const pageReady = Promise.race([
  Promise.all(preloadJobs),
  new Promise((res) => setTimeout(res, 5000)),   // never hold the door too long
]);
const minStay = new Promise((res) => setTimeout(res, 1600));

/* watchdog — a malformed hero video can stall Chrome's frame scheduler,
   which freezes every rAF-driven animation on the page. If no frames tick
   shortly after load, drop the video and let the dark backdrop stand in. */
let rafBeats = 0;
requestAnimationFrame(function beat() { rafBeats++; requestAnimationFrame(beat); });
const heroVideo = $(".hero__media video");
heroVideo.addEventListener("error", () => heroVideo.remove());
setTimeout(() => {
  /* background tabs also stop rAF — only a visible, frozen page means trouble */
  if (!document.hidden && rafBeats < 5 && heroVideo.isConnected) heroVideo.remove();
}, 1500);

/* ────────────────────────────────────────────────────────────
   3 · SMOOTH SCROLL + SPLIT TITLES
   ──────────────────────────────────────────────────────────── */
ScrollTrigger.config({ ignoreMobileResize: true });
const smoother = ScrollSmoother.create({
  wrapper: "#smooth-wrapper",
  content: "#smooth-content",
  smooth: 1.25,
  effects: true,
  normalizeScroll: isFinePointer,
});

/* big serif headings → masked char cascade */
const splits = new Map();
$$(".split-title").forEach((el) => {
  const split = new SplitText(el, { type: "lines,chars", linesClass: "st-line" });
  gsap.set(split.chars, { yPercent: 112 });
  splits.set(el, split);
});
function playSplit(el, delay = 0) {
  gsap.to(splits.get(el).chars, {
    yPercent: 0, duration: 1.35, delay,
    stagger: 0.032, ease: "expo.out", overwrite: true,
  });
}
/* headings outside the hero reveal on approach */
$$(".split-title").forEach((el) => {
  if (el.closest(".hero")) return;
  ScrollTrigger.create({
    trigger: el, start: "top 86%", once: true,
    onEnter: () => playSplit(el),
  });
});
/* single-line reveals */
$$(".reveal-line").forEach((el) => {
  if (el.closest(".hero")) return;
  gsap.to(el.children[0], {
    y: 0, duration: 1.15, ease: "expo.out",
    scrollTrigger: { trigger: el, start: "top 88%", once: true },
  });
});
gsap.set($$(".reveal-line > span"), { y: "110%" });

/* ────────────────────────────────────────────────────────────
   4 · ENTRANCE — curtain lift into the hero
   ──────────────────────────────────────────────────────────── */
gsap.set("#scene", { autoAlpha: 0 });

Promise.all([pageReady, minStay]).then(() => {
  const tl = gsap.timeline();
  tl.to(progress, {
    v: 1, duration: 0.4, ease: "power2.inOut",
    onUpdate: () => {
      bar.style.transform = `scaleX(${progress.v})`;
      count.textContent = String(Math.round(progress.v * 100)).padStart(2, "0");
    },
  })
    .to(".preloader__inner", { yPercent: -6, autoAlpha: 0, duration: 0.7, ease: "power3.in" }, "+=0.25")
    .to(".preloader__curtain--b", { scaleY: 1, duration: 0.55, ease: "power4.inOut" }, "-=0.2")
    .to(".preloader__curtain--a", { autoAlpha: 0, duration: 0.01 })
    .to(".preloader__curtain--b", {
      scaleY: 0, transformOrigin: "top", duration: 1.05, ease: "power4.inOut",
    })
    .set("#preloader", { display: "none" })
    .from(".hero__media video", { scale: 1.18, duration: 2.2, ease: "expo.out" }, "-=1.0")
    .to("#scene", { autoAlpha: 1, duration: 1.4, ease: "power2.out" }, "-=1.9")
    .to(".nav", { opacity: 1, translate: "0 0", duration: 1.1, ease: "expo.out" }, "-=1.7")
    .add(() => {
      $$(".hero .split-title").forEach((el, i) => playSplit(el, i * 0.14));
    }, "-=1.75")
    .to(".hero .reveal-line > span", {
      y: 0, duration: 1.2, stagger: 0.15, ease: "expo.out",
    }, "-=1.3");
});

/* ────────────────────────────────────────────────────────────
   5 · SCISSORS TRAVEL — one pose per act
   ──────────────────────────────────────────────────────────── */
const pose = (trigger, vars, scrubStart = "top bottom", scrubEnd = "top 20%") =>
  gsap.to(S, {
    ...vars, ease: "none", immediateRender: false,
    scrollTrigger: { trigger, start: scrubStart, end: scrubEnd, scrub: 1.1 },
  });

const fadeTo = (trigger, alpha) =>
  gsap.to("#scene", {
    opacity: alpha, ease: "none", immediateRender: false,
    scrollTrigger: { trigger, start: "top bottom", end: "top 30%", scrub: true },
  });

pose("#hairstyles", { xf: 0.68, yf: 0.05, rotY: Math.PI * 1.1, rotZ: -0.2, open: 0.55, scale: 0.55, drift: 0 });
fadeTo("#hairstyles", 0.16);

pose("#beards", { xf: -0.68, yf: -0.04, rotY: Math.PI * 2.2, rotZ: 0.35, open: 0.2, scale: 0.6 });
fadeTo("#beards", 0.16);

pose("#services", { xf: 0.55, yf: -0.15, rotY: Math.PI * 3.1, rotZ: -1.05, open: 0.42, scale: 0.85 });
fadeTo("#services", 0.3);

pose("#about", { xf: -0.74, yf: 0.08, rotY: Math.PI * 4.0, rotZ: 0.5, open: 0.12, scale: 0.62 });
fadeTo("#about", 0.15);

pose("#booking", { xf: -0.3, yf: 0.06, rotY: Math.PI * 5.2, rotZ: -0.4, scale: 1.0 });
fadeTo("#booking", 0.85);

/* the closing snip — blades talk as the booking form arrives */
gsap.timeline({
  scrollTrigger: { trigger: "#booking", start: "top 70%", end: "center center", scrub: 1.4 },
})
  .to(S, { open: 0.62, ease: "power1.inOut" })
  .to(S, { open: 0.06, ease: "power2.in" })
  .to(S, { open: 0.4, ease: "power1.out" });

/* ────────────────────────────────────────────────────────────
   6 · MARQUEE — endless engraved strip
   ──────────────────────────────────────────────────────────── */
const track = $("#marqueeTrack");
gsap.to(track, { xPercent: -50, ease: "none", duration: 26, repeat: -1 });
gsap.to(track, {
  xPercent: "-=8", ease: "none",
  scrollTrigger: { trigger: ".marquee", start: "top bottom", end: "bottom top", scrub: 1 },
});

/* ────────────────────────────────────────────────────────────
   7 · SHOWCASES — pinned cinematic lookbooks
   ──────────────────────────────────────────────────────────── */
function showcase(sectionSel, frameSel, titlesSel, currentSel, barSel) {
  const section = $(sectionSel);
  const slides = $$(".slide", $(frameSel));
  const titles = $$(".style-title", $(titlesSel));
  const current = $(currentSel);
  const barEl = $(barSel);
  const n = slides.length;

  gsap.set(slides.map((sl) => sl.querySelector("img")), { scale: 1.14 });
  gsap.set(slides[0].querySelector("img"), { scale: 1.06 });

  let active = 0;
  function setActive(i) {
    if (i === active) return;
    const prev = titles[active];
    const next = titles[i];
    gsap.to(prev, {
      autoAlpha: 0, y: i > active ? -34 : 34, rotate: i > active ? -1.2 : 1.2,
      duration: 0.5, ease: "power3.in", overwrite: true,
    });
    gsap.fromTo(next,
      { autoAlpha: 0, y: i > active ? 44 : -44, rotate: i > active ? 1.4 : -1.4 },
      { autoAlpha: 1, y: 0, rotate: 0, duration: 0.75, ease: "expo.out", overwrite: true, delay: 0.1 });
    current.textContent = String(i + 1).padStart(2, "0");
    active = i;
  }

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: `+=${(n - 1) * 90}%`,
      pin: true,
      scrub: 1,
      snap: { snapTo: 1 / (n - 1), duration: { min: 0.2, max: 0.6 }, ease: "power1.inOut" },
      onUpdate: (st) => {
        barEl.style.transform = `scaleX(${st.progress})`;
        setActive(Math.round(st.progress * (n - 1)));
      },
    },
  });

  slides.forEach((sl, i) => {
    if (i === 0) return;
    tl.fromTo(sl,
      { clipPath: "inset(100% 0 0 0)" },
      { clipPath: "inset(0% 0 0 0)", duration: 1, ease: "none" }, i - 1);
    tl.fromTo(sl.querySelector("img"),
      { scale: 1.14 }, { scale: 1.06, duration: 1, ease: "none" }, i - 1);
    tl.to(slides[i - 1].querySelector("img"),
      { scale: 1.0, duration: 1, ease: "none" }, i - 1);
  });
}

showcase("#hairstyles", "#hairFrame", "#hairTitles", "#hairCurrent", "#hairBar");
showcase("#beards", "#beardFrame", "#beardTitles", "#beardCurrent", "#beardBar");

/* ────────────────────────────────────────────────────────────
   8 · COUNTERS · CURSOR · MAGNETIC · MENU · FORM
   ──────────────────────────────────────────────────────────── */
$$(".about__stats strong").forEach((el) => {
  const target = +el.dataset.count;
  const obj = { v: 0 };
  ScrollTrigger.create({
    trigger: el, start: "top 85%", once: true,
    onEnter: () => gsap.to(obj, {
      v: target, duration: 2, ease: "power3.out",
      onUpdate: () => { el.textContent = Math.round(obj.v); },
    }),
  });
});

/* cursor */
if (isFinePointer) {
  document.body.classList.add("cursor-on");
  const cursor = $("#cursor");
  const dot = { x: innerWidth / 2, y: innerHeight / 2 };
  const ring = { x: dot.x, y: dot.y };
  const dotEl = $(".cursor__dot", cursor);
  const ringEl = $(".cursor__ring", cursor);
  window.addEventListener("mousemove", (e) => { dot.x = e.clientX; dot.y = e.clientY; });
  gsap.ticker.add(() => {
    ring.x += (dot.x - ring.x) * 0.16;
    ring.y += (dot.y - ring.y) * 0.16;
    dotEl.style.transform = `translate(${dot.x}px, ${dot.y}px)`;
    ringEl.style.transform = `translate(${ring.x}px, ${ring.y}px)`;
  });
  $$("[data-cursor]").forEach((el) => {
    el.addEventListener("mouseenter", () => cursor.classList.add("is-hover"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("is-hover"));
  });
  $$("[data-cursor-grow]").forEach((el) => {
    el.addEventListener("mouseenter", () => cursor.classList.add("is-view"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("is-view"));
  });
}

/* magnetic pull */
if (isFinePointer) {
  $$(".magnetic").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      gsap.to(el, {
        x: (e.clientX - r.left - r.width / 2) * 0.28,
        y: (e.clientY - r.top - r.height / 2) * 0.34,
        duration: 0.6, ease: "power3.out",
      });
    });
    el.addEventListener("mouseleave", () =>
      gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" }));
  });
}

/* burger menu */
const burger = $("#burger");
burger.addEventListener("click", () => {
  const open = document.body.classList.toggle("menu-open");
  gsap.to("#scene", { autoAlpha: open ? 0 : 1, duration: 0.5 });
  smoother.paused(open);
});

/* anchor scrolling through the smoother */
$$('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const target = $(a.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    if (document.body.classList.contains("menu-open")) {
      document.body.classList.remove("menu-open");
      smoother.paused(false);
      gsap.to("#scene", { autoAlpha: 1, duration: 0.5 });
    }
    smoother.scrollTo(target, true, "top top");
  });
});

/* booking form */
$("#bookingForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  if (!form.name.value.trim() || !form.phone.value.trim()) {
    gsap.fromTo(form, { x: -7 }, { x: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
    return;
  }
  gsap.to([...form.querySelectorAll(".field"), form.querySelector(".booking__submit")], {
    autoAlpha: 0, y: -14, stagger: 0.06, duration: 0.5, ease: "power3.in",
    onComplete: () => {
      $("#bookingDone").style.display = "block";
      gsap.from("#bookingDone", { autoAlpha: 0, y: 18, duration: 0.9, ease: "expo.out" });
    },
  });
});
