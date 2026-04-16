const{
    criarPessoa,
    dobrarIdade
} = require('../src/pessoa.js');

test('toBe funciona para números', () =>{
    expect(2 + 2).toBe(4);
});

test('toBe funciona para strings', () => {
    expect('jest').toBe('jest');
});

/*test('Comparar objetos com toBe FALHA', () => {
    const p = criarPessoa('Ana', 30);
    expect(p).toBe({nome: 'Ana', idade: 30});
});*/

test('comparar objetos com toEqual Funcionando', () => {
    const p = criarPessoa('Geraldo', 40);
    expect(p).toEqual({nome: 'Geraldo', idade: 40});
});

test('Dobra a idade e retorna um objeto com a idade atualizada', () => {
    const resultado = dobrarIdade({nome: 'Jorge', idade: 25});
    expect(resultado).toEqual({nome: 'Jorge', idade: 50});
});