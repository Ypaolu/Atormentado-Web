function mapearHomebrew(chaveId, categoria, hbDados, contexto = 'usuario') {
    return {
        id_doc: chaveId,
        categoria_origem: categoria,
        nome: hbDados.nome || 'Sem nome',
        tipo: hbDados.tipo || (categoria.charAt(0).toUpperCase() + categoria.slice(1)),
        descricao: hbDados.descricao || '',
        id: hbDados.id || '',
        
        publico: contexto === 'usuario' ? (hbDados.publico || false) : null,
        visivel: contexto === 'campanha' ? (hbDados.visivel || false) : null,

        tag: hbDados.tag || '',
        devotos: hbDados.devotos || [],
        obrigacoes: hbDados.obrigacoes || '',
        poderes: hbDados.poderes || [],
        habilidades: hbDados.habilidades || [],
        mana: hbDados.mana || 0,
        periciasOpcionais: hbDados.periciasOpcionais || [],
        periciasTreinadas: hbDados.periciasTreinadas || [],
        proficiencias: hbDados.proficiencias || [],
        qntPericias: hbDados.qntPericias || 0,
        vidaInicial: hbDados.vidaInicial || 0,
        vidaNivel: hbDados.vidaNivel || 0,
        categoria: hbDados.categoria || '',
        categoriaItem: hbDados.categoriaItem || '',
        categoriaArma: hbDados.categoriaArma || '',
        categoriaArmadura: hbDados.categoriaArmadura || '',
        espaco: hbDados.espaco || 0,
        alcance: hbDados.alcance || '',
        bonus: hbDados.bonus || 0,
        dano: hbDados.dano || '',
        dano2: hbDados.dano2 || '',
        dano3: hbDados.dano3 || '',
        danoSecundario: hbDados.danoSecundario || '',
        empunhadura: hbDados.empunhadura || '',
        equipado: hbDados.equipado || false,
        margemAmeaca: hbDados.margemAmeaca || 20,
        multiplicador: hbDados.multiplicador || 2,
        proposito: hbDados.proposito || '',
        tipoDano: hbDados.tipoDano || '',
        periciaDiferente: hbDados.periciaDiferente || '',
        somaAtributo: hbDados.somaAtributo || '',
        melhorias: hbDados.melhorias || [],
        encantamentos: hbDados.encantamentos || [],
        bonusDefesa: hbDados.bonusDefesa || 0,
        penalidadeArmadura: hbDados.penalidadeArmadura || 0,
        quantidade: hbDados.quantidade || 0,
        alvo: hbDados.alvo || '',
        area: hbDados.area || '',
        circulo: hbDados.circulo || '1°',
        classificacao: hbDados.classificacao || 'Arcana',
        duracao: hbDados.duracao || 'Cena',
        efeito: hbDados.efeito || '',
        escola: hbDados.escola || 'Abjuração',
        execucao: hbDados.execucao || 'Padrão',
        resistencia: hbDados.resistencia || 'Nenhuma',
        resistenciaQntd: hbDados.resistenciaQntd || 'Parcial',
        beneficios: hbDados.beneficios || [],
        bonusAtributos: hbDados.bonusAtributos || {},
        deslocamento: hbDados.deslocamento || '9m',
        tamanho: hbDados.tamanho || 'Médio',
    };
}

const melhoriasDisponiveis = [
  {
    id: "ajustada",
    nome: "Ajustada",
    descricao: "O item tem a sua penalidade de armadura diminuída em 1.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: { campo: "penalidadeArmadura", operacao: "subtracao", valor: 1 }
  },
  {
    id: "certeira",
    nome: "Certeira",
    descricao: "A arma fornece +1 nos testes de ataque.",
    tiposPermitidos: ["Armas"],
    automa: { campo: "bonus", operacao: "soma", valor: 1 }
  },
  {
    id: "cruel",
    nome: "Cruel",
    descricao: "Ela fornece +1 nas rolagens de dano.",
    tiposPermitidos: ["Armas"],
    automa: { campo: "danoSecundario", operacao: "concatenacao", valor: 1 }
  },
  {
    id: "macica",
    nome: "Maciça",
    descricao: "O multiplicador de crítico da arma aumenta em 1 ponto. Uma arma não pode ser maciça e precisa.",
    tiposPermitidos: ["Armas"],
    automa: { campo: "multiplicador", operacao: "soma", valor: 1 }
  },
  {
    id: "precisa",
    nome: "Precisa",
    descricao: "A margem de ameaça aumenta em 1 ponto. Uma arma não pode ser precisa e maciça.",
    tiposPermitidos: ["Armas"],
    automa: { campo: "margemAmeaca", operacao: "subtracao", valor: 1 }
  }
];

module.exports = { 
    mapearHomebrew, 
    melhoriasDisponiveis 
};