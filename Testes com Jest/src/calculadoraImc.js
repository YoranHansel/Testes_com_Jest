function calcularIMC(peso, altura) {
    if (peso <= 0 || altura <= 0) {
        throw new Error("Peso ou altura não podem ser menor ou igual a zero");
    }
    return peso / (altura * altura);
}

function classificarIMC(imc) {
    if (imc < 18.5) return 'Abaixo do peso';
    if (imc < 25.0) return 'Peso normal';
    if (imc < 30.0) return 'Sobrepeso';
    if (imc < 35.0) return 'Obesidade Grau I';
    if (imc < 40.0) return 'Obesidade Grau II';
    return 'Obesidade Grau III';
}

function gerarLaudo(nome, peso, altura) {
    const imc = calcularIMC(peso, altura);
    const classificacao = classificarIMC(imc);

    return {
        nome: nome,
        imc: Number(imc.toFixed(2)),
        classificacao: classificacao
    };
}

module.exports = { calcularIMC, classificarIMC, gerarLaudo };