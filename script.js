document.addEventListener("DOMContentLoaded", () => {
  // Cuando subas fotos nuevas, solo cambia este número
  const ULTIMA_FOTO = 122;

  const nombres = [];
  for (let n = ULTIMA_FOTO; n >= 1; n--) nombres.push("foto" + n);
  for (let n = 1; n <= 8; n++) nombres.push("foto-" + n);

  const galeria = document.querySelector(".galeria");
  const imagenes = nombres.map((nombre, i) => {
    const item = document.createElement("div");
    item.className = "item";
    const img = document.createElement("img");
    img.loading = "lazy";
    img.alt = "Foto " + (i + 1) + " de la galería de Marttbox";
    img.src = "fotos/" + nombre + ".jpeg";
    item.appendChild(img);
    galeria.appendChild(item);
    return img;
  });

  const lightbox = document.getElementById("lightbox");
  const grande = document.getElementById("imagenGrande");
  let index = 0, startX = 0, espera;

  function mostrar(i) {
    clearTimeout(espera);
    index = (i + imagenes.length) % imagenes.length;
    grande.src = imagenes[index].src;
    grande.alt = imagenes[index].alt;
    lightbox.style.display = "flex";
    setTimeout(() => lightbox.classList.add("active"), 10);
  }

  function cerrar() {
    lightbox.classList.remove("active");
    espera = setTimeout(() => lightbox.style.display = "none", 300);
  }

  imagenes.forEach((img, i) => img.addEventListener("click", () => mostrar(i)));
  lightbox.addEventListener("click", cerrar); // incluye el botón ✕

  document.querySelector(".izquierda").addEventListener("click", e => {
    e.stopPropagation();
    mostrar(index - 1);
  });
  document.querySelector(".derecha").addEventListener("click", e => {
    e.stopPropagation();
    mostrar(index + 1);
  });

  document.addEventListener("keydown", e => {
    if (lightbox.style.display !== "flex") return;
    if (e.key === "Escape") cerrar();
    if (e.key === "ArrowLeft") mostrar(index - 1);
    if (e.key === "ArrowRight") mostrar(index + 1);
  });

  lightbox.addEventListener("touchstart", e => startX = e.touches[0].clientX);
  lightbox.addEventListener("touchend", e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) mostrar(index + (dx < 0 ? 1 : -1));
  });
});
