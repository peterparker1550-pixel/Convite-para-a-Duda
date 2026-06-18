let programaEscolhido = "";
function irParaTela(numeroTela) {
   
    const telas = document.querySelectorAll('.tela');

    telas.forEach(tela => {
        tela.classList.remove('ativa');
    });

    document
        .getElementById(`tela${numeroTela}`)
        .classList.add('ativa');
}function validarDataHorario() {

    const data = document.getElementById("data").value;
    const horario = document.getElementById("horario").value;

    const erroData = document.getElementById("erroData");
    const erroHorario = document.getElementById("erroHorario");

    erroData.style.display = "none";
    erroHorario.style.display = "none";

    let possuiErro = false;

    if (!data) {
        erroData.innerText =
            "⚠️ Algo me diz que tem alguma coisa errada, Duda.";
        erroData.style.display = "block";
        possuiErro = true;
    }

    if (!horario) {
        erroHorario.innerText =
            "⚠️ Algo me diz que tem alguma coisa errada, Duda.";
        erroHorario.style.display = "block";
        possuiErro = true;
    }

    if (possuiErro) return;

    irParaTela(4);
}function escolherSorvete() {

    programaEscolhido = "Comer Sorvete";

    irParaTela(6);
}

function escolherOutraIdeia() {

    programaEscolhido = "Tenho outra ideia";

    irParaTela(5);
}function enviarWhatsApp() {

    const data = document.getElementById("data").value;
    const horario = document.getElementById("horario").value;
    const ideia = document.getElementById("ideia").value;

    let mensagem = "";

    if (programaEscolhido === "Sorvete") {

        mensagem =
`Oiiii! 

Aceito sair com você!!! 

 Data: ${data}
 Horário: ${horario}

 Vamos tomar sorvete!

Mal posso esperar `;

    } else {

        mensagem =
`Oiiiii! 

Aceito sair com você!!! 

 Data: ${data}
 Horário: ${horario}

 Minha ideia:
${ideia}

Mal posso esperar `;

    }

    window.open(
        `https://wa.me/5561991954106?text=${encodeURIComponent(mensagem)}`,
        "_blank"
    );
}