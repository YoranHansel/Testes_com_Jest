function criarPessoa(nome, idade) {
    return {nome, idade}
};

function dobrarIdade(pessoa) {
    return {...pessoa, idade: pessoa.idade * 2}
};

module.exports = {criarPessoa, dobrarIdade};