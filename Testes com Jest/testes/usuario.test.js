const { validarEmail, criarUsuario } = require('../src/usuario.js');

//Teste unitário

describe('validarEmail', () => {
    test('Aceita email válido', () => {
        expect(validarEmail('ana@gmail.com')).toBeTruthy();
    });
    test('Rejeita email sem @', () => {
        expect(validarEmail('anagmail.com')).toBeFalsy();
    });
    test('Rejeita email sem .', () => {
        expect(validarEmail('ana@gmailcom')).toBeFalsy();
    });
});

//Teste de integração

describe('criarUsuario', () => {
    test('Criar usuário com dados válidos', () => {
        const usuario = criarUsuario('Ana', 'ana@gmail.com');
        expect(usuario.nome).toBe('Ana');
        expect(usuario.ativo).toBe(true);
        expect(usuario.email).toContain('@');
        expect(usuario.email).toContain('.');
        expect(usuario.id).toBeDefined();
        expect(usuario.criadoEm).toBeDefined();
    });

    test('Lança erro para email inválido', () => {
      expect(() => criarUsuario('Bob', 'bobmail.com')).toThrow("Email inválido");
    });
});