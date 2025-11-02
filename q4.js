function maiorNumero(array) {
  if (array.length === 0) {
    return undefined;
  }
  return Math.max(...array);
}

console.log(maiorNumero([5, 2, 9, 1, 7])); 
console.log(maiorNumero([-3, -1, -8]));    
console.log(maiorNumero([]));
