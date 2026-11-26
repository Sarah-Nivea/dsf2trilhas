
/* =========================================
   EFEITO DE NEVE CAINDO
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // Verifica preferência de animação do usuário
    if (
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {
        return;
    }

    // Cria o recipiente da neve
    const snowContainer = document.createElement("div");

    snowContainer.id = "snow-container";

    document.body.appendChild(snowContainer);

    // Quantidade de flocos
    const quantidadeFlocos = 80;

    // Criação dos flocos
    for (let i = 0; i < quantidadeFlocos; i++) {

        const floco = document.createElement("span");

        floco.classList.add("floco");

        // Símbolo da neve
        floco.innerHTML = "❄";

        // Posição horizontal aleatória
        floco.style.left = Math.random() * 100 + "%";

        // Tamanho aleatório
        floco.style.fontSize =
            (Math.random() * 12 + 8) + "px";

        // Velocidade de queda
        floco.style.animationDuration =
            (Math.random() * 10 + 8) + "s";

        // Atraso aleatório
        floco.style.animationDelay =
            (Math.random() * -20) + "s";

        // Transparência
        floco.style.opacity =
            Math.random() * 0.7 + 0.3;

        // Adiciona à tela
        snowContainer.appendChild(floco);

    }

});
