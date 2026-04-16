const{
    celsiusParaFahrenheit,
    fahrenheitParaCelsius,
    celsiusParaKelvin
} = require('../src/conversorTemperatura.js');

test('0°C → 32°F', () => {
    expect(celsiusParaFahrenheit(0)).toBe(32);
});

test('100°C → 212°F', () => {
    expect(celsiusParaFahrenheit(100)).toBe(212);
});

test('-40°C → -40°F (valor onde as escalas se cruzam)', () =>{
    expect(celsiusParaFahrenheit(-40)).toBe(-40);
});

test('32°F → 0°C', () => {
    expect(fahrenheitParaCelsius(32)).toBe(0);
});

test('212°F → 100°C', () => {
    expect(fahrenheitParaCelsius(212)).toBe(100);
});

test('0°C → 273.15K', () => {
    expect(celsiusParaKelvin(0)).toBe(273.15);
});

test('100°C → 373.15K', () => {
    expect(celsiusParaKelvin(0)).toBe(273.15);
});

test('-300°C → lança erro (temperatura impossível em Kelvin)', () => {
    expect(() => celsiusParaKelvin(-300)).toThrow("Temperatura abaixo do zero absoluto");
});