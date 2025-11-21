const numero = Math.floor(Math.random() * 10) + 1;
let tentativas = 0;

document.getElementById("form").onsubmit = e => {
  e.preventDefault();
  tentativas++;
  const p = +e.target.palpite.value;
  const res = document.getElementById("resultado");

  if (p === numero) {
    res.innerHTML = `<div class="alert alert-success">PARABÉNS! Acertou em ${tentativas} tentativa(s)! Era o ${numero}</div>
    <button class="btn btn-success" onclick="location.reload()">Jogar de novo</button>`;
  } else {
    res.innerHTML = `<div class="alert alert-danger">Errado! É ${p < numero ? "MAIOR" : "MENOR"}!</div>`;
  }
  e.target.palpite.value = "";
};