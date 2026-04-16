const {
    somar,
    subtrair,
    multiplicar,
    dividir,
    exponenciacao,
    modulo
} = require('../src/calculadora.js');

describe('calculadora', () => {

    test('soma 2 + 3 = 5', () => {
        expect(somar(2,3)).toBe(5);
    });

    test('subtrai 10 - 3 = 7', () => {
        expect(subtrair(10,3)).toBe(7);
    });

    test('multiplica 4 * 5 = 20', () => {
        expect(multiplicar(4,5)).toBe(20);
    });

    test('divide 10 / 2 = 5', () => {
        expect(dividir(10,2)).toBe(5);
    });

    test('erro ao dividir por zero', () => {
        expect(() => dividir(10,0)).toThrow("Não é possível dividir por zero");
    });

    test('exponenciação 2^3 = 8', () => {
        expect(exponenciacao(2,3)).toBe(8);
    });

    test('módulo 10 % 3 = 1', () => {
        expect(modulo(10,3)).toBe(1);
    });

    test('erro ao calcular módulo por zero', () => {
        expect(() => modulo(10,0)).toThrow("Não é possível calcular o módulo por zero");
    });

});