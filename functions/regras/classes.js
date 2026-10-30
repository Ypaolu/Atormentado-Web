const classesRPG = {

  'Arcanista': {
    'vidaInicial': 8,
    'vidaPorNivel': 2,
    'mpInicial': 6,
    'mpPorNivel': 6,
    'habilidadesIniciais':{
      'Magias':'Você pode lançar magias arcanas de 1° círculo. A cada quatro níveis, pode lançar magias de um círculo maior (2° círculo no 5° nível, 3° círculo no 9° nível e assim por diante). Você começa com três magias de 1° círculo. A cada nível, aprende uma magia de qualquer círculo que possa lançar. Seu atributo-chave para lançar magias é definido pelo seu Caminho (veja acima) e você soma seu atributo-chave no seu total de PM. Veja o Capítulo 4 para as regras de magia.',
      'Caminho do Arcanista':'Escolha uma das opções a seguir. Uma vez feita, essa escolha não pode ser mudada.\n•Bruxo: Você lança magias através de um foco — uma varinha, cajado, chapéu... Para lançar uma magia, você precisa empunhar o foco com uma mão (e gesticular com a outra) ou fazer um teste de Misticismo (CD 20 + o custo em PM da magia; se falhar, a magia não funciona, mas você gasta os PM mesmo assim). O foco tem RD 10 e PV iguais à metade dos seus, independentemente de seu material ou forma. Se for danificado, é totalmente restaurado na próxima vez que você recuperar seus PM. Se for destruído (reduzido a 0 PV), você fica atordoado por uma rodada. Você pode recuperar um foco destruído ou perdido com uma semana de trabalho e T\$ 100. Seu atributo-chave para magias é Inteligência. \n•Feiticeiro: Você lança magias através de um poder inato que corre em seu sangue. Escolha uma linhagem como origem de seus poderes (veja a página 39). Você recebe a herança básica da linhagem escolhida. Você não depende de nenhum item ou estudo, mas sua capacidade de aprender magias é limitada — você aprende uma magia nova a cada nível ímpar (3°, 5°, 7° etc.), em vez de a cada nível. Seu atributo-chave para magias é Carisma.\n•Mago: Você lança magias através de estudo e memorização de fórmulas arcanas. Você só pode lançar magias memorizadas; suas outras magias não podem ser lançadas, mesmo que você tenha pontos de mana para tal. Para memorizar magias, você precisa estudar seu grimório por uma hora. Quando faz isso, escolhe metade das magias que conhece (por exemplo, se conhece 7 magias, escolhe 3). Essas serão suas magias memorizadas. Você pode memorizar magias uma vez por dia. Caso não possa estudar (por não ter tempo, por ter perdido o grimório...), não poderá trocar suas magias memorizadas. Um grimório tem as mesmas estatísticas de um foco (veja acima) e pode ser recuperado da mesma forma. Você começa com uma magia adicional (para um total de 4) e, sempre que ganha acesso a um novo círculo de magias, aprende uma magia adicional daquele círculo. Seu atributo-chave para magias é Inteligência.'
    },
    'periciasTreinadas': {
      'MISTICISMO*': true,
      'VONTADE': true
    },
    'qntPericias': 2,
    'escolhaPericias': [
      'CONHECIMENTO*', 'DIPLOMACIA', 'ENGANAÇÃO', 'GUERRA*', 'INICIATIVA', 'INTIMIDAÇÃO', 'INTUIÇÃO', 'INVESTIGAÇÃO', 'NOBREZA*', 'OFÍCIO*', 'PERCEPÇÃO'
    ]
  },

  'Bárbaro': {
    'vidaInicial': 24,
    'vidaPorNivel': 6,
    'mpInicial': 3,
    'mpPorNivel': 3,
    'proficiencias': ['Armas Marciais', 'Escudos'],
    'periciasTreinadas': {
      'FORTITUDE': true,
      'LUTA': true
    },
    'habilidadesIniciais': {
      'Fúria': 'Você pode gastar 2 PM para invocar uma fúria selvagem. Você recebe +2 em testes de ataque e rolagens de dano corpo a corpo, mas não pode fazer nenhuma ação que exija calma e concentração (como usar a perícia Furtividade ou lançar magias). A cada cinco níveis, pode gastar +1 PM para aumentar os bônus em +1. A Fúria termina se, ao fim da rodada, você não tiver atacado nem sido alvo de um efeito (ataque, habilidade, magia...) hostil.',
    },
    'qntPericias': 4,
    'escolhaPericias': [
      'ADESTRAMENTO*', 'ATLETISMO', 'CAVALGAR', 'INICIATIVA', 'INTIMIDAÇÃO', 'OFÍCIO*', 'PERCEPÇÃO', 'PONTARIA', 'SOBREVIVÊNCIA', 'VONTADE'
    ]
  },

  'Bardo': {
    'vidaInicial': 12,
    'vidaPorNivel': 3,
    'mpInicial': 4,
    'mpPorNivel': 4,
    'proficiencias': ['Armas Marciais'],
    'periciasTreinadas': {
      'ATUAÇÃO': true,
      'REFLEXOS': true
    },
    'habilidadesIniciais': {
      'Inspiração': 'Você pode gastar uma ação padrão e 2 PM para inspirar as pessoas com sua arte. Você e todos os seus aliados em alcance curto ganham +1 em testes de perícia até o fim da cena. A cada quatro níveis, pode gastar  +2 PM para aumentar o bônus em +1.',
      'Magias': 'Escolha três escolas de magia. Uma vez feita, essa escolha não pode ser mudada. Você pode lançar magias arcanas de 1° círculo que pertençam a essas escolas. À medida que sobe de nível, pode lançar magias de círculos maiores (2° círculo no 6° nível, 3° círculo no 10° nível e 4° círculo no 14o nível). Você começa com duas magias de 1° círculo. A cada nível par (2°, 4° etc.), aprende uma magia de qualquer círculo e escola que possa lançar. Você pode lançar essas magias vestindo armaduras leves sem precisar de testes de Misticismo. Seu atributo-chave para lançar magias é Carisma e você soma seu Carisma no seu total de PM. Veja o Capítulo 4 para as regras de magia.',
    },
    'qntPericias': 6,
    'escolhaPericias': [
      'ACROBACIA+', 'CAVALGAR', 'CONHECIMENTO*', 'DIPLOMACIA', 'ENGANAÇÃO', 'FURTIVIDADE+', 'INICIATIVA', 'INTUIÇÃO', 'INVESTIGAÇÃO', 'JOGATINA*', 'LADINAGEM*+', 'LUTA', 'MISTICISMO*', 'NOBREZA*', 'PERCEPÇÃO', 'PONTARIA', 'VONTADE'
    ]
  },

  'Bucaneiro': {
    'vidaInicial': 16,
    'vidaPorNivel': 4,
    'mpInicial': 3,
    'mpPorNivel': 3,
    'proficiencias': ['Armas Marciais'],
    'periciasTreinadas': {
      'opcional': ['LUTA', 'PONTARIA'],
      'REFLEXOS': true
    },
    'habilidadesIniciais': {
      'Audácia': 'Quando faz um teste de perícia, você pode gastar 2 PM para somar seu Carisma no teste. Você não pode usar esta habilidade em testes de ataque.',
      'Insolência': 'Você soma seu Carisma na Defesa, limitado pelo seu nível. Esta habilidade exige liberdade de movimentos; você não pode usá-la se estiver de armadura pesada ou na condição imóvel.'
    },
    'qntPericias': 4,
    'escolhaPericias': [
      'ACROBACIA+', 'ATLETISMO', 'ATUAÇÃO', 'ENGANAÇÃO', 'FORTITUDE', 'FURTIVIDADE+', 'INICIATIVA', 'INTIMIDAÇÃO', 'JOGATINA*', 'LUTA', 'OFÍCIO*', 'PERCEPÇÃO', 'PILOTAGEM*', 'PONTARIA'
    ]
  },

  'Caçador': {
    'vidaInicial': 16,
    'vidaPorNivel': 4,
    'mpInicial': 4,
    'mpPorNivel': 4,
    'proficiencias': ['Armas Marciais', 'Escudos'],
    'periciasTreinadas': {
      'opcional': ['LUTA', 'PONTARIA'],
      'SOBREVIVÊNCIA': true
    },
    'habilidadesIniciais': {
      'Marca da Presa': 'Você pode gastar uma ação de movimento e 1 PM para analisar uma criatura em alcance curto. Até o fim da cena, você recebe +1d4 nas rolagens de dano contra essa criatura. A cada quatro níveis, você pode gastar +1 PM para aumentar o bônus de dano (veja a tabela da classe).',
      'Rastreador': 'Você recebe +2 em Sobrevivência. Além disso, pode se mover com seu deslocamento normal enquanto rastreia sem sofrer penalidades no teste de Sobrevivência.'
    },
    'qntPericias': 6,
    'escolhaPericias': [
      'ADESTRAMENTO*', 'ATLETISMO', 'CAVALGAR', 'CURA', 'FORTITUDE', 'FURTIVIDADE+', 'INICIATIVA', 'INVESTIGAÇÃO', 'LUTA', 'OFÍCIO*', 'PERCEPÇÃO', 'PONTARIA', 'REFLEXOS'
    ]
  },

  'Cavaleiro': {
    'vidaInicial': 20,
    'vidaPorNivel': 5,
    'mpInicial': 3,
    'mpPorNivel': 3,
    'proficiencias': ['Armas Marciais', 'Armaduras Pesadas', 'Escudos'],
    'periciasTreinadas': {
      'FORTITUDE': true,
      'LUTA': true
    },
    'habilidadesIniciais': {
      'Código de Honra': 'Você não pode atacar um oponente pelas costas (em termos de jogo, não pode se beneficiar do bônus de flanquear), caído, desprevenido ou incapaz de lutar. Se violar o código, você perde todos os seus PM e só pode recuperá-los a partir do próximo dia. Rebaixar-se ao nível dos covardes e desesperados abala a autoconfiança que eleva o cavaleiro.',
      'Baluarte': 'Quando sofre um ataque ou faz um teste de resistência, você pode gastar 1 PM para receber +2 na Defesa e nos testes de resistência até o início do seu próximo turno. A cada quatro níveis, pode gastar +1 PM para aumentar o bônus em +2. A partir do 7° nível, quando usa esta habilidade, você pode gastar 2 PM adicionais para fornecer o mesmo bônus a todos os aliados adjacentes. Por exemplo, pode gastar 4 PM ao todo para receber +4 na Defesa e nos testes de resistência e fornecer este mesmo bônus aos outros. A partir do 15° nível, você pode gastar 5 PM adicionais para fornecer o mesmo bônus a todos os aliados em alcance curto.'
    },
    'qntPericias': 2,
    'escolhaPericias': [
      'ADESTRAMENTO*', 'ATLETISMO', 'CAVALGAR', 'DIPLOMACIA', 'GUERRA*', 'INICIATIVA', 'INTIMIDAÇÃO', 'NOBREZA*', 'PERCEPÇÃO', 'VONTADE'
    ]
  },

  'Clérigo': {
    'vidaInicial': 16,
    'vidaPorNivel': 4,
    'mpInicial': 5,
    'mpPorNivel': 5,
    'proficiencias': ['Armaduras Pesadas', 'Escudos'],
    'periciasTreinadas': {
      'RELIGIÃO*': true,
      'VONTADE': true
    },
    'habilidadesIniciais': {
      'Devoto Fiel': 'Você se torna devoto de um deus maior. Veja as regras de devotos na página 96. Ao contrário de devotos normais, você recebe dois poderes concedidos por se tornar devoto, em vez de apenas um. Como alternativa, você pode cultuar o Panteão como um todo. Não recebe nenhum Poder Concedido, mas sua única obrigação e restrição é não usar armas cortantes ou perfurantes (porque derramam sangue, algo que clérigos do Panteão consideram proibido). Sua arma preferida é a maça e você pode canalizar energia positiva ou negativa a sua escolha (uma vez feita, essa escolha não pode ser mudada). Cultuar o Panteão conta como sua devoção.',
      'Magias': 'Você pode lançar magias divinas de 1° círculo. A cada quatro níveis, pode lançar magias de um círculo maior (2° círculo no 5° nível, 3° círculo no 9° nível e assim por diante). Você começa com três magias de 1° círculo. A cada nível, aprende uma magia de qualquer círculo que possa lançar. Seu atributo-chave para lançar magias é Sabedoria e você soma sua Sabedoria no seu total de PM. Veja o Capítulo 4 para as regras de magia.'
    },
    'qntPericias': 2,
    'escolhaPericias': [
      'CONHECIMENTO*', 'CURA', 'DIPLOMACIA', 'FORTITUDE', 'INICIATIVA', 'INTUIÇÃO', 'LUTA', 'MISTICISMO*', 'NOBREZA*', 'OFÍCIO*', 'PERCEPÇÃO'
    ]
  },

  'Druida': {
    'vidaInicial': 16,
    'vidaPorNivel': 4,
    'mpInicial': 4,
    'mpPorNivel': 4,
    'proficiencias': ['Escudos'],
    'periciasTreinadas': {
      'SOBREVIVÊNCIA': true,
      'VONTADE': true
    },
    'habilidadesIniciais': {
      'Devoto Fiel': 'Você se torna devoto de um deus disponível para druidas. Veja as regras de devotos na página 96. Ao contrário de devotos normais, você recebe dois poderes concedidos por se tornar devoto, em vez de apenas um.',
      'Empatia Selvagem': 'Você pode se comunicar com animais por meio de linguagem corporal e vocalizações. Você pode usar Adestramento com animais para mudar atitude e persuasão (veja a página 118).',
      'Magias': 'Escolha três escolas de magia. Uma vez feita, essa escolha não pode ser mudada. Você pode lançar magias divinas de 1° círculo que pertençam a essas escolas. À medida que sobe de nível, pode lançar magias de círculos maiores (2° círculo no 6° nível, 3° círculo no 10° nível e 4° círculo no 14° nível). Você começa com duas magias de 1° círculo. A cada nível par (2°, 4° etc.), aprende uma magia de qualquer círculo e escola que possa lançar. Seu atributo-chave para lançar magias é Sabedoria e você soma sua Sabedoria no seu total de PM. Veja o Capítulo 4 para as regras de magia.'
    },
    'qntPericias': 4,
    'escolhaPericias': [
      'ADESTRAMENTO*', 'ATLETISMO', 'CAVALGAR', 'CONHECIMENTO*', 'CURA', 'FORTITUDE', 'INICIATIVA', 'INTUIÇÃO', 'LUTA', 'MISTICISMO*', 'OFÍCIO*', 'PERCEPÇÃO', 'RELIGIÃO*'
    ]
  },

  'Guerreiro': {
    'vidaInicial': 20,
    'vidaPorNivel': 5,
    'mpInicial': 3,
    'mpPorNivel': 3,
    'proficiencias': ['Armas Marciais', 'Armaduras Pesadas', 'Escudos'],
    'periciasTreinadas': {
      'opcional': ['LUTA', 'PONTARIA'],
      'FORTITUDE': true
    },
    'habilidadesIniciais': {
      'Ataque Especial': 'Quando faz um ataque, você pode gastar 1 PM para receber +4 no teste de ataque ou na rolagem de dano. A cada quatro níveis, pode gastar +1 PM para aumentar o bônus em +4. Você pode dividir os bônus igualmente. Por exemplo, no 17° nível, pode gastar 5 PM para receber +20 no ataque, +20 no dano ou +10 no ataque e +10 no dano.',
    },
    'qntPericias': 2,
    'escolhaPericias': [
      'ADESTRAMENTO*', 'ATLETISMO', 'CAVALGAR', 'GUERRA*', 'INICIATIVA', 'INTIMIDAÇÃO', 'LUTA', 'OFÍCIO*', 'PERCEPÇÃO', 'PONTARIA', 'REFLEXOS'
    ]
  },

  'Inventor': {
    'vidaInicial': 12,
    'vidaPorNivel': 3,
    'mpInicial': 4,
    'mpPorNivel': 4,
    'periciasTreinadas': {
      'OFÍCIO*': true,
      'VONTADE': true
    },
    'habilidadesIniciais': {
      'Engenhosidade': 'Quando faz um teste de perícia, você pode gastar 2 PM para somar a sua Inteligência no teste. Você não pode usar esta habilidade em testes de ataque.',
      'Protótipo':'Você começa o jogo com um item superior, ou com 10 itens alquímicos, com preço total de até T\$ 500. Veja o Capítulo 3: Equipamento para a lista de itens.'
    },

    'qntPericias': 4,
    'escolhaPericias': [
      'CONHECIMENTO*', 'CURA', 'DIPLOMACIA', 'FORTITUDE', 'INICIATIVA', 'INVESTIGAÇÃO', 'LUTA', 'MISTICISMO*', 'OFÍCIO*', 'PILOTAGEM*', 'PERCEPÇÃO', 'PONTARIA'
    ]
  },
  'Ladino': {
    'vidaInicial': 12,
    'vidaPorNivel': 3,
    'mpInicial': 4,
    'mpPorNivel': 4,
    'periciasTreinadas': {
      'LADINAGEM*+': true,
      'REFLEXOS': true
    },
    'habilidadesIniciais': {
      'Ataque Furtivo': 'Uma vez por rodada, quando atinge uma criatura desprevenida com um ataque corpo a corpo ou em alcance curto, ou uma criatura que esteja flanqueando, você causa 1d6 pontos de dano extra. A cada dois níveis, esse dano extra aumenta em +1d6. Uma criatura imune a acertos críticos também é imune a ataques furtivos.',
      'Especialista': 'Escolha um número de perícias treinadas igual a sua Inteligência, exceto bônus temporários (mínimo 1). Ao fazer um teste de uma dessas perícias, você pode gastar 1 PM para dobrar seu bônus de treinamento. Você não pode usar esta habilidade em testes de ataque.',
    },
    'qntPericias': 8,
    'escolhaPericias': [
      'ACROBACIA+', 'ATLETISMO', 'ATUAÇÃO', 'CAVALGAR', 'CONHECIMENTO*', 'DIPLOMACIA', 'ENGANAÇÃO', 'FURTIVIDADE+', 'INICIATIVA', 'INTIMIDAÇÃO', 'INTUIÇÃO', 'INVESTIGAÇÃO', 'JOGATINA*', 'LUTA', 'OFÍCIO*', 'PERCEPÇÃO', 'PILOTAGEM*', 'PONTARIA'
    ]
  },

  'Lutador': {
    'vidaInicial': 20,
    'vidaPorNivel': 5,
    'mpInicial': 3,
    'mpPorNivel': 3,
    'periciasTreinadas': {
      'FORTITUDE': true,
      'LUTA': true
    },
    'habilidadesIniciais': {
      'Briga': 'Seus ataques desarmados causam 1d6 pontos de dano e podem causar dano letal ou não letal (sem penalidades). A cada quatro níveis, seu dano desarmado aumenta, conforme a tabela. O dano na tabela é para criaturas Pequenas e Médias. Criaturas Minúsculas diminuem esse dano em um passo, Grandes e Enormes aumentam em um passo e Colossais aumentam em dois passos.',
      'Golpe Relâmpago': 'Quando usa a ação agredir para fazer um ataque desarmado, você pode gastar 1 PM para realizar um ataque desarmado adicional.',
    },
    'qntPericias': 4,
    'escolhaPericias': [
      'ACROBACIA+', 'ADESTRAMENTO*', 'ATLETISMO', 'ENGANAÇÃO', 'FURTIVIDADE+', 'INICIATIVA', 'INTIMIDAÇÃO', 'OFÍCIO*', 'PERCEPÇÃO', 'PONTARIA', 'REFLEXOS'
    ]
  },

  'Nobre': {
    'vidaInicial': 16,
    'vidaPorNivel': 4,
    'mpInicial': 4,
    'mpPorNivel': 4,
    'proficiencias': ['Armas Marciais', 'Armaduras Pesadas', 'Escudos'],
    'periciasTreinadas': {
      'opcional': ['DIPLOMACIA', 'INTIMIDAÇÃO'],
      'VONTADE': true
    },
    'habilidadesIniciais': {
      'Autoconfiança': 'Você pode usar seu Carisma em vez de Destreza na Defesa (mas continua não podendo somar um atributo na Defesa quando usa armadura pesada).',
      'Espólio':'Você recebe um item a sua escolha com preço de até T\$ 2.000.',
      'Orgulho': 'Quando faz um teste de perícia, você pode gastar uma quantidade de PM a sua escolha (limitado pelo seu Carisma). Para cada PM que gastar, recebe +2 no teste.',
    },
    'qntPericias': 4,
    'escolhaPericias': [
      'ADESTRAMENTO*', 'ATUAÇÃO', 'CAVALGAR', 'CONHECIMENTO*', 'DIPLOMACIA', 'ENGANAÇÃO', 'FORTITUDE', 'GUERRA*', 'INICIATIVA', 'INTIMIDAÇÃO', 'INTUIÇÃO', 'INVESTIGAÇÃO', 'JOGATINA*', 'LUTA', 'NOBREZA*', 'OFÍCIO*', 'PERCEPÇÃO', 'PONTARIA'
    ]
  },

  'Paladino': {
    'vidaInicial': 20,
    'vidaPorNivel': 5,
    'mpInicial': 3,
    'mpPorNivel': 3,
    'proficiencias': ['Armas Marciais', 'Armaduras Pesadas', 'Escudos'],
    'periciasTreinadas': {
      'LUTA': true,
      'VONTADE': true
    },
    'habilidadesIniciais': {
      'Abençoado': 'Você soma seu Carisma no seu total de pontos de mana no 1° nível. Além disso, torna-se devoto de um deus disponível para paladinos. Veja as regras de devotos na página 96. Ao contrário de devotos normais, você recebe dois poderes concedidos por se tornar devoto, em vez de apenas um. Como alternativa, você pode ser um paladino do bem, lutando em prol da bondade e da justiça como um todo. Não recebe nenhum Poder Concedido, mas não precisa seguir nenhuma Obrigação & Restrição (além do Código do Herói, abaixo). Cultuar o bem conta como sua devoção.',
      'Código do Herói': 'Você deve sempre manter sua palavra e nunca pode recusar um pedido de ajuda de alguém inocente. Além disso, nunca pode mentir, trapacear ou roubar. Se violar o código, você perde todos os seus PM e só pode recuperá-los a partir do próximo dia.',
      'Golpe Divino': 'Quando faz um ataque corpo a corpo, você pode gastar 2 PM para desferir um golpe destruidor. Você soma seu Carisma no teste de ataque e +1d8 na rolagem de dano. A cada quatro níveis, pode gastar +1 PM para aumentar o dano em +1d8.'
    },
    'qntPericias': 2,
    'escolhaPericias': [
      'ADESTRAMENTO*', 'ATLETISMO', 'CAVALGAR', 'CURA', 'DIPLOMACIA', 'FORTITUDE', 'GUERRA*', 'INICIATIVA', 'INTUIÇÃO', 'NOBREZA*', 'PERCEPÇÃO', 'RELIGIÃO*'
    ]
  },

  'Treinador': {
    'vidaInicial': 12,
    'vidaPorNivel': 3,
    'mpInicial': 4,
    'mpPorNivel': 4,
    'periciasTreinadas': {
      'ADESTRAMENTO*': true,
      'VONTADE': true
    },
    'habilidadesIniciais': {
      'Direcionar': 'Se o seu melhor amigo estiver em alcance curto e fizer um teste de perícia, você pode gastar 2 PM para somar seu Carisma no teste dele.',
      'Melhor Amigo': 'Você recebe um melhor amigo, um parceiro especial que o acompanha em suas aventuras. Veja a página 20 para as regras do melhor amigo. Ele começa com dois truques a sua escolha e recebe um novo truque a cada três níveis seguintes. Caso seu melhor amigo morra, você fica atordoado por 1d4 rodadas. Você pode treinar um novo melhor amigo com um mês de trabalho.',
    },
    'qntPericias': 4,
    'escolhaPericias': [
      'ATLETISMO', 'CAVALGAR', 'DIPLOMACIA', 'GUERRA*', 'INICIATIVA', 'INTIMIDAÇÃO','INTUIÇÃO', 'LUTA', 'OFÍCIO*','PERCEPÇÃO', 'PONTARIA', 'REFLEXOS', 'RELIGIÃO*', 'SOBREVIVÊNCIA'
    ]
  },

  'Frade': {
    'vidaInicial': 12,
    'vidaPorNivel': 3,
    'mpInicial': 6,
    'mpPorNivel': 6,
    'periciasTreinadas': {
      'RELIGIÃO*': true,
      'VONTADE': true
    },
    'habilidadesIniciais': {
      'Devoto Fiel': `Você se torna devoto de um deus maior. Veja as regras de devotos em Tormenta20, p. 96. Ao contrário de devotos normais, você recebe dois poderes concedidos por se tornar devoto, em vez de apenas um. 
      Como alternativa, você pode cultuar o Panteão como um todo. Não recebe nenhum Poder Concedido, mas sua única obrigação e restrição é não usar armas cortantes ou perfurantes (porque derramam sangue, algo que frades do Panteão consideram proibido). Sua arma preferida é a maça e você pode canalizar energia positiva ou negativa a sua escolha (uma vez feita, essa escolha não pode ser mudada). Cultuar o Panteão conta como sua devoção.`,
      'Erudição': 'Quando faz um teste de perícia (exceto de ataque), você pode gastar uma quantidade de PM a sua escolha (limitada pela sua Inteligência). Para cada PM que gastar, recebe +2 no teste.',
      'Magias': `Você pode lançar magias divinas de 1° círculo. A cada quatro níveis, pode lançar magias de um círculo maior (2° círculo no 5° nível, 3° círculo no 9° nível e assim por diante). 
      Você começa com três magias de 1° círculo. A cada nível, aprende uma magia de qualquer círculo que possa lançar. Você pode lançar essas magias vestindo armaduras leves mas, se estiver usando armadura pesada, precisará fazer um teste de Misticismo como se fosse um conjurador arcano (veja “Armaduras e Magia Arcana”, em Tormenta20, p. 171). 
      Seu atributo-chave para lançar magias é Sabedoria e você soma sua Sabedoria no seu total de PM. Veja o Capítulo 4 de Tormenta20 para as regras de magia.`
    },
    'qntPericias': 4,
    'escolhaPericias': [
      'ADESTRAMENTO*', 'ATUAÇÃO', 'CONHECIMENTO*', 'CURA', 'DIPLOMACIA', 'FORTITUDE','GUERRA*', 'INICIATIVA', 'INTIMIDAÇÃO','INTUIÇÃO', 'INVESTIGAÇÃO', 'MISTICISMO*', 'OFÍCIO*', 'PERCEPÇÃO', 'NOBREZA*'
    ]
  },

  'Alquimista': {
'vidaInicial': 12,
'vidaPorNivel': 3,
'mpInicial': 4,
'mpPorNivel': 4,
'periciasTreinadas': {
'OFÍCIO*': true,
'VONTADE': true
},
'habilidadesIniciais': {
'Engenhosidade': 'Quando faz um teste de perícia, você pode gastar 2 PM para somar a sua Inteligência no teste. Você não pode usar esta habilidade em testes de ataque.',
'Laboratório Pessoal':'Você começa o jogo com instrumentos de alquimista aprimorados e 10 itens alquímicos com preço total de até T\$ 300.'
},

'qntPericias': 4,
'escolhaPericias': [
'CONHECIMENTO*', 'CURA', 'DIPLOMACIA', 'FORTITUDE', 'INICIATIVA', 'INVESTIGAÇÃO', 'LUTA', 'MISTICISMO*', 'OFÍCIO*', 'PILOTAGEM*', 'PERCEPÇÃO', 'PONTARIA'
]
},

'Atleta': {
'vidaInicial': 20,
'vidaPorNivel': 5,
'mpInicial': 3,
'mpPorNivel': 3,
'periciasTreinadas': {
'ATLETISMO': true,
'LUTA': true
},
'habilidadesIniciais': {
'Briga': 'Seus ataques desarmados causam 1d6 pontos de dano e podem causar dano letal ou não letal (sem penalidades). A cada quatro níveis, seu dano desarmado aumenta, conforme a tabela. O dano na tabela é para criaturas Pequenas e Médias. Criaturas Minúsculas diminuem esse dano em um passo, Grandes e Enormes aumentam em um passo e Colossais aumentam em dois passos.',
'Façanha Atlética': 'Quando faz um teste de perícia, você pode gastar uma quantidade de PM a sua escolha (limitada pela sua Força). Para cada PM que gastar, recebe +2 no teste.',
},
'qntPericias': 4,
'escolhaPericias': [
'ACROBACIA+', 'ADESTRAMENTO*', 'CAVALGAR', 'CURA', 'FORTITUDE', 'INICIATIVA', 'INTIMIDAÇÃO', 'OFÍCIO*', 'PERCEPÇÃO', 'PILOTAGEM*', 'PONTARIA', 'REFLEXOS'
]
},

'Burguês': {
'vidaInicial': 12,
'vidaPorNivel': 3,
'mpInicial': 4,
'mpPorNivel': 4,
'periciasTreinadas': {
'DIPLOMACIA': true,
'VONTADE': true
},
'habilidadesIniciais': {
'Meios de Produção': 'No início de cada aventura, você recebe T\$ 100 em dinheiro, itens mundanos ou poções a sua escolha. Esse valor aumenta para T\$ 300 no patamar veterano, T\$ 600 no campeão e T\$ 1.000 no lenda.',
'Orgulho': 'Quando faz um teste de perícia, você pode gastar uma quantidade de PM a sua escolha (limitado pelo seu Carisma). Para cada PM que gastar, recebe +2 no teste.',
'Poder Monetário': 'Quando usa uma habilidade com um custo em PM, você pode consumir uma quantidade de tibares de ouro (limitada pelo seu Carisma). Cada TO consumido dessa forma paga 1 PM do custo da habilidade. Você pode consumir um número de TO por dia igual ao seu nível. No 5° nível, este limite aumenta para o dobro do seu nível.',
},
'qntPericias': 6,
'escolhaPericias': [
'ADESTRAMENTO*', 'ATUAÇÃO', 'CAVALGAR', 'CONHECIMENTO*', 'ENGANAÇÃO', 'FORTITUDE', 'GUERRA*', 'INICIATIVA', 'INTIMIDAÇÃO', 'INTUIÇÃO', 'INVESTIGAÇÃO', 'JOGATINA*', 'LUTA', 'NOBREZA*', 'OFÍCIO*', 'PERCEPÇÃO', 'PONTARIA'
]
},

'Duelista': {
'vidaInicial': 16,
'vidaPorNivel': 4,
'mpInicial': 3,
'mpPorNivel': 3,
'proficiencias': ['Armas Marciais'],
'periciasTreinadas': {
'opcional': ['LUTA', 'PONTARIA'],
'REFLEXOS': true
},
'habilidadesIniciais': {
'Duelo': 'Você pode gastar 2 PM para escolher um oponente em alcance curto e receber +2 em testes de ataque e rolagens de dano contra ele até o fim da cena. Se atacar outro oponente, o bônus termina. A cada cinco níveis, você pode gastar +1 PM para aumentar o bônus em +1.',
'Insolência': 'Você soma seu Carisma na Defesa, limitado pelo seu nível. Esta habilidade exige liberdade de movimentos; você não pode usá-la se estiver de armadura pesada ou na condição imóvel.'
},
'qntPericias': 2,
'escolhaPericias': [
'ACROBACIA+', 'ATLETISMO', 'ATUAÇÃO', 'DIPLOMACIA', 'FORTITUDE', 'INICIATIVA', 'INTIMIDAÇÃO', 'LUTA', 'OFÍCIO*', 'PERCEPÇÃO', 'PILOTAGEM*', 'PONTARIA'
]
},

'Ermitão': {
'vidaInicial': 12,
'vidaPorNivel': 3,
'mpInicial': 4,
'mpPorNivel': 4,
'periciasTreinadas': {
'SOBREVIVÊNCIA': true,
'VONTADE': true
},
'habilidadesIniciais': {
'Devoto Fiel': 'Você se torna devoto de um deus disponível para druidas. Ao contrário de devotos normais, você recebe dois poderes concedidos por se tornar devoto, em vez de apenas um.',
'Empatia Selvagem': 'Você pode se comunicar com animais, criaturas vegetais não inteligentes (Int -4 ou -5) e espíritos por meio de linguagem corporal e vocalizações. Você pode usar Adestramento com animais para mudar atitude e persuasão (veja a página 118).',
'Magias': 'Escolha três escolas de magia. Uma vez feita, essa escolha não pode ser mudada. Você pode lançar magias divinas de 1° círculo que pertençam a essas escolas. À medida que sobe de nível, pode lançar magias de círculos maiores (2° círculo no 6° nível, 3° círculo no 10° nível e 4° círculo no 14° nível). Você começa com duas magias de 1° círculo. A cada nível par (2°, 4° etc.), aprende uma magia de qualquer círculo e escola que possa lançar. Seu atributo-chave para lançar magias é Sabedoria e você soma sua Sabedoria no seu total de PM. Veja o Capítulo 4 para as regras de magia.'
},
'qntPericias': 2,
'escolhaPericias': [
'ADESTRAMENTO*', 'ATLETISMO', 'CAVALGAR', 'CONHECIMENTO*', 'CURA', 'FORTITUDE', 'INICIATIVA', 'INTUIÇÃO', 'LUTA', 'MISTICISMO*', 'OFÍCIO*', 'PERCEPÇÃO', 'RELIGIÃO*'
]
},

'Inovador': {
'vidaInicial': 20,
'vidaPorNivel': 5,
'mpInicial': 3,
'mpPorNivel': 3,
'proficiencias': ['Armas Marciais', 'Armaduras Pesadas', 'Escudos'],
'periciasTreinadas': {
'opcional': ['LUTA', 'PONTARIA'],
'ACROBACIA+': true
},
'habilidadesIniciais': {
'Do Bom e do Melhor': 'Você começa o jogo com uma arma, armadura ou escudo superior a sua escolha, de até T\$ 500. Entretanto, você é considerado não proficiente em qualquer arma, armadura ou escudo que não seja superior ou mágico.',
'Sequência Especial': 'Você pode gastar 2 PM para iniciar uma sequência de movimentos inovadores. Quando faz isso, a cada vez que ataca com uma arma que ainda não tenha usado nessa sequência, você recebe um bônus de +1 em testes de ataque e rolagens de dano (cumulativo até +2). A cada 4 níveis, você pode gastar +1 PM para aumentar o limite desses bônus em +2. A sequência termina ao fim da cena ou se você ficar 1 rodada sem trocar pelo menos uma arma.',
},
'qntPericias': 2,
'escolhaPericias': [
'ADESTRAMENTO*', 'ATLETISMO', 'CONHECIMENTO*', 'FORTITUDE', 'GUERRA*', 'INICIATIVA', 'INTIMIDAÇÃO', 'INVESTIGAÇÃO', 'LUTA', 'OFÍCIO*', 'PONTARIA', 'REFLEXOS'
]
},

'Machado de Pedra': {
'vidaInicial': 24,
'vidaPorNivel': 6,
'mpInicial': 3,
'mpPorNivel': 3,
'proficiencias': ['Escudos'],
'periciasTreinadas': {
'FORTITUDE': true,
'LUTA': true
},
'habilidadesIniciais': {
'Fúria': 'Você pode gastar 2 PM para invocar uma fúria selvagem. Você recebe +2 em testes de ataque e rolagens de dano corpo a corpo, mas não pode fazer nenhuma ação que exija calma e concentração (como usar a perícia Furtividade ou lançar magias). A cada cinco níveis, pode gastar +1 PM para aumentar os bônus em +1. A Fúria termina se, ao fim da rodada, você não tiver atacado nem sido alvo de um efeito (ataque, habilidade, magia...) hostil.',
'Machado de Pedra': 'Você não recebe proficiência com armas simples. Você sabe usar apenas adaga, azagaia, clava, funda, lança, machadinha e tacape. No 9° nível, aprende a usar uma arma simples ou marcial a sua escolha. Entretanto, quando ataca com uma arma natural, um ataque desarmado ou uma dessas armas, você recebe +1 no teste de ataque e na rolagem de dano.',
'Tanga de Peles': 'Você não recebe proficiência com armaduras leves. Entretanto, se não estiver usando armadura, você soma sua Constituição na Defesa. Além disso, no 3° nível, e a cada quatro níveis seguintes, você recebe +1 na Defesa.',
},
'qntPericias': 2,
'escolhaPericias': [
'ADESTRAMENTO*', 'ATLETISMO', 'CAVALGAR', 'INICIATIVA', 'INTIMIDAÇÃO', 'OFÍCIO*', 'PERCEPÇÃO', 'PONTARIA', 'SOBREVIVÊNCIA', 'VONTADE'
]
},

'Magimarcialista': {
'vidaInicial': 16,
'vidaPorNivel': 4,
'mpInicial': 4,
'mpPorNivel': 4,
'proficiencias': ['Armas Marciais'],
'periciasTreinadas': {
'ATUAÇÃO': true,
'LUTA': true
},
'habilidadesIniciais': {
'Cadência Magimarcial': 'Sempre que lança uma magia de bardo você recebe uma carga arcana e, sempre que faz a ação agredir, recebe uma carga marcial. Você pode acumular um máximo de cargas de cada tipo igual ao seu Carisma e elas duram até o fim da cena.',
'Magias': 'Escolha três escolas de magia. Uma vez feita, essa escolha não pode ser mudada. Você pode lançar magias arcanas de 1° círculo que pertençam a essas escolas. À medida que sobe de nível, pode lançar magias de círculos maiores (2° círculo no 6° nível, 3° círculo no 10° nível e 4° círculo no 14° nível). Você começa com duas magias de 1° círculo. A cada nível par (2°, 4° etc.), aprende uma magia de qualquer círculo e escola que possa lançar. Você pode lançar essas magias vestindo armaduras leves sem precisar de testes de Misticismo. Seu atributo-chave para lançar magias é Carisma e você soma seu Carisma no seu total de PM.',
'Magificação': 'Se tiver pelo menos 1 carga arcana e 1 carga marcial, você recebe +2 em testes de ataque e rolagens de dano e é considerado sob Inspiração para efeitos baseados nisso. A cada cinco níveis, esses bônus aumentam em +1.',
},
'qntPericias': 6,
'escolhaPericias': [
'ACROBACIA+', 'ATLETISMO', 'CAVALGAR', 'CONHECIMENTO*', 'DIPLOMACIA', 'ENGANAÇÃO', 'FORTITUDE', 'GUERRA*', 'INICIATIVA', 'JOGATINA*', 'MISTICISMO*', 'REFLEXOS'
]
},

'Necromante': {
'vidaInicial': 8,
'vidaPorNivel': 2,
'mpInicial': 6,
'mpPorNivel': 6,
'habilidadesIniciais':{
'Magias':'Você pode lançar magias arcanas de 1° círculo. A cada quatro níveis, pode lançar magias de um círculo maior (2° círculo no 5° nível, 3° círculo no 9° nível e assim por diante). Você começa com três magias de 1° círculo. A cada nível, aprende uma magia de qualquer círculo que possa lançar. Seu atributo-chave para lançar magias é definido pelo seu Caminho (veja acima) e você soma seu atributo-chave no seu total de PM. Veja o Capítulo 4 para as regras de magia.',
'Caminho do Necromante':'Você lança magias por meio de uma conexão com a morte. Você pode aprender magias de necromancia divinas como se fossem arcanas, mas não pode aprender magias de encantamento e pelo menos metade das magias que aprender devem ser de necromancia. Além disso, para lançar suas magias você precisa primeiro acessar sua conexão com a morte. Para isso, você deve gastar uma quantidade de PV igual ao círculo máximo de magias que deseja usar (limitado pelo círculo máximo a que tem acesso). Uma vez ativada, a conexão se mantém até o fim da cena. Seu atributo-chave para magias é Inteligência.',
'Falar com Mortos':'Você pode se comunicar com mortos-vivos por meio de seus poderes arcanos. Você pode usar Misticismo com mortos-vivos para mudar atitude e persuasão. A partir do 3° nível, você pode gastar uma ação padrão e 1 PM para conversar com um cadáver em alcance curto. Esta habilidade funciona como a magia Voz Divina, com o aprimoramento de conceder um pouco de vida a um cadáver.'
},
'periciasTreinadas': {
'MISTICISMO*': true,
'VONTADE': true
},
'qntPericias': 2,
'escolhaPericias': [
'CONHECIMENTO*', 'CURA', 'DIPLOMACIA', 'ENGANAÇÃO', 'FORTITUDE', 'INICIATIVA', 'INTIMIDAÇÃO', 'INTUIÇÃO', 'INVESTIGAÇÃO', 'NOBREZA*', 'OFÍCIO*', 'PERCEPÇÃO'
]
},

'Santo': {
'vidaInicial': 20,
'vidaPorNivel': 5,
'mpInicial': 4,
'mpPorNivel': 4,
'proficiencias': ['Armas Marciais', 'Armaduras Pesadas', 'Escudos'],
'periciasTreinadas': {
'RELIGIÃO*': true,
'VONTADE': true
},
'habilidadesIniciais': {
'Abençoado': 'Você soma seu Carisma no seu total de pontos de mana no 1° nível. Além disso, torna-se devoto de um deus disponível para paladinos. Ao contrário de devotos normais, você recebe dois poderes concedidos por se tornar devoto, em vez de apenas um.',
'Código do Herói': 'Você deve sempre manter sua palavra e nunca pode recusar um pedido de ajuda de alguém inocente. Além disso, nunca pode mentir, trapacear ou roubar. Se violar o código, você perde todos os seus PM e só pode recuperá-los a partir do próximo dia.',
'Ladainha de Combate': `Você pode gastar uma ação padrão e 2 PM para gerar uma aura de 9m de raio com duração sustentada. Você e os aliados dentro da aura recebem +1 em testes de ataque, rolagens de dano e na Defesa. A cada quatro níveis, você pode gastar +2 PM para aumentar esses bônus em +1. Sua ladainha conta como Aura Sagrada para pré-requisitos e efeitos de poderes de paladino.
No 5° nível, você e os aliados dentro da aura causam +1d8 pontos de dano de luz com ataques contra devotos de deuses que canalizam apenas energia negativa e criaturas malignas (a critério do mestre).
No 9° nível, suas armas e as dos aliados dentro da aura recebem o encanto veloz.`
},
'qntPericias': 2,
'escolhaPericias': [
'ADESTRAMENTO*', 'ATLETISMO', 'CONHECIMENTO*', 'CURA', 'DIPLOMACIA', 'FORTITUDE', 'GUERRA*', 'INICIATIVA', 'INTUIÇÃO', 'LUTA', 'OFÍCIO*', 'PERCEPÇÃO'
]
},

'Seteiro': {
'vidaInicial': 16,
'vidaPorNivel': 4,
'mpInicial': 4,
'mpPorNivel': 4,
'proficiencias': ['Armas Marciais'],
'periciasTreinadas': {
'PONTARIA': true,
'SOBREVIVÊNCIA': true
},
'habilidadesIniciais': {
'Marca da Presa': 'Você pode gastar uma ação de movimento e 1 PM para analisar uma criatura em alcance curto. Até o fim da cena, você recebe +1d4 nas rolagens de dano contra essa criatura. A cada quatro níveis, você pode gastar +1 PM para aumentar o bônus de dano (veja a tabela da classe).',
'Caminho do Atirador': 'Você abriu mão do treinamento convencional de um caçador para abraçar o caminho do atirador. Suas habilidades de seteiro relacionadas a ataques e armas só funcionam com arcos e bestas.',
'Tiro de Supressão': 'Sempre que você causa dano com um arco ou besta em uma criatura que esteja sob efeito de sua Marca da Presa, essa criatura sofre uma penalidade cumulativa de –1 em rolagens de dano, até um valor igual à quantidade de PM gasta em Marca da Presa, até o fim da cena.'
},
'qntPericias': 6,
'escolhaPericias': [
'ADESTRAMENTO*', 'ATLETISMO', 'CAVALGAR', 'CURA', 'FORTITUDE', 'FURTIVIDADE+', 'INICIATIVA', 'INVESTIGAÇÃO', 'LUTA', 'OFÍCIO*', 'PERCEPÇÃO', 'REFLEXOS'
]
},

'Usurpador': {
'vidaInicial': 16,
'vidaPorNivel': 4,
'mpInicial': 5,
'mpPorNivel': 5,
'proficiencias': ['Armaduras Pesadas', 'Escudos'],
'periciasTreinadas': {
'ENGANAÇÃO': true,
'VONTADE': true
},
'habilidadesIniciais': {
'Inimigo dos Deuses': 'Por roubar o poder de todos os deuses, o usurpador não é aceito por nenhum. Você não pode ter nenhuma devoção.',
'Magias': 'Você pode lançar magias divinas de 1° círculo. A cada quatro níveis, pode lançar magias de um círculo maior (2° círculo no 5° nível, 3° círculo no 9° nível e assim por diante). Você não começa com nenhuma magia e não aprende magias automaticamente como um clérigo faria (mas veja Usurpar, a seguir). Seu atributo-chave para lançar magias é Carisma e você soma seu Carisma no seu total de PM.',
'Usurpar': 'Você pode lançar qualquer magia divina de um círculo a que tenha acesso. Para lançar uma magia dessa forma, deve passar em um teste de Enganação (CD 15 + custo em PM da magia). Se falhar, a magia é perdida, mas os PM são gastos mesmo assim. Você não pode escolher 10 nesse teste, mesmo que possua uma habilidade que permita isso, e sofre penalidade de armadura nele. Além disso, sofre uma penalidade de –5 se estiver em um local contendo um símbolo sagrado visível.',
},
'qntPericias': 2,
'escolhaPericias': [
'ATUAÇÃO', 'CONHECIMENTO*', 'CURA', 'DIPLOMACIA', 'FURTIVIDADE+', 'INICIATIVA', 'INTIMIDAÇÃO', 'INTUIÇÃO', 'MISTICISMO*', 'NOBREZA*', 'OFÍCIO*', 'PERCEPÇÃO', 'REFLEXOS', 'RELIGIÃO*'
]
},

'Vassalo': {
'vidaInicial': 20,
'vidaPorNivel': 5,
'mpInicial': 3,
'mpPorNivel': 3,
'proficiencias': ['Armas Marciais', 'Escudos'],
'periciasTreinadas': {
'FORTITUDE': true,
'LUTA': true
},
'habilidadesIniciais': {
'Código de Honra': 'Você não pode atacar um oponente pelas costas (em termos de jogo, não pode se beneficiar do bônus de flanquear), caído, desprevenido ou incapaz de lutar. Se violar o código, você perde todos os seus PM e só pode recuperá-los a partir do próximo dia. Rebaixar-se ao nível dos covardes e desesperados abala a autoconfiança que eleva o cavaleiro.',
'Baluarte': 'Quando sofre um ataque ou faz um teste de resistência, você pode gastar 1 PM para receber +2 na Defesa e nos testes de resistência até o início do seu próximo turno. A cada quatro níveis, pode gastar +1 PM para aumentar o bônus em +2. A partir do 7° nível, quando usa esta habilidade, você pode gastar 2 PM adicionais para fornecer o mesmo bônus a todos os aliados adjacentes. Por exemplo, pode gastar 4 PM ao todo para receber +4 na Defesa e nos testes de resistência e fornecer este mesmo bônus aos outros. A partir do 15° nível, você pode gastar 5 PM adicionais para fornecer o mesmo bônus a todos os aliados em alcance curto.',
'Jovem Pajem': 'Você inicia sua carreira como um pajem, servindo a um sir ou dame mais experiente. Você se torna treinado em Adestramento ou Ofício (armeiro).',
'Suserano': 'Escolha um membro da nobreza aprovado pelo mestre. Você serve a esse nobre, sendo oficialmente reconhecido como parte de sua corte. Os efeitos de seu status ficam a cargo do mestre mas, como regra geral, você recebe +5 em testes de Diplomacia e Intimidação ao lidar com vassalos de seu suserano de nível inferior ao seu e, nas terras dele, pode obter alojamento e alimentação sem custo. Se deixar de servir a seu suserano por qualquer motivo, você perde todos os seus PM e só pode recuperá-los após ser aceito por outro suserano.',
},
'qntPericias': 2,
'escolhaPericias': [
'ADESTRAMENTO*', 'ATLETISMO', 'CAVALGAR', 'DIPLOMACIA', 'GUERRA*', 'INICIATIVA', 'INTIMIDAÇÃO', 'NOBREZA*', 'PERCEPÇÃO', 'VONTADE'
]
},

'Ventanista': {
'vidaInicial': 12,
'vidaPorNivel': 3,
'mpInicial': 4,
'mpPorNivel': 4,
'periciasTreinadas': {
'LADINAGEM*+': true,
'REFLEXOS': true
},
'habilidadesIniciais': {
'Charme': 'Você soma seu Carisma em seu total de PM. Quando faz um teste de perícia (exceto testes de ataque), você pode gastar uma quantidade de PM a sua escolha (limitada pelo seu Carisma). Para cada PM que gastar, recebe +2 no teste.',
'Truques do Ofício': `Você pode lançar magias arcanas de 1° círculo, mas apenas de encantamento e ilusão. Esta não é uma habilidade mágica e provém da sua capacidade de enganar outras pessoas. À medida que sobe de nível, pode lançar magias de círculos maiores (2° círculo no 6° nível, 3° círculo no 10° nível e 4° círculo no 14° nível). Você começa com duas magias de 1° círculo. A cada nível par (2°, 4° etc.), aprende uma magia de qualquer círculo que possa lançar. Você pode lançar essas magias vestindo armaduras leves sem precisar de testes de Misticismo. Seu atributo-chave para lançar magias é Inteligência.`,
},
'qntPericias': 8,
'escolhaPericias': [
'ACROBACIA+', 'ATLETISMO', 'ATUAÇÃO', 'CAVALGAR', 'CONHECIMENTO*', 'DIPLOMACIA', 'ENGANAÇÃO', 'FURTIVIDADE+', 'INICIATIVA', 'INTIMIDAÇÃO', 'INTUIÇÃO', 'INVESTIGAÇÃO', 'JOGATINA*', 'NOBREZA*', 'OFÍCIO*', 'PERCEPÇÃO', 'PILOTAGEM*'
]
},
};

module.exports = classesRPG;