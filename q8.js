function ehPalindromo(str) {
  const limpa = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  const invertida = limpa.split('').reverse().join('');
  return limpa === invertida;
}

console.log(ehPalindromo("arara"));
console.log(ehPalindromo("banana"));
console.log(ehPalindromo("A man a plan a canal Panama"));
console.log(ehPalindromo("Ana"));
