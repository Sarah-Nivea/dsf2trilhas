
/* =========================================
   VALIDAÇÃO DO FORMULÁRIO - PROGRAMA TRILHAS
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("form-inscricao");

    const mensagemGeral = document.getElementById("mensagem-geral");

    const experienciaSim = document.getElementById("experiencia_sim");
    const experienciaNao = document.getElementById("experiencia_nao");

    const descricaoExperiencia = document.getElementById("descricao_experiencia");

    const grupoConhecimentos = document.getElementById("grupo-conhecimentos");

    let formularioEnviado = false;

    // =========================================
    // CRIAR MENSAGEM DE ERRO
    // =========================================

    function mostrarErro(campo, mensagem, local = null) {

        limparErro(campo);

        campo.classList.add("campo-erro");
        campo.setAttribute("aria-invalid", "true");

        const erro = document.createElement("span");

        erro.className = "mensagem-erro";
        erro.setAttribute("role", "alert");

        erro.innerHTML = '<span class="icone-erro">!</span> ' + mensagem;

        const destino = local || campo;

        destino.insertAdjacentElement("afterend", erro);
    }

    // =========================================
    // REMOVER MENSAGEM DE ERRO
    // =========================================

    function limparErro(campo) {

        campo.classList.remove("campo-erro");
        campo.removeAttribute("aria-invalid");

        const proximo = campo.nextElementSibling;

        if (proximo && proximo.classList.contains("mensagem-erro")) {
            proximo.remove();
        }
    }

    // =========================================
    // VALIDAR CPF
    // =========================================

    function validarCPF(cpf) {

        cpf = cpf.replace(/\D/g, "");

        if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
            return false;
        }

        let soma = 0;

        for (let i = 0; i < 9; i++) {
            soma += Number(cpf[i]) * (10 - i);
        }

        let resto = (soma * 10) % 11;

        if (resto === 10) resto = 0;

        if (resto !== Number(cpf[9])) {
            return false;
        }

        soma = 0;

        for (let i = 0; i < 10; i++) {
            soma += Number(cpf[i]) * (11 - i);
        }

        resto = (soma * 10) % 11;

        if (resto === 10) resto = 0;

        return resto === Number(cpf[10]);
    }

    // =========================================
    // VALIDAR CAMPO INDIVIDUAL
    // =========================================

    function validarCampo(campo) {

        limparErro(campo);

        const valor = campo.value.trim();

        if (campo.disabled) {
            return true;
        }

        if (campo.type === "file") {

            if (campo.required && campo.files.length === 0) {
                mostrarErro(campo, "Anexe pelo menos um documento.");
                return false;
            }

            return true;
        }

        if (campo.required && !valor) {
            mostrarErro(campo, "Este campo é obrigatório.");
            return false;
        }

        if (!valor) {
            return true;
        }

        if (campo.id === "nome" && valor.length < 3) {
            mostrarErro(campo, "Digite seu nome completo.");
            return false;
        }

        if (campo.id === "cpf" && !validarCPF(valor)) {
            mostrarErro(campo, "Digite um CPF válido.");
            return false;
        }

        if (campo.id === "telefone" &&
            !/^\(\d{2}\) \d{5}-\d{4}$/.test(valor)) {

            mostrarErro(campo, "Digite o telefone no formato (00) 00000-0000.");
            return false;
        }

        if (campo.id === "cep" &&
            !/^\d{5}-\d{3}$/.test(valor)) {

            mostrarErro(campo, "Digite o CEP no formato 00000-000.");
            return false;
        }

        if (campo.id === "email" && !campo.validity.valid) {
            mostrarErro(campo, "Digite um endereço de e-mail válido.");
            return false;
        }

        if (campo.id === "nascimento") {

            const data = new Date(valor + "T00:00:00");
            const hoje = new Date();

            hoje.setHours(0, 0, 0, 0);

            if (data >= hoje) {
                mostrarErro(campo, "Informe uma data de nascimento válida.");
                return false;
            }
        }

        if (campo.id === "disponibilidade") {

            const dataEscolhida = new Date(valor);

            if (dataEscolhida < new Date()) {
                mostrarErro(campo, "Escolha uma data e horário futuros.");
                return false;
            }
        }

        if (!campo.checkValidity()) {
            mostrarErro(campo, campo.validationMessage || "Verifique este campo.");
            return false;
        }

        return true;
    }

    // =========================================
    // VALIDAR EXPERIÊNCIA
    // =========================================

    function validarExperiencia() {

        const grupo = document.querySelector(".opcoes-radio");

        const erroAntigo = grupo.nextElementSibling;

        if (erroAntigo && erroAntigo.classList.contains("mensagem-erro")) {
            erroAntigo.remove();
        }

        if (!experienciaSim.checked && !experienciaNao.checked) {

            grupo.classList.add("campo-erro");

            const erro = document.createElement("span");

            erro.className = "mensagem-erro";
            erro.textContent = "Selecione Sim ou Não.";

            grupo.insertAdjacentElement("afterend", erro);

            return false;
        }

        grupo.classList.remove("campo-erro");

        if (experienciaSim.checked) {

            descricaoExperiencia.disabled = false;
            descricaoExperiencia.required = true;

            if (!descricaoExperiencia.value.trim()) {

                mostrarErro(
                    descricaoExperiencia,
                    "Descreva sua experiência com tecnologia."
                );

                return false;
            }

        } else {

            descricaoExperiencia.disabled = true;
            descricaoExperiencia.required = false;

            descricaoExperiencia.value = "";

            limparErro(descricaoExperiencia);
        }

        return true;
    }

    // =========================================
    // VALIDAR CONHECIMENTOS
    // =========================================

    function validarConhecimentos() {

        const checkboxes = grupoConhecimentos.querySelectorAll(
            'input[type="checkbox"]'
        );

        const selecionado = Array.from(checkboxes).some(
            checkbox => checkbox.checked
        );

        const erroAntigo = grupoConhecimentos.nextElementSibling;

        if (erroAntigo && erroAntigo.classList.contains("mensagem-erro")) {
            erroAntigo.remove();
        }

        if (!selecionado) {

            grupoConhecimentos.classList.add("campo-erro");

            const erro = document.createElement("span");

            erro.className = "mensagem-erro";
            erro.textContent = "Selecione pelo menos um conhecimento prévio.";

            grupoConhecimentos.insertAdjacentElement("afterend", erro);

            return false;
        }

        grupoConhecimentos.classList.remove("campo-erro");

        return true;
    }

    // =========================================
    // VALIDAR TODOS OS CAMPOS
    // =========================================

    function validarFormulario() {

        let formularioValido = true;

        const campos = form.querySelectorAll(
            "input:not([type='radio']):not([type='checkbox']), select, textarea"
        );

        campos.forEach(function (campo) {

            if (!validarCampo(campo)) {
                formularioValido = false;
            }

        });

        if (!validarExperiencia()) {
            formularioValido = false;
        }

        if (!validarConhecimentos()) {
            formularioValido = false;
        }

        const termos = document.getElementById("termos");

        limparErro(termos);

        if (!termos.checked) {

            mostrarErro(
                termos,
                "Você precisa concordar com os termos e regulamento.",
                termos.parentElement
            );

            formularioValido = false;
        }

        return formularioValido;
    }

    // =========================================
    // ENVIO DO FORMULÁRIO
    // =========================================

    form.addEventListener("submit", function (evento) {

        evento.preventDefault();

        formularioEnviado = true;

        mensagemGeral.style.display = "none";

        const valido = validarFormulario();

        if (!valido) {

            mensagemGeral.textContent =
                "Existem campos obrigatórios ou informações inválidas. Corrija os erros antes de continuar.";

            mensagemGeral.style.display = "block";

            const primeiroErro = form.querySelector(
                ".campo-erro, [aria-invalid='true']"
            );

            if (primeiroErro) {
                primeiroErro.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }

            return;
        }

        // Todos os campos passaram pela validação.
        // O envio real depende da configuração de um servidor/backend.

        mensagemGeral.textContent =
            "Validação concluída! Todos os campos foram preenchidos corretamente.";

        mensagemGeral.style.display = "block";

        mensagemGeral.style.backgroundColor = "#16A34A";

        mensagemGeral.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

    // =========================================
    // VALIDAR QUANDO O USUÁRIO DIGITAR
    // =========================================

    form.addEventListener("input", function (evento) {

        if (!formularioEnviado) return;

        const campo = evento.target;

        if (campo.matches("input, textarea, select")) {
            validarCampo(campo);
        }

        if (campo.name === "experiencia") {
            validarExperiencia();
        }

        if (campo.name === "conhecimentos[]") {
            validarConhecimentos();
        }

        atualizarMensagemGeral();
    });

    // =========================================
    // VALIDAR QUANDO O USUÁRIO ALTERAR SELECT
    // =========================================

    form.addEventListener("change", function (evento) {

        const campo = evento.target;

        if (campo.id === "experiencia_sim" ||
            campo.id === "experiencia_nao") {

            if (experienciaSim.checked) {

                descricaoExperiencia.disabled = false;
                descricaoExperiencia.required = true;

            } else {

                descricaoExperiencia.disabled = true;
                descricaoExperiencia.required = false;

                descricaoExperiencia.value = "";

                limparErro(descricaoExperiencia);
            }

            if (formularioEnviado) {
                validarExperiencia();
            }
        }

        if (campo.name === "conhecimentos[]") {
            validarConhecimentos();
        }

        if (campo.id === "documento" && formularioEnviado) {
            validarCampo(campo);
        }

        atualizarMensagemGeral();
    });

    // =========================================
    // ATUALIZAR MENSAGEM GERAL
    // =========================================

    function atualizarMensagemGeral() {

        if (!formularioEnviado) return;

        const possuiErro = form.querySelector(
            ".mensagem-erro, .campo-erro"
        );

        if (!possuiErro) {
            mensagemGeral.style.display = "none";
        }
    }

    // =========================================
    // LIMPAR FORMULÁRIO
    // =========================================

    form.addEventListener("reset", function () {

        setTimeout(function () {

            form.querySelectorAll(".campo-erro").forEach(function (campo) {
                campo.classList.remove("campo-erro");
                campo.removeAttribute("aria-invalid");
            });

            form.querySelectorAll(".mensagem-erro").forEach(function (erro) {
                erro.remove();
            });

            mensagemGeral.style.display = "none";
            mensagemGeral.style.backgroundColor = "";

            descricaoExperiencia.disabled = true;
            descricaoExperiencia.required = false;

            formularioEnviado = false;

        }, 0);

    });

});
