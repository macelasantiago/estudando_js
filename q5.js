const usuario = {
  nome: "Marcela",
  idade: 21,
  email: "marcela@gmail.com"
};

function formatarUsuario(usuario) {
  return `Nome: ${usuario.nome}, Idade: ${usuario.idade}`;
}

console.log(formatarUsuario(usuario));
