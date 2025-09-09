import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais', () => {

  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
    expect(resultado.lista[0]).toBe('Fofo - abrigo');
    expect(resultado.lista[1]).toBe('Rex - pessoa 1');
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');

    expect(resultado.lista[0]).toBe('Bola - abrigo');
    expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
    expect(resultado.lista[2]).toBe('Mimi - abrigo');
    expect(resultado.lista[3]).toBe('Rex - abrigo');
    expect(resultado.lista.length).toBe(4);
    expect(resultado.erro).toBeFalsy();
  });

  test('Deve rejeitar animal duplicado na lista', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA', 'LASER', 'Mimi,Fofo,Mimi');
    expect(resultado.erro).toBe('Animal inválido');
  });

  test('Deve rejeitar brinquedo inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,PEDRA', 'LASER', 'Mimi');
    expect(resultado.erro).toBe('Brinquedo inválido');
  });

  test('Deve rejeitar brinquedo duplicado na lista de uma pessoa', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,RATO,BOLA', 'LASER', 'Rex');
    expect(resultado.erro).toBe('Brinquedo inválido');
  });

  test('Deve permitir adoção do Loco se a pessoa já tiver outro animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA,SKATE', '', 'Rex,Loco');
    expect(resultado.lista).toEqual(['Loco - pessoa 1', 'Rex - pessoa 1']);
  });

  test('Deve negar adoção do Loco se a pessoa não tiver companhia', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,SKATE', '', 'Loco');
    expect(resultado.lista).toEqual(['Loco - abrigo']);
  });

  test('Deve negar adoção do Loco por falta de brinquedo, mesmo com companhia', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA', '', 'Rex,Loco');
    expect(resultado.lista).toContain('Rex - pessoa 1');
    expect(resultado.lista).toContain('Loco - abrigo');
  });

  test('Deve negar a quarta adoção para a mesma pessoa devido ao limite de 3 animais', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA,LASER', '', 'Rex,Mimi,Zero,Fofo');
    expect(resultado.lista).toContain('Rex - pessoa 1');
    expect(resultado.lista).toContain('Mimi - pessoa 1');
    expect(resultado.lista).toContain('Zero - pessoa 1');
    expect(resultado.lista).toContain('Fofo - abrigo');
  });

  test('Deve rejeitar brinquedo inválido apenas para a segunda pessoa', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA', 'LASER,PEDRA', 'Rex');
    expect(resultado.erro).toBe('Brinquedo inválido');
  });

  // 🔹 Testes extras para cobrir 100%
  test('Deve negar adoção do Loco sem brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('', '', 'Loco');
    expect(resultado.lista).toEqual(['Loco - abrigo']);
  });

  test('Deve negar adoção de Rex sem brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('', '', 'Rex');
    expect(resultado.lista).toEqual(['Rex - abrigo']);
  });

  test('Deve negar adoção se animal não existe no banco (podeAdotar)', () => {
    const abrigo = new AbrigoAnimais();
    const pode = abrigo._podeAdotar('Fantasma', ['RATO'], 0);
    expect(pode).toBe(false);
  });

  test('Deve negar adoção se os brinquedos estiverem na ordem errada', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,RATO', '', 'Rex');
    expect(resultado.lista).toEqual(['Rex - abrigo']);
  });

  test('Deve retornar uma lista vazia se nenhum animal for fornecido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA', 'LASER', '');
    expect(resultado.lista).toEqual([]);
  });
});