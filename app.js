const shots = [
  {
    src: "assets/shots/campaign-shore.webp",
    title: "Campaign Map & Fog of War — The Shore",
    caption:
      "Seventeen coastal regions connected by rivers, bridges, fords, and mountain passes. Select regiments to queue multi-leg marches and standing rules while fog hides what your scouts no longer see.",
  },
  {
    src: "assets/shots/battle-mere.webp",
    title: "Tactical Clashes — Battle at Lyme Bridge",
    caption:
      "When opposing armies meet on a road or crossing, a deterministic battle unfolds tick by tick. Screen ranged archers behind heavy footmen, assign focus fire, or sound a timed retreat.",
  },
  {
    src: "assets/shots/field-doom.webp",
    title: "First-Person Battlefield — Live on the Doom Engine",
    caption:
      "Step off the map and join your commander's battle as one soldier among your own regiments. Casualties feed back into the campaign war once a second.",
  },
  {
    src: "assets/shots/playbook-doctrine.webp",
    title: "Playbooks & Standing Doctrine",
    caption:
      "Write reusable composites and standing rules in plain text before or during a match—automating gathering priorities, barracks levies, flanking routes, and disciplined retreats.",
  },
  {
    src: "assets/shots/standing-wizard.webp",
    title: "Conditional Orders — When & Then",
    caption:
      "Build conditional orders on the spot without touching code: trigger reports, marches, captures, or retreats on enemy sightings, health thresholds, and treasury reserves.",
  },
  {
    src: "assets/shots/scenario-setup.webp",
    title: "Hand-Crafted, Procedural & Asymmetric Scenarios",
    caption:
      "Choose balanced symmetric maps, asymmetric sieges and invasions, or import custom scenarios and army skins.",
  },
];

let current = 0;

const stageImg = document.getElementById("showcase-img");
const stageTitle = document.getElementById("showcase-title");
const stageCaption = document.getElementById("showcase-caption");
const tabs = Array.from(document.querySelectorAll(".showcase-tab"));
const prevBtn = document.getElementById("prev-shot");
const nextBtn = document.getElementById("next-shot");
const stage = document.getElementById("showcase-stage");
const doomFigure = document.getElementById("doom-zoom");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");

function selectShot(index) {
  current = (index + shots.length) % shots.length;
  const item = shots[current];
  stageImg.src = item.src;
  stageImg.alt = item.title;
  stageTitle.textContent = item.title;
  stageCaption.textContent = item.caption;
  tabs.forEach((tab, i) => {
    tab.setAttribute("aria-selected", i === current ? "true" : "false");
  });
  if (lightbox.open) {
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxTitle.textContent = item.title;
    lightboxCaption.textContent = item.caption;
  }
}

function openLightbox(index) {
  selectShot(index);
  lightboxImg.src = shots[current].src;
  lightboxImg.alt = shots[current].title;
  lightboxTitle.textContent = shots[current].title;
  lightboxCaption.textContent = shots[current].caption;
  lightbox.showModal();
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectShot(index));
});

prevBtn?.addEventListener("click", () => selectShot(current - 1));
nextBtn?.addEventListener("click", () => selectShot(current + 1));
stage?.addEventListener("click", () => openLightbox(current));
doomFigure?.addEventListener("click", () => openLightbox(2));
lightboxClose?.addEventListener("click", () => lightbox.close());

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") selectShot(current - 1);
  if (event.key === "ArrowRight") selectShot(current + 1);
});
