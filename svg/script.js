const text        = document.getElementById("text");
let   text_height = text.scrollHeight;

text.addEventListener("input", () => {
  if (text.scrollHeight === text_height) { return; }
  text.style.height = text.scrollHeight + "px";
  text_height       = text.scrollHeight;
});


const image = document.getElementById("image");
let   render_url;

window.addEventListener("keydown", () => {
  if    (event.code !== "Escape") { return;                                 }
  while (image.hasChildNodes())   { image.removeChild(image.childNodes[0]); }
  const blob              = new Blob([text.value], { type: "image/svg+xml" });
  const new_url           = URL.createObjectURL(blob);
  const render            = document.createElement("img");
  render.src              = new_url;
  render.style.width      = "100%";
  render.style.maxHeight  = "50vh";
  render.style.margin     = "auto";
  render.style.display    = "block";
  const old_url           = render_url;
  render_url              = new_url;
  if (old_url) { URL.revokeObjectURL(old_url); }
  image.appendChild(render);
});


document.getElementById("render").addEventListener("click", () => {
  while (image.hasChildNodes())   { image.removeChild(image.childNodes[0]); }
  const blob             = new Blob([text.value], { type: "image/svg+xml" });
  const new_url          = URL.createObjectURL(blob);
  const render           = document.createElement("img");
  render.src             = new_url;
  render.style.width     = "100%";
  render.style.maxHeight = "50vh";
  render.style.margin    = "auto";
  render.style.display   = "block";
  const old_url          = render_url;
  render_url             = new_url;
  if (old_url) { URL.revokeObjectURL(old_url); }
  image.appendChild(render);
});

if (!render_url) {
  while (image.hasChildNodes())   { image.removeChild(image.childNodes[0]); }
  const predefined_svg   =
`<?xml version="1.0" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
  "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<svg width="8cm" height="4cm" viewBox="0 0 800 400" version="1.1"
     xmlns="http://www.w3.org/2000/svg">
  <g>
<rect x="0" y="0" width="100%" height="100%" />
<circle cx="50%" cy="50%" r="4" fill="white" />
  </g>
</svg>`
  ;
  const blob             = new Blob([predefined_svg], { type: "image/svg+xml" });
  const new_url          = URL.createObjectURL(blob);
  const render           = document.createElement("img");
  render.src             = new_url;
  render.style.width     = "100%";
  render.style.maxHeight = "50vh";
  render.style.margin    = "auto";
  render.style.display   = "block";
  render_url             = new_url;
  image.appendChild(render);
  text.value             = predefined_svg;
}
