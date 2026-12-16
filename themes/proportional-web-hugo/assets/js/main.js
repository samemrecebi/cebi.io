// Side notes for The Proportional Web theme.

// Copies each Markdown footnote into an <aside class="sidenote"> placed right
// after the block that references it. Footnotes referenced from the same block
// share one aside so they do not overlap. CSS shows the side notes on wide
// screens and keeps the regular endnotes on narrow ones (and without JS).
function footnotesToSidenotes() {
  const asides = new Map();
  document.querySelectorAll("article a.footnote-ref").forEach((ref) => {
    const note = document.getElementById(decodeURIComponent(ref.hash.slice(1)));
    const block = ref.closest("article > *");
    if (!note || !block) return;

    let aside = asides.get(block);
    if (!aside) {
      aside = document.createElement("aside");
      aside.className = "sidenote";
      block.after(aside);
      asides.set(block, aside);
    }

    const item = document.createElement("div");
    item.className = "sidenote-item";
    const number = document.createElement("span");
    number.className = "sidenote-number";
    number.textContent = `${ref.textContent}.`;
    const content = note.cloneNode(true);
    content.querySelectorAll(".footnote-backref").forEach((a) => a.remove());
    item.append(number, " ", ...content.childNodes);
    aside.append(item);
  });
  if (asides.size) document.documentElement.classList.add("has-sidenotes");
}

// Anchoring from The Proportional Web by Oskar Wickström
// Licensed under the MIT License (https://github.com/owickstrom/the-proportional-web/blob/main/LICENSE.md)
// Ties every aside to the element before it, so it sits level with it in the margin.
function anchorAsides() {
  [...document.querySelectorAll("aside")].forEach((aside, i) => {
    const anchor = aside.previousElementSibling;
    if (!anchor) return;
    const name = `--paragraph-before-aside-${i}`;
    anchor.style.anchorName = name;
    aside.style.positionAnchor = name;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  footnotesToSidenotes();
  anchorAsides();
});
