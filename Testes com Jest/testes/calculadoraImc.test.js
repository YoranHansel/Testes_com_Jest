const {
    calcularIMC,
    classificarIMC,
    gerarLaudo
} = require('../src/calculadoraImc.js');

test('Peso 70kg, altura 1.75m → IMC ≈ 22.86', () => {
    expect(calcularIMC(70, 1.75)).toBeCloseTo(22.86, 1);
});

test('Peso ou altura zero → lança erro', () => {
    expect(() => calcularIMC(0, 1.75)).toThrow("Peso ou altura não podem ser menor ou igual a zero");
});

test('IMC 17 → abaixo do peso', () => {
    // Corrigido: classificarIMC recebe apenas o IMC
    const imc = calcularIMC(55, 1.81); 
    expect(classificarIMC(imc)).toBe("Abaixo do peso");
});

test('IMC 22 -> peso normal', () => {
    const imc = calcularIMC(71, 1.80);
    expect(classificarIMC(imc)).toBe("Peso normal");
});

test('IMC 27 → sobrepeso', () => {
    const imc = calcularIMC(78, 1.70);
    expect(classificarIMC(imc)).toBe("Sobrepeso");
});

test('IMC 35 → obesidade', () => {
    const imc = calcularIMC(89, 1.60);
    expect(classificarIMC(imc)).toBe("Obesidade Grau I");
});

test('IMC exatamente 18.5 → peso normal', () => {
    expect(classificarIMC(18.5)).toBe("Peso normal");
});

test('IMC exatamente 25.0 → sobrepeso', () => {
    expect(classificarIMC(25.0)).toBe("Sobrepeso");
});

test('Laudo de João com 80kg/1.70m deve retornar Sobrepeso', () => {
    const resultado = gerarLaudo('João', 80, 1.70);
    expect(resultado.nome).toBe('João');
    expect(resultado.imc).toBe(27.68);
    expect(resultado.classificacao).toBe("Sobrepeso"); 
});