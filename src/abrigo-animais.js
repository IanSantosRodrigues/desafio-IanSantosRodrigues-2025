//Banco de dados com as infos dos animais e itens válidos
const ANIMAL_DATA = {
  'Rex': { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
  'Mimi': { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
  'Fofo': { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
  'Zero': { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
  'Bola': { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
  'Bebe': { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
  'Loco': {
    tipo: 'jabuti',
    brinquedos: ['SKATE', 'RATO'],
    ordemNaoImporta: true,
    precisaCompanhia: true
  }
};

const ANIMAL_DB = {
  ANIMAIS: ANIMAL_DATA,
  LISTA_ANIMAIS_VALIDOS: Object.keys(ANIMAL_DATA),
  LISTA_BRINQUEDOS_VALIDOS: ['RATO', 'BOLA', 'LASER', 'NOVELO', 'CAIXA', 'SKATE']
};

class AbrigoAnimais {
  // Validação se a lista não tem duplicados e se só tem itens válidos
  _validaLista(listaParaValidar, listaDeValidos) {
    // Verifica duplicados
    if (new Set(listaParaValidar).size !== listaParaValidar.length) {
      return false;
    }
    // Verifica se todos os itens são válidos
    const itensValidos = new Set(listaDeValidos);
    for (const item of listaParaValidar) {
      if (!itensValidos.has(item)) {
        return false;
      }
    }
    return true;
  }

  // Verifica se a pessoa tem os brinquedos na ordem certa
  _temBrinquedosNaOrdem(brinquedosDesejados, brinquedosPessoa) {
    let indiceDesejado = 0;
    for (const brinquedo of brinquedosPessoa) {
      if (brinquedo === brinquedosDesejados[indiceDesejado]) {
        indiceDesejado++;
      }
      if (indiceDesejado === brinquedosDesejados.length) {
        return true; // encontrou todos os brinquedos na ordem
      }
    }
    return false;
  }

  // Valida se a pessoa pode adotar o animal
  _podeAdotar(nomeAnimal, brinquedosPessoa, adocoesAnteriores) {
    const animal = ANIMAL_DB.ANIMAIS[nomeAnimal];
    if (!animal) return false;

    const brinquedosDesejados = animal.brinquedos;

    // Regra - Loco precisa de companhia
    if (animal.precisaCompanhia && adocoesAnteriores === 0) {
      return false;
    }

    // Regra - Loco não se importa com a ordem
    if (animal.ordemNaoImporta) {
      return brinquedosDesejados.every(b => brinquedosPessoa.includes(b));
    }

    // Regra padrão - ordem importa
    return this._temBrinquedosNaOrdem(brinquedosDesejados, brinquedosPessoa);
  }

  // Função principal
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const animaisDesejados = ordemAnimais ? ordemAnimais.split(',') : [];
    const brinquedos1 = brinquedosPessoa1 ? brinquedosPessoa1.split(',') : [];
    const brinquedos2 = brinquedosPessoa2 ? brinquedosPessoa2.split(',') : [];

    // Primeiro valida brinquedos
    if (
      !this._validaLista(brinquedos1, ANIMAL_DB.LISTA_BRINQUEDOS_VALIDOS) ||
      !this._validaLista(brinquedos2, ANIMAL_DB.LISTA_BRINQUEDOS_VALIDOS)
    ) {
      return { erro: 'Brinquedo inválido' };
    }

    // Depois valida animais
    if (!this._validaLista(animaisDesejados, ANIMAL_DB.LISTA_ANIMAIS_VALIDOS)) {
      return { erro: 'Animal inválido' };
    }

    // Lógica principal
    let adocoesPessoa1 = 0;
    let adocoesPessoa2 = 0;
    const resultados = [];

    for (const nomeAnimal of animaisDesejados) {
      const podePessoa1 =
        adocoesPessoa1 < 3 &&
        this._podeAdotar(nomeAnimal, brinquedos1, adocoesPessoa1);
      const podePessoa2 =
        adocoesPessoa2 < 3 &&
        this._podeAdotar(nomeAnimal, brinquedos2, adocoesPessoa2);

      let donoFinal = 'abrigo';

      if (podePessoa1 && !podePessoa2) {
        donoFinal = 'pessoa 1';
        adocoesPessoa1++;
      } else if (!podePessoa1 && podePessoa2) {
        donoFinal = 'pessoa 2';
        adocoesPessoa2++;
      }
      // Se ambos podem ou nenhum pode → abrigo

      resultados.push(`${nomeAnimal} - ${donoFinal}`);
    }

    // Ordena alfabeticamente
    resultados.sort();
    return { lista: resultados };
  }
}

export { AbrigoAnimais as AbrigoAnimais };