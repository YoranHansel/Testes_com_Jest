function celsiusParaFahrenheit(c) {
    return resultado = (c * 9) / 5 + 32;
};

function fahrenheitParaCelsius(f) {
    return resultado = (f - 32) * 5 / 9;
};

function celsiusParaKelvin(celsius) {
    if (celsius < -273.15) {
        throw new Error("Temperatura abaixo do zero absoluto");
    }
    return celsius + 273.15;
};

module.exports = {celsiusParaFahrenheit, fahrenheitParaCelsius, celsiusParaKelvin};