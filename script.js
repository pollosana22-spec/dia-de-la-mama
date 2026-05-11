// Esperamos a que toda la página esté cargada
document.addEventListener("DOMContentLoaded", function() {
    const boton = document.getElementById("btnSorpresa");
    const sorpresaDiv = document.getElementById("sorpresa");
    const mensajePrincipal = document.getElementById("mensajePrincipal");
    const frase = document.getElementById("frase");

    // Lista de frases para cambiar el mensaje principal
    const frasesBonitas = [
        "🌷 Mamá, mi primer amor ❤️",
        "✨ Gracias por darme la vida ✨",
        "🌸 Eres mi ángel guardián",
        "💪 La mujer más fuerte que conozco",
        "🎶 Contigo todo es mejor"
    ];

    let indiceFrase = 0;

    // Cada 3 segundos cambia el mensaje principal
    setInterval(() => {
        mensajePrincipal.textContent = frasesBonitas[indiceFrase];
        indiceFrase = (indiceFrase + 1) % frasesBonitas.length;
    }, 3000);

    // Evento del botón sorpresa
    boton.addEventListener("click", () => {
        // Mostrar la sorpresa si está oculta
        if (sorpresaDiv.classList.contains("oculto")) {
            sorpresaDiv.classList.remove("oculto");
            boton.textContent = "Ocultar sorpresa 🙈";
            // Cambiar la frase también
            frase.textContent = "Hoy y siempre, te celebro. 💐";
        } else {
            sorpresaDiv.classList.add("oculto");
            boton.textContent = "Ver sorpresa ✨";
            frase.textContent = "Eres la persona más importante en mi vida.";
        }
    });
});