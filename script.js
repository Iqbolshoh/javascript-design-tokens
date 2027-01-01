/* 🎨 HELPERS */

// Always six hex digits: without the padding, small numbers gave "#a17e4",
// which is not a valid colour and left an empty swatch.
function randomColor(){
  const value = Math.floor(Math.random() * 0x1000000);
  return "#" + value.toString(16).padStart(6, "0");
}

// Dark text on light swatches, white text on dark ones (WCAG relative luminance).
function readableTextColor(hex){
  const channel = (i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  const luminance = 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
  return luminance > 0.179 ? "#0b1020" : "#ffffff";
}

// navigator.clipboard only exists on https:// and localhost; fall back to
// execCommand so copying also works when index.html is opened from disk.
async function copyText(text){
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) { /* fall through to the legacy path */ }
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  let ok = false;
  try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
  area.remove();
  return ok;
}

// Makes a token clickable and keyboard-accessible, and shows the copy result.
function makeCopyable(el, label, value){
  el.tabIndex = 0;
  el.setAttribute("role", "button");
  el.setAttribute("aria-label", "Copy " + value);

  let timer = null;
  const copy = async () => {
    const ok = await copyText(value);
    label.textContent = ok ? "Copied!" : "Copy failed";
    clearTimeout(timer);
    timer = setTimeout(() => { label.textContent = value; }, 900);
  };

  el.addEventListener("click", copy);
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      copy();
    }
  });
}

/* 🎨 COLORS */
function generateColors(){
  const palette = document.getElementById("palette");
  palette.innerHTML = "";

  for(let i = 0; i < 6; i++){
    const color = randomColor();

    const box = document.createElement("div");
    box.className = "color-box";
    box.style.background = color;
    box.style.color = readableTextColor(color);

    const label = document.createElement("span");
    label.textContent = color;
    box.appendChild(label);

    makeCopyable(box, label, color);
    palette.appendChild(box);
  }
}

/* 📏 SPACING */
function generateSpacing(){
  const spacing = document.getElementById("spacing-list");
  spacing.innerHTML = "";

  const sizes = [4,8,12,16,24,32,40,48,64];

  sizes.forEach(size => {
    const value = size + "px";

    const item = document.createElement("div");
    item.className = "spacing-item";

    const label = document.createElement("span");
    label.className = "spacing-label";
    label.textContent = value;

    const bar = document.createElement("span");
    bar.className = "spacing-bar";
    bar.style.width = size * 4 + "px";

    item.append(label, bar);
    makeCopyable(item, label, value);
    spacing.appendChild(item);
  });
}

/* INIT */
document.getElementById("generate-colors").addEventListener("click", generateColors);
document.getElementById("generate-spacing").addEventListener("click", generateSpacing);
generateColors();
generateSpacing();
