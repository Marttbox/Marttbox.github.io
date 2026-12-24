document.addEventListener("DOMContentLoaded", () => {
  const lightbox = document.getElementById("lightbox");
  const imagenGrande = document.getElementById("imagenGrande");
  const contador = document.getElementById("contador");
  const imagenes = document.querySelectorAll(".item img");
  let index = 0;
  let startX = 0;
  let cierre;

  function mostrar(i) {
    index = (i + imagenes.length) % imagenes.length;
    imagenGrande.src = imagenes[index].src;
    if (contador) contador.textContent = `${index + 1} / ${imagenes.length}`;
  }

  function abrir(i) {
    clearTimeout(cierre);
    mostrar(i);
    lightbox.style.display = "flex";
    document.body.style.overflow = "hidden";
    setTimeout(() => lightbox.classList.add("active"), 10);
  }

  function cerrar() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
    cierre = setTimeout(() => lightbox.style.display = "none", 300);
  }

  imagenes.forEach((img, i) => img.addEventListener("click", () => abrir(i)));
  lightbox.addEventListener("click", cerrar);

  document.querySelector(".izquierda")?.addEventListener("click", (e) => {
    e.stopPropagation();
    mostrar(index - 1);
  });
  document.querySelector(".derecha")?.addEventListener("click", (e) => {
    e.stopPropagation();
    mostrar(index + 1);
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.style.display !== "flex") return;
    if (e.key === "Escape") cerrar();
    if (e.key === "ArrowRight") mostrar(index + 1);
    if (e.key === "ArrowLeft") mostrar(index - 1);
  });

  lightbox.addEventListener("touchstart", (e) => startX = e.touches[0].clientX);
  lightbox.addEventListener("touchend", (e) => {
    const distancia = e.changedTouches[0].clientX - startX;
    if (distancia > 50) mostrar(index - 1);
    if (distancia < -50) mostrar(index + 1);
  });
});
