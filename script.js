let modoOscuro = false;

function fondo() {
  const boton = document.getElementById("btn-oscuro");
  const textos = document.querySelectorAll("li, p:not(.texto-blanco)");
  const titulosH2 = document.querySelectorAll("h2");

  if (!modoOscuro) {
    document.body.style.backgroundColor = "#121212";
    document.getElementById("header").style.backgroundColor = "#262424";
    document.getElementById("nav").style.backgroundColor = "#1f1f1f";

    const receta = document.getElementById("contenido-receta");
    if (receta) {
      receta.style.backgroundColor = "#262424";
      receta.style.borderColor = "#555";
    }

    const lateral = document.getElementById("barra-lateral");
    if (lateral) {
      lateral.style.backgroundColor = "#262424";
      lateral.style.borderColor = "#555";
    }

    document.getElementById("footer").style.backgroundColor = "#1a1a1a";

    for (let item of textos) {
      item.style.color = "#f1f1f1";
    }

    for (let h2 of titulosH2) {
      h2.style.color = "#ffcc00";
    }

    boton.textContent = "Fondo Claro";
    modoOscuro = true;
  } else {
    document.body.style.backgroundColor = "yellow";
    document.getElementById("header").style.backgroundColor = "#800000";
    document.getElementById("nav").style.backgroundColor = "#b22222";

    const receta = document.getElementById("contenido-receta");
    if (receta) {
      receta.style.backgroundColor = "#fffdf0";
      receta.style.borderColor = "#800000";
    }

    const lateral = document.getElementById("barra-lateral");
    if (lateral) {
      lateral.style.backgroundColor = "#fffdf0";
      lateral.style.borderColor = "#800000";
    }

    document.getElementById("footer").style.backgroundColor = "#333333";

    for (let item of textos) {
      item.style.color = "blue";
    }

    for (let h2 of titulosH2) {
      h2.style.color = "#b22222";
    }

    boton.textContent = "Fondo Oscuro";
    modoOscuro = false;
  }
}
function informacion() {
  alert("Información del desarrollador:\nNombre: Villalba Bautista\nLocalidad: San Miguel\nDefinicion: Goat supremo\nSix Seven\n  \nBV");
}
