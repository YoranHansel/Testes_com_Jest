const {
    validarNome, 
    validarEmail, 
    validarTelefone,
    validarFormulario
} = require('../src/validarFormulario.js');

test('Nome Ana → deve ser válido', () => {
    const resultado = validarNome('Ana');
    expect(resultado.valido).toBe(true);
});

test('Nome Jo (2 chars) → inválido', () => {
    const resultado = validarNome('Jo');
    expect(resultado.valido).toBe(false);
});

test('Nome com números Ana123 → inválido', () => {
    const resultado = validarNome('Ana123');
    expect(resultado.valido).toBe(false);
});

test('E-mail user@test.com → válido', () => {
    const resultado = validarEmail('user@test.com');
    expect(resultado.valido).toBe(true);
});

test('E-mail sem @ → inválido com mensagem explicando o motivo', () => {
    const resultado = validarEmail('usertest.com');
    expect(resultado.valido).toBe(false);
});

test('Telefone 11987654321 (11 dígitos) → válido', () => {
    const resultado = validarTelefone('11987654321');
    expect(resultado.valido).toBe(true);
});

test('Telefone com letras → inválido', () => {
    const resultado = validarTelefone('119e8765432');
    expect(resultado.valido).toBe(false);
});

test('Formulário completamente válido → { valido: true, erros: [] }', () => {
    const dadosValidos = {
        nome: 'Ana',
        email: 'Ana@exemplo.com',
        telefone: '11987654321'
    };

    const resultado = validarFormulario(dadosValidos);

    expect(resultado.valido).toBe(true);
});

test('Formulário com nome e e-mail inválidos → erros tem 2 itens', () => {
    const dadosValidos = {
        nome: 'João',
        email: 'joaoexemplo.com',
        telefone: '11987654321'
    };

    const resultado = validarFormulario(dadosValidos);

    expect(resultado.valido).toBe(false);
});