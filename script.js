function atualizarHorario() {
  const agora = new Date();
  const hora = agora.getHours();
  const minutos = agora.getMinutes();
  const segundos = agora.getSeconds();

  const saudacao = document.getElementById("saudacao");
  const relogio = document.getElementById("relogio");

  let mensagem;

  if (hora < 12) {
    mensagem = "Bom dia ☀️";
    document.body.className = "manha";
  } else if (hora < 18) {
    mensagem = "Boa tarde 🌤️";
    document.body.className = "tarde";
  } else {
    mensagem = "Boa noite 🌙";
    document.body.className = "noite";
  }

  saudacao.textContent = mensagem;

  const horaFormatada =
    `${hora.toString().padStart(2, "0")}:` +
    `${minutos.toString().padStart(2, "0")}:` +
    `${segundos.toString().padStart(2, "0")}`;

  relogio.textContent = horaFormatada;
}

setInterval(atualizarHorario, 1000);
atualizarHorario();