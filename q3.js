function filtrarPares(numeros) {
  const pares = numeros.filter(num => num % 2 === 0);
  return pares;
}

console.log(filtrarPares([1, 2, 3, 4, 5, 6]));
