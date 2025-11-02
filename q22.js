let contador = 0;

const botao = document.getElementById('botao');
const paragrafoContador = document.getElementById('contador');

botao.addEventListener('click', function() {
  contador++;
  paragrafoContador.textContent = contador;
});
