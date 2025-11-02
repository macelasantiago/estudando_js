function fatorial(n) {
  if (n < 0) {
    return "nao existe fatorial de numero negativo";
  }

  let resultado = 1;
  for (let i = n; i > 1; i--) {
    resultado *= i;
  }
  return resultado;
}

console.log(fatorial(5));
