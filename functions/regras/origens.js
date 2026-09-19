const origensRPG = {

  'Acólito': {
    'beneficios': [
      {'nome': 'CURA', 'tipo': 'pericia'},
      {'nome': 'RELIGIÃO*', 'tipo': 'pericia'},
      {'nome': 'VONTADE', 'tipo': 'pericia'},
      {'nome': 'Medicina', 'tipo': 'habilidade', 'descricao': 'Você pode gastar uma ação completa para fazer um teste de Cura (CD 15) em uma criatura. Se você passar, ela recupera 1d6 PV, mais 1d6 para cada 5 pontos pelos quais o resultado do teste exceder a CD (2d6 com um resultado 20, 3d6 com um resultado 25 e assim por diante). Você só pode usar este poder uma vez por dia numa mesma criatura. Pré-requisitos: Sab 1, treinado em Cura.'},
      {'nome': 'Membro da Igreja', 'tipo': 'habilidade', 'descricao': 'Você consegue hospedagem confortável e informação em qualquer templo de sua divindade, para você e seus aliados.'},
      {'nome': 'Vontade de Ferro', 'tipo': 'habilidade', 'descricao': 'Você recebe +1 PM para cada dois níveis de personagem e +2 em Vontade. Pré-requisito: Sab 1.'},
    ],
  },
  'Amigo dos Animais': {
    'beneficios': [
      {'nome': 'ADESTRAMENTO*', 'tipo': 'pericia'},
      {'nome': 'CAVALGAR', 'tipo': 'pericia'},
      {'nome': 'Amigo Especial', 'tipo': 'habilidade', 'descricao': 'Você recebe +5 em testes de Adestramento com animais. Além disso, possui um animal de estimação que o auxilia e o acompanha em suas aventuras. Em termos de jogo, é um parceiro que fornece +2 em uma perícia a sua escolha (exceto Luta ou Pontaria e aprovada pelo mestre) e não conta em seu limite de parceiros.'},
    ],
  },
  'Amnésico': {
    'beneficios': [
      {'nome': 'Lembranças Graduais', 'tipo': 'habilidade', 'descricao': 'Durante suas aventuras, em determinados momentos a critério do mestre, você pode fazer um teste de Sabedoria (CD 10) para reconhecer pessoas, criaturas ou lugares que tenha encontrado antes de perder a memória.'},
    ],
  },
  'Aristocrata': {
    'beneficios': [
      {'nome': 'DIPLOMACIA', 'tipo': 'pericia'},
      {'nome': 'ENGANAÇÃO', 'tipo': 'pericia'},
      {'nome': 'NOBREZA*', 'tipo': 'pericia'},
      {'nome': 'Comandar', 'tipo': 'habilidade', 'descricao': 'Você pode gastar uma ação de movimento e 1 PM para gritar ordens para seus aliados em alcance médio. Eles recebem +1 em testes de perícia até o fim da cena. Pré-requisito: Car 1.'},
      {'nome': 'Sangue Azul', 'tipo': 'habilidade', 'descricao': 'Você tem alguma influência política, suficiente para ser tratado com mais leniência pela guarda, conseguir uma audiência com o nobre local etc.'},
    ],
  },
  'Artesão': {
    'beneficios': [
      {'nome': 'OFÍCIO*', 'tipo': 'pericia'},
      {'nome': 'VONTADE', 'tipo': 'pericia'},
      {'nome': 'Frutos do Trabalho', 'tipo': 'habilidade', 'descricao': 'No início de cada aventura, você recebe até 5 itens gerais que possa fabricar num valor total de até T\$ 50. Esse valor aumenta para T\$ 100 no patamar veterano, T\$ 300 no heroico e T\$ 500 no lenda.'},
      {'nome': 'Sortudo', 'tipo': 'habilidade', 'descricao': 'Você pode gastar 3 PM para rolar novamente um teste recém realizado (apenas uma vez por teste).'},
    ],
  },
  'Artista': {
    'beneficios': [
      {'nome': 'ATUAÇÃO', 'tipo': 'pericia'},
      {'nome': 'ENGANAÇÃO', 'tipo': 'pericia'},
      {'nome': 'Atraente', 'tipo': 'habilidade', 'descricao': 'Você recebe +2 em testes de perícias baseadas em Carisma contra criaturas que possam se sentir fisicamente atraídas por você. Pré-requisito: Car 1.'},
      {'nome': 'Dom Artístico', 'tipo': 'habilidade', 'descricao': 'Você recebe +2 em testes de Atuação, e recebe o dobro de tibares em apresentações.'},
      {'nome': 'Sortudo', 'tipo': 'habilidade', 'descricao': 'Você pode gastar 3 PM para rolar novamente um teste recém realizado (apenas uma vez por teste).'},
      {'nome': 'Torcida', 'tipo': 'habilidade', 'descricao': 'Você recebe +2 em testes de perícia e Defesa quando tem a torcida a seu favor. Entenda-se por “torcida” qualquer número de criaturas inteligentes em alcance médio que não esteja realizando nenhuma ação além de torcer por você. Pré-requisito: Car 1.'},
    ],
  },
  'Assistente de Laboratório': {
    'beneficios': [
      {'nome': 'OFÍCIO*', 'tipo': 'pericia', 'oficio': 'Alquimista'},
      {'nome': 'MISTICISMO*', 'tipo': 'pericia'},
      {'nome': 'Esse Cheiro...', 'tipo': 'habilidade', 'descricao': 'Você recebe +2 em Fortitude e detecta automaticamente a presença (mas não a localização ou natureza) de itens alquímicos em alcance curto.'},
      {'nome': 'Venefício', 'tipo': 'habilidade', 'descricao': 'Quando usa um veneno, você não corre risco de se envenenar acidentalmente. Além disso, a CD para resistir aos seus venenos aumenta em +2. Pré-requisito: treinado em Ofício (alquimista).'},
      {'nome': 'Um Poder da Tormenta', 'tipo': 'habilidade', 'descricao': 'Um poder da Tormenta a sua escolha.'},
    ],
  },
  'Batedor': {
    'beneficios': [
      {'nome': 'FURTIVIDADE+', 'tipo': 'pericia'},
      {'nome': 'PERCEPÇÃO', 'tipo': 'pericia'},
      {'nome': 'SOBREVIVÊNCIA', 'tipo': 'pericia'},
      {'nome': 'À Prova de Tudo', 'tipo': 'habilidade', 'descricao': 'Você não sofre penalidade em deslocamento e Sobrevivência por clima ruim e por terreno difícil natural.'},
      {'nome': 'Estilo de Disparo', 'tipo': 'habilidade', 'descricao': 'Se estiver usando uma arma de disparo, você soma sua Destreza nas rolagens de dano. Pré-requisito: treinado em Pontaria.'},
      {'nome': 'Sentidos Aguçados', 'tipo': 'habilidade', 'descricao': 'Você recebe +2 em Percepção, não fica desprevenido contra inimigos que não possa ver e, sempre que erra um ataque devido a camuflagem, pode rolar mais uma vez o dado da chance de falha. Pré-requisitos: Sab 1, treinado em Percepção.'},
    ],
  },
  'Capanga': {
    'beneficios': [
      {'nome': 'LUTA', 'tipo': 'pericia'},
      {'nome': 'INTIMIDAÇÃO', 'tipo': 'pericia'},
      {'nome': 'Confissão', 'tipo': 'habilidade', 'descricao': 'Você pode usar Intimidação para interrogar sem custo e em uma hora (veja Investigação).'},
      {'nome': 'Um Poder de Combate', 'tipo': 'habilidade', 'descricao': 'Um poder de Combate a sua escolha.'},
    ],
  },
  'Charlatão': {
    'beneficios': [
      {'nome': 'ENGANAÇÃO', 'tipo': 'pericia'},
      {'nome': 'JOGATINA*', 'tipo': 'pericia'},
      {'nome': 'Alpinista Social', 'tipo': 'habilidade', 'descricao': 'Você pode substituir testes de Diplomacia por testes de Enganação.'},
      {'nome': 'Aparência Inofensiva', 'tipo': 'habilidade', 'descricao': 'A primeira criatura inteligente (Int –3 ou maior) que atacar você em uma cena deve fazer um teste de Vontade (CD Car). Se falhar, perderá sua ação. Este poder só funciona uma vez por cena; independentemente de a criatura falhar ou não no teste, poderá atacá-lo nas rodadas seguintes. Pré-requisito: Car 1.'},
      {'nome': 'Sortudo', 'tipo': 'habilidade', 'descricao': 'Você pode gastar 3 PM para rolar novamente um teste recém realizado (apenas uma vez por teste).'},
    ],
  },
  'Circense': {
    'beneficios': [
      {'nome': 'ACROBACIA+', 'tipo': 'pericia'},
      {'nome': 'ATUAÇÃO', 'tipo': 'pericia'},
      {'nome': 'REFLEXOS', 'tipo': 'pericia'},
      {'nome': 'Acrobático', 'tipo': 'habilidade', 'descricao': 'Você pode usar sua Destreza em vez de Força em testes de Atletismo. Além disso, terreno difícil não reduz seu deslocamento nem o impede de realizar investidas. Pré-requisito: Des 2.'},
      {'nome': 'Torcida', 'tipo': 'habilidade', 'descricao': 'Você recebe +2 em testes de perícia e Defesa quando tem a torcida a seu favor. Entenda-se por “torcida” qualquer número de criaturas inteligentes em alcance médio que não esteja realizando nenhuma ação além de torcer por você. Pré-requisito: Car 1.'},
      {'nome': 'Truque de Mágica', 'tipo': 'habilidade', 'descricao': 'Você pode lançar Explosão de Chamas, Hipnotismo e Queda Suave, mas apenas com o aprimoramento Truque. Esta não é uma habilidade mágica — os efeitos provêm de prestidigitação.'},
    ],
  },
  'Criminoso': {
    'beneficios': [
      {'nome': 'ENGANAÇÃO', 'tipo': 'pericia'},
      {'nome': 'FURTIVIDADE+', 'tipo': 'pericia'},
      {'nome': 'LADINAGEM*+', 'tipo': 'pericia'},
      {'nome': 'Punguista', 'tipo': 'habilidade', 'descricao': 'Você pode fazer testes de Ladinagem para sustento (como a perícia Ofício), mas em apenas um dia. Se passar, recebe o dobro do dinheiro, mas, se falhar, pode ter problemas com a lei (a critério do mestre).'},
      {'nome': 'Venefício', 'tipo': 'habilidade', 'descricao': 'Quando usa um veneno, você não corre risco de se envenenar acidentalmente. Além disso, a CD para resistir aos seus venenos aumenta em +2. Pré-requisito: treinado em Ofício (alquimista).'},
    ],
  },
  'Curandeiro': {
    'beneficios': [
      {'nome': 'CURA', 'tipo': 'pericia'},
      {'nome': 'VONTADE', 'tipo': 'pericia'},
      {'nome': 'Medicina', 'tipo': 'habilidade', 'descricao': 'Você pode gastar uma ação completa para fazer um teste de Cura (CD 15) em uma criatura. Se você passar, ela recupera 1d6 PV, mais 1d6 para cada 5 pontos pelos quais o resultado do teste exceder a CD (2d6 com um resultado 20, 3d6 com um resultado 25 e assim por diante). Você só pode usar este poder uma vez por dia numa mesma criatura. Pré-requisitos: Sab 1, treinado em Cura.'},
      {'nome': 'Médico de Campo', 'tipo': 'habilidade', 'descricao': 'Você soma sua Sabedoria aos PV restaurados por suas habilidades e itens mundanos de cura.'},
      {'nome': 'Venefício', 'tipo': 'habilidade', 'descricao': 'Quando usa um veneno, você não corre risco de se envenenar acidentalmente. Além disso, a CD para resistir aos seus venenos aumenta em +2. Pré-requisito: treinado em Ofício (alquimista).'},
    ],
  },
  'Eremita': {
    'beneficios': [
      {'nome': 'MISTICISMO*', 'tipo': 'pericia'},
      {'nome': 'RELIGIÃO*', 'tipo': 'pericia'},
      {'nome': 'SOBREVIVÊNCIA', 'tipo': 'pericia'},
      {'nome': 'Busca Interior', 'tipo': 'habilidade', 'descricao': 'Quando você e seus companheiros estão diante de um mistério, incapazes de prosseguir, você pode gastar 1 PM para meditar sozinho durante algum tempo e receber uma dica do mestre.'},
      {'nome': 'Lobo Solitário', 'tipo': 'habilidade', 'descricao': 'Você recebe +1 em testes de perícia e Defesa se estiver sem nenhum aliado em alcance curto. Você não sofre penalidade por usar Cura em si mesmo.'},
    ],
  },
  'Escravo': {
    'beneficios': [
      {'nome': 'ATLETISMO', 'tipo': 'pericia'},
      {'nome': 'FORTITUDE', 'tipo': 'pericia'},
      {'nome': 'FURTIVIDADE+', 'tipo': 'pericia'},
      {'nome': 'Desejo de Liberdade', 'tipo': 'habilidade', 'descricao': 'Ninguém voltará a torná-lo um escravo! Você recebe +5 em testes contra a manobra agarrar e efeitos de movimento.'},
      {'nome': 'Vitalidade', 'tipo': 'habilidade', 'descricao': 'Você recebe +1 PV por nível de personagem e +2 em Fortitude. Pré-requisito: Con 1.'},
    ],
  },
  'Estudioso': {
    'beneficios': [
      {'nome': 'CONHECIMENTO*', 'tipo': 'pericia'},
      {'nome': 'GUERRA*', 'tipo': 'pericia'},
      {'nome': 'MISTICISMO*', 'tipo': 'pericia'},
      {'nome': 'Aparência Inofensiva', 'tipo': 'habilidade', 'descricao': 'A primeira criatura inteligente (Int –3 ou maior) que atacar você em uma cena deve fazer um teste de Vontade (CD Car). Se falhar, perderá sua ação. Este poder só funciona uma vez por cena; independentemente de a criatura falhar ou não no teste, poderá atacá-lo nas rodadas seguintes. Pré-requisito: Car 1.'},
      {'nome': 'Palpite Fundamentado', 'tipo': 'habilidade', 'descricao': 'Você pode gastar 2 PM para substituir um teste de qualquer perícia originalmente baseada em Inteligência ou Sabedoria por um teste de Conhecimento.'},
    ],
  },
  'Fazendeiro': {
    'beneficios': [
      {'nome': 'ADESTRAMENTO*', 'tipo': 'pericia'},
      {'nome': 'CAVALGAR', 'tipo': 'pericia'},
      {'nome': 'OFÍCIO*', 'tipo': 'pericia'},
      {'nome': 'SOBREVIVÊNCIA', 'tipo': 'pericia'},
      {'nome': 'Água no Feijão', 'tipo': 'habilidade', 'descricao': 'Você não sofre a penalidade de –5 e não gasta matéria prima adicional para fabricar pratos para cinco pessoas.'},
      {'nome': 'Ginete', 'tipo': 'habilidade', 'descricao': 'Você passa automaticamente em testes de Cavalgar para não cair da montaria quando sofre dano. Além disso, não sofre penalidades para atacar à distância ou lançar magias quando montado. Pré-requisito: treinado em Cavalgar.'},
    ],
  },
  'Forasteiro': {
    'beneficios': [
      {'nome': 'CAVALGAR', 'tipo': 'pericia'},
      {'nome': 'PILOTAGEM*', 'tipo': 'pericia'},
      {'nome': 'SOBREVIVÊNCIA', 'tipo': 'pericia'},
      {'nome': 'Cultura Exótica', 'tipo': 'habilidade', 'descricao': 'Por sua diferente visão de mundo, você encontra soluções inesperadas. Você pode gastar 1 PM para fazer um teste de perícia somente treinada, mesmo sem ser treinado na perícia.'},
      {'nome': 'Lobo Solitário', 'tipo': 'habilidade', 'descricao': 'Você recebe +1 em testes de perícia e Defesa se estiver sem nenhum aliado em alcance curto. Você não sofre penalidade por usar Cura em si mesmo.'},
    ],
  },
  'Gladiador': {
    'beneficios': [
      {'nome': 'ATUAÇÃO', 'tipo': 'pericia'},
      {'nome': 'LUTA', 'tipo': 'pericia'},
      {'nome': 'Atraente', 'tipo': 'habilidade', 'descricao': 'Você recebe +2 em testes de perícias baseadas em Carisma contra criaturas que possam se sentir fisicamente atraídas por você. Pré-requisito: Car 1.'},
      {'nome': 'Pão e Circo', 'tipo': 'habilidade', 'descricao': 'Por seu treino em combates de exibição, você sabe “bater sem machucar”. Pode escolher causar dano não letal sem sofrer a penalidade de –5.'},
      {'nome': 'Torcida', 'tipo': 'habilidade', 'descricao': 'Você recebe +2 em testes de perícia e Defesa quando tem a torcida a seu favor. Entenda-se por “torcida” qualquer número de criaturas inteligentes em alcance médio que não esteja realizando nenhuma ação além de torcer por você. Pré-requisito: Car 1.'},
      {'nome': 'Um Poder de Combate', 'tipo': 'habilidade', 'descricao': 'Um poder de Combate a sua escolha.'},
    ],
  },
  'Guarda': {
    'beneficios': [
      {'nome': 'INVESTIGAÇÃO', 'tipo': 'pericia'},
      {'nome': 'LUTA', 'tipo': 'pericia'},
      {'nome': 'PERCEPÇÃO', 'tipo': 'pericia'},
      {'nome': 'Detetive', 'tipo': 'habilidade', 'descricao': 'Você pode gastar 1 PM para substituir testes de percepção e Intuição por testes de Investigação até o fim da cena.'},
      {'nome': 'Investigador', 'tipo': 'habilidade', 'descricao': 'Você recebe +2 em Investigação e soma sua Inteligência em Intuição. Pré-requisito: Int 1.'},
      {'nome': 'Um Poder de Combate', 'tipo': 'habilidade', 'descricao': 'Um poder de Combate a sua escolha.'},
    ],
  },
  'Herdeiro': {
    'beneficios': [
      {'nome': 'MISTICISMO*', 'tipo': 'pericia'},
      {'nome': 'NOBREZA*', 'tipo': 'pericia'},
      {'nome': 'OFÍCIO*', 'tipo': 'pericia'},
      {'nome': 'Comandar', 'tipo': 'habilidade', 'descricao': 'Você pode gastar uma ação de movimento e 1 PM para gritar ordens para seus aliados em alcance médio. Eles recebem +1 em testes de perícia até o fim da cena. Pré-requisito: Car 1.'},
      {'nome': 'Herança', 'tipo': 'habilidade', 'descricao': 'Você herdou um item de preço de até T\$ 1.000. Você pode escolher este poder duas vezes, para um item de até T\$ 2.000.'},
      {'nome': 'Herança²', 'tipo': 'habilidade', 'descricao': 'Você herdou um item de preço de até T\$ 1.000. Você pode escolher este poder duas vezes, para um item de até T\$ 2.000.'},
    ],
  },
  'Herói Camponês': {
    'beneficios': [
      {'nome': 'ADESTRAMENTO*', 'tipo': 'pericia'},
      {'nome': 'OFÍCIO*', 'tipo': 'pericia'},
      {'nome': 'Coração Heroico', 'tipo': 'habilidade', 'descricao': 'Você recebe +3 pontos de mana. Quando atinge um novo patamar (no 5°, 11° e 17° níveis), recebe +3 PM.'},
      {'nome': 'Sortudo', 'tipo': 'habilidade', 'descricao': 'Você pode gastar 3 PM para rolar novamente um teste recém realizado (apenas uma vez por teste).'},
      {'nome': 'Surto Heroico', 'tipo': 'habilidade', 'descricao': 'Uma vez por rodada, você pode gastar 5 PM para realizar uma ação padrão ou de movimento adicional.'},
      {'nome': 'Torcida', 'tipo': 'habilidade', 'descricao': 'Você recebe +2 em testes de perícia e Defesa quando tem a torcida a seu favor. Entenda-se por “torcida” qualquer número de criaturas inteligentes em alcance médio que não esteja realizando nenhuma ação além de torcer por você. Pré-requisito: Car 1.'},
    ],
  },
  'Marujo': {
    'beneficios': [
      {'nome': 'ATLETISMO', 'tipo': 'pericia'},
      {'nome': 'JOGATINA*', 'tipo': 'pericia'},
      {'nome': 'PILOTAGEM*', 'tipo': 'pericia'},
      {'nome': 'Acrobático', 'tipo': 'habilidade', 'descricao': 'Você pode usar sua Destreza em vez de Força em testes de Atletismo. Além disso, terreno difícil não reduz seu deslocamento nem o impede de realizar investidas. Pré-requisito: Des 2.'},
      {'nome': 'Passagem de Navio', 'tipo': 'habilidade', 'descricao': 'Você consegue transporte marítimo para você e seus aliados, sem custos, desde que todos paguem com trabalho (passar em pelo menos um teste de perícia adequado durante a viagem).'},
    ],
  },
  'Mateiro': {
    'beneficios': [
      {'nome': 'ATLETISMO', 'tipo': 'pericia'},
      {'nome': 'FURTIVIDADE+', 'tipo': 'pericia'},
      {'nome': 'SOBREVIVÊNCIA', 'tipo': 'pericia'},
      {'nome': 'Lobo Solitário', 'tipo': 'habilidade', 'descricao': 'Você recebe +1 em testes de perícia e Defesa se estiver sem nenhum aliado em alcance curto. Você não sofre penalidade por usar Cura em si mesmo.'},
      {'nome': 'Sentidos Aguçados', 'tipo': 'habilidade', 'descricao': 'Você recebe +2 em Percepção, não fica desprevenido contra inimigos que não possa ver e, sempre que erra um ataque devido a camuflagem, pode rolar mais uma vez o dado da chance de falha. Pré-requisitos: Sab 1, treinado em Percepção.'},
      {'nome': 'Vendedor de Carcaças', 'tipo': 'habilidade', 'descricao': 'Você pode extrair recursos de criaturas em um minuto, em vez de uma hora, e recebe +5 no teste.'},
    ],
  },
  'Membro de Guilda': {
    'beneficios': [
      {'nome': 'DIPLOMACIA', 'tipo': 'pericia'},
      {'nome': 'ENGANAÇÃO', 'tipo': 'pericia'},
      {'nome': 'MISTICISMO*', 'tipo': 'pericia'},
      {'nome': 'OFÍCIO*', 'tipo': 'pericia'},
      {'nome': 'Foco em Perícia', 'tipo': 'habilidade', 'descricao': 'Escolha uma perícia. Quando faz um teste dessa perícia, você pode gastar 1 PM para rolar dois dados e usar o melhor resultado. Você pode escolher este poder outras vezes para perícias diferentes. Este poder não pode ser aplicado em Luta e Pontaria (mas veja Foco em Arma). Pré-requisito: treinado na perícia escolhida.'},
      {'nome': 'Rede de Contatos', 'tipo': 'habilidade', 'descricao': 'Graças à influência de sua guilda, você pode usar Diplomacia para interrogar sem custo e em uma hora (veja Investigação).'},
    ],
  },
  'Mercador': {
    'beneficios': [
      {'nome': 'DIPLOMACIA', 'tipo': 'pericia'},
      {'nome': 'INTUIÇÃO', 'tipo': 'pericia'},
      {'nome': 'OFÍCIO*', 'tipo': 'pericia'},
      {'nome': 'Negociação', 'tipo': 'habilidade', 'descricao': 'Você pode vender itens 10% mais caro (não cumulativo com barganha).'},
      {'nome': 'Proficiência', 'tipo': 'habilidade', 'descricao': 'Escolha uma proficiência: armas marciais, armas de fogo, armaduras pesadas ou escudos (se for proficiente em armas marciais, você também pode escolher armas exóticas). Você recebe essa proficiência. Você pode escolher este poder outras vezes para proficiências diferentes.'},
      {'nome': 'Sortudo', 'tipo': 'habilidade', 'descricao': 'Você pode gastar 3 PM para rolar novamente um teste recém realizado (apenas uma vez por teste).'},
    ],
  },
  'Minerador': {
    'beneficios': [
      {'nome': 'ATLETISMO', 'tipo': 'pericia'},
      {'nome': 'FORTITUDE', 'tipo': 'pericia'},
      {'nome': 'OFÍCIO*', 'tipo': 'pericia', 'oficio':'Minerador'},
      {'nome': 'Ataque Poderoso', 'tipo': 'habilidade', 'descricao': 'Sempre que faz um ataque corpo a corpo, você pode sofrer –2 no teste de ataque para receber +5 na rolagem de dano. Pré-requisito: For 1.'},
      {'nome': 'Escavador', 'tipo': 'habilidade', 'descricao': 'Você se torna proficiente em picaretas, causa +1 de dano com elas e não é afetado por terreno difícil em masmorras e subterrâneos.'},
      {'nome': 'Sentidos Aguçados', 'tipo': 'habilidade', 'descricao': 'Você recebe +2 em Percepção, não fica desprevenido contra inimigos que não possa ver e, sempre que erra um ataque devido a camuflagem, pode rolar mais uma vez o dado da chance de falha. Pré-requisitos: Sab 1, treinado em Percepção.'},
    ],
  },
  'Nômade': {
    'beneficios': [
      {'nome': 'CAVALGAR', 'tipo': 'pericia'},
      {'nome': 'PILOTAGEM*', 'tipo': 'pericia'},
      {'nome': 'SOBREVIVÊNCIA', 'tipo': 'pericia', 'oficio':'Minerador'},
      {'nome': 'Lobo Solitário', 'tipo': 'habilidade', 'descricao': 'Você recebe +1 em testes de perícia e Defesa se estiver sem nenhum aliado em alcance curto. Você não sofre penalidade por usar Cura em si mesmo.'},
      {'nome': 'Mochileiro', 'tipo': 'habilidade', 'descricao': 'Seu limite de carga aumenta em 5 espaços.'},
      {'nome': 'Sentidos Aguçados', 'tipo': 'habilidade', 'descricao': 'Você recebe +2 em Percepção, não fica desprevenido contra inimigos que não possa ver e, sempre que erra um ataque devido a camuflagem, pode rolar mais uma vez o dado da chance de falha. Pré-requisitos: Sab 1, treinado em Percepção.'},
    ],
  },
  'Pivete': {
    'beneficios': [
      {'nome': 'FURTIVIDADE+', 'tipo': 'pericia'},
      {'nome': 'INICIATIVA', 'tipo': 'pericia'},
      {'nome': 'LADINAGEM*+', 'tipo': 'pericia'},
      {'nome': 'Acrobático', 'tipo': 'habilidade', 'descricao': 'Você pode usar sua Destreza em vez de Força em testes de Atletismo. Além disso, terreno difícil não reduz seu deslocamento nem o impede de realizar investidas. Pré-requisito: Des 2.'},
      {'nome': 'Aparência Inofensiva', 'tipo': 'habilidade', 'descricao': 'A primeira criatura inteligente (Int –3 ou maior) que atacar você em uma cena deve fazer um teste de Vontade (CD Car). Se falhar, perderá sua ação. Este poder só funciona uma vez por cena; independentemente de a criatura falhar ou não no teste, poderá atacá-lo nas rodadas seguintes. Pré-requisito: Car 1.'},
      {'nome': 'Quebra-Galho', 'tipo': 'habilidade', 'descricao': 'Em cidades ou metrópoles, você pode comprar qualquer item mundano não superior por metade do preço normal. Esses itens não podem ser matérias-primas e não podem ser revendidos (são velhos, sujos, furtados...).'},
    ],
  },
  'Refugiado': {
    'beneficios': [
      {'nome': 'FORTITUDE', 'tipo': 'pericia'},
      {'nome': 'REFLEXOS', 'tipo': 'pericia'},
      {'nome': 'VONTADE', 'tipo': 'pericia'},
      {'nome': 'Estoico', 'tipo': 'habilidade', 'descricao': 'Sua condição de descanso é uma categoria acima do padrão pela situação (normal em condições ruins, confortável em condições normais e luxuosa em condições confortáveis ou melhores). Veja as regras de recuperação na página 106.'},
      {'nome': 'Vontade de Ferro', 'tipo': 'habilidade', 'descricao': 'Você recebe +1 PM para cada dois níveis de personagem e +2 em Vontade. Pré-requisito: Sab 1.'},
    ],
  },
  'Seguidor': {
    'beneficios': [
      {'nome': 'ADESTRAMENTO*', 'tipo': 'pericia'},
      {'nome': 'OFÍCIO*', 'tipo': 'pericia'},
      {'nome': 'Antigo Mestre', 'tipo': 'habilidade', 'descricao': 'Você ainda mantém contato com o herói que costumava servir. Uma vez por aventura, ele surge para ajudá-lo por uma cena. Ele é um parceiro mestre de um tipo a sua escolha (definido ao obter este poder) que não conta em seu limite de aliados.'},
      {'nome': 'Proficiência', 'tipo': 'habilidade', 'descricao': 'Escolha uma proficiência: armas marciais, armas de fogo, armaduras pesadas ou escudos (se for proficiente em armas marciais, você também pode escolher armas exóticas). Você recebe essa proficiência. Você pode escolher este poder outras vezes para proficiências diferentes.'},
      {'nome': 'Surto Heroico', 'tipo': 'habilidade', 'descricao': 'Uma vez por rodada, você pode gastar 5 PM para realizar uma ação padrão ou de movimento adicional.'},
    ],
  },
  'Selvagem': {
    'beneficios': [
      {'nome': 'PERCEPÇÃO', 'tipo': 'pericia'},
      {'nome': 'REFLEXOS', 'tipo': 'pericia'},
      {'nome': 'SOBREVIVÊNCIA', 'tipo': 'pericia'},
      {'nome': 'Lobo Solitário', 'tipo': 'habilidade', 'descricao': 'Você recebe +1 em testes de perícia e Defesa se estiver sem nenhum aliado em alcance curto. Você não sofre penalidade por usar Cura em si mesmo.'},
      {'nome': 'Vida Rústica', 'tipo': 'habilidade', 'descricao': 'Você come coisas que fariam um avestruz vomitar (sendo imune a efeitos prejudiciais de itens ingeríveis) e também consegue descansar nos lugares mais desconfortáveis (mesmo dormindo ao relento, sua recuperação de PV e PM nunca é inferior a seu próprio nível).'},
      {'nome': 'Vitalidade', 'tipo': 'habilidade', 'descricao': 'Você recebe +1 PV por nível de personagem e +2 em Fortitude. Pré-requisito: Con 1.'},
    ],
  },
  'Soldado': {
    'beneficios': [
      {'nome': 'FORTITUDE', 'tipo': 'pericia'},
      {'nome': 'GUERRA*', 'tipo': 'pericia'},
      {'nome': 'LUTA', 'tipo': 'pericia'},
      {'nome': 'PONTARIA', 'tipo': 'pericia'},
      {'nome': 'Influência Militar', 'tipo': 'habilidade', 'descricao': 'Você fez amigos nas forças armadas. Onde houver acampamentos ou bases militares, você pode conseguir hospedagem e informações para você e seus aliados.'},
      {'nome': 'Um Poder de Combate', 'tipo': 'habilidade', 'descricao': 'Um poder de Combate a sua escolha.'},
    ],
  },
  'Taverneiro': {
    'beneficios': [
      {'nome': 'DIPLOMACIA', 'tipo': 'pericia'},
      {'nome': 'JOGATINA*', 'tipo': 'pericia'},
      {'nome': 'OFÍCIO*', 'tipo': 'pericia', 'oficio':'Cozinheiro'},
      {'nome': 'Gororoba', 'tipo': 'habilidade', 'descricao': 'Você não sofre a penalidade de –5 para fabricar um prato especial adicional.'},
      {'nome': 'Proficiência', 'tipo': 'habilidade', 'descricao': 'Escolha uma proficiência: armas marciais, armas de fogo, armaduras pesadas ou escudos (se for proficiente em armas marciais, você também pode escolher armas exóticas). Você recebe essa proficiência. Você pode escolher este poder outras vezes para proficiências diferentes.'},
      {'nome': 'Vitalidade', 'tipo': 'habilidade', 'descricao': 'Você recebe +1 PV por nível de personagem e +2 em Fortitude. Pré-requisito: Con 1.'},
    ],
  },
  'Trabalhador': {
    'beneficios': [
      {'nome': 'ATLETISMO', 'tipo': 'pericia'},
      {'nome': 'FORTITUDE', 'tipo': 'pericia'},
      {'nome': 'Atlético', 'tipo': 'habilidade', 'descricao': 'Você recebe +2 em Atletismo e +3m em seu deslocamento. Pré-requisito: For 2.'},
      {'nome': 'Esforçado', 'tipo': 'habilidade', 'descricao': 'Você não teme trabalho duro, nem prazos apertados. Você recebe um bônus de +2 em todos os testes de perícias estendidos (incluindo perigos complexos).'},
    ],
  },
};

module.exports = origensRPG;