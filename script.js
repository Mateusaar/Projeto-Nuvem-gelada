document.addEventListener("DOMContentLoaded", function () {

    const acoesInformacao = document.querySelector(".acoes-informacao");
    const horario = document.getElementById("horario");

    acoesInformacao.addEventListener("click", function () {

        if (horario.style.display === "block") {

            horario.style.display = "none";
            acoesInformacao.textContent = "Ver horários";

        } else {

            horario.style.display = "block";
            horario.textContent = "Segunda a Domingo: 12h às 22h";
            acoesInformacao.textContent = "Ocultar horários";

        }

    });

});