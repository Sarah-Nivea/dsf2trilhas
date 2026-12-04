
/* =========================================
   EFEITO DE CÓDIGO SUBINDO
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

    // Cria o recipiente dos códigos
    const container = document.createElement("div");

    container.id = "snow-container";

    document.body.appendChild(container);

    // Códigos 

    const trechosCodigo = [
       "<div>", "</div>", "const", "let", "function()",
       "{ }", "=>", "if (true)", "return;", "</>",
       "HTML", "CSS", "JS", "0101", "1010", "import", "export"
       ];

    // Quantidade de códigos
    const quantidadeCodigos = 70;

    // Criação dos códigos
    for (let i = 0; i < quantidadeCodigos; i++) {

        const codigo = document.createElement("span");

        codigo.classList.add("codigo-flutuante");

        codigo.textContent = trechosCodigo[Math.floor(Math.random() * trechosCodigo.lentgth)];

        // Posição horizontal aleatória
        codigo.style.left = Math.random() * 100 + "%";

        // Tamanho aleatório
        codigo.style.fontSize =
            (Math.random() * 8 + 12) + "px";

        // Velocidade de subida
        codigo.style.animationDuration =
            (Math.random() * 10 + 8) + "s";

        // Atraso aleatório
        codigo.style.animationDelay =
            (Math.random() * -18) + "s";

        // Transparência
        codigo.style.opacity =
            (Math.random() * 0.45 + 0.2;).toxFixed(2); 

        // Adiciona à tela
        container.appendChild(codigo);

    }

});
