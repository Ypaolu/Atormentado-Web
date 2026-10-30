const herancasPorRaca = {

'Suraggel': {
    'opcoes': [
      'Aggelus',
      'Sulfure',
    ],
    'bonus': {
      'Aggelus': {'sabedoria': 2, 'carisma': 1},
      'Sulfure': {'destreza': 2, 'inteligência': 1},
    },
    'habilidades': {
      'Aggelus': {
        'Luz Sagrada': 'Você recebe +2 em Diplomacia e Intuição. Além disso, pode lançar Luz (como uma magia divina; atributo-chave Carisma). Caso aprenda novamente essa magia, seu custo diminui em –1 PM. Você pode trocar essa habilidade por uma Herança dos Deuses (Habilidade do Suraggel).',
      },
      'Sulfure': {
        'Sombras Profanas': 'Você recebe +2 em Enganação e Furtividade. Além disso, pode lançar Escuridão (como uma magia divina; atributo-chave Intelecto). Caso aprenda novamente essa magia, seu custo diminui em –1 PM. Você pode trocar essa habilidade por uma Herança dos Deuses (Habilidade do Suraggel).',
      },
    }
  },

  'Moreau': {
    'opcoes': [
      'Herança da Coruja',
      'Herança da Hiena',
      'Herança da Raposa',
      'Herança da Serpente',
      'Herança do Búfalo',
      'Herança do Coelho',
      'Herança do Crocodilo',
      'Herança do Gato',
      'Herança do Leão',
      'Herança do Lobo',
      'Herança do Morcego',
      'Herança do Urso',
    ],
    'bonus': {
      'Herança da Coruja': {'sabedoria': 1},
      'Herança da Hiena': {'sabedoria': 1},
      'Herança da Raposa': {'inteligência': 1},
      'Herança da Serpente': {'inteligência': 1},
      'Herança do Búfalo': {'força': 1},
      'Herança do Coelho': {'destreza': 1},
      'Herança do Crocodilo': {'constituição': 1},
      'Herança do Gato': {'carisma': 1},
      'Herança do Leão': {'força': 1},
      'Herança do Lobo': {'carisma': 1},
      'Herança do Morcego': {'destreza': 1},
      'Herança do Urso': {'constituição': 1},
    },
    'tamanho': {
      'Herança do Urso': 'Grande'
    },
    'deslocamento': {
      'Herança da Raposa': '12m',
      'Herança do Coelho': '12m'
    },
    'habilidades': {

      'Herança da Coruja': {
        'Espreitador': 'Você recebe visão no escuro e +2 em Percepção e Vontade.',
        'Garras': 'Você tem duas armas naturais de garra (dano 1d6, crítico x2, corte), uma em cada mão. Uma vez por rodada, quando usa a ação agredir para atacar com uma arma, você pode gastar 1 PM para fazer um ataque corpo a corpo extra com uma das garras, desde que ela esteja livre e não tenha sido usada para atacar neste turno. Como alternativa, se tiver habilidades que exijam uma arma secundária (como Estilo de Duas Armas), você pode usá-las com suas garras.',
        'Sapiência': 'Você pode lançar uma magia de 1° círculo de adivinhação a sua escolha (atributo-chave Sabedoria). Caso aprenda novamente essa magia, seu custo diminui em –1 PM.',
      },
      'Herança da Hiena': {
        'Destemor': 'Você recebe +2 em rolagens de dano e em testes de resistência contra criaturas maiores que você.',
        'Faro': 'Você tem olfato apurado. Contra inimigos em alcance curto que não possa ver, você não fica desprevenido e camuflagem total lhe causa apenas 20% de chance de falha.',
        'Mordida': 'Você possui uma arma natural de mordida (dano 1d6, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com a mordida.',
      },
      'Herança da Raposa': {
        'Agarra-me se Puderes': 'Seu deslocamento é 12m (em vez de 9m) e você tem visão na penumbra.',
        'Esperteza Vulpina': 'Você recebe +2 em duas perícias originalmente baseadas em Inteligência ou Carisma, a sua escolha.',
        'Faro': 'Você tem olfato apurado. Contra inimigos em alcance curto que não possa ver, você não fica desprevenido e camuflagem total lhe causa apenas 20% de chance de falha.',
      },
      'Herança da Serpente': {
        'Arborícola': 'Você recebe deslocamento de escalada 6m e +2 em Furtividade.',
        'Constritor': 'Você recebe +2 em testes para agarrar e em rolagens de dano contra criaturas que estiver agarrando.',
        'Instintos Traiçoeiros': 'Você recebe visão no escuro e +2 em Diplomacia e na CD de seus efeitos mentais.',
      },
      'Herança do Búfalo': {
        'Chifres': 'Você possui uma arma natural de chifres (dano 1d6, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com os chifres.',
        'Faro': 'Você tem olfato apurado. Contra inimigos em alcance curto que não possa ver, você não fica desprevenido e camuflagem total lhe causa apenas 20% de chance de falha.',
        'Marrada Impressionante': 'Você recebe +2 em ataques em investida e em testes para empurrar, e pode usar Força como atributo-chave de Intimidação (em vez de Carisma).',
      },
      'Herança do Coelho': {
        'Patas Ligeiras': 'Seu deslocamento é 12m e, quando faz uma investida ou um teste de Atletismo para correr, você não precisa percorrer uma linha reta.',
        'Pé de Coelho': 'Quando faz um teste de uma perícia baseada em Destreza (exceto testes de ataque), você pode gastar 1 PM para rolar dois dados e usar o melhor resultado.',
        'Senso de Preservação': 'Você recebe visão na penumbra e +2 em Percepção e Reflexos.',
      },
      'Herança do Crocodilo': {
        'Mordida Poderosa': 'Você possui uma arma natural de mordida (dano 1d6, crítico x2, perfuração), com a qual recebe +2 em testes de agarrar. Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com a mordida.',
        'Predador Aquático': 'Você tem deslocamento de natação 6m e recebe +1 na Defesa e +2 em Furtividade.',
        'Surto Reptiliano': 'Uma vez por cena, você pode gastar 1 PM para realizar uma ação de movimento adicional em seu turno.',
      },
      'Herança do Gato': {
        'As Muitas Vidas de um Gato': 'Você soma seu Carisma em testes de Constituição para estabilizar sangramento e em Acrobacia e, se estiver consciente em uma queda, reduz o dano dela em 3d6.',
        'Garras': 'Você tem duas armas naturais de garra (dano 1d6, crítico x2, corte), uma em cada mão. Uma vez por rodada, quando usa a ação agredir para atacar com uma arma, você pode gastar 1 PM para fazer um ataque corpo a corpo extra com uma das garras, desde que ela esteja livre e não tenha sido usada para atacar neste turno. Como alternativa, se tiver habilidades que exijam uma arma secundária (como Estilo de Duas Armas), você pode usá-las com suas garras.',
        'Sentidos Felinos': 'Você recebe visão na penumbra e +2 em Furtividade e Percepção.',
      },
      'Herança do Leão': {
        'Mordida': 'Você possui uma arma natural de mordida (dano 1d8, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com a mordida.',
        'Rugido Imponente': 'Você pode gastar uma ação de movimento e 1 PM para emitir um rugido assustador. Todos os inimigos em alcance curto sofrem -2 em rolagens de dano por 1 rodada. Medo.',
        'Sentidos da Realeza': 'Você recebe visão na penumbra e +2 em Intimidação e Percepção',
      },
      'Herança do Lobo': {
        'Faro': 'Você tem olfato apurado. Contra inimigos em alcance curto que não possa ver, você não fica desprevenido e camuflagem total lhe causa apenas 20% de chance de falha.',
        'Mordida': 'Você possui uma arma natural de mordida (dano 1d6, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com a mordida.',
        'Táticas da Matilha': 'Você recebe +2 nas rolagens de dano e na margem de ameaça em ataques contra oponentes que esteja flanqueando.',
      },
      'Herança do Morcego': {
        'Asas': 'Você pode pairar a 1,5m do chão com deslocamento 9m. Isso permite que você ignore terreno difícil e o torna imune a dano por queda (a menos que esteja inconsciente). Se não estiver usando armadura pesada, você pode gastar 1 PM por rodada para voar com deslocamento de 12m. Você precisa de espaço para abrir suas asas; quando paira ou voa, ocupa o espaço de uma criatura de uma categoria de tamanho maior que a sua.',
        'Criatura da Noite': 'Você recebe visão no escuro e +2 em Furtividade e Percepção.',
        'Ecolocalização': 'Você pode gastar 1 PM para receber percepção às cegas em alcance médio por 1 rodada.',
      },
      'Herança do Urso': {
        'Abraço de Urso': 'Você é Grande e pode usar Constituição como atributo-chave de Intimidação (em vez de Carisma).',
        'Faro': 'Você tem olfato apurado. Contra inimigos em alcance curto que não possa ver, você não fica desprevenido e camuflagem total lhe causa apenas 20% de chance de falha.',
        'Mordida': 'Você possui uma arma natural de mordida (dano 1d8, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com a mordida.',
      },
    },
  },

  'Nagah': {
    'opcoes': [
      'Macho',
      'Fêmea',
    ],
    'bonus': {
      'Macho': {'força': 1, 'destreza': 1, 'constituição': 1},
      'Fêmea': {'inteligência': 1, 'sabedoria': 1, 'carisma': 1},
    },
  },

  'Golem': {
    'opcoes': [
      'Padrão',
      'Variantes',
    ],
    'chassis': [
      'Barro',
      'Bronze',
      'Carne',
      'Espelhos',
      'Ferro',
      'Gelo Eterno',
      'Pedra',
      'Sucata',
      'Dourado'
    ],
    'fontesEnergia': {
      'Alquímica': {
        'descricao': 'Uma mistura alquímica gera a energia necessária à sua vida. Você pode gastar uma ação padrão para ingerir um item alquímico qualquer; se fizer isso, recupera 1 PM.'
      },
      'Elemental': {
        'Água': {
          'descricao': 'Você possui um espírito elemental de Água preso em seu corpo. Você é imune a dano de Frio. Se fosse sofrer dano mágico de Frio, em vez disso cura PV em quantidade igual à metade do dano.',
          'imunidades': ['Frio'],
          'excecao': ['Carne']
        },
        'Ar': {
          'descricao': 'Você possui um espírito elemental de Ar preso em seu corpo. Você é imune a dano de Eletricidade. Se fosse sofrer dano mágico de Eletricidade, em vez disso cura PV em quantidade igual à metade do dano.',
          'imunidades': ['Eletricidade']
        },
        'Fogo': {
          'descricao': 'Você possui um espírito elemental de Fogo preso em seu corpo. Você é imune a dano de Fogo. Se fosse sofrer dano mágico de Fogo, em vez disso cura PV em quantidade igual à metade do dano.',
          'imunidades': ['Fogo'],
          'excecao': ['Carne', 'Gelo Eterno']
        },
        'Terra': {
          'descricao': 'Você possui um espírito elemental de Terra preso em seu corpo. Você é imune a dano de Ácido. Se fosse sofrer dano mágico de Ácido, em vez disso cura PV em quantidade igual à metade do dano.',
          'imunidades': ['Ácido']
        },
      },
      'Sagrada': {
        'descricao': 'Você foi animado por um texto ou símbolo sagrado depositado em seu corpo. Você pode lançar uma magia divina de 1° círculo a sua escolha (atributo-chave Sabedoria). Caso aprenda novamente essa magia, seu custo diminui em –1 PM. Alguém treinado em Religião pode trocar essa magia com um ritual que demora um dia e exige o gasto de um pergaminho mágico com outra magia de 1° círculo.'
      },
      'Vapor': {
        'descricao': 'Seu corpo é movido por vapor e engrenagens. Você é imune a dano de fogo; se fosse sofrer dano desse tipo, em vez disso seu deslocamento aumenta em 4,5m por 1 rodada. Entretanto, dano de frio deixa-o lento por 1 rodada. Você pode gastar uma ação padrão e PM para soprar um jato de vapor escaldante em um cone de 4,5m. Criaturas na área sofrem 1d6 pontos de dano de fogo por PM gasto e ficam em chamas (Ref CD Con reduz à metade e evita a condição).',
        'imunidades': ['Fogo'],
        'excecao': ['Carne', 'Gelo Eterno'],
      },
    },
    'bonus': {
      'Barro': {'força': 1, 'constituição': 2, 'carisma': -1},
      'Bronze': {'força': 1, 'carisma': -1, /*+1 em 2 atributos*/},
      'Carne': {'constituição': 2, 'força': 2, 'carisma': -2},
      'Espelhos': {'carisma': 1, 'sabedoria': 1, 'constituição': -1, 'força': 1},
      'Ferro': {'força': 2, 'constituição': 1, 'carisma': -1,},
      'Gelo Eterno': {'força': 1, 'carisma': -1, 'constituição': 2},
      'Pedra': {'força': 1, 'carisma': -1, 'constituição': 2},
      'Sucata': {'força': 2, 'constituição': 1, 'carisma': -1},
      'Dourado': {'força': 2, 'carisma': 1}
    },
    'imunidades': {
      'Carne': ['Metamorfose', 'Trevas'],
      'Gelo Eterno': ['Frio'],
      'todos': ['Cansaço', 'Metabólicos', 'Venenos']
    },
    'resistencias': {
      'Gelo Eterno': ['Fogo 10'],
      'Pedra': ['Corte 5', 'Fogo 5', 'Perfuração 5']
    },
    'deslocamento': {
      'Barro': '9m',
      'Bronze': '9m',
      'Carne': '6m',
      'Espelhos': '9m',
      'Ferro': '6m',
      'Gelo Eterno': '6m',
      'Pedra': '6m',
      'Sucata': '6m',
      'Dourado': '9m',
    },
    'tamanho': {
      'Pequeno': {
        'destreza': 1
      },
      'Médio': {},
      'Grande': {
        'destreza': -1
      }
    },
    'habilidades': {
      'Barro': {
        'Chassi de Barro': 'Você leva um dia para vestir ou remover uma armadura (pois precisa acoplar as peças dela a seu chassi). Entretanto, por ser acoplada, sua armadura não conta no limite de itens que você pode usar (mas você só pode usar uma armadura). Seu deslocamento não é afetado por terreno difícil e você passa automaticamente em testes de Acrobacia para passar por espaços apertados. Se permanecer mais de um dia sem contato com água, você não recupera PM com descanso até voltar para a água.',
        'Criatura Artificial': 'Você é uma criatura do tipo construto. Recebe visão no escuro e imunidade a cansaço, efeitos metabólicos e veneno. Além disso, não precisa respirar, alimentar-se ou dormir, mas não se beneficia de cura mundana e de itens da categoria alimentação. Você precisa ficar inerte por 8 horas por dia para recarregar sua fonte de energia. Se fizer isso, recupera PV e PM por descanso em condições normais (golens não são afetados por condições boas ou ruins de descanso). Por fim, a perícia Cura não funciona em você, mas Ofício (artesão) pode ser usada no lugar dela.',
        'Propósito de Criação': 'Você foi construído “pronto” para um propósito específico e não teve uma infância. Você não tem direito a escolher uma origem, mas recebe um poder geral a sua escolha.',
      },
      'Bronze': {
        'Chassi de Bronze': 'Seu deslocamento não é reduzido por armaduras pesadas ou excesso de carga. Sua armadura não é acoplada ao seu corpo; você pode removê-la e colocá-la no tempo normal, mas ela conta em seu limite de itens vestidos.',
        'Criatura Artificial': 'Você é uma criatura do tipo construto. Recebe visão no escuro e imunidade a cansaço, efeitos metabólicos e veneno. Além disso, não precisa respirar, alimentar-se ou dormir, mas não se beneficia de cura mundana e de itens da categoria alimentação. Você precisa ficar inerte por 8 horas por dia para recarregar sua fonte de energia. Se fizer isso, recupera PV e PM por descanso em condições normais (golens não são afetados por condições boas ou ruins de descanso). Por fim, a perícia Cura não funciona em você, mas Ofício (artesão) pode ser usada no lugar dela.',
        'Propósito de Criação': 'Você foi construído “pronto” para um propósito específico e não teve uma infância. Você não tem direito a escolher uma origem, mas recebe um poder geral a sua escolha.',
      },
      'Carne': {
        'Chassi de Carne': 'Você leva um dia para vestir ou remover uma armadura (pois precisa acoplar as peças dela a seu chassi). Entretanto, por ser acoplada, sua armadura não conta no limite de itens que você pode usar (mas você só pode usar uma armadura). Seu deslocamento é 6m, mas não é reduzido por uso de armadura ou excesso de carga. Você recebe imunidade a metamorfose e trevas, mas não pode escolher elemental (água ou fogo ou vapor como sua fonte de energia, e dano mágico de fogo e frio o deixa lento por 1d4 rodadas.',
        'Criatura Artificial': 'Você é uma criatura do tipo construto. Recebe visão no escuro e imunidade a cansaço, efeitos metabólicos e veneno. Além disso, não precisa respirar, alimentar-se ou dormir, mas não se beneficia de cura mundana e de itens da categoria alimentação. Você precisa ficar inerte por 8 horas por dia para recarregar sua fonte de energia. Se fizer isso, recupera PV e PM por descanso em condições normais (golens não são afetados por condições boas ou ruins de descanso). Por fim, a perícia Cura não funciona em você, mas Ofício (artesão) pode ser usada no lugar dela.',
        'Propósito de Criação': 'Você foi construído “pronto” para um propósito específico e não teve uma infância. Você não tem direito a escolher uma origem, mas recebe um poder geral a sua escolha.',
      },
      'Espelhos': {
        'Chassi de Espelhos': 'Você leva um dia para vestir ou remover uma armadura (pois precisa acoplar as peças dela a seu chassi). Entretanto, por ser acoplada, sua armadura não conta no limite de itens que você pode usar (mas você só pode usar uma armadura). Quando uma criatura em alcance curto usa uma habilidade de classe que você possa ver, você pode gastar 1 PM para copiar essa habilidade. Até o fim do seu próximo turno, você pode usá-la como uma habilidade de raça (se ela usar um atributo para algo, use seu Carisma). Se copiar outra habilidade, você perde a anterior. É possível também copiar habilidades de ameaças. Qualquer magia fornecida pela habilidade Magias, bem como qualquer habilidade com o mesmo nome de uma habilidade de classe, é considerada uma habilidade de classe.',
        'Criatura Artificial': 'Você é uma criatura do tipo construto. Recebe visão no escuro e imunidade a cansaço, efeitos metabólicos e veneno. Além disso, não precisa respirar, alimentar-se ou dormir, mas não se beneficia de cura mundana e de itens da categoria alimentação. Você precisa ficar inerte por 8 horas por dia para recarregar sua fonte de energia. Se fizer isso, recupera PV e PM por descanso em condições normais (golens não são afetados por condições boas ou ruins de descanso). Por fim, a perícia Cura não funciona em você, mas Ofício (artesão) pode ser usada no lugar dela.',
        'Propósito de Criação': 'Você foi construído “pronto” para um propósito específico e não teve uma infância. Você não tem direito a escolher uma origem, mas recebe um poder geral a sua escolha.',
      },
      'Ferro': {
        'Chassi de Ferro': 'Você leva um dia para vestir ou remover uma armadura (pois precisa acoplar as peças dela a seu chassi). Entretanto, por ser acoplada, sua armadura não conta no limite de itens que você pode usar (mas você só pode usar uma armadura). Seu deslocamento é 6m, mas não é reduzido por uso de armadura ou excesso de carga. Você recebe +2 na Defesa, mas possui penalidade de armadura –2.',
        'Criatura Artificial': 'Você é uma criatura do tipo construto. Recebe visão no escuro e imunidade a cansaço, efeitos metabólicos e veneno. Além disso, não precisa respirar, alimentar-se ou dormir, mas não se beneficia de cura mundana e de itens da categoria alimentação. Você precisa ficar inerte por 8 horas por dia para recarregar sua fonte de energia. Se fizer isso, recupera PV e PM por descanso em condições normais (golens não são afetados por condições boas ou ruins de descanso). Por fim, a perícia Cura não funciona em você, mas Ofício (artesão) pode ser usada no lugar dela.',
        'Propósito de Criação': 'Você foi construído “pronto” para um propósito específico e não teve uma infância. Você não tem direito a escolher uma origem, mas recebe um poder geral a sua escolha.',
      },
      'Gelo Eterno': {
        'Chassi de Gelo Eterno': 'Você leva um dia para vestir ou remover uma armadura (pois precisa acoplar as peças dela a seu chassi). Entretanto, por ser acoplada, sua armadura não conta no limite de itens que você pode usar (mas você só pode usar uma armadura). Seu deslocamento é 6m, mas não é reduzido por uso de armadura ou excesso de carga. Você recebe imunidade a frio e redução de fogo 10, mas não pode escolher elemental (fogo) ou vapor como sua fonte de energia.',
        'Criatura Artificial': 'Você é uma criatura do tipo construto. Recebe visão no escuro e imunidade a cansaço, efeitos metabólicos e veneno. Além disso, não precisa respirar, alimentar-se ou dormir, mas não se beneficia de cura mundana e de itens da categoria alimentação. Você precisa ficar inerte por 8 horas por dia para recarregar sua fonte de energia. Se fizer isso, recupera PV e PM por descanso em condições normais (golens não são afetados por condições boas ou ruins de descanso). Por fim, a perícia Cura não funciona em você, mas Ofício (artesão) pode ser usada no lugar dela.',
        'Propósito de Criação': 'Você foi construído “pronto” para um propósito específico e não teve uma infância. Você não tem direito a escolher uma origem, mas recebe um poder geral a sua escolha.',
      },
      'Pedra': {
        'Chassi de Pedra': 'Você leva um dia para vestir ou remover uma armadura (pois precisa acoplar as peças dela a seu chassi). Entretanto, por ser acoplada, sua armadura não conta no limite de itens que você pode usar (mas você só pode usar uma armadura). Você não pode correr e seu deslocamento é 6m, mas não é reduzido por uso de armadura ou excesso de carga. Você recebe redução de corte, fogo e perfuração 5.',
        'Criatura Artificial': 'Você é uma criatura do tipo construto. Recebe visão no escuro e imunidade a cansaço, efeitos metabólicos e veneno. Além disso, não precisa respirar, alimentar-se ou dormir, mas não se beneficia de cura mundana e de itens da categoria alimentação. Você precisa ficar inerte por 8 horas por dia para recarregar sua fonte de energia. Se fizer isso, recupera PV e PM por descanso em condições normais (golens não são afetados por condições boas ou ruins de descanso). Por fim, a perícia Cura não funciona em você, mas Ofício (artesão) pode ser usada no lugar dela.',
        'Propósito de Criação': 'Você foi construído “pronto” para um propósito específico e não teve uma infância. Você não tem direito a escolher uma origem, mas recebe um poder geral a sua escolha.',
      },
      'Sucata': {
        'Chassi de Sucata': 'Você leva um dia para vestir ou remover uma armadura (pois precisa acoplar as peças dela a seu chassi). Entretanto, por ser acoplada, sua armadura não conta no limite de itens que você pode usar (mas você só pode usar uma armadura). Seu deslocamento é 6m, mas não é reduzido por uso de armadura ou excesso de carga. Quando recebe cuidados prolongados com a perícia Ofício (artesão), sua recuperação de PV aumenta em +2 por nível nesse dia (em vez de +1).',
        'Criatura Artificial': 'Você é uma criatura do tipo construto. Recebe visão no escuro e imunidade a cansaço, efeitos metabólicos e veneno. Além disso, não precisa respirar, alimentar-se ou dormir, mas não se beneficia de cura mundana e de itens da categoria alimentação. Você precisa ficar inerte por 8 horas por dia para recarregar sua fonte de energia. Se fizer isso, recupera PV e PM por descanso em condições normais (golens não são afetados por condições boas ou ruins de descanso). Por fim, a perícia Cura não funciona em você, mas Ofício (artesão) pode ser usada no lugar dela.',
        'Propósito de Criação': 'Você foi construído “pronto” para um propósito específico e não teve uma infância. Você não tem direito a escolher uma origem, mas recebe um poder geral a sua escolha.',
      },
      'Dourado': {
        'Chassi Dourado': 'Você leva um dia para vestir ou remover uma armadura (pois precisa acoplar as peças dela a seu chassi). Entretanto, por ser acoplada, sua armadura não conta no limite de itens que você pode usar (mas você só pode usar uma armadura). Você pode gastar 1 PM para marcar uma criatura em alcance curto como culpada. Até o fim da cena, ou até você usar esta habilidade em outra criatura, você sempre sabe onde a criatura culpada está e, uma vez por rodada, um de seus ataques contra essa criatura causa +1d6 pontos de dano de luz.',
        'Criatura Artificial': 'Você é uma criatura do tipo construto. Recebe visão no escuro e imunidade a cansaço, efeitos metabólicos e veneno. Além disso, não precisa respirar, alimentar-se ou dormir, mas não se beneficia de cura mundana e de itens da categoria alimentação. Você precisa ficar inerte por 8 horas por dia para recarregar sua fonte de energia. Se fizer isso, recupera PV e PM por descanso em condições normais (golens não são afetados por condições boas ou ruins de descanso). Por fim, a perícia Cura não funciona em você, mas Ofício (artesão) pode ser usada no lugar dela.',
        'Propósito de Criação': 'Você foi construído “pronto” para um propósito específico e não teve uma infância. Você não tem direito a escolher uma origem, mas recebe um poder geral a sua escolha.',
      },
    }
  },

};

module.exports = herancasPorRaca;