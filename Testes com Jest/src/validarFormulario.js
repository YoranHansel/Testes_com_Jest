function validarNome(nome) {
  const regexNome = /^[A-Za-zÀ-ÖØ-öø-ÿ\s]{3,}$/;
  const valido = regexNome.test(nome.trim());

  return {
    valido: valido,
    mensagem: valido ? 'Nome válido.' : 'O nome deve ter pelo menos 3 caracteres e conter apenas letras.'
  };
}

function validarEmail(email) {
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const valido = regexEmail.test(email);

  return {
    valido: valido,
    mensagem: valido ? 'E-mail válido.' : 'Insira um e-mail válido (ex: usuario@dominio.com).'
  };
}

function validarTelefone(tel) {
  const contemApenasNumeros = /^\d+$/.test(tel);
  const tamanhoCorreto = tel.length >= 10 && tel.length <= 11;
  
  const valido = contemApenasNumeros && tamanhoCorreto;

  return {
    valido: valido,
    mensagem: valido ? 'Telefone válido.' : 'O telefone deve conter apenas entre 10 e 11 dígitos numéricos.'
  };
}

function validarFormulario(dados) {
  const erros = [];
  const resNome = validarNome(dados.nome || '');
  const resEmail = validarEmail(dados.email || '');
  const resTelefone = validarTelefone(dados.telefone || '');

  if (!resNome.valido) erros.push(resNome.mensagem);
  if (!resEmail.valido) erros.push(resEmail.mensagem);
  if (!resTelefone.valido) erros.push(resTelefone.mensagem);

  return {
    valido: erros.length === 0,
    erros: erros
  };
}

module.exports = { validarNome, validarEmail, validarTelefone, validarFormulario };