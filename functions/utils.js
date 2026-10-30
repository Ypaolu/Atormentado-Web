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
        dano: hbDados.dano || hbDados.dano1 ||'',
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
        tipoDivindade: hbDados.tipoDivindade || 'Maior',
        aprimoramentos: hbDados.aprimoramentos || [],
        poderesClasse: hbDados.poderesClasse || []
    };
}

const melhoriasDisponiveis = [
  {
    id: "ajustada",
    nome: "Ajustada",
    descricao: "O item tem a sua penalidade de armadura diminuída em 1.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: [{ campo: "penalidadeArmadura", operacao: "subtracao", valor: 1 }]
  },
{
    id: "aprimorado",
    nome: "Aprimorado",
    descricao: "Esta melhoria só pode ser aplicada a uma ferramenta ou vestuário que modifique uma perícia (reduza uma penalidade ou forneça um bônus) e fornece um bônus de +1 nessa perícia (ou aumenta o bônus fornecido em +1). Por exemplo, uma maleta de medicamentos aprimorada fornece +1 em Cura e uma luva de pelica aprimorada fornece +2 em Ladinagem.",
    tiposPermitidos: ["Gerais.Vestuários"],
    automa: [{ }]
  },
{
    id: "atroz",
    nome: "Atroz",
    descricao: "Ela fornece +2 nas rolagens de dano.",
    tiposPermitidos: ["Armas"],
    automa: [{ campo: "danoSecundario", operacao: "concatenacao", valor: 2 }]
  },
{
    id: "balistico",
    nome: "Balístico",
    descricao: "Quando faz um ataque com o escudo, você pode ativar o mecanismo e gastar uma bala para aumentar o dano do escudo em +2d6. Esta melhoria só pode ser aplicada em escudos. Ela tem espaço para 2 balas e recarregá-la exige uma ação completa e o gasto das balas. Pré-requisito: reforçado.",
    tiposPermitidos: ["Escudos"],
    automa: []
  },
{
    id: "banhadoOuro",
    nome: "Banhado a Ouro",
    descricao: "Fornece +2 em Diplomacia. O mestre pode mudar o bônus para uma penalidade de –2 contra pessoas que desprezam ostentação. Além disso, pode atrair a cobiça de ladrões.",
    tiposPermitidos: [],
    automa: []
  },
{
    id: "brasonado",
    nome: "Brasonado",
    descricao: "O item é estampado com o brasão da guilda, loja ou casa comercial famosa que o fabricou ou vendeu, de forma muito proeminente, quase como um anúncio. Quando faz seu primeiro teste de de Diplomacia para mudar atitude em uma cena, você pode substituí-lo por um teste de outra perícia na qual o item forneça bônus (mas apenas com pessoas que admiram ostentação, a critério do mestre). Um item não pode ser brasonado e discreto.",
    tiposPermitidos: ["Gerais.Ferramentas", "Gerais.Vestuários"],
    automa: []
  },
{
    id: "canalizador",
    nome: "Canalizador",
    descricao: "O máximo de PM que você pode gastar em magias aumenta em +1.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "canonico",
    nome: "Canônico",
    descricao: "O item possui inscrições sagradas referentes a uma divindade específica. Se você for devoto dessa divindade, a CD de suas habilidades mágicas aumenta em +1.",
    tiposPermitidos: [],
    automa: []
  },
  {
    id: "certeira",
    nome: "Certeira",
    descricao: "A arma fornece +1 nos testes de ataque.",
    tiposPermitidos: ["Armas"],
    automa: [{ campo: "bonus", operacao: "soma", valor: 1 }]
  },
  {
    id: "conduite",
    nome: "Conduíte",
    descricao: "O custo para usar o poder Abençoar Arma nela é reduzido em –1 PM.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "cravejadoGemas",
    nome: "Cravejado de Gemas",
    descricao: "Fornece +2 em Enganação. Assim como um item banhado a ouro, um item cravejado de gemas pode atrair a cobiça de ladrões.",
    tiposPermitidos: [],
    automa: []
  },
  {
    id: "cruel",
    nome: "Cruel",
    descricao: "Ela fornece +1 nas rolagens de dano.",
    tiposPermitidos: ["Armas"],
    automa: [{ campo: "danoSecundario", operacao: "concatenacao", valor: 1 }]
  },
  {
    id: "delicada",
    nome: "Delicada",
    descricao: "Esta melhoria só pode ser aplicada a armaduras pesadas e permite que o personagem aplique 1 ponto de sua Destreza na Defesa (ou de outro atributo, caso o utilize em vez de Des). Uma armadura não pode ser delicada e reforçada.",
    tiposPermitidos: ["Armaduras"],
    automa: []
  },
  {
    id: "devotado",
    nome: "Devotado",
    descricao: "Escolha um poder concedido com custo em PM. Esse custo é reduzido em –1. Pré-requisito: Inscrito.",
    tiposPermitidos: [],
    automa: []
  },
  {
    id: "diligente",
    nome: "Diligente",
    descricao: "Reduz o custo do poder Prece de Combate em –1 PM.",
    tiposPermitidos: ["Armaduras", "Escudos", "Gerais.Ferramentas", "Gerais.Vestuários"],
    automa: []
  },
  {
    id: "discreto",
    nome: "Discreto",
    descricao: "O item ocupa –1 espaço (mínimo 1) e fornece +5 em testes de Ladinagem para ser ocultado.",
    tiposPermitidos: [],
    automa: []
  },
  {
    id: "deslumbrante",
    nome: "Deslumbrante",
    descricao: "A CD para resistir às suas habilidades baseadas em Carisma aumenta em +1. Só pode ser aplicada em armaduras e vestuários. Pré-requisito: banhado a ouro ou cravejado de gemas.",
    tiposPermitidos: [],
    automa: []
  },
{
    id: "energetico",
    nome: "Energético",
    descricao: "Suas magias que causam dano causam +1d6 pontos de dano do mesmo de tipo.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
  {
    id: "equilibrada",
    nome: "Equilibrada",
    descricao: "Ela fornece +2 em testes de manobras (desarmar, quebrar etc.).",
    tiposPermitidos: ["Armas"],
    automa: []
  },
  {
    id: "espinhosa",
    nome: "Espinhosa",
    descricao: "Se o usuário agarrar ou for agarrado por uma criatura, causa dano de perfuração nesta criatura igual a sua Força. O dano é causado quando a manobra é feita e no início de cada turno do personagem, enquanto ela for mantida.",
    tiposPermitidos: ["Armaduras"],
    automa: []
  },
  {
    id: "espinhoso",
    nome: "Espinhoso",
    descricao: "Aumenta o dano de um ataque com escudo em um passo.",
    tiposPermitidos: ["Escudos"],
    automa: []
  },
  {
    id: "farpada",
    nome: "Farpada",
    descricao: "Uma criatura atingida por um acerto crítico da arma fica sangrando e sofre –5 em testes de Constituição para remover essa condição até o fim da cena. Só pode ser aplicada em armas de corte ou perfuração. Pré-requisito: cruel.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
  {
    id: "fosforo",
    nome: "Fósforo",
    descricao: "A munição possui uma pequena carga de pó incandescente que a deixa mais leve (seu dano diminui em um passo). Entretanto, quando atinge o alvo, ela irrompe em um lampejo luminoso momentâneo que o deixa ofuscado por 1 rodada.",
    tiposPermitidos: ["Munições"],
    automa: []
  },
 {
    id: "guarda",
    nome: "Guarda",
    descricao: "Fornece +1 na Defesa e em testes contra manobras. Só pode ser aplicada em armas corpo a corpo.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
  {
    id: "harmonizada",
    nome: "Harmonizada",
    descricao: "Escolha uma habilidade ativada ao se fazer um ataque ou usar a ação agredir e que custe pontos de mana. Esta habilidade tem seu custo em PM reduzido em –1 se utilizada com esta arma. Pré-requisito: outra melhoria qualquer.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
  {
    id: "harmonizado",
    nome: "Harmonizado",
    descricao: "Escolha uma magia. Seu custo diminui em –1 PM. Você pode mudar a magia afetada pelo item com um ritual que exige um dia e T$ 100 em ingredientes.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
  {
    id: "incendiaria",
    nome: "Incendiária",
    descricao: "A munição causa +1 ponto de dano de fogo e, se acertar por 5 ou mais, deixa o alvo em chamas.",
    tiposPermitidos: ["Munições"],
    automa: []
  },
  {
    id: "injecaoAlquimica",
    nome: "Injeção Alquímica",
    descricao: "Um ataque que acerte causa seu dano normal e libera uma carga de um preparado (como ácido ou fogo alquímico) ou de água benta, que atinge o alvo automaticamente. A melhoria tem espaço para 2 doses. Carregá-la exige uma ação completa e o gasto dos itens com os quais você quiser carregá-la.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
  {
    id: "injetora",
    nome: "Injetora",
    descricao: "Você pode gastar uma ação de movimento para acionar o mecanismo e ingerir uma dose de um preparado ou poção. A melhoria tem espaço para 1 dose. Carregá-la exige uma ação completa e o gasto da dose.",
    tiposPermitidos: ["Armaduras"],
    automa: []
  },
 {
    id: "inscrito",
    nome: "Inscrito",
    descricao: "O item possui inscrições religiosas de uma divindade específica e conta como um símbolo sagrado desse deus (inclusive fornecendo o bônus de +1 em testes de resistência).",
    tiposPermitidos: ["Armaduras", "Escudos", "Gerais.Ferramentas", "Gerais.Vestuários"],
    automa: []
  },
  {
    id: "macabro",
    nome: "Macabro",
    descricao: "Fornece +2 em Intimidação, mas impõe uma penalidade de –2 em Diplomacia.",
    tiposPermitidos: [],
    automa: []
  },
  {
    id: "macica",
    nome: "Maciça",
    descricao: "O multiplicador de crítico da arma aumenta em 1 ponto. Uma arma não pode ser maciça e precisa.",
    tiposPermitidos: ["Armas"],
    automa: [{ campo: "multiplicador", operacao: "soma", valor: 1 }]
  },
  {
    id: "materialEspecial",
    nome: "Material Especial",
    descricao: "Cada material fornece um benefício, cumulativo com outros benefícios de melhorias, mas possui um preço adicional que deve ser pago além do preço da melhoria.",
    tiposPermitidos: ["Armas", "Armaduras", "Escudos", "Gerais.Esotéricos"],
    automa: []
  },
  {
    id: "miraTelescopica",
    nome: "Mira Telescópica",
    descricao: "Aumenta o alcance da arma em uma categoria (de curto para médio, de médio para longo) e o alcance da habilidade Ataque Furtivo para médio. Esta melhoria só pode ser aplicada em armas de disparo (exceto fundas).",
    tiposPermitidos: ["Armas"],
    automa: [{ 
        campo: "alcanceArmaSelect",        
	operacao: "avanca_select", 
        valor: 1
    }]
  },
  {
    id: "poderoso",
    nome: "Poderoso",
    descricao: "A CD para resistir a suas magias aumenta em +1.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "polida",
    nome: "Polida",
    descricao: "Em ambientes iluminados, o bônus de Defesa do item aumenta em +5, mas apenas na primeira rodada de combate — após isso, os inimigos se acostumam ao reflexo.",
    tiposPermitidos: ["Armaduras"],
    automa: []
  },
{
    id: "potencializador",
    nome: "Potencializador",
    descricao: "O máximo de PM que você pode gastar em magias  aumenta em +2. Pré-requisito: canalizador.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
  {
    id: "precisa",
    nome: "Precisa",
    descricao: "A margem de ameaça aumenta em 1 ponto. Uma arma não pode ser precisa e maciça.",
    tiposPermitidos: ["Armas"],
    automa: [{ campo: "margemAmeaca", operacao: "subtracao", valor: 1 }]
  },
  {
    id: "pressurizada",
    nome: "Pressurizada",
    descricao: "Você pode gastar uma ação completa para puxar o pistão e pressurizar a câmara. Quando faz um ataque com a arma, se ela estiver pressurizada, você pode descarregar a pressão para aumentar o impacto do golpe. Se fizer isso, você recebe +2 no teste de ataque e na rolagem de dano. Esta melhoria só pode ser aplicada a armas corpo a corpo de impacto e armas de fogo.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
 {
    id: "prudente",
    nome: "Prudente",
    descricao: "Se estiver usando a regra opcional Falhas Críticas, uma vez por dia você pode rolar duas vezes na Tabela e escolher o resultado que preferir.",
    tiposPermitidos: ["Armaduras"],
    automa: []
  },
  {
    id: "pungente",
    nome: "Pungente",
    descricao: "Fornece +2 nos testes de ataque. Pré-requisito: Certeira.",
    tiposPermitidos: ["Armas"],
    automa: [{ campo: "bonus", operacao: "soma", valor: 2 }]
  },
{
    id: "reforcada",
    nome: "Reforçada",
    descricao: "O bônus na Defesa e a penalidade de armadura do item aumentam em 1. Um item não pode ser reforçado e delicado.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: [
{ campo: "bonusDefesa", operacao: "soma", valor: 1 },
{ campo: "penalidadeArmadura", operacao: "soma", valor: -1 }
]
  },
{
    id: "selada",
    nome: "Selada",
    descricao: "Fornece +1 em testes de resistência, mas só pode ser aplicado em armaduras pesadas.",
    tiposPermitidos: ["Armaduras"],
    automa: []
  },
{
    id: "sobMedida",
    nome: "Sob Medida",
    descricao: "Reduz a penalidade por armadura em 2, mas apenas para o usuário específico (para outros, comporta-se como um item ajustado). Pré-requisito: Ajustada.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: [{ campo: "penalidadeArmadura", operacao: "subtracao", valor: 2 }]
  },
{
    id: "usado",
    nome: "Usado",
    descricao: "Uma vez por dia, você pode rolar novamente um resultado 1 natural em um teste de perícia com o item. Esta melhoria não pode ser aplicada por um artesão, apenas adquirida quando o item é comprado de segunda mão.",
    tiposPermitidos: ["Gerais.Ferramentas", "Gerais.Vestuários"],
    automa: []
  },
 {
    id: "vigilante",
    nome: "Vigilante",
    descricao: "Você recebe +2 na Defesa.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },

];

const encantamentosDisponiveis = [
  {
    id: "alvorada",
    nome: "Alvorada",
    descricao: "Ela causa +1d8 de dano de luz contra mortos-vivos e criaturas com sensibilidade a luz. Uma vez por rodada, quando ataca, você pode gastar 2 PM para cegar uma criatura em alcance curto por 1 rodada (apenas uma vez por cena por criatura, Fort CD For ou Des evita).",
    tiposPermitidos: ["Armas"],
    automa: []
  },
  {
    id: "ameacadora",
    nome: "Ameaçadora",
    descricao: "A margem de ameaça da arma duplica. Por exemplo, uma espada longa ameaçadora tem margem de ameaça 17. Efeitos que duplicam a margem de ameaça são aplicados antes de quaisquer efeitos que a aumentem.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
  {
    id: "anatema",
    nome: "Anátema",
    descricao: "Quando uma criatura é atingida, a CD para resistir às habilidades mágicas dela diminui em –2 por 1 rodada.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "anticriatura",
    nome: "Anticriatura",
    descricao: "A arma é letal contra um tipo de criatura (ou uma raça de humanoides). Uma vez por rodada, quando ataca uma criatura desse tipo, você pode gastar 2 PM. Se fizer isso e acertar o ataque, causa +4d8 de dano. Para determinar o tipo de criatura aleatoriamente, role 1d6: 1) animal; 2) construto; 3) espírito; 4) monstro; 5) morto-vivo; 6) uma raça de humanoides.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "arremesso",
    nome: "Arremesso",
    descricao: "A arma pode ser arremessada em alcance curto. Caso já pudesse ser arremessada, seu alcance aumenta em uma categoria. Após o ataque, se estiver livre, a arma volta voando para você. Pegá-la é uma reação.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "assassina",
    nome: "Assassina",
    descricao: "A arma aumenta os dados de dano extra de um ataque furtivo para d8. Além disso, quando faz um Ataque Furtivo, você pode gastar 2 PM. Se fizer isso, pode rolar novamente quaisquer resultados 1 nesses dados de dano extra.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "brumosa",
    nome: "Brumosa",
    descricao: "Toda vez que você acerta um ataque com a arma, recebe camuflagem leve por 1 rodada.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "cacadora",
    nome: "Caçadora",
    descricao: "A arma persegue o alvo, anulando penalidades por camuflagem leve e total e por cober- tura leve. Caso a arma seja de ataque à distância, seu alcance também aumenta em uma categoria.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "cantante",
    nome: "Cantante",
    descricao: "Você recebe +2 em Atuação enquanto a empunha. Você pode gastar 1 PM para que você e seus aliados em alcance curto recebam +1 em testes de ataque por 1 rodada (cumulativo com outros bônus de itens).",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "ciclonica",
    nome: "Ciclônica",
    descricao: "Você recebe +2 em testes contra manobras. Além disso, uma vez por rodada, pode gastar 1 PM para criar uma rajada de vento em um cone de 9m que empurra todas as criaturas 3m na direção oposta (Fort CD For ou Des evita).",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "congelante",
    nome: "Congelante",
    descricao: "A arma causa +1d6 de dano de frio. Uma vez por rodada, quando ataca, você pode gastar 2 PM. Se fizer isso e acertar o ataque, a vítima fica enredada por uma rodada. Uma arma congelante é coberta por uma camada de gelo e névoa.",
    tiposPermitidos: ["Armas"],
    automa: [{ campo: "danoSecundario", operacao: "concatenacao", valor: '1d6' }]
  },
{
    id: "conjuradora",
    nome: "Conjuradora",
    descricao: "Um conjurador pode lançar na arma uma magia que tenha como alvo uma criatura ou que afete uma área, e quando acertar um ataque com a arma, pode descarregar a magia guardada como uma ação livre e sem pagar seu custo. Ela tem como alvo (ou como centro de sua área) a criatura ou ponto atingido pelo ataque. Uma vez que a magia seja descarregada, outra pode ser armazenada.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "corrosiva",
    nome: "Corrosiva",
    descricao: "A arma causa +1d6 de dano de ácido. Uma vez por rodada, quando ataca, você pode gastar 2 PM. Se fizer isso e acertar o ataque, a vítima sofre 4d4 pontos de dano de ácido na próxima rodada. Uma arma corrosiva exala vapores e goteja líquido tóxico.",
    tiposPermitidos: ["Armas"],
    automa: [{ campo: "danoSecundario", operacao: "concatenacao", valor: '1d6' }]
  },
{
    id: "crescente",
    nome: "Crescente",
    descricao: "Você pode gastar 2 PM para fazer a arma aumentar de tamanho até o fim de seu turno. O dano dela aumenta em um passo e o alcance aumenta em +1,5m. Este encanto só pode ser aplicado a armas de combate corpo a corpo.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "cristalina",
    nome: "Cristalina",
    descricao: "Causa +1d6 de dano de luz. Uma vez por rodada, quando ataca, você pode gastar 1 PM. Se fizer isso e acertar o ataque, a criatura atingida fica ofuscada por 1 rodada.",
    tiposPermitidos: ["Armas"],
    automa: [{ campo: "danoSecundario", operacao: "concatenacao", valor: '1d6' }]
  },
{
    id: "cronal",
    nome: "Cronal",
    descricao: "Quando ataca, você pode gastar 3 PM para rolar dois dados e usar o melhor resultado, e no próximo ataque que você sofrer até seu próximo turno, o atacante rola dois dados e usa o pior resultado. Pré-requisito: formidável.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "cuidadora",
    nome: "Cuidadora",
    descricao: "Quando você erra um ataque, recebe +2 na Defesa por 1 rodada. Uma vez por rodada, quando sofre dano, você pode gastar 2 PM para receber RD 10 contra esse dano.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "dancarina",
    nome: "Dançarina",
    descricao: "Você pode gastar uma ação de movimento e 1 PM para fazer a arma flutuar e atacar uma criatura em alcance curto a sua escolha, com as mesmas estatísticas que teria se você a estivesse empunhando. Este efeito tem duração sustentada; se parar de sustentá-lo, a arma cai no chão.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "defensora",
    nome: "Defensora",
    descricao: "A arma se movimenta para aparar ataques contra você. Você recebe +2 na Defesa.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "destruidora",
    nome: "Destruidora",
    descricao: "Se usada contra construtos e objetos (com a manobra quebrar), a arma fornece +2 no teste de ataque e causa +2d8 de dano.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "dilacerante",
    nome: "Dilacerante",
    descricao: "Quando faz um acerto crítico com a arma, você causa +10 pontos de dano.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "drenante",
    nome: "Drenante",
    descricao: "Quando você faz um acerto crítico em uma criatura viva, a criatura fica fraca e você ganha 2d10 pontos de vida temporários. Uma arma drenante emite um brilho púrpura.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "eletrica",
    nome: "Elétrica",
    descricao: "A arma causa +1d6 de dano de eletricidade. Uma vez por rodada, quando ataca, você pode gastar 2 PM. Se fizer isso e acertar o ataque, um raio atinge outra criatura em alcance curto, causando 3d8 pontos de dano de eletricidade. Uma arma elétrica emite faíscas e é coberta de arcos voltaicos.",
    tiposPermitidos: ["Armas"],
    automa: [{ campo: "danoSecundario", operacao: "concatenacao", valor: '1d6' }]
  },
{
    id: "energetica",
    nome: "Energética",
    descricao: "Ela fornece +4 em testes de ataque, ignora 20 pontos de redução de dano, converte todo o dano causado para essência e emana luz como uma tocha. Pré-requisito: formidável.",
    tiposPermitidos: ["Armas"],
    automa: [
{ campo: "bonus", operacao: "soma", valor: 4 },
{ campo: "tpDSelect", operacao: "mudar_valor", valor: "Essência" }
]
  },
{
    id: "espreitadora",
    nome: "Espreitadora",
    descricao: "Quando ataca, você pode gastar 2 PM para deixar o oponente desprevenido (apenas uma vez por cena por criatura; Von CD For ou Des evita).",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "excruciante",
    nome: "Excruciante",
    descricao: "Uma criatura viva atingida fica fraca. Se já estiver fraca, mesmo por este efeito, fica debilitada (a condição máxima que esta arma pode causar).",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "flamejante",
    nome: "Flamejante",
    descricao: "A arma causa +1d6 de dano de fogo. Uma vez por rodada, quando ataca, você pode gastar 2 PM. Se fizer isso, em vez do ataque normal você dispara uma bola de fogo contra um alvo em alcance médio. O alvo sofre 6d6 pontos de dano. Um teste de Reflexos (CD For ou Des, à sua escolha) reduz à metade. Uma arma flamejante emana chamas como uma tocha.",
    tiposPermitidos: ["Armas"],
    automa: [{ campo: "danoSecundario", operacao: "concatenacao", valor: '1d6' }]
  },
{
    id: "formidavel",
    nome: "Formidável",
    descricao: "Ela fornece +2 em testes de ataque e rolagens de dano.",
    tiposPermitidos: ["Armas"],
    automa: [
{ campo: "bonus", operacao: "soma", valor: 2 },
{ campo: "danoSecundario", operacao: "concatenacao", valor: 2 }
]
  },
{
    id: "frenetica",
    nome: "Frenética",
    descricao: "Sempre que acerta um ataque em um inimigo, você pode gastar 1 PM para receber +1 em testes de ataque e dano com ela até o fim da cena. Esse efeito é cumulativo até um máximo de +5.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "gargula",
    nome: "Gárgula",
    descricao: "Você pode gastar 2 PM para convocar uma pequena gárgula que atua como um parceiro combatente iniciante até o fim da cena.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "horrenda",
    nome: "Horrenda",
    descricao: "Você recebe +2 em Intimidação e o custo de suas habilidades de medo diminui em –1 PM.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "indignada",
    nome: "Indignada",
    descricao: "Sempre que você erra um ataque, a arma emite um grunhido irritado que o incomoda e concede um bônus de +2 no próximo teste de ataque que você fizer até o fim da cena (cumulativo com outros bônus de itens).",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "infestada",
    nome: "Infestada",
    descricao: "Sempre que você acerta um ataque em um inimigo, pode gastar 2 PM para liberar um enxame sobre ele — o alvo perde 2d6 pontos de vida por veneno e fica enjoado por 1d4 rodadas (Fort CD For ou Des evita a condição).",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "lancinante",
    nome: "Lancinante",
    descricao: "Quando faz um acerto crítico com a arma, você causa +10 pontos de dano ou, além de multiplicar os dados de dano, multiplica também quaisquer bônus numéricos, a sua escolha. Este efeito substitui o efeito de dilacerante. Pré-requisito: dilacerante.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "magnifica",
    nome: "Magnífica",
    descricao: "Ela fornece +4 em testes de ataque e rolagens de dano. Pré-requisito: formidável.",
    tiposPermitidos: ["Armas"],
    automa: [
{ campo: "bonus", operacao: "soma", valor: 4 },
{ campo: "danoSecundario", operacao: "concatenacao", valor: 4 }
]
  },
{
    id: "manafaga",
    nome: "Manáfaga",
    descricao: "Quando você acerta um ataque com a arma em um inimigo, ele deve fazer um teste de Vontade (CD For ou Des). Se ele falhar, você recebe 1 PM temporário e ele perde 1d4 PM. Pré-requisito: formidável.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "piedosa",
    nome: "Piedosa",
    descricao: "A arma causa +1d8 de dano, mas todo o dano causado é não letal. Você pode gastar 1 PM para desativar e ativar este encanto.",
    tiposPermitidos: ["Armas"],
    automa: [{ campo: "danoSecundario", operacao: "concatenacao", valor: '1d8' }]
  },
{
    id: "profana",
    nome: "Profana",
    descricao: "A arma causa +2d8 de dano contra devotos de deuses que canalizam apenas energia positiva e criaturas bondosas (a critério do mestre). Uma arma profana emite luz rubra pulsante.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "rebote",
    nome: "Rebote",
    descricao: "Sempre que você erra um ataque em um inimigo, a arma ganha uma carga de energia (até um máximo de 3 cargas). Quando você acerta um ataque, a arma gasta todas as cargas de energia — para cada carga gasta, ela causa +1d6 pontos de dano.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "reflexiva",
    nome: "Reflexiva",
    descricao: "Uma vez por rodada, quando é alvo de uma magia, você pode gastar uma quantidade de PM igual ao círculo da magia para refleti-la de volta ao conjurador. As características da magia (efeitos, CD...) se mantêm, mas você toma qualquer decisão exigida por ela. Pré-requisito: cristalina.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "ressonante",
    nome: "Ressonante",
    descricao: "Quando você acerta um ataque, pode gastar 2 PM para emitir uma onda de choque em outra criatura em alcance curto. Compare o resultado desse ataque com a Defesa da criatura. Se for suficiente para acertar a criatura, ela sofre uma quantidade de dano psíquico igual à metade do dano causado pelo ataque.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "sagrada",
    nome: "Sagrada",
    descricao: "A arma causa +2d8 de dano contra devotos de deuses que canalizam apenas energia negativa e criaturas malignas (a critério do mestre). Uma arma sagrada emite uma sutil luz pura.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "sanguinaria",
    nome: "Sanguinária",
    descricao: "Uma criatura viva atingida fica sangrando. A perda de PV por sangramento causada pela arma é cumulativa — uma criatura atingida duas vezes perde 2d6 PV por sangramento por rodada.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "sepulcral",
    nome: "Sepulcral",
    descricao: "Quando gasta PM para ativar o efeito de tumular, se você acertar o ataque, a criatura não pode recuperar pontos de vida por 1d4 rodadas. Pré-requisito: tumular.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "sombria",
    nome: "Sombria",
    descricao: "Você recebe +2 em testes de Furtividade enquanto empunha esta arma (cumulativo com outros bônus de itens) e pode lançar a magia Escuridão (se já puder lançar essa magia, seu custo diminui em –1 PM).",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "trovejante",
    nome: "Trovejante",
    descricao: "Quando você faz um acerto crítico, a vítima fica atordoada por uma rodada (apenas uma vez por cena; Fort CD For ou Des, a sua escolha, evita).",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "tumular",
    nome: "Tumular",
    descricao: "A arma causa +1d8 de dano de trevas. Uma vez por rodada, quando ataca, você pode gastar 2 PM. Se fizer isso, o bônus de dano aumenta para +2d8, mas você perde 1d8 pontos de vida. Uma arma tumular drena o calor ao redor.",
    tiposPermitidos: ["Armas"],
    automa: [{ campo: "danoSecundario", operacao: "concatenacao", valor: '1d8' }]
  },
{
    id: "vampirica",
    nome: "Vampírica",
    descricao: "Quando ataca com esta arma, você pode gastar 1 PM. Se fizer isso, ela causa +2d6 pontos de dano de trevas e você recupera vida igual ao dano de trevas que esse efeito causar.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "veloz",
    nome: "Veloz",
    descricao: "Você recebe a habilidade Ataque Extra, do guerreiro, mas só pode usá-la com esta arma. Se já a possui, em vez disso, o custo para usá-la com esta arma diminui em –1 PM.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "venenosa",
    nome: "Venenosa",
    descricao: "Uma vez por rodada, quando ataca, você pode gastar 2 PM. Se fizer isso e acertar o ataque, a vítima fica envenenada, perdendo 1d12 pontos de vida por rodada durante 3 rodadas. Uma arma venenosa verte um líquido verde e viscoso.",
    tiposPermitidos: ["Armas"],
    automa: []
  },
{
    id: "abascanto",
    nome: "Abascanto",
    descricao: "Você recebe resistência a magia +5.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "abencoado",
    nome: "Abençoado",
    descricao: "Você recebe redução de trevas 10 e +5 em testes de resistência contra efeitos de necromancia. Um item abençoado é decorado com gravuras de símbolos sagrados de deuses do Bem.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "abissal",
    nome: "Abissal",
    descricao: "Você recebe redução de ácido e fogo 10 e, uma vez por rodada, pode gastar 1 PM para causar 2d6 pontos de dano de ácido ou fogo a uma criatura adjacente.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "acrobatico",
    nome: "Acrobático",
    descricao: "Você recebe +5 em Acrobacia e ignora a penalidade de armadura do item para testes dessa perícia.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "alado",
    nome: "Alado",
    descricao: "Você pode gastar 2 PM para fazer asas emergirem de suas costas e receber deslocamento de voo 12m com duração sustentada.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "ancorada",
    nome: "Ancorada",
    descricao: "Você recebe +5 em testes de Atletismo para escalar e pode gastar 1 PM para receber deslocamento de escalada 12m com duração sustentada.",
    tiposPermitidos: ["Armaduras"],
    automa: []
  },
{
    id: "animado",
    nome: "Animado",
    descricao: "Você pode gastar uma ação de movimento e 1 PM para fazer o escudo flutuar ao seu redor até o fim da cena. Você recebe o mesmo bônus na Defesa que receberia se estivesse empunhando o escudo, mas fica com as duas mãos livres. Você só pode ser protegido por um escudo ao mesmo tempo.",
    tiposPermitidos: ["Escudos"],
    automa: []
  },
{
    id: "anulador",
    nome: "Anulador",
    descricao: "Uma vez por rodada, quando é alvo de uma magia, você pode gastar 3 PM por círculo da magia para anulá-la. Pré-requisito: abascanto.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "arboreo",
    nome: "Arbóreo",
    descricao: "Você recebe resistência a magia divina +5. Além disso, pode lançar a magia Controlar Plantas (CD Sab). Caso já conheça essa magia, o custo para lançá-la diminui em –1 PM.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "assustador",
    nome: "Assustador",
    descricao: "Você pode gastar uma ação de movimento e 2 PM para gerar uma onda de medo. Inimigos em alcance curto devem passar num teste de Vontade (CD Car) ou ficarão abalados até o fim da cena. Um item assustador possui manchas de sangue, ossos pendurados e outras decorações horripilantes.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "astuto",
    nome: "Astuto",
    descricao: "Você recebe +5 em Intuição e Percepção. Uma vez por rodada, pode gastar 3 PM para detectar automaticamente a presença e a localização de todas as criaturas escondidas ou invisíveis em alcance curto.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "caustica",
    nome: "Cáustica",
    descricao: "Você recebe redução de ácido 10 e pode gastar uma ação de movimento e 2 PM para fazer o item gotejar ácido. Se fizer isso, seus ataques causam +1d4 de dano de ácido até o fim da cena.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "defensor",
    nome: "Defensor",
    descricao: "O bônus na Defesa do item aumenta em +2.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: [{ campo: "bonusDefesa", operacao: "soma", valor: 2 }]
  },
{
    id: "densa",
    nome: "Densa",
    descricao: "A armadura gera uma aura de peso e lentidão. Isso reduz o deslocamento de inimigos em alcance curto em –3m. Uma vez por rodada, você pode gastar uma ação de movimento e 2 PM para deixar todos os inimigos em alcance curto abalados e lentos por 1d4 rodadas (CD For ou Des evita).",
    tiposPermitidos: ["Armaduras"],
    automa: []
  },
{
    id: "egide",
    nome: "Égide",
    descricao: "O bônus na Defesa do item contra ataques à distância aumenta em +5. Além disso, uma vez por cena, quando sofre dano de um ataque à distância, você pode gastar 3 PM para ignorar esse dano.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "enraizada",
    nome: "Enraizada",
    descricao: "Você recebe +5 em testes para resistir às manobras derrubar e empurrar. Quando faz um teste de resistência contra outro tipo de efeito de movimento, você pode gastar 2 PM para receber +5 no teste.",
    tiposPermitidos: ["Armaduras"],
    automa: []
  },
{
    id: "escorregadio",
    nome: "Escorregadio",
    descricao: "Você recebe +10 em testes de Acrobacia para escapar e em testes de manobra contra agarrar. Um item escorregadio parece estar sempre coberto de óleo levemente gorduroso.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "esmagador",
    nome: "Esmagador",
    descricao: "Este escudo fornece +2 em ataques e dano e tem seu dano aumentado em um passo.",
    tiposPermitidos: ["Escudos"],
    automa: [
{ campo: "danoSecundario", operacao: "concatenacao", valor: 2 },
{ campo: "bonus", operacao: "soma", valor: 2 }
]
  },
{
    id: "esmerico",
    nome: "Esmérico",
    descricao: "Você recebe redução de ácido 10 e resistência a veneno +5. Além disso, você pode gastar 1 PM para criar um campo de energia esverdeada com duração sustentada que estende essa proteção para todos os aliados em alcance curto.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "estigio",
    nome: "Estígio",
    descricao: "Uma vez por cena, se for reduzido a 0 PV ou menos, você pode gastar 5 PM para, em vez disso, ser reduzido a 1 PV. Pré-requisito: abençoado.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "etereo",
    nome: "Etéreo",
    descricao: "Uma vez por cena você pode gastar 3 PM para se tornar incorpóreo por 1 rodada. Nessa forma, você ignora ataques e efeitos não mágicos e pode atravessar paredes e objetos sólidos, mas não manipulá-los (você tem Força nula). Se terminar sua rodada dentro de um objeto sólido, você é expelido para o espaço vazio mais próximo e perde 1d12 PV para cada 1,5m pelo qual for expelido.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "fantasmagorico",
    nome: "Fantasmagórico",
    descricao: "Você pode lançar a magia Manto de Sombras. Um item fantasmagórico é cinzento e esfumaçado.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "fortificado",
    nome: "Fortificado",
    descricao: "Você recebe 25% de chance (para escudos) e 50% de chance (para armaduras) de ignorar o dano extra de acertos críticos e ataques furtivos.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "gelido",
    nome: "Gélido",
    descricao: "Você recebe redução de frio 10 e pode gastar uma ação de movimento e 2 PM para se cobrir de gelo até o fim da cena. Se fizer isso, recebe 10 PV temporários. Um item gélido é azulado e frio ao toque.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "geomantico",
    nome: "Geomântico",
    descricao: "Você recebe redução de dano 10/impacto e fortificação 25%. Além disso, você pode lançar a magia Controlar Terra (CD Car). Caso já conheça essa magia, o custo para lançá-la diminui em –1 PM.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "guardiao",
    nome: "Guardião",
    descricao: "O bônus na Defesa do item aumenta em +4. Pré-requisito: defensor.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: [{ campo: "bonusDefesa", operacao: "soma", valor: 4 }]
  },
{
    id: "hipnotico",
    nome: "Hipnótico",
    descricao: "Você pode gastar uma ação padrão e 3 PM para emitir luzes coloridas. Inimigos em alcance curto devem passar num teste de Vontade (CD Car) ou ficarão fascinados por 1d6 rodadas. O efeito termina se qualquer criatura afetada for atacada. Um item hipnótico é espalhafatoso e colorido.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "ilusorio",
    nome: "Ilusório",
    descricao: "Você pode gastar uma ação de movimento e 1 PM para fazer o item adquirir a aparência de uma roupa comum, mas mantendo suas propriedades (bônus na Defesa, penalidade de armadura...). A magia Visão da Verdade revela o item disfarçado.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "incandescente",
    nome: "Incandescente",
    descricao: "Você recebe redução de fogo 10 e pode gastar uma ação de movimento e 2 PM para fazer o item emitir labaredas até o fim da cena. Se fizer isso, no início de cada um de seus turnos você causa 1d6 pontos de dano de fogo em todas as criaturas adjacentes. Um item incandescente é avermelhado e quente ao toque.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "invulneravel",
    nome: "Invulnerável",
    descricao: "Você recebe redução de dano 2 (para escudos) ou 5 (para armaduras).",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "ligeira",
    nome: "Ligeira",
    descricao: "A armadura pode ser vestida ou removida com uma ação livre (acompanhada ou não de coreografia e música tema).",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "luminescente",
    nome: "Luminescente",
    descricao: "Você pode lançar Luz e usar seus aprimoramentos como se tivesse acesso aos mesmos círculos de magia que um clérigo de seu nível (CD Car). Caso já conheça essa magia, o custo para lançá-la diminui em –1 PM. Além disso, quando você lança essa magia, além de seus efeitos normais, criaturas com sensibilidade a luz devem passar em um teste de Vontade ou ficam cegas por 1 rodada (apenas uma vez por cena).",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "opaco",
    nome: "Opaco",
    descricao: "Você recebe redução de ácido, eletricidade, fogo e frio 10. Um item opaco parece sem cor, totalmente comum e desinteressante.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "pristino",
    nome: "Prístino",
    descricao: "Você recebe resistência a necromancia e veneno +5. Além disso, pode gastar 2 PM para remover uma condição entre doente, enjoado ou envenenado de uma criatura adjacente.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "protetor",
    nome: "Protetor",
    descricao: "Você recebe +2 em testes de resistência.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "purificador",
    nome: "Purificador",
    descricao: "Você recebe resistência a medo e mental +5 e pode gastar 2 PM para permitir que um aliado em alcance curto repita um teste de resistência contra um desses efeitos que o esteja afetando. Se ele passar, cancela o efeito. Você só pode usar essa habilidade uma vez por efeito.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "reanimador",
    nome: "Reanimador",
    descricao: "Você pode lançar Curar Ferimentos (CD Sab). Caso já conheça essa magia, o custo para lançá-la diminui em –1 PM.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "refletor",
    nome: "Refletor",
    descricao: "Uma vez por rodada, quando você é alvo de uma magia, pode gastar PM igual ao custo dela para refleti-la de volta ao conjurador. As características da magia (efeitos, CD...) se mantêm, mas você toma qualquer decisão exigida por ela. Um item refletor parece espelhado.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "relampejante",
    nome: "Relampejante",
    descricao: "Você recebe redução de eletricidade 10 e pode gastar uma ação de movimento e 2 PM para gerar arcos voltaicos até o fim da cena. Se fizer isso, qualquer criatura que o ataque em corpo a corpo sofre 2d6 pontos de dano de eletricidade. Um item relampejante é decorado com ouro, prata e cobre.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "reluzente",
    nome: "Reluzente",
    descricao: "Você pode gastar uma ação de movimento e 2 PM para emitir um clarão de luz. Todos os inimigos em alcance curto devem passar num teste de Reflexos (CD Car) ou ficarão cegos por uma rodada. Um item reluzente é polido e brilhante.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "replicante",
    nome: "Replicante",
    descricao: "Quando é atingido por um ataque corpo a corpo, você pode gastar 1 PM para causar 2d6 pontos de dano do mesmo tipo sofrido ao atacante e reduzir essa mesma quantidade do dano sofrido.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "resiliente",
    nome: "Resiliente",
    descricao: "Você recebe resistência a atordoamento, paralisia e petrificação +5. Além disso, pode gastar 1 PM para repetir um teste de resistência contra uma dessas condições que o esteja afetando. Se você passar, cancela o efeito. Você só pode usar essa habilidade uma vez por efeito.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "sombrio",
    nome: "Sombrio",
    descricao: "Você recebe +5 em Furtividade e ignora a penalidade de armadura do item para testes dessa perícia. Um item sombrio é escuro, fosco e bem lubrificado, para não fazer barulho.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "vortice",
    nome: "Vórtice",
    descricao: "Você pode gastar 1 PM para criar um redemoinho que puxa uma criatura em alcance curto até um ponto adjacente a você (Fort CD For evita).",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },
{
    id: "zeloso",
    nome: "Zeloso",
    descricao: "Uma vez por rodada, se um aliado adjacente for alvo de um ataque, você pode gastar 1 PM para se tornar o alvo do ataque, que então é resolvido normalmente.",
    tiposPermitidos: ["Armaduras", "Escudos"],
    automa: []
  },

{
    id: "abafador",
    nome: "Abafador",
    descricao: "Se uma criatura falhar num teste de resistência contra uma magia sua, a CD das habilidades dela diminui em –2 por uma rodada.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "belico",
    nome: "Bélico",
    descricao: "Quando lança uma magia de dano, você causa +1d10 pontos de dano de essência.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "caridoso",
    nome: "Caridoso",
    descricao: "Quando você lança uma magia em um aliado e gasta pelo menos 1 PM, recebe 1 PM temporário para gastar em aprimoramentos na próxima magia que lançar nessa cena. Esse PM não conta no limite de gasto de pontos de mana.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "chocante",
    nome: "Chocante",
    descricao: "Suas magias que causam dano de eletricidade causam um dado extra de dano do mesmo tipo e deixam o alvo ofuscado por 1 rodada.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "clemente",
    nome: "Clemente",
    descricao: "Suas magias de cura curam um dado extra do mesmo tipo.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "contido",
    nome: "Contido",
    descricao: "Quando lança uma magia de dano, você pode gastar +1 PM para que ela cause dano não letal.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "embusteiro",
    nome: "Embusteiro",
    descricao: "Permite que você use o poder Magia Discreta. Se você já o possui, em vez disso o custo para usá-lo diminui em –1 PM e você pode somar seu Carisma na CD do teste de Misticismo para perceber que você lançou uma magia.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "emergencial",
    nome: "Emergencial",
    descricao: "Se estiver empunhando este esotérico, uma vez por rodada, quando você ou um aliado em alcance curto sofre dano, você pode gastar 4 PM para lançar uma magia de cura na vítima desse dano como uma reação. Apenas magias com execução de ação de movimento, padrão ou completa podem ser lançadas dessa forma.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "encadeado",
    nome: "Encadeado",
    descricao: "Uma vez por cena, quando você reduz os PV de um inimigo a 0 ou menos com uma magia, você pode causar metade do dano da magia a outro inimigo dentro do alcance original dela. O inimigo tem direito ao mesmo teste de resistência original e não sofre qualquer outro efeito da magia, apenas o dano.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "escultor",
    nome: "Escultor",
    descricao: "Quando você lança uma magia com efeito de cone ou linha, pode gastar 1 PM para mudar a área dessa magia de cone para linha ou vice-versa. O comprimento de um cone que se torna linha dobra e o de uma linha que se torna cone é reduzido a um terço (arredonde para baixo, como o normal; por exemplo, 9m se era 30m).",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "frugal",
    nome: "Frugal",
    descricao: "Quando você lança uma magia que exige um teste de resistência e afeta um ou mais inimigos, pode diminuir a CD da magia em –2. Se fizer isso, o custo da magia também é diminuído em –2 PM.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "glacial",
    nome: "Glacial",
    descricao: "O esotérico é adornado com safiras e frio ao toque. Suas magias que causam dano de frio causam um dado extra de dano do mesmo tipo e deixam os alvos vulneráveis por 1 rodada.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "imperioso",
    nome: "Imperioso",
    descricao: "Quando você lança uma magia que exige que você gaste ações para comandar o efeito dela, como Conjurar Monstro ou Mão Poderosa de Talude, a ação que você gasta para emitir esse comando diminui em uma categoria (de ação completa para padrão, de padrão para movimento, de movimento para livre). Se a ação for reduzida para livre, você pode emitir apenas um comando como ação livre por rodada; os demais gastam ações de movimento.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "implacavel",
    nome: "Implacável",
    descricao: "Quando você lança uma magia, pode gastar +2 PM para afetar um alvo contra o qual você não tenha linha de efeito. Você deve estar vendo o alvo ou tê-lo visto em seu último turno, e ele ainda precisa estar no alcance. Pré-requisito: outro encanto.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "incriminador",
    nome: "Incriminador",
    descricao: "Uma vez por cena, quando você lança uma magia, pode gastar 3 PM para criar uma ilusão que mostra a magia sendo lançada por outra criatura a sua escolha em alcance médio. Criaturas que identificarem a magia têm direito a um teste de Vontade (CD da magia) para desacreditar.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "inflamavel",
    nome: "Inflamável",
    descricao: "Suas magias que causam dano de fogo causam um dado extra de dano do mesmo tipo e deixam o alvo em chamas (se já fizerem isso, o dano causado por essa condição aumenta em 1d6).",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "inquisidor",
    nome: "Inquisidor",
    descricao: "O esotérico é marcado com o símbolo sagrado de um deus maior. Quando você lança uma magia divina contra uma criatura que não seja devota dessa divindade, a CD da magia aumenta em +1. Se possuir a habilidade de classe Devoto Fiel dessa divindade, em vez disso a CD aumenta em +2.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "insistente",
    nome: "Insistente",
    descricao: "Quando você lança uma magia que causa dano por mais de uma rodada (como Flecha Ácida), os efeitos que normalmente só se aplicariam quando a magia é lançada (como Arcano de Batalha) se aplicam também à segunda rodada.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "justo",
    nome: "Justo",
    descricao: "Quando lança uma magia com efeito variável, em vez de rolar os dados você pode escolher um valor igual à média da rolagem. Um esotérico Justo não pode ser Caótico.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "majestoso",
    nome: "Majestoso",
    descricao: "A CD para resistir a suas magias arcanas aumenta em +1. Se você tiver a habilidade de classe Magias, em vez disso aumenta em +2. Pré-requisito: outro encanto.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "caotico",
    nome: "Caótico",
    descricao: "Quando lança uma magia com efeito variável, você pode rolar novamente qualquer número de dados da rolagem original (limitado pelos seus PM atuais). Contudo, a cada resultado par numa dessas rolagens adicionais, você perde 1 PM. Um esotérico Caótico não pode ser Justo.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "pulverizante",
    nome: "Pulverizante",
    descricao: "Quando lança uma magia que reduz os PV de uma criatura a 0 ou menos, você pode gastar 2 PM para que a criatura seja desintegrada, restando apenas um fino pó. Qualquer equipamento que a criatura esteja carregando, vestindo ou empunhando também é desintegrado, exceto itens mágicos. Um esotérico pulverizante não pode ser contido. Pré-requisito: outro encanto.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "retaliador",
    nome: "Retaliador",
    descricao: "Quando você evitar dano de um inimigo (na forma de RD) com o efeito de uma de suas magias, a CD da sua próxima magia de dano lançada até o fim do seu próximo turno aumenta em +1 para cada 10 pontos de dano evitado.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "sanguessuga",
    nome: "Sanguessuga",
    descricao: "Se você lançar uma magia e um ou mais inimigos falharem no teste de resistência contra ela, você recebe 10 PV temporários.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "traicoeiro",
    nome: "Traiçoeiro",
    descricao: "Se você lançar uma magia hostil e afetar um aliado, todas as criaturas afetadas pela magia (incluindo o aliado!) sofrem –2 em seus testes de resistência. O aliado não pode ter nenhum tipo de resistência ou imunidade contra o efeito da magia, nem se beneficiar dele de nenhuma forma, para este encanto funcionar — por exemplo, uma Bola de Fogo lançada contra um aliado com redução de fogo não ativa este efeito.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },
{
    id: "verdugo",
    nome: "Verdugo",
    descricao: "Na primeira vez em cada cena que você reduz um inimigo a 0 PV ou menos com uma magia lançada com este esotérico, o dano causado por suas magias aumenta em +1 por dado até o fim da cena.",
    tiposPermitidos: ["Gerais.Esotéricos"],
    automa: []
  },

{
    id: "aconchegante",
    nome: "Aconchegante",
    descricao: "O vestuário torna o sono mais confortável, melhorando seu descanso em uma categoria.",
    tiposPermitidos: ["Gerais.Vestuários"],
    automa: []
  },
{
    id: "ajudante",
    nome: "Ajudante",
    descricao: "O bônus em uma perícia fornecido pela ferramenta aumenta em +2.",
    tiposPermitidos: ["Gerais.Ferramentas"],
    automa: []
  },
{
    id: "autoritario",
    nome: "Autoritário",
    descricao: "Fornece +2 em Intimidação (cumulativo com outros bônus do item) e aumenta a CD de seus efeitos de medo em +2.",
    tiposPermitidos: ["Gerais.Vestuários"],
    automa: []
  },
{
    id: "compacto",
    nome: "Compacto",
    descricao: "Por meio de articulações engenhosas e bolsões planares, o equipamento não ocupa espaços.",
    tiposPermitidos: ["Gerais.Equipamentos de Aventura"],
    automa: []
  },
{
    id: "imaculado",
    nome: "Imaculado",
    descricao: "O vestuário está sempre limpo e perfumado. Mesmo após emergir de um pântano ou esgoto, toda a imundície desaparece em 1 rodada. Fornece +2 em Diplomacia (cumulativo com outros bônus do item) e aumenta a CD de Aparência Inofensiva, Presença Aristocrática e efeitos similares em +2.",
    tiposPermitidos: ["Gerais.Vestuários"],
    automa: []
  },
{
    id: "insinuante",
    nome: "Insinuante",
    descricao: "Fornece +2 em Enganação (cumulativo com outros bônus do item) e aumenta a CD de seus efeitos mentais em +2.",
    tiposPermitidos: ["Gerais.Vestuários"],
    automa: []
  },
{
    id: "ligeiro",
    nome: "Ligeiro",
    descricao: "O item pode ser vestido ou removido com uma ação livre (acompanhada ou não de pose e olhar fatal).",
    tiposPermitidos: ["Gerais.Vestuários"],
    automa: []
  },
{
    id: "prontidao",
    nome: "Prontidão",
    descricao: "O item surge em suas mãos no instante em que precisa ser utilizado. Desde que ele esteja em alcance curto, você pode empunhá-lo ou guardá-lo como uma ação livre. Além disso, se executar uma reação em que poderia usar o item, você pode empunhá-lo como parte dessa ação.",
    tiposPermitidos: ["Gerais.Ferramentas"],
    automa: []
  },

];

module.exports = { 
    mapearHomebrew, 
    melhoriasDisponiveis,
    encantamentosDisponiveis
};