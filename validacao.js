
document.addEventListener("DOMContentLoaded", function () {
    const formulario = document.querySelector("form");

    function obterMensagem(campo) {
        if (campo.validity.valueMissing) {
            return campo.type === "file"
                ? "Selecione pelo menos um documento."
                : "Este campo é obrigatório.";
        }

        if (campo.validity.typeMismatch) {
            return "Digite uma informação válida.";
        }

        if (campo.validity.patternMismatch) {
            return "Formato inválido. Confira o exemplo indicado.";
        }

        if (campo.validity.badInput) {
            return "Digite uma informação válida.";
        }

        return "Confira o preenchimento deste campo.";
    }

    function limparErro(campo) {
        campo.classList.remove("campo-erro");
        campo.removeAttribute("aria-invalid");

        const proximo = campo.nextElementSibling;
        if (proximo && proximo.classList.contains("mensagem-erro")) {
            proximo.remove();
        }
    }

    function mostrarErro(campo, mensagem) {
        limparErro(campo);

        campo.classList.add("campo-erro");
        campo.setAttribute("aria-invalid", "true");

        const aviso = document.createElement("span");
        aviso.className = "mensagem-erro";
        aviso.innerHTML = `<span class="icone-erro" aria-hidden="true">⚠</span> ${mensagem}`;

        campo.insertAdjacentElement("afterend", aviso);
    }

    function validarCampo(campo) {
        if (campo.type === "radio") {
            const grupo = formulario.querySelectorAll(
                `input[type="radio"][name="${campo.name}"]`
            );
            const selecionado = Array.from(grupo).some(radio => radio.checked);
            const primeiro = grupo[0];
            const area = primeiro.closest(".opcoes-radio");

            const avisoAntigo = area.nextElementSibling;
            if (avisoAntigo && avisoAntigo.classList.contains("mensagem-erro")) {
                avisoAntigo.remove();
            }

            if (!selecionado) {
                const aviso = document.createElement("span");
                aviso.className = "mensagem-erro";
                aviso.innerHTML = '<span class="icone-erro">⚠</span> Selecione uma opção.';
                area.insertAdjacentElement("afterend", aviso);
                return false;
            }

            return true;
        }

        limparErro(campo);

        if (!campo.checkValidity()) {
            mostrarErro(campo, obterMensagem(campo));
            return false;
        }

        return true;
    }

    formulario.addEventListener("submit", function (evento) {
        let formularioValido = true;
        let primeiroCampoInvalido = null;

        const camposObrigatorios = formulario.querySelectorAll(":required");

        camposObrigatorios.forEach(campo => {
            const valido = validarCampo(campo);

            if (!valido) {
                formularioValido = false;
                if (!primeiroCampoInvalido) {
                    primeiroCampoInvalido = campo;
                }
            }
        });

        if (!formularioValido) {
            evento.preventDefault();
            primeiroCampoInvalido?.focus();

            alert("Existem campos obrigatórios que precisam ser preenchidos corretamente.");
        }
    });

    formulario.addEventListener("input", function (evento) {
        const campo = evento.target;

        if (campo.matches(":required") && campo.type !== "radio") {
            validarCampo(campo);
        }
    });

    formulario.addEventListener("change", function (evento) {
        const campo = evento.target;

        if (campo.matches(":required")) {
            validarCampo(campo);
        }
    });

    formulario.addEventListener("reset", function () {
        setTimeout(() => {
            formulario.querySelectorAll(".campo-erro").forEach(campo => {
                limparErro(campo);
            });

            formulario.querySelectorAll(".mensagem-erro").forEach(aviso => {
                aviso.remove();
            });
        }, 0);
    });
});
