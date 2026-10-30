const poderesRacasRPG = [

  {
    'nome': 'Arma Natural Aprimorada',
    'descricao': 'Escolha uma de suas armas naturais fornecidas por raça. O dano dessa arma aumenta em um passo e sua margem de ameaça aumenta em +1. Você pode escolher este poder outras vezes para armas naturais diferentes. Pré-requisito: arma natural fornecida por uma habilidade de raça.',
    'tag': '',
  },
  {
    'nome': 'Arma Natural Hábil',
    'descricao': 'Escolha uma arma natural fornecida por raça com a qual você possa gastar 1 PM para fazer um ataque corpo a corpo extra quando faz a ação agredir. Você não precisa gastar pontos de mana para isso. Você continua só podendo fazer isso uma vez por rodada. Pré-requisito: arma natural fornecida por uma habilidade de raça.',
    'tag': '',
  },
  {
    'nome': 'Devoção Iluminada',
    'descricao': 'Você recebe +2 em Vontade, perde a sensibilidade a luz causada por sua raça e não pode mais ser ofuscado. Pré-requisitos: sensibilidade a luz como habilidade racial, devoto de uma divindade que canalize energia positiva.',
    'tag': '',
  },
  {
    'nome': 'Fúria Natural',
    'descricao': 'Quando você é dominado por seus instintos selvagens, prefere usar suas armas naturais àquelas criadas pela civilização. Quando você está em fúria, o dano de suas armas naturais aumenta em um passo e a margem de ameaça delas aumenta em +1. Pré-requisitos: Fúria, arma natural fornecida por uma habilidade de raça.',
    'tag': '',
  },
  {
    'nome': 'Tradição Perdida',
    'descricao': 'Membros de sua raça sabem lançar magias de uma forma diferente das conhecidas. Escolha um atributo (Força, Destreza, Constituição, Inteligência, Sabedoria ou Carisma) e uma de suas classes com a habilidade Magias. Para essa classe, você soma o atributo escolhido no seu total de PM, em vez do atributo determinado por ela, até um limite de 6 pontos de atributo, +2 pontos por patamar acima de iniciante — com parte de seu conhecimento perdido, as tradições mais antigas possuem certas limitações. Aumentos temporários nesse atributo não fornecem PM adicionais. Pré-requisitos: não humano, habilidade de classe Magias.',
    'tag': '',
  },
  {
    'nome': 'Tradição Perdida Aprimorada',
    'descricao': 'Seu atributo-chave para lançar magias para a classe escolhida para Tradição Perdida passa a ser o atributo escolhido para esse poder (sujeito aos mesmos limites desse poder). Pré-requisito: Tradição Perdida.',
    'tag': '',
  },
  {
    'nome': 'Ajudante Nato',
    'descricao': 'Quando você passa em um teste para ajudar, o bônus fornecido aumenta em +1. Além disso, se você estiver flanqueando um inimigo, o bônus que seus aliados recebem em testes de ataque contra esse inimigo por flanquear aumenta em +1 (para um total de +3).',
    'tag': 'Qareen',
  },
  {
    'nome': 'Amo',
    'descricao': 'Escolha um personagem (jogador ou NPC). Você adotou esse personagem como seu amo. Quando usa a habilidade Desejos a pedido do seu amo, o custo da magia diminui em –2 PM (em vez de apenas –1). Contudo, sempre que seu amo estiver presente em uma situação de perigo (como um combate) ou sob efeito de uma condição, você sofre –2 em testes de perícias. Se o amo morrer, essa penalidade permanece até o fim da aventura (quando então você pode escolher um novo amo).',
    'tag': 'Qareen',
  },
  {
    'nome': 'Arma Amada',
    'descricao': 'Escolha uma arma. Com essa arma, você recebe +2 em rolagens de dano e +5 em testes de manobra para resistir a desarmar e quebrar.',
    'tag': ['Anão', 'Hobgoblin'],
  },
  {
    'nome': 'Arquearia Élfica',
    'descricao': 'Para você, todos os arcos são armas simples. Além disso, você recebe +2 nas rolagens de dano com arcos.',
    'tag': 'Elfo',
  },
  {
    'nome': 'Arsenal da Druida',
    'descricao': 'Você aprende e pode lançar Armamento da Natureza. Caso aprenda novamente essa magia, seu custo diminui em –1 PM. Além disso, ao usar sua habilidade Armadura do Deus da Natureza, você recebe um bônus na Defesa adicional de +1 por patamar (ou seja, Defesa +3 no patamar iniciante, +4 no veterano e assim por diante).',
    'tag': 'Dahllan',
  },
  {
    'nome': 'Asas de Aço',
    'descricao': 'Suas asas são sobrenaturalmente resistentes. Elas fornecem +2 na Defesa e podem ser usadas como armas naturais (dano 2d4, crítico x2, impacto). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, você pode gastar 1 PM para fazer um ataque corpo a corpo extra com as asas (exceto se as estiver usando para voar). Pré-requisito: possuir asas.',
    'tag': ['Harpia', 'Kallyanach', 'Pteros', 'Suraggel'],
  },
  {
    'nome': 'Asas Extraplanares',
    'descricao': 'Você desenvolve um par de asas adequado à sua herança planar — normalmente, emplumadas se você for um aggelus ou coriáceas se você for um sulfure, embora isso possa mudar. Você pode gastar 1 PM por rodada para voar com deslocamento de 12m. Enquanto estiver voando dessa forma, você fica vulnerável.',
    'tag': 'Suraggel',
  },
  {
    'nome': 'Atração pela Pólvora',
    'descricao': 'Entre seu povo, existem aqueles que amam a pólvora. Você é um deles! Você recebe +1 em testes de ataque e +2 em rolagens de dano com armas de fogo. Com bombas e itens similares baseados em pólvora, você causa +1 de dano por dado de dano. Pré-requisito: treinado em Ofício (alquimista).',
    'tag': ['Anão', 'Goblin', 'Hobgoblin', 'Kliren'],
  },
  {
    'nome': 'Camuflagem Mimética',
    'descricao': 'Você pode mudar sua cor e textura a ponto de ficar quase invisível. Você pode gastar uma ação de movimento e 2 PM para receber um bônus em Furtividade até o fim da cena. O bônus varia conforme o que você estiver vestindo: +10 se estiver sem armadura e com no máximo um item vestido, +5 se estiver de armadura leve e/ou com até dois itens vestidos, +2 se estiver de armadura pesada e/ou com mais de dois itens vestidos.',
    'tag': ['Sereia/Tritão', 'Trog'],
  },
  {
    'nome': 'Canto da Sereia',
    'descricao': 'Sua voz é melodiosa e encantadora, capaz de fascinar até as pessoas mais cruéis. Você recebe +2 em Atuação. Além disso, o alcance das magias adquiridas por sua Canção dos Mares aumenta em um passo (de curto para médio e de médio para longo) e a CD para resistir a elas aumenta em +2.',
    'tag': 'Sereia/Tritão',
  },
  {
    'nome': 'Cascos Poderosos',
    'descricao': 'Quando faz um ataque desarmado, você pode gastar 1 PM para desferir esse ataque usando seus cascos. Se fizer isso, causa +1 dado de dano do mesmo tipo, mas não pode escolher causar dano não letal.',
    'tag': ['Centauro', 'Minotauro', 'Sátiro'],
  },
  {
    'nome': 'Chassi Gracioso',
    'descricao': 'Seu corpo artificial foi feito com materiais leves e belos. Você recebe +2 em Diplomacia e não possui a penalidade de armadura da habilidade Chassi.',
    'tag': 'Golem',
  },
  {
    'nome': 'Citadino',
    'descricao': 'Você foi criado em uma metrópole, onde se acostumou a lidar com várias pessoas — mas também às facilidades da civilização. Você recebe +2 em testes de perícias baseadas em Carisma (exceto Adestramento).',
    'tag': ['Humano', 'Hynne', 'Kliren', 'Meio-Elfo'],
  },
  {
    'nome': 'Comandar Aprimorado',
    'descricao': 'Quando usa Comandar, você pode gastar +2 PM para aumentar o bônus fornecido pelo poder em +1. Pré-requisitos: Car 2, Comandar.',
    'tag': 'Humano',
  },
  {
    'nome': 'Conforto do Aço',
    'descricao': 'Seu povo veste metal como se fosse algodão. Você não sofre penalidade de armadura por usar armaduras (mas ainda sofre por escudos). Além disso, se estiver usando armadura pesada, recebe +2 na Defesa.',
    'tag': 'Anão',
  },
  {
    'nome': 'Constrição Atroz',
    'descricao': 'Você pode gastar uma ação de movimento e 1 PM para expelir gavinhas de seu corpo. No início de cada um de seus turnos, qualquer inimigo em alcance curto deve fazer um teste de Reflexos (CD Sab). Se falhar, fica enredado. Um inimigo enredado pode escapar gastando uma ação padrão e passando em um teste de Acrobacia ou Atletismo (CD Sab), ou afastando-se 9m de você. Este poder tem duração sustentada.',
    'tag': 'Dahllan',
  },
  {
    'nome': 'Coração de Pedra',
    'descricao': 'Você recebe +1 PV por nível e imunidade a petrificação.',
    'tag': ['Anão', 'Medusa'],
  },
  {
    'nome': 'Coro Sibilante',
    'descricao': 'Você pode gastar 1 PM para fazer suas serpentes ecoarem suas palavras. Até o fim da cena, você recebe +2 em testes de perícias originalmente baseadas em Carisma (exceto testes de ataque).',
    'tag': 'Medusa',
  },
  {
    'nome': 'Crescimento Feérico',
    'descricao': 'Você pode gastar uma ação de movimento e 1 PM para aumentar uma categoria de tamanho e receber +1 em Força (máximo Grande). A partir do patamar veterano, você também pode gastar 3 PM para aumentar duas categorias de tamanho; nesse caso, recebe +2 em Força (máximo Enorme). Seu equipamento muda com você. A transformação dura pelo tempo que você quiser, mas você reverte ao tamanho normal se ficar inconsciente ou morrer. Voltar ao seu tamanho original é uma ação livre.',
    'tag': ['Duende', 'Sílfide'],
  },
  {
    'nome': 'Criança da Luz',
    'descricao': 'O sangue extraplanar é mais forte em você. Seu bônus racial em Diplomacia e Intuição aumenta para +5 e você recebe redução de eletricidade e frio 5.',
    'tag': 'Suraggel',
  },
  {
    'nome': 'Criança das Trevas',
    'descricao': 'O sangue extraplanar é mais forte em você. Seu bônus racial em Enganação e Furtividade aumenta para +5 e você recebe redução de fogo e trevas 5.',
    'tag': 'Suraggel',
  },
  {
    'nome': 'Duas Cabeças',
    'descricao': 'Você nasceu com duas cabeças, ou então uma segunda cabeça brotou de seu corpo em determinado momento. Elas podem ser iguais ou não (por exemplo, uma pode ser menor ou atrofiada) e podem ter personalidades compatíveis ou não — fique à vontade para interpretar diálogos entre elas. Sempre que fizer um teste de Vontade, você pode gastar 1 PM para rolar dois dados e usar o melhor resultado. Além disso, se você tem uma arma natural de mordida, recebe uma arma natural extra do mesmo tipo e com as mesmas estatísticas (se você pode fazer um ataque extra com sua mordida original gastando 1 PM, agora poderá fazer um ataque com cada mordida gastando 2 PM). Se um efeito modificar uma de suas mordidas, escolha qual é afetada.',
    'tag': ['Gnoll', 'Kaijin', 'Lefou', 'Orc', 'Trog'],
  },
  {
    'nome': 'Dupla Conjuração',
    'descricao': 'Uma vez por rodada, quando lança uma magia usando uma ação padrão, você pode gastar 5 PM para lançar uma magia adicional (mas somente magias cuja execução seja ação de movimento ou padrão). Você precisa gesticular com duas mãos livres, em vez de uma, para isso. Pré-requisitos: Des 2, lançar magias, Dupla Inteligência.',
    'tag': ['Gnoll', 'Kaijin', 'Lefou', 'Orc', 'Trog'],
  },
  {
    'nome': 'Dupla Inteligência',
    'descricao': 'Quando faz um teste de Inteligência ou de perícias baseadas nesse atributo, você pode gastar 2 PM para rolar dois dados e usar o melhor resultado. Pré-requisitos: Int 2, Duas Cabeças.',
    'tag': ['Gnoll', 'Kaijin', 'Lefou', 'Orc', 'Trog'],
  },
  {
    'nome': 'Dupla Prontidão',
    'descricao': 'Com campo de visão superior e órgãos sensoriais duplicados, você recebe +2 em Percepção, nunca fica desprevenido e não pode ser flanqueado. Pré-requisitos: Sab 2, Duas Cabeças.',
    'tag': ['Gnoll', 'Kaijin', 'Lefou', 'Orc', 'Trog'],
  },
  {
    'nome': 'Duro Como Aço',
    'descricao': 'Se estiver usando armadura pesada, você pode somar sua Constituição na Defesa. Se fizer isso, não pode somar sua Destreza, mesmo que outras habilidades ou efeitos permitam isso. Pré-requisito: 11° nível de personagem.',
    'tag': 'Anão',
  },
  {
    'nome': 'Entre as Pernas',
    'descricao': 'Você pode ocupar o mesmo espaço de criaturas duas categorias de tamanho maiores que você (em vez de três). Enquanto estiver ocupando o mesmo espaço que uma criatura maior que você, ataques contra você têm 25% de chance de acertar a criatura maior (inclusive ataques feitos pela própria criatura!). Pré-requisito: treinado em Acrobacia.',
    'tag': ['Goblin', 'Hynne', 'Kobolds'],
  },
  {
    'nome': 'Escapada Criativa',
    'descricao': 'Quando faz um teste de resistência, você pode gastar 2 PM para somar sua Inteligência ao resultado do teste.',
    'tag': ['Goblin', 'Meio-Elfo'],
  },
  {
    'nome': 'Esgrima Élfica',
    'descricao': 'Sua raça mescla arte e guerra como nenhuma outra. Você recebe +1 em testes de ataque com espadas e, para você, todas as espadas são consideradas armas ágeis.',
    'tag': 'Meio-Elfo',
  },
  {
    'nome': 'Estilo Clássico',
    'descricao': 'Enquanto estiver empunhando uma espada e um escudo, você recebe +2 nas rolagens de dano com sua arma e +2 na Defesa.',
    'tag': 'Humano',
  },
  {
    'nome': 'Estirpe Arcana',
    'descricao': 'Você recebe +2 pontos de mana por patamar e +2 em Misticismo.',
    'tag': ['Elfo', 'Eiradaan', 'Nagah'],
  },
  {
    'nome': 'Exaltação do Rejeitado',
    'descricao': 'Muitos acreditam que você não merece sua divindade, mas ela prova o contrário. Quando lança uma magia divina, você recebe um bônus em testes de resistência igual ao círculo da magia lançada, até o início do seu próximo turno. Pré-requisito: lançar magias divinas.',
    'tag': ['Kaijin', 'Lefou'],
  },
  {
    'nome': 'Explosão Óssea',
    'descricao': 'Sempre que você sofre dano, pode gastar 2 PM para fazer alguns de seus ossos se soltarem, absorvendo o choque. Isso reduz o dano sofrido à metade, mas o deixa fraco (já que você perde partes de seu esqueleto). Essa condição é cumulativa — se usar este poder duas vezes, você fica debilitado e, se usá-lo três vezes, fica inconsciente. Essas condições duram até você recolher seus ossos (uma ação completa) ou até o fim do dia.',
    'tag': 'Osteon',
  },
  {
    'nome': 'Falatório Criativo',
    'descricao': 'Escolha uma perícia originalmente baseada em Carisma. Você pode usar Inteligência como atributo-chave dessa perícia.',
    'tag': 'Goblin',
  },
  {
    'nome': 'Familiar de <Elemento>',
    'descricao': 'Seu familiar se transforma em uma criatura elemental (por exemplo, se você é um qareen do fogo e seu familiar é um corvo, ele passa a ser um corvo feito de chamas). Seu familiar se torna imune a dano do seu elemento e, sempre que você lança uma magia que gere um efeito desse elemento, recebe +1 PM para gastar em aprimoramentos. Ele continua fornecendo seus benefícios originais. Pré-requisito: possuir um familiar.',
    'tag': 'Qareen',
  },
  {
    'nome': 'Familiar de Luz',
    'descricao': 'Seu familiar se transforma em uma criatura celestial. Além dos benefícios normais, seu familiar se torna imune a dano de luz e, sempre que lança uma magia que gere um efeito de luz, você recebe +1 PM para gastar em aprimoramentos. Pré-requisito: possuir um familiar.',
    'tag': ['Suraggel', 'Qareen'],
  },
  {
    'nome': 'Familiar de Trevas',
    'descricao': 'Seu familiar se transforma em uma criatura abissal. Além dos benefícios normais, seu familiar se torna imune a dano de trevas e, sempre que lança uma magia que gere um efeito de trevas, você recebe +1 PM para gastar em aprimoramentos. Pré-requisito: possuir um familiar.',
    'tag': ['Suraggel', 'Qareen'],
  },
  {
    'nome': 'Faro Aprimorado',
    'descricao': 'Seu olfato é ainda mais apurado que o padrão de sua raça. Você recebe +2 em Intuição, Investigação e Percepção, +5 em testes de Sobrevivência para rastrear e percebe automaticamente a presença de criaturas em alcance curto (mas não sua localização). De acordo com o mestre, criaturas sem cheiro (como alguns construtos ou seres incorpóreos) podem ser indetectáveis ao seu faro.',
    'tag': ['Minotauro', 'Moreau'],
  },
  {
    'nome': 'Fragrância de Rosas',
    'descricao': 'Você cheira bem. Você recebe +2 em Diplomacia e pode gastar uma ação padrão e 2 PM para forçar todas as criaturas em alcance curto a fazerem um teste de Fortitude (CD Car). Uma criatura que falhe fica pasma por 1 rodada (apenas uma vez por cena) como um efeito metabólico.',
    'tag': ['Dahllan', 'Duende'],
  },
  {
    'nome': 'Fúria Aterrorizante',
    'descricao': 'Quando você entra em fúria, inimigos em alcance curto ficam abalados até o fim da cena (Von CD Con reduz para 1 rodada). Pré-requisito: Fúria ou Fúria Divina.',
    'tag': ['Galokk', 'Ogro'],
  },
  {
    'nome': 'Gavinhas',
    'descricao': 'Quando você usa Armadura do Deus da Natureza, duas gavinhas crescem de suas costas. Cada gavinha é uma arma natural (dano 1d4 cada, crítico x2, impacto) com 3m de alcance e versátil, fornecendo +2 em testes para desarmar e derrubar. Uma vez por rodada, quando usa a ação agredir para atacar com uma arma, você pode gastar 1 PM por gavinha para fazer um ataque corpo a corpo extra com ela (desde que ela já não tenha sido usada na rodada). Pré-requisito: 5° nível de personagem.',
    'tag': 'Dahllan',
  },
  {
    'nome': 'Ginete de Javali',
    'descricao': 'Você recebe um javali doherita (veja o quadro) iniciante, com o qual possui +2 em Adestramento e Cavalgar. Se perder seu javali, você pode obter outro com uma semana de busca e T\$ 100.',
    'tag': 'Anão',
  },
  {
    'nome': 'Glamour',
    'descricao': `O mais icônico dos poderes feéricos, glamour é uma ilusão tão poderosa que gera efeitos reais. Escolha três magias de 1° círculo, arcanas ou divinas. Você pode lançar essas magias, com as seguintes mudanças: 
• Elas contam como magias de ilusão além de seus tipos normais (por exemplo, um glamour de Explosão de Chamas conta como uma magia de evocação e de ilusão). 
• Sempre que você lança uma magia de glamour que não pede testes de resistência, precisa rolar 1d6. Se rolar 1, a magia não funciona (mas você gasta os PM mesmo assim) e você não pode mais lançar magias de glamour até o fim da cena. 
• Sempre que você lança uma magia de glamour que permite testes de resistência de Fortitude ou Reflexos, os alvos podem substituir os testes originais por Vontade. Além disso, se um alvo passar no teste de resistência, você não pode mais lançar magias de glamour até o fim da cena. 
Se você aprender uma magia de glamour novamente, pode lançá-la como uma magia normal ou de glamour — nesse caso, ela sofre as mudanças acima, mas seu custo diminui em –1 PM.`,
    'tag': ['Duende', 'Eiradaan', 'Sílfide'],
  },
  {
    'nome': 'Glamour Maior',
    'descricao': 'Você aprende mais três magias, de 1° ou 2° círculo, arcanas ou divinas, que pode lançar como magias de glamour (veja o poder anterior). Pré-requisitos: Glamour, 5° nível de personagem.',
    'tag': ['Duende', 'Eiradaan', 'Sílfide'],
  },
  {
    'nome': 'Golpe dos Titãs',
    'descricao': 'Quando você usa Força dos Titãs, resultados um ponto abaixo do máximo (por exemplo, 9 ao rolar 1d10) também permitem rolar o dado extra.',
    'tag': 'Galokk',
  },
  {
    'nome': 'Golpe no Joelho',
    'descricao': 'Se você fizer um ataque corpo a corpo contra uma criatura maior que você enquanto ocupa o mesmo espaço que ela, o dano desse ataque aumenta em um passo e você recebe +2 na margem de ameaça. Pré-requisito: Entre as Pernas.',
    'tag': ['Goblin', 'Hynne', 'Kobolds'],
  },
  {
    'nome': 'Grande Marca do Deus da Magia',
    'descricao': 'Sua tatuagem mística é especialmente grande e chamativa, e contém ainda mais poder mágico que o normal. Você pode lançar uma magia de 1° círculo a sua escolha (atributo-chave Carisma), além daquela fornecida pela habilidade Tatuagem Mística e pode usar os aprimoramentos de ambas como se tivesse acesso aos mesmos círculos de magia que um feiticeiro do seu nível.',
    'tag': 'Qareen',
  },
  {
    'nome': 'Herança Erudita',
    'descricao': 'Seu sangue não carrega apenas a fagulha mágica que lhe dá poder, mas também conhecimento ancestral. Escolha uma perícia originalmente baseada em Inteligência. Você soma seu Carisma nessa perícia.',
    'tag': ['Eiradaan', 'Elfo', 'Kallyanach'],
  },
  {
    'nome': 'lógica Gnômica',
    'descricao': 'Uma vez por cena, quando faz um teste de perícia (exceto testes de ataque), você pode gastar 3 PM para substituir o atributo-chave dessa perícia por Inteligência. Por exemplo, ao fazer um teste de Atletismo você pode gastar 3 PM para somar sua Inteligência em vez de sua Força.',
    'tag': 'Kliren',
  },
  {
    'nome': 'Magia Ofídica',
    'descricao': 'Para cada círculo de magia que você é capaz de lançar, a CD para resistir a seus efeitos de veneno aumenta em +1 e esses venenos causam +1 ponto de perda de vida por dado. Pré-requisito: lançar magias.',
    'tag': ['Medusa', 'Moreau', 'Nagah'],
  },
  {
    'nome': 'Manipulação Esquelética',
    'descricao': 'Você pode gastar uma ação de movimento e 1 PM para estender seus braços e aumentar seu alcance natural em +1,5m, para estender suas pernas e aumentar seu deslocamento terrestre em +3m ou para se transformar numa pilha de ossos que fornece +5 em Furtividade (nessa forma você só pode fazer reações ou cancelar esse efeito). A manipulação dura até o fim da cena, até você usar outra manipulação ou até você cancelar o efeito (uma ação livre).',
    'tag': 'Osteon',
  },
  {
    'nome': 'Marrada Poderosa',
    'descricao': 'Quando você faz uma investida com seus chifres e acerta o ataque, o dano deles aumenta em um passo e você pode gastar 1 PM para fazer um ataque corpo a corpo desarmado ou com uma arma que esteja empunhando. Esse ataque também recebe o bônus de +2 por investida.',
    'tag': ['Minotauro', 'Sátiro'],
  },
  {
    'nome': 'Meditação Mística',
    'descricao': 'Uma vez por dia, você pode entrar em um transe místico por 1d4 minutos. Enquanto medita, você fica fascinado. Você pode interromper sua meditação a qualquer momento, mas, se concluí-la, recupera um número de pontos de mana igual ao seu nível. Pré-requisitos: Sab 1, treinado em Vontade.',
    'tag': ['Eiradaan', 'Elfo'],
  },
  {
    'nome': 'Olhar Petrificante',
    'descricao': 'Você pode gastar uma ação padrão e 3 PM para forçar uma criatura em alcance curto a fazer um teste de Fortitude (CD Car). Se a criatura falhar, fica lenta por 1d4 rodadas. Se já estiver lenta por este efeito, em vez disso é petrificada permanentemente — ela e seu equipamento se transformam em uma estátua inerte e sem consciência, com RD 8 e os mesmos PV que ela tinha em vida. Se a estátua for quebrada, a criatura morrerá. Pré-requisito: 9° nível de personagem.',
    'tag': 'Medusa',
  },
  {
    'nome': 'Ossos Afiados',
    'descricao': 'Você recebe +2 em Intimidação e +2 em rolagens de dano com armas naturais e ataques desarmados.',
    'tag': 'Osteon',
  },
  {
    'nome': 'Pirata Oceânico',
    'descricao': 'Sua habilidade Mestre do Tridente passa a afetar também arpões. Além disso, você recebe +2 em testes de ataque com todas as armas afetadas por essa habilidade e as considera armas ágeis.',
    'tag': 'Sereia/Tritão',
  },
  {
    'nome': 'Programação de Combate',
    'descricao': 'Você pode gastar uma ação de movimento e 3 PM para ativar um modo de análise de inimigos, com duração sustentada. Enquanto estiver com esse modo ativo, quando faz um ataque você rola dois dados e usa o melhor resultado.',
    'tag': 'Golem',
  },
  {
    'nome': 'Programação Holística',
    'descricao': 'Você pode gastar uma ação completa e 2 PM para se tornar treinado em uma perícia a sua escolha até o fim do dia. Sempre que usa este poder, role 1d4. Em um resultado 1, você sobrecarrega seu cérebro artificial — até o fim do dia, você fica frustrado e não pode mais usar este poder.',
    'tag': 'Golem',
  },
  {
    'nome': 'Protetor Eterno',
    'descricao': 'Enquanto tiver pelo menos um aliado adjacente, você continua consciente mesmo se estiver com 0 ou menos pontos de vida. Você ainda morre caso seus PV cheguem no limite negativo, como normal. Pré-requisito: Protetor Táurico.',
    'tag': 'Minotauro',
  },
  {
    'nome': 'Protetor Táurico',
    'descricao': 'Você pode gastar uma ação de movimento para carregar consigo (no colo, sobre os ombros...) um aliado adjacente Médio ou menor. Você precisa de uma mão livre, que fica ocupada enquanto você estiver carregando o aliado. Enquanto está sendo carregado, o aliado é considerado sob cobertura leve (Defesa +5). Além disso, qualquer ataque contra o aliado tem 50% de chance de ter você, e não o aliado, como alvo.',
    'tag': 'Minotauro',
  },
  {
    'nome': 'Quadridestria',
    'descricao': 'Você consegue agir com todos os seus braços ao mesmo tempo. Uma vez por rodada, quando usa o poder Estilo de Duas Armas, você pode gastar 2 PM para fazer um ataque com cada arma que estiver empunhando, desde que todas, com exceção de uma, sejam leves. Assim, se estiver empunhando três armas (e pelo menos duas forem leves), pode fazer três ataques; se estiver empunhando quatro armas (e pelo menos três forem leves), pode fazer quatro ataques. Poderes que modificam Estilo de Duas Armas também se aplicam aos seus braços extras. Por exemplo, Arma Secundária Grande permite que você use armas de uma mão em todos os seus braços e Ambidestria elimina a penalidade de todos os ataques. Pré-requisitos: Estilo de Duas Armas, Quatro Braços, 5° nível de personagem.',
    'tag': ['Kaijin', 'Lefou', 'Nagah', 'Orc', 'Trog'],
  },
  {
    'nome': 'Quatro Braços',
    'descricao': 'Você possui um par de braços extras. Isso permite que você empunhe até quatro objetos, mas não fornece ações extras — por exemplo, você continua fazendo apenas um ataque com a ação agredir (mas veja Quadridestria).',
    'tag': ['Kaijin', 'Lefou', 'Nagah', 'Orc', 'Trog'],
  },
  {
    'nome': 'Saliva Corrosiva',
    'descricao': 'Sua mordida causa +1d6 pontos de dano de ácido. Além disso, você pode gastar uma ação de movimento para cobrir de saliva uma arma que esteja usando. A arma causa +1d6 pontos de dano de ácido. O ácido dura até você acertar um ataque ou até o fim da cena (o que acontecer primeiro).',
    'tag': 'Trog',
  },
  {
    'nome': 'Sangue Mágico',
    'descricao': 'Você pode dar seu sangue para conjurar magias — literalmente! Uma vez por dia, você pode receber um número de PM a sua escolha, limitado pela sua Constituição. Por exemplo, se você possui Con 3, pode ganhar 1, 2 ou 3 PM. Se você fizer isso e lançar uma magia no mesmo turno, os PM ganhos por este poder podem ultrapassar seu limite de PM por nível. Se usar este poder, no final do seu turno você perde 1d4 PV por PM recebido. Por exemplo, se escolheu receber 3 PM, perde 3d4 PV.',
    'tag': ['Eiradaan', 'Qareen', 'Sílfide'],
  },
  {
    'nome': 'Saraivada Florestal',
    'descricao': 'Se estiver sob efeito de sua Armadura do Deus da Natureza, você pode gastar uma ação de movimento e 2 PM para disparar folhas afiadas e lascas de madeira em um cone de 9m. Todas as criaturas nessa área sofrem 2d8+2 pontos de dano de corte (Ref CD Sab reduz à metade). Para cada patamar acima de iniciante, você pode gastar +1 PM para aumentar o dano em +1d8+1.',
    'tag': 'Dahllan',
  },
  {
    'nome': 'Soco Foguete',
    'descricao': 'Quando faz um ataque corpo a corpo, você pode gastar 1 PM para disparar seu punho e atingir um alvo em alcance curto. Após o ataque, sua mão volta voando para você. Esse ataque não pode ser usado para agarrar.',
    'tag': 'Golem',
  },
  {
    'nome': 'Valentia Nata',
    'descricao': 'Seu povo não tem medo. Nem juízo. Você recebe imunidade a medo e +5 em Iniciativa.',
    'tag': 'Hynne',
  },
  {
    'nome': 'Tradição da Mãe dos Anões',
    'descricao': 'Você recebe proficiência com armas de fogo e pode usar Sabedoria em vez de Destreza nos testes de ataque com essas armas (e, caso possua o poder Estilo de Disparo, nas rolagens de dano).',
    'tag': 'Anão',
  },
  {
    'nome': 'Veneno Aprimorado',
    'descricao': 'O veneno que você aplica com sua habilidade Natureza Venenosa passa a causar a perda de 2d12 PV. Pré-requisito: Con 1.',
    'tag': 'Medusa',
  },
  {
    'nome': 'Vigilância Élfica',
    'descricao': 'Em seu primeiro turno de cada combate, você recebe uma ação de movimento adicional.',
    'tag': ['Elfo', 'Meio-Elfo', 'Naidora'],
  },
  {
    'nome': 'Vitalidade das Fadas',
    'descricao': 'Sua energia vital não provém de simples saúde física, mas de convicção, postura positiva e força de personalidade. Você soma seu Carisma em seus pontos de vida iniciais e em Fortitude, e recebe +1 PV por nível a partir do 2°.',
    'tag': ['Dahllan', 'Duende', 'Sátiro', 'Sílfide'],
  },

  //Presentes Duende
  {
    'nome': 'Afinidade Elemental',
    'descricao': `Você possui ligação com um tipo de elemento do mundo natural, entre água, fogo ou vegetação (escolha uma quando adquirir este presente). Seu atributo-chave para as magias a seguir é Carisma. Caso aprenda novamente qualquer uma delas, seu custo diminui em –1 PM. 
• Água: Você é ligado a lagos e rios. Provavelmente tem a pele e/ou os cabelos azulados. Você recebe deslocamento de natação igual ao seu deslocamento base e pode lançar as magias Criar Elementos (apenas água) e Névoa.
• Fogo: Você é ligado a calor e chamas. Provavelmente tem a pele e/ou os cabelos avermelhados. Você recebe redução de fogo 5 e pode lançar as magias Criar Elementos (apenas fogo) e Explosão de Chamas.
• Vegetação: Você é ligado a bosques e florestas. Provavelmente tem a pele e/ou os cabelos esverdeados. Você pode atravessar terrenos difíceis naturais sem sofrer redução em seu deslocamento e pode lançar as magias Armamento da Natureza e Controlar Plantas.`,
    'tag': 'Presentes Duende',
  },
  {
    'nome': 'Encantar Objetos',
    'descricao': 'Você pode gastar uma ação de movimento e 3 PM para tocar um item e colocar nele um encanto pertinente a sua escolha (por exemplo, se tocar uma arma, pode colocar um encanto de arma nela). O encanto não pode ter pré-requisitos e dura até o fim da cena ou até você usar este poder novamente.',
    'tag': 'Presentes Duende',
  },
  {
    'nome': 'Enfeitiçar',
    'descricao': 'Suas feições feéricas podem deslumbrar outros seres. Você pode lançar Enfeitiçar e usar seus aprimoramentos como se tivesse acesso aos mesmos círculos de magia que um arcanista de seu nível.',
    'tag': 'Presentes Duende',
  },
  {
    'nome': 'Invisibilidade',
    'descricao': 'Um poder comum entre duendes e responsável por boa parte do folclore confuso sobre eles (“Como assim você não viu aquela tartaruga alada falante que estava aqui agora há pouco?”). Você pode lançar Invisibilidade e usar seus aprimoramentos como se tivesse acesso aos mesmos círculos de magia que um arcanista de seu nível.',
    'tag': 'Presentes Duende',
  },
  {
    'nome': 'Língua da Natureza',
    'descricao': 'Você recebe +2 em Adestramento e Sobrevivência, e pode falar com animais e plantas (como o efeito da magia Voz Divina).',
    'tag': 'Presentes Duende',
  },
  {
    'nome': 'Maldição',
    'descricao': `Nem todos os poderes feéricos são fofos ou engraçados... Você pode gastar uma ação padrão e 3 PM para amaldiçoar uma criatura em alcance curto. A criatura tem direito a um teste de resistência. Se falhar, sofre o efeito da maldição. Se passar, fica imune a este presente por um dia. Para construir sua maldição, escolha qual resistência ela permite (entre Fortitude ou Vontade) e seu efeito (da lista abaixo). Uma vez feitas, essas escolhas não podem ser mudadas. A maldição é permanente, mas você pode cancelá-la como uma ação livre, e ela pode ser curada por Purificação com o aprimoramento de +7 PM. Além disso, você só pode manter uma maldição por vez (se quiser amaldiçoar uma nova criatura, precisa cancelar a maldição anterior). Com a permissão do mestre, você pode criar uma maldição personalizada, usando os efeitos abaixo como referência.
• Apatia Profunda: A criatura fica alquebrada e frustrada.
• Coração de Geleia: A criatura fica abalada e, na primeira vez que tentar fazer uma ação hostil em cada cena, deve repetir o teste de resistência. Se falhar, não consegue e perde sua ação.
• Envelhecimento Súbito: A criatura fica fraca e lenta.
• Loucura do Verão: No início de cada cena, a criatura deve repetir o teste de resistência. Se falhar, fica confusa.
• Mil Verrugas: A vítima sofre –2 em Carisma e, na primeira vez em cada cena que outra criatura inicie seu turno em alcance curto dela, essa segunda criatura deve fazer um teste de Vontade. Se falhar, a atitude dela em relação à criatura amaldiçoada piora em uma categoria. Ser feio pode matar!
• Ruína do Corpo: A criatura fica fatigada e vulnerável.`,
    'tag': 'Presentes Duende',
  },
  {
    'nome': 'Mais Lá do que Aqui',
    'descricao': 'Você pode gastar uma ação padrão e 2 PM para fazer seu corpo, exceto por uma parte (como a cabeça ou uma cauda), desaparecer pela cena. Nesse estado, recebe camuflagem leve e +5 em Furtividade.',
    'tag': 'Presentes Duende',
  },
  {
    'nome': 'Metamorfose Animal',
    'descricao': 'Você pode se transformar em um tipo de animal. Escolha uma forma selvagem do druida, como ágil ou veloz (veja Tormenta20, p. 63). Você pode gastar uma ação completa e 3 PM para assumir essa forma, recebendo todos seus modificadores. Ao contrário de um druida, você pode falar e lançar magias mesmo em sua forma selvagem. Porém, você pode assumir apenas a forma escolhida, e apenas em sua versão básica.',
    'tag': 'Presentes Duende',
  },
  {
    'nome': 'Sonhos Proféticos',
    'descricao': 'Uma vez por cena, você pode gastar 3 PM para ter uma visão que, graças a sua natureza feérica, provavelmente se concretizará. Role 1d20. Até o fim da cena, você pode substituir o resultado do d20 de um teste realizado por uma criatura em alcance curto pelo resultado do dado que você rolou ao usar este presente.',
    'tag': 'Presentes Duende',
  },
  {
    'nome': 'Velocidade do Pensamento',
    'descricao': 'Em seu primeiro turno em cada cena, você pode gastar 2 PM para realizar uma ação padrão adicional. Se fizer isso, você pula seu turno na segunda rodada.',
    'tag': 'Presentes Duende',
  },
  {
    'nome': 'Visão Feérica',
    'descricao': 'Você recebe visão na penumbra e está permanentemente sob efeito da magia Visão Mística com o aprimoramento de enxergar criaturas e objetos invisíveis.',
    'tag': 'Presentes Duende',
  },
  {
    'nome': 'Voo',
    'descricao': 'Você possui asas ou alguma fonte de voo mágico. Consegue flutuar 1,5m acima do nível do chão com deslocamento igual ao seu deslocamento base +3m, o que permite que ignore terreno difícil e torna-o imune a dano por queda (a menos que esteja inconsciente). Você também pode voar, mas isso é cansativo: você gasta 1 PM por rodada para voar com deslocamento igual ao seu deslocamento base +6m.',
    'tag': 'Presentes Duende',
  },

  //Benção do Deus dos Dragões
  {
    'nome': 'Armamento Kallyanach',
    'descricao': 'Você possui uma arma natural (dano 1d6, crítico x2) escolhida entre cauda (impacto), chifres (perfuração) ou mordida (perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com essa arma.',
    'tag': 'Benção do Deus dos Dragões',
  },
  {
    'nome': 'Asas Dracônicas',
    'descricao': 'Você pode gastar 1 PM por rodada para voar com deslocamento de 9m. Enquanto estiver voando desta forma, você fica vulnerável.',
    'tag': 'Benção do Deus dos Dragões',
  },
  {
    'nome': 'Escamas Elementais',
    'descricao': 'Sua pele é recoberta de escamas resistentes e brilhantes, que fornecem +2 na Defesa e aumentam a RD de sua Herança Dracônica para 10.',
    'tag': 'Benção do Deus dos Dragões',
  },
  {
    'nome': 'Prática Arcana',
    'descricao': 'Escolha uma magia arcana de 1° círculo que cause dano do mesmo tipo de sua Herança Dracônica. Você pode lançar essa magia (atributo-chave Inteligência). Caso aprenda novamente essa magia, seu custo diminui em –1 PM. Você pode escolher esta bênção mais de uma vez para outras magias.',
    'tag': 'Benção do Deus dos Dragões',
  },
  {
    'nome': 'Sentidos Dracônicos',
    'descricao': 'Seus sentidos são impregnados com poder dracônico. Você recebe faro e visão no escuro.',
    'tag': 'Benção do Deus dos Dragões',
  },
  {
    'nome': 'Sopro de Dragão',
    'descricao': 'Você pode gastar uma ação padrão e 1 PM para soprar um cone de 6m que causa 1d12 pontos de dano do tipo de sua Herança Dracônica (Ref CD Constituição reduz à metade). A cada quatro níveis após o 1°, você pode gastar +1 PM para aumentar o dano do sopro em +1d12.',
    'tag': 'Benção do Deus dos Dragões',
  },

  //Talentos do Bando
  {
    'nome': 'Amontoados',
    'descricao': 'Vocês são considerados uma criatura Grande para efeitos de espaço ocupado e modificadores de manobras de combate. Além disso, podem se organizar em qualquer forma equivalente a quatro cubos de 1,5m, desde cada um tenha pelo menos um lado adjacente a outro. Efeitos que aumentem seu tamanho se acumulam com este poder, e permitem que vocês se organizem em mais cubos (9 cubos de 1,5m para Enorme e 9 cubos de 3m para Colossal). Vocês podem mudar de configuração sempre que fizerem uma ação de movimento para se deslocar.',
    'tag': 'Talento do Bando',
  },
  {
    'nome': 'Armadilha Terrível',
    'descricao': 'Escolham uma magia de 1° círculo que tenha como alvo uma criatura ou que tenha um efeito em área e que cause dano ou um efeito negativo (como uma condição ou penalidade). Vocês possuem uma armadilha portátil que contém essa magia. Sua armadilha usa as mesmas regras de engenhocas, mas é acionada com Sobrevivência e tem Sabedoria como atributo-chave. Vocês podem escolher esta habilidade mais de uma vez para magias diferentes.',
    'tag': 'Talento do Bando',
  },
  {
    'nome': 'Diferentão',
    'descricao': 'Escolham um poder de outra classe cujos requisitos vocês cumpram (como um poder de bardo da lista de Poderes de Bardo). Vocês recebem o poder escolhido; para efeitos de nível na classe desse poder, considere seu nível de personagem −4.',
    'tag': 'Talento do Bando',
  },
  {
    'nome': 'Ex-Familiar',
    'descricao': 'Vocês recebem +2 PM e os benefícios de um tipo de familiar, escolhidos entre os familiares básicos de arcanista. Se não tiverem um atributo-chave para conjuração, para efeitos desta habilidade vocês usam Carisma.',
    'tag': 'Talento do Bando',
  },
  {
    'nome': 'O Ousado',
    'descricao': 'Uma vez por cena, vocês podem gastar 1 PM e uma ação de movimento para que um membro do bando se afaste e aja sozinho. Ele age a partir da sua próxima rodada, tem deslocamento 9m e pode gastar uma ação padrão para causar 2d4 pontos de dano de corte em uma criatura adjacente (a cada patamar além de iniciante, cada dado desse dano aumenta em um passo). Ele é Pequeno, tem as mesmas características do restante do bando, 1 PV, e retorna ao bando quando “morto” ou ao fim da cena. Usos criativos para o ousado ficam a critério do mestre.',
    'tag': 'Talento do Bando',
  },
  {
    'nome': 'Os do Fundo',
    'descricao': 'Vocês conseguem formar o equivalente a um terceiro braço, que pode empunhar um objeto (mas não concede ações extras). Se usarem-no para empunhar uma arma leve, uma vez por rodada, quando usam a ação agredir para atacar com outra arma, podem gastar 1 PM para fazer um ataque corpo a corpo extra com essa arma. Pré-requisito: Organizadinhos.',
    'tag': 'Talento do Bando',
  },
  {
    'nome': 'Organizadinhos',
    'descricao': 'Vocês podem usar Destreza para estabelecer seu limite de carga (em vez de Força) e podem se beneficiar de um item vestido adicional.',
    'tag': 'Talento do Bando',
  },
  {
    'nome': 'Pestes Oportunistas',
    'descricao': 'Uma vez por rodada, quando causam dano em uma criatura que já sofreu dano nessa rodada, vocês causam +1d6 pontos de dano do mesmo tipo. A cada patamar além de iniciante, esse dano extra aumenta em um passo.',
    'tag': 'Talento do Bando',
  },
  {
    'nome': 'Somos Explosivos',
    'descricao': 'Vocês podem gastar uma ação completa, 1 PM e uma quantidade de PV (limitado pelo seu nível) para arremessar um kobold explosivo em um ponto em alcance curto. Criaturas a até 3m desse ponto sofrem 1d6 pontos de dano de impacto por PV gasto (Ref CD Des reduz à metade). Sempre que rolar o valor máximo em um dos dados de dano, o dano aumenta em +1d6.',
    'tag': 'Talento do Bando',
  },
  {
    'nome': 'Tática de Enxame',
    'descricao': 'Vocês podem gastar 2 PM para assumir uma forma de enxame com duração sustentada. Nessa forma, vocês podem ocupar o espaço de criaturas inimigas, tornam-se imunes a manobras de combate e sofrem apenas metade do dano de armas. Entretanto, não podem fazer nenhuma ação que exija coordenação e concentração (como usar a perícia Furtividade ou lançar magias). Criaturas dentro do espaço que vocês ocupam são consideradas em condição ruim para lançar magias. Pré-requisito: Amontoados.',
    'tag': 'Talento do Bando',
  },

  //Heranças dos Deuses
  {
    'nome': 'Herança do Deus do Caos',
    'descricao': 'Devido à presença do puro caos primordial do Deus do Caos em seu sangue, você recebe +1 em um atributo aleatório.',
    'tag': 'Herança dos Deuses',
  },
  {
    'nome': 'Herança do Deus da Natureza',
    'descricao': 'Como parte do Grande Ciclo do Deus da Natureza, você recebe a habilidade Forma Selvagem para uma única forma, escolhida entre Ágil, Sorrateira e Veloz. Caso adquira essa habilidade novamente, o custo dessa forma diminui em –1 PM.',
    'tag': 'Herança dos Deuses',
  },
  {
    'nome': 'Herança do Deus dos Monstros',
    'descricao': 'Pela ferocidade do Deus dos Monstros, você recebe a habilidade Forma Selvagem para uma única forma, escolhida entre Feroz e Resistente. Caso adquira essa habilidade novamente, o custo dessa forma diminui em –1 PM.',
    'tag': 'Herança dos Deuses',
  },
  {
    'nome': 'Herança da Morte',
    'descricao': 'A mudança constante faz parte de sua alma. Você recebe +2 em duas perícias a sua escolha. A cada manhã, você pode trocar essas perícias.',
    'tag': 'Herança dos Deuses',
  },
  {
    'nome': 'Herança do Deus dos Dragões',
    'descricao': 'Graças ao poder elemental dos dragões, você recebe +1 PM e redução de ácido, eletricidade, fogo, frio, luz e trevas 5.',
    'tag': 'Herança dos Deuses',
  },
  {
    'nome': 'Herança Táurica',
    'descricao': 'Pelo espírito protetor, mas também opressor, você recebe +2 na Defesa e em testes de manobras de combate.',
    'tag': 'Herança dos Deuses',
  },
  {
    'nome': 'Herança do Deus da Magia',
    'descricao': 'Você aprende e pode lançar uma magia arcana de 1° círculo a sua escolha (atributo-chave Inteligência ou Carisma, a sua escolha). Caso aprenda novamente essa magia, seu custo diminui em –1 PM.',
    'tag': 'Herança dos Deuses',
  },
  {
    'nome': 'Herança Élfica',
    'descricao': 'Mesmo que o Reino Élfico tenha sofrido um destino terrível, a antiga soberania élfica ainda permeia seu sangue. Você recebe +2 em Misticismo e uma habilidade racial dos elfos entre Graça do Deus Élfico e Sangue Mágico.',
    'tag': 'Herança dos Deuses',
  },
  {
    'nome': 'Herança do Deus da Ambição',
    'descricao': 'Sua alma tocada pelo Deus da Ambição está sempre preparada para problemas! Você recebe +2 em Iniciativa e Percepção, e sua capacidade de carga aumenta em 2 espaços.',
    'tag': 'Herança dos Deuses',
  },
  {
    'nome': 'Herança do Deus da Justiça',
    'descricao': 'As forças da lei e ordem do Deus da Justiça afetam suas ações. Você recebe +2 em Intuição, em Investigação e em testes sem rolagens de dados (ao escolher 0, 10 ou 20).',
    'tag': 'Herança dos Deuses',
  },
  {
    'nome': 'Herança do Deus dos Mares',
    'descricao': 'Mesmo nas situações mais desesperadoras, seu espírito se mantém plácido e imperturbável como o próprio Deus dos Mares. Escolha três perícias. Com elas, você pode gastar 1 PM para escolher 10 em qualquer situação, exceto testes de ataque.',
    'tag': 'Herança dos Deuses',
  },
  {
    'nome': 'Herança do Deus da Ressurreição',
    'descricao': 'Em algum lugar dentro de você, sempre existe uma segunda chance. Quando faz um teste de resistência ou um teste de atributo para remover uma condição, você pode gastar 2 PM para rolá-lo novamente.',
    'tag': 'Herança dos Deuses',
  },
  {
    'nome': 'Herança do Deus da Trapaça',
    'descricao': 'Escolha duas perícias entre Acrobacia, Enganação, Furtividade, Jogatina e Ladinagem. Quando faz um teste da perícia escolhida, você pode gastar 2 PM para receber +5 nesse teste.',
    'tag': 'Herança dos Deuses',
  },
  {
    'nome': 'Herança do Deus da Paz',
    'descricao': 'Pela proteção do Deus da Paz, você recebe +2 na Defesa e em testes de resistência contra oponentes aos quais não tenha causado dano, perda de PV ou condições (exceto enfeitiçado, fascinado e pasmo) nessa cena.',
    'tag': 'Herança dos Deuses',
  },
  {
    'nome': 'Herança Criativa',
    'descricao': 'Você carrega a força de criatividade. Quando faz um teste de Ofício, pode gastar 1 PM para ser treinado na perícia em questão ou para rolar dois dados e usar o melhor resultado.',
    'tag': 'Herança dos Deuses',
  },
  {
    'nome': 'Herança do Deus do Sol',
    'descricao': 'Pelo poder do Deus do Sol, durante o dia você recebe +1 em todos os testes de perícia. Se estiver diretamente sob a luz do sol, esse bônus aumenta para +2.',
    'tag': 'Herança dos Deuses',
  },
  {
    'nome': 'Herança do Deus das Trevas',
    'descricao': 'Pelo poder do Deus das Trevas, durante a noite você recebe +1 em todos os testes de perícia. Se estiver num local sem nenhuma iluminação artificial (como tochas ou magia), esse bônus aumenta para +2.',
    'tag': 'Herança dos Deuses',
  },
  {
    'nome': 'Herança do Deus Samurai',
    'descricao': 'Os honrados espíritos ancestrais do Deus Samurai abençoam sua perseverança. Você recebe +2 em Nobreza, Vontade e em testes de perícia estendidos (incluindo contra perigos complexos).',
    'tag': 'Herança dos Deuses',
  },
  {
    'nome': 'Herança do Deus do Conhecimento',
    'descricao': 'Você recebe +2 em Intuição e Vontade, e pode fazer testes dessas perícias contra ilusões automaticamente, sem precisar interagir com elas.',
    'tag': 'Herança dos Deuses',
  },
  {
    'nome': 'Herança do Deus da Traição',
    'descricao': 'Ser escorregadio como o Deus da Traição faz parte de sua natureza, mesmo que você não goste disso. Você recebe +2 em Enganação e em testes para evitar manobras de combate e efeitos de movimento.',
    'tag': 'Herança dos Deuses',
  },
  {
    'nome': 'Herança do Deus da Vida',
    'descricao': 'A força da vida corre intensa em seu sangue. Você recebe +5 PV por patamar e sua recuperação de pontos de vida com descanso aumenta em uma categoria.',
    'tag': 'Herança dos Deuses',
  },
  {
    'nome': 'Herança do Deus da Guerra',
    'descricao': 'Você possui um conhecimento intuitivo para armas. Você recebe +1 em testes de ataque com armas e proficiência com armas marciais ou com duas armas exóticas.',
    'tag': 'Herança dos Deuses',
  }
]

module.exports = poderesRacasRPG;