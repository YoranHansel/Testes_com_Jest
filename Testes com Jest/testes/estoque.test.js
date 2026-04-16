const {
    adicionarProduto,
    buscarProduto,
    resetEstoque,
    removerProduto
} = require('../src/estoque');

describe('estoque', () => {
    beforeEach(() => {
        resetEstoque(); //Limpar antes de cada teste
    });

    test('adicionar produto corretamente', () => {
        adicionarProduto('Caneta azul', 10);
        const p = buscarProduto('Caneta azul');

        expect(p).not.toBeNull();
        expect(p.quantidade).toBe(10);
    });

    test('retorna null para produto inexistente', () => {
        expect(buscarProduto('Borracha')).toBeNull();
    });

    //Teste de regreção

    test('remover produto existente', () => {
        adicionarProduto('Lápis', 5);
        removerProduto('Lápis');
        expect(buscarProduto('Lápis')).toBeNull();
    });

    test('Lança erro ao remover produto inexistente', () => {
        expect(() => removerProduto('Caderno')).toThrow('Produto não encontrado');
    });
});