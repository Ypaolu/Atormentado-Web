const habilidadesClassesRPG = {
  'Alta Arcana': {
    'descricao': 'No 20° nível, seu domínio das artes arcanas é total. O custo em PM de suas magias arcanas é reduzido à metade (após aplicar aprimoramentos e quaisquer outros efeitos que reduzam custo).',
    'tag': 'Arcanista',
    'nvl': '20'
  },
  'Linhagem Dracônica': {
    'descricao': `Escolha um tipo de dano entre ácido, eletricidade, fogo ou frio.<br>
• Básica. Você soma seu Carisma em seus pontos de vida iniciais e recebe redução de dano 5 ao tipo escolhido.<br>
• Aprimorada. Suas magias do tipo escolhido custam –1 PM e causam +1 ponto de dano por dado.<br>
• Superior. Você passa a somar o dobro do seu Carisma em seus pontos de vida iniciais e se torna imune a dano do tipo escolhido. Além disso, sempre que reduz um ou mais inimigos a 0 PV ou menos com uma magia do tipo escolhido, você recebe uma quantidade de PM temporários igual ao círculo da magia.`,
    'tag': 'Arcanista',
    'nvl': '1'
  },
  'Linhagem Feérica': {
    'descricao': `• Básica. Você se torna treinado em Enganação e aprende uma magia de 1° círculo de encantamento ou ilusão, arcana ou divina, a sua escolha.
• Aprimorada. A CD para resistir a suas magias de encantamento e ilusão aumenta em +2 e suas magias dessas escolas custam –1 PM.<br>
• Superior. Você recebe +2 em Carisma. Se uma criatura passar no teste de resistência contra uma magia de encantamento ou ilusão lançada por você, você fica alquebrado até o final da cena.`,
    'tag': 'Arcanista',
    'nvl': '1'
  },
  'Linhagem Rubra': {
    'descricao': `• Básica. Você recebe um poder da Tormenta. Além disso, pode perder outro atributo em vez de Carisma por poderes da Tormenta.<br>
• Aprimorada. Escolha uma magia para cada poder da Tormenta que você possui. Essas magias custam –1 PM. Sempre que recebe um novo poder da Tormenta, você pode escolher uma nova magia. Esta herança conta como um poder da Tormenta (exceto para perda de Carisma).<br>
• Superior. Você recebe +4 PM para cada poder da Tormenta que tiver. Esta herança conta como um poder da Tormenta (exceto para perda de Carisma).`,
    'tag': 'Arcanista',
    'nvl': '1'
  },
  'Linhagem Abençoada': {
    'descricao': `• Básica. Escolha um deus maior. Uma vez feita, essa escolha não pode ser mudada. Você aprende uma magia divina de 1° círculo e pode aprender magias divinas de 1° círculo como magias de feiticeiro. No 2° nível, você recebe um poder concedido do deus escolhido, aprovado pelo mestre, sem precisar ser devoto dele (mas você ainda pode ser devoto desse ou de outro deus).<br>
• Aprimorada. Suas magias divinas de círculo igual ou menor que sua Sabedoria custam –1 PM e você pode aprender magias divinas de 2° e 3° círculos como magias de feiticeiro.<br>
• Superior. Você recebe +1 em Sabedoria e aprende uma magia divina de cada círculo a que tenha acesso, limitado por sua Sabedoria. A cada dia, após descansar, pode trocar essas magias por outras dos mesmos círculos. Por fim, pode aprender magias divinas de 4° e 5° círculos como magias de feiticeiro.`,
    'tag': 'Arcanista',
    'nvl': '1'
  },
  'Instinto Selvagem': {
    'descricao': 'No 3° nível, você recebe +1 em rolagens de dano, Percepção e Reflexos. A cada seis níveis, esse bônus aumenta em +1.',
    'tag': ['Bárbaro', 'Machado de Pedra'],
    'nvl': '3'
  },
  'Redução de Dano': {
    'descricao': 'A partir do 5° nível, graças a seu vigor e força de vontade, você ignora parte de seus ferimentos. Você recebe redução de dano 2 (todo dano que sofre é reduzido em 2). A cada três níveis, sua RD aumenta em 2, até um máximo de RD 10 no 17° nível.',
    'tag': 'Bárbaro',
    'nvl': '5'
  },
  'Fúria Titânica': {
    'descricao': 'No 20° nível, o bônus que você recebe nos testes de ataque e rolagens de dano quando usa Fúria é dobrado. Por exemplo, se gastar 5 PM, em vez de um bônus de +5, recebe um bônus de +10.',
    'tag': 'Bárbaro',
    'nvl': '20'
  },
  'Eclético': {
    'descricao': 'A partir do 2° nível, você pode gastar 1 PM para receber todos os benefícios de ser treinado em uma perícia por um teste.',
    'tag': 'Bardo',
    'nvl': '2'
  },
  'Artista Completo': {
    'descricao': 'No 20° nível, você pode usar Inspiração como uma ação livre. Enquanto estiver sob efeito de sua Inspiração, suas habilidades de bardo (incluindo magias) têm seu custo em PM reduzido pela metade (após aplicar aprimoramentos e quaisquer outros efeitos que reduzam custo).',
    'tag': 'Bardo',
    'nvl': '20'
  },
  'Evasão | Bucaneiro, Ladino e Ventanista': {
    'descricao': 'A partir do 2° nível, quando sofre um efeito que permite um teste de Reflexos para reduzir o dano à metade, você não sofre dano algum se passar. Você ainda sofre dano normal se falhar no teste de Reflexos. Esta habilidade exige liberdade de movimentos; você não pode usá-la se estiver de armadura pesada ou na condição imóvel.',
    'tag': ['Bucaneiro', 'Ladino', 'Ventanista'],
    'nvl': '2'
  },
  'Esquiva Sagaz': {
    'descricao': 'No 3° nível, você recebe +1 na Defesa e em Reflexos. Esse bônus aumenta em +1 a cada quatro níveis. Esta habilidade exige liberdade de movimentos; você não pode usá-la se estiver de armadura pesada ou na condição imóvel.',
    'tag': ['Bucaneiro', 'Duelista'],
    'nvl': '3'
  },
  'Panache': {
    'descricao': 'A partir do 5° nível, sempre que faz um acerto crítico em combate ou reduz um inimigo a 0 PV, você recupera 1 PM.',
    'tag': 'Bucaneiro',
    'nvl': '5'
  },
  'Evasão Aprimorada | Bucaneiro, Ladino e Ventanista': {
    'descricao': 'A partir do 10° nível, quando sofre um efeito que permite um teste de Reflexos para reduzir o dano à metade, você não sofre dano algum se passar e sofre apenas metade do dano se falhar. Esta habilidade exige liberdade de movimentos; você não pode usá-la se estiver de armadura pesada ou na condição imóvel.',
    'tag': ['Bucaneiro', 'Ladino', 'Ventanista'],
    'nvl': '10'
  },
  'Sorte do Deus do Caos': {
    'descricao': 'No 20° nível, você encara os piores desafios e ri na cara deles - pois sabe que tem a sorte ao seu lado. Você pode gastar 5 PM para rolar novamente um teste recém realizado. Qualquer resultado 11 ou mais na segunda rolagem será considerado um 20 natural.',
    'tag': 'Bucaneiro',
    'nvl': '20'
  },
  'Explorador': {
    'descricao': 'No 3° nível, escolha um tipo de terreno entre aquático, ártico, colina, deserto, floresta, montanha, pântano, planície, subterrâneo ou urbano. A partir do 11° nível, você também pode escolher área de Tormenta. Quando estiver no tipo de terreno escolhido, você soma sua Sabedoria (mínimo +1) na Defesa e nos testes de Acrobacia, Atletismo, Furtividade, Percepção e Sobrevivência. A cada quatro níveis, escolha outro tipo de terreno para receber o bônus ou aumente o bônus em um tipo de terreno já escolhido em +2.',
    'tag': 'Caçador',
    'nvl': '3'
  },
  'Caminho do Explorador': {
    'descricao': 'No 5° nível, você pode atravessar terrenos difíceis sem sofrer redução em seu deslocamento e a CD para rastrear você aumenta em +10. Esta habilidade só funciona em terrenos nos quais você tenha a habilidade Explorador.',
    'tag': 'Caçador',
    'nvl': '5'
  },
  'Mestre Caçador': {
    'descricao': 'No 20° nível, você pode usar a habilidade Marca da Presa como uma ação livre. Além disso, quando usa a habilidade, pode pagar 5 PM para aumentar sua margem de ameaça contra a criatura em +2. Se você reduz uma criatura contra a qual usou Marca da Presa a 0 pontos de vida, recupera 5 PM.',
    'tag': 'Caçador',
    'nvl': '20'
  },
  'Duelo': {
    'descricao': 'A partir do 2° nível, você pode gastar 2 PM para escolher um oponente em alcance curto e receber +2 em testes de ataque e rolagens de dano contra ele até o fim da cena. Se atacar outro oponente, o bônus termina. A cada cinco níveis, você pode gastar +1 PM para aumentar o bônus em +1.',
    'tag': 'Cavaleiro',
    'nvl': '2'
  },
  'Caminho do Cavaleiro': {
    'descricao': `No 5° nível, escolha entre Bastião ou Montaria.<br>
• Bastião: Se estiver usando armadura pesada, você recebe redução de dano 5 (cumulativa com a RD fornecida por Especialização em Armadura).<br>
• Montaria: Você recebe um cavalo de guerra com o qual possui +5 em testes de Adestramento e Cavalgar. Ele fornece os benefícios de um parceiro veterano de seu tipo. No 11° nível, passa a fornecer os benefícios de um parceiro mestre. De acordo com o mestre, você pode receber outro tipo de montaria. Veja a lista de montarias na página 261. Caso a montaria morra, você pode comprar outra pelo preço normal e treiná-la para receber os benefícios desta habilidade com uma semana de trabalho.`,
    'tag': 'Cavaleiro',
    'nvl': '5'
  },
  'Resoluto': {
    'descricao': 'A partir do 11° nível, você pode gastar 1 PM para refazer um teste de resistência contra uma condição (como abalado, paralisado etc.) que esteja o afetando. O segundo teste recebe um bônus de +5 e, se você passar, cancela o efeito. Você só pode usar esta habilidade uma vez por efeito.',
    'tag': 'Cavaleiro',
    'nvl': '11'
  },
  'Bravura Final': {
    'descricao': 'No 20° nível, sua virtude vence a morte. Se for reduzido a 0 ou menos PV, pode gastar 3 PM para continuar consciente e de pé. Esta habilidade tem duração sustentada. Quando se encerra, você sofre os efeitos de seus PV atuais, podendo cair inconsciente ou mesmo morrer.',
    'tag': 'Cavaleiro',
    'nvl': '20'
  },
  'Mão da Divindade': {
    'descricao': 'No 20° nível, você pode gastar uma ação completa e 15 PM para canalizar energia divina. Ao fazer isso, você lança três magias divinas quaisquer (de qualquer círculo, incluindo magias que você não conhece), como uma ação livre e sem gastar PM (mas ainda precisa pagar outros custos). Você pode aplicar aprimoramentos, mas precisa pagar por eles. Após usar esta habilidade, você fica atordoado por 1d4 rodadas (mesmo se for imune a esta condição). Corpos mortais não foram feitos para lidar com tanto poder.',
    'tag': 'Clérigo',
    'nvl': '20'
  },
  'Caminho dos Ermos': {
    'descricao': 'No 2° nível, você pode atravessar terrenos difíceis sem sofrer redução em seu deslocamento e a CD para rastreá-lo aumenta em +10. Esta habilidade só funciona em terrenos naturais.',
    'tag': 'Druida',
    'nvl': '2'
  },
  'Força da Natureza': {
    'descricao': 'No 20° nível, você diminui o custo de todas as suas magias em –2 PM e aumenta a CD delas em +2. Os bônus dobram (–4 PM e +4 na CD) se você estiver em terrenos naturais.',
    'tag': 'Druida',
    'nvl': '20'
  },
  'Durão': {
    'descricao': 'A partir do 3° nível, sua rijeza muscular permite que você absorva ferimentos. Sempre que sofre dano, você pode gastar 3 PM para reduzir esse dano à metade.',
    'tag': 'Guerreiro',
    'nvl': '3'
  },
  'Ataque Extra': {
    'descricao': 'A partir do 6° nível, quando usa a ação agredir, você pode gastar 2 PM para realizar um ataque adicional uma vez por rodada.',
    'tag': 'Guerreiro',
    'nvl': '6'
  },
  'Campeão': {
    'descricao': 'No 20° nível, o dano de todos os seus ataques aumenta em um passo. Além disso, sempre que você faz um Ataque Especial ou um Golpe Pessoal e acerta o ataque, recupera metade dos PM gastos nele. Por exemplo, se fizer um Ataque Especial gastando 5 PM para ganhar +20 nas rolagens de dano e acertar o ataque, recupera 2 PM.',
    'tag': 'Guerreiro',
    'nvl': '20'
  },
  'Fabricar Item Superior': {
    'descricao': 'No 2° nível, você recebe um item superior com preço de até T\$ 2.000 e passa a poder fabricar itens superiores com uma melhoria. Veja o Capítulo 3: Equipamento para a lista de melhorias. Nos níveis 5, 8 e 11, você pode substituir esse item por um item superior com duas, três e quatro melhorias, respectivamente, e passa a poder fabricar itens superiores com essa quantidade de melhorias. Considera-se que você estava trabalhando nos itens e você não gasta dinheiro ou tempo neles (mas gasta em itens que fabricar futuramente).',
    'tag': 'Inventor',
    'nvl': '2'
  },
  'Comerciante': {
    'descricao': 'No 3° nível, você pode vender itens 10% mais caro (não cumulativo com barganha).',
    'tag': 'Inventor',
    'nvl': '3'
  },
  'Encontrar Fraqueza': {
    'descricao': 'A partir do 7° nível, você pode gastar uma ação de movimento e 2 PM para analisar um objeto em alcance curto. Se fizer isso, ignora a redução de dano dele. Você também pode usar esta habilidade para encontrar uma fraqueza em um inimigo. Se ele estiver de armadura ou for um construto, você recebe +2 em seus testes de ataque contra ele. Os benefícios desta habilidade duram até o fim da cena.',
    'tag': 'Inventor',
    'nvl': '7'
  },
  'Fabricar Item Mágico': {
    'descricao': 'No 9° nível, você recebe um item mágico menor e passa a poder fabricar itens mágicos menores. Veja o Capítulo 8: Recompensas para as regras de itens mágicos. Nos níveis 13 e 17, você pode substituir esse item por um item mágico médio e maior, respectivamente, e passa a poder fabricar itens mágicos dessas categorias. Considera-se que você estava trabalhando nos itens que recebe e você não gasta dinheiro, tempo ou pontos de mana neles (mas gasta em itens que fabricar futuramente).',
    'tag': 'Inventor',
    'nvl': '9'
  },
  'Olho do Dragão': {
    'descricao': 'A partir do 10° nível, você pode gastar uma ação completa para analisar um item. Você automaticamente descobre se o item é mágico, suas propriedades e como utilizá-las.',
    'tag': 'Inventor',
    'nvl': '10'
  },
  'Obra Prima': {
    'descricao': 'No 20° nível, você fabrica sua obra-prima, aquela pela qual seu nome será lembrado em eras futuras. Você é livre para criar as regras do item, mas ele deve ser aprovado pelo mestre. Como linha geral, ele pode ter benefícios equivalentes a de um item com cinco melhorias e quatro encantos. Considera-se que você estava trabalhando no item e você não gasta dinheiro, tempo ou PM nele.',
    'tag': 'Inventor',
    'nvl': '20'
  },
  'Esquiva Sobrenatural': {
    'descricao': 'No 4° nível, seus instintos são tão apurados que você consegue reagir ao perigo antes que seus sentidos percebam. Você nunca fica surpreendido.',
    'tag': 'Ladino',
    'nvl': '4'
  },
  'Olho nas Costas': {
    'descricao': 'A partir do 8° nível, você consegue lutar contra diversos inimigos como se fossem apenas um. Você não pode ser flanqueado.',
    'tag': ['Ladino', 'Ventanista'],
    'nvl': '8'
  },
  'A Pessoa Certa para o Trabalho': {
    'descricao': 'No 20° nível, você se torna um mestre da ladinagem. Ao fazer um ataque furtivo ou usar uma perícia da lista de ladino, você pode gastar 5 PM para receber +10 no teste.',
    'tag': 'Ladino',
    'nvl': '20'
  },
  'Casca Grossa': {
    'descricao': 'No 3° nível, você soma sua Constituição na Defesa, limitado pelo seu nível e apenas se não estiver usando armadura pesada. Além disso, no 7° nível, e a cada quatro níveis, você recebe +1 na Defesa.',
    'tag': ['Lutador', 'Atleta'],
    'nvl': '3'
  },
  'Golpe Cruel': {
    'descricao': 'No 5° nível, você acerta onde dói. Sua margem de ameaça com ataques desarmados aumenta em +1.',
    'tag': 'Lutador',
    'nvl': '5'
  },
  'Golpe Violento': {
    'descricao': 'No 9° nível, você bate com muita força. Seu multiplicador de crítico com ataques desarmados aumenta em +1.',
    'tag': 'Lutador',
    'nvl': '9'
  },
  'Dono da Rua': {
    'descricao': 'No 20° nível, seu dano desarmado aumenta para 2d10 (para criaturas Médias). Além disso, quando usa a ação agredir para fazer um ataque desarmado, você pode fazer dois ataques, em vez de um (podendo usar Golpe Relâmpago para fazer um terceiro).',
    'tag': 'Lutador',
    'nvl': '20'
  },
  'Palavras Afiadas': {
    'descricao': 'No 2° nível, você pode gastar uma ação padrão e 1 PM para fazer um teste de Diplomacia ou Intimidação oposto ao teste de Vontade de uma criatura inteligente (Int –3 ou maior) em alcance curto. Se vencer, você causa 2d6 pontos de dano psíquico não letal à criatura. Se perder, causa metade deste dano. Se a criatura for reduzida a 0 ou menos PV, em vez de cair inconsciente, ela se rende (se você usou Diplomacia) ou fica apavorada e foge de você da maneira mais eficiente possível (se usou Intimidação). A cada quatro níveis, você pode gastar +1 PM para aumentar o dano (veja a tabela da classe).',
    'tag': 'Nobre',
    'nvl': '2'
  },
  'Riqueza': {
    'descricao': 'No 3° nível, você passa a receber dinheiro de sua família, patrono ou negócios. Uma vez por aventura, pode fazer um teste de Carisma com um bônus igual ao seu nível de nobre. Você recebe um número de Tibares de ouro igual ao resultado do teste. Assim, um nobre de 5° nível com Carisma 4 que role 13 no dado recebe 22 TO. O uso desta habilidade é condicionado a sua relação com sua família, patrono ou negócios e a onde você está. Por exemplo, um nobre viajando pelos ermos, isolado da civilização, dificilmente teria como receber dinheiro.',
    'tag': 'Nobre',
    'nvl': '3'
  },
  'Gritar Ordens': {
    'descricao': 'A partir do 4° nível, você pode gastar uma quantidade de PM a sua escolha (limitado pelo seu Carisma). Até o início de seu próximo turno, todos os seus aliados em alcance curto recebem um bônus nos testes de perícia igual à quantidade de PM que você gastou.',
    'tag': 'Nobre',
    'nvl': '4'
  },
  'Presença Aristocrática': {
    'descricao': 'A partir do 5° nível, sempre que uma criatura inteligente tentar machucá-lo (causar dano com um ataque, magia ou habilidade) você pode gastar 2 PM. Se fizer isso, a criatura deve fazer um teste de Vontade (CD Car). Se falhar, não conseguirá machucá-lo e perderá a ação. Você só pode usar esta habilidade uma vez por cena contra cada criatura.',
    'tag': 'Nobre',
    'nvl': '5'
  },
  'Realeza': {
    'descricao': 'No 20° nível, a CD para resistir a sua Presença Aristocrática aumenta em +5 e uma criatura que falhe no teste de Vontade por 10 ou mais se arrepende tanto de ter tentado machucá-lo que passa a lutar ao seu lado (e seguir suas ordens, se puder entendê-lo) pelo resto da cena. Além disso, uma criatura que seja reduzida a 0 PV por Palavras Afiadas não sofre este dano; em vez disso, passa a lutar ao seu lado pelo resto da cena.',
    'tag': 'Nobre',
    'nvl': '20'
  },
  'Cura Pelas Mãos': {
    'descricao': 'A partir do 2° nível, você pode gastar uma ação de movimento e 1 PM para curar 1d8+1 pontos de vida de um alvo em alcance corpo a corpo (incluindo você). A cada quatro níveis, você pode gastar +1 PM para aumentar os PV curados em +1d8+1. Esta habilidade pode causar dano de luz a mortos-vivos, exigindo um ataque desarmado. A partir do 6° nível, você pode gastar +1 PM quando usa Cura pelas Mãos para anular uma condição afetando o alvo, entre abalado, apavorado, atordoado, cego, doente, exausto, fatigado ou surdo.',
    'tag': 'Paladino',
    'nvl': '2'
  },
  'Aura Sagrada': {
    'descricao': 'No 3° nível, você pode gastar 1 PM para gerar uma aura com 9m de raio a partir de você e duração sustentada. A aura emite uma luz dourada e agradável. Além disso, você e os aliados dentro da aura somam seu Carisma nos testes de resistência.',
    'tag': 'Paladino',
    'nvl': '3'
  },
  'Benção da Justiça': {
    'descricao': `No 5° nível, escolha entre égide sagrada e montaria sagrada. Uma vez feita, esta escolha não pode ser mudada.<br>
• Égide Sagrada: Você pode gastar uma ação de movimento e 2 PM para recobrir de energia seu escudo ou símbolo sagrado. Até o fim da cena, você e todos os aliados adjacentes recebem um bônus na Defesa igual ao seu Carisma. A partir do 11° nível, você pode gastar 5 PM para rolar novamente um teste de resistência contra uma magia recém lançada contra você. Se você passar no teste de resistência e a magia tiver você como único alvo, ela é revertida de volta ao conjurador (que se torna o novo alvo da magia; todas as demais características da magia, incluindo CD do teste de resistência, se mantêm).<br>
• Montaria Sagrada: Você pode gastar uma ação de movimento e 2 PM para invocar uma montaria sagrada. Para invocar sua montaria você gasta uma ação de movimento e 2 PM. Ela aparece com um brilho de luz dourada ao seu lado e fica até o fim da cena, quando desaparece de volta para o mundo divino de onde veio. Você e sua montaria têm um vínculo mental, sendo sempre capazes de entender um ao outro (não é preciso fazer testes de Adestramento). Ela fornece os benefícios de um parceiro veterano de seu tipo. No 11° nível, passa a fornecer os benefícios de um parceiro mestre. Uma montaria cumpre qualquer ordem sua, mesmo que signifique arriscar a vida. Se a montaria sagrada morrer, você fica atordoado por uma rodada. Você pode invocar uma nova montaria após um dia de prece e meditação. Veja o quadro para mais detalhes.`,
    'tag': 'Paladino',
    'nvl': '5'
  },
  'Vingador Sagrado': {
    'descricao': 'No 20° nível, você pode gastar uma ação completa e 10 PM para se cobrir de energia divina, assumindo a forma de um vingador sagrado até o fim da cena. Nesta forma, você recebe deslocamento de voo 18m e redução de dano 20. Além disso, seu Golpe Divino tem seu custo redu- zido à metade e causa mais dois dados de dano.',
    'tag': 'Paladino',
    'nvl': '20'
  },
  'Domar Criatura': {
    'descricao': `A partir do 2° nível, você pode gastar uma ação de movimento e 1 PM para fazer um teste de Adestramento oposto ao teste de Vontade de uma criatura não inteligente em alcance curto. Se você vencer, causa 2d8 pontos de dano psíquico não letal à criatura. Se perder, causa metade desse dano. Se a criatura for reduzida a 0 ou menos PV, em vez de cair inconsciente, ela se rende. A cada quatro níveis, você pode gastar +1 PM para aumentar o dano em +2d8.<br>
    A partir do 5° nível, quando rende uma criatura com ND igual ou menor que seu nível, você pode gastar uma quantidade de pontos de mana igual ao ND dela. Se fizer isso, ela recupera todos os PV perdidos por esta habilidade e, até o fim da cena, você controla as ações dela (ela age durante o seu turno, mas possui as próprias ações).<br>
    A partir do 8° nível, se o ND da criatura for igual ou menor que seu nível –3, ela fica com você até o fim do dia. Enquanto estiver sendo controlada, a criatura conta em seu limite de parceiros. Criaturas que possuam habilidades que não gastam PM e não possuam limite de uso podem usar essas habilidades apenas uma vez por dia. Além disso, algumas criaturas (a critério do mestre) são indomáveis, sendo imunes a este efeito (nesse caso, você recupera os PM gastos ao tentar comandar a criatura).`,
    'tag': 'Treinador',
    'nvl': '2'
  },
  'Treino Especializado': {
    'descricao': `No 5° nível, escolha entre Conquistar pelos Números e Treino Intensivo.<br>
    • Conquistar pelos Números: Você recebe um segundo melhor amigo. Uma vez por rodada, quando faz uma ação padrão com um de seus melhores amigos, você pode gastar 3 PM para fazer uma ação padrão com o outro.<br> 
    • Treino Intensivo: Seu melhor amigo recebe +4 PV por nível, redução de dano 5 e um truque. No 11° nível, a RD aumenta para 10 e ele recebe outro truque. No 17° nível, a RD aumenta para 15.`,
    'tag': 'Treinador',
    'nvl': '5'
  },
  'Sincronia de Combate': {
    'descricao': 'A partir do 6° nível, uma vez por rodada, quando seu melhor amigo acerta um ataque usando a ação agredir, você pode gastar 2 PM para fazer um ataque contra o mesmo alvo.',
    'tag': 'Treinador',
    'nvl': '6'
  },
  'Sincronia Perfeita': {
    'descricao': 'No 20° nível, você pode gastar uma ação de movimento e 6 PM para entrar em um estado de sincronia perfeita com um dos seus melhores amigos. Até o fim da cena, o tamanho dele aumenta em uma categoria. Além disso, uma vez por rodada, quando usa uma ação padrão consigo mesmo, você recebe uma ação padrão extra para usar com ele.',
    'tag': 'Treinador',
    'nvl': '20'
  },
  'Versiculário': {
    'descricao': 'No 2° nível, você recebe um versiculário, um livro de anotações religiosas pessoais. Uma vez por dia, você pode gastar 1 hora estudando suas anotações no versiculário. Quando faz isso, escolha uma quantidade de magias igual à sua Inteligência (limitada pelo seu nível). Até o próximo dia, quando lança uma dessas magias, você recebe +1 PM para gastar em aprimoramentos. Se perder seu versiculário, você pode escrever outro com 1 semana de trabalho e o gasto de T\$ 100.',
    'tag': 'Frade',
    'nvl': '2'
  },
  'Dádiva da Fé': {
    'descricao': `No 5° nível, você recebe Proteção Sagrada (se sua divindade canaliza energia positiva) ou Cólera Divina (se canaliza energia negativa).<br>
        • Proteção Sagrada. Você pode gastar uma ação de movimento e até 2 PM por círculo de magia a que tem acesso para energizar seu símbolo sagrado até o fim da cena. Enquanto você estiver empunhando o símbolo, ele projeta uma aura com 9m de raio. Criaturas a sua escolha dentro dessa aura recebem redução de dano igual à metade do total de PM gastos.<br> 
        • Cólera Divina. Você pode gastar uma ação de movimento e até 2 PM por círculo de magia a que tem acesso para energizar seu símbolo sagrado até o fim da cena. Enquanto você estiver empunhando o símbolo, ele projeta uma aura com 9m de raio. Criaturas a sua escolha dentro dessa aura recebem um bônus em suas rolagens de dano igual à metade do total de PM gastos.`,
    'tag': 'Frade',
    'nvl': '5'
  },
  'Solo Santificado': {
    'descricao': 'No 20° nível, o raio de sua Dádiva da Fé muda para 30m e criaturas afetadas por ela também somam o bônus concedido pela habilidade na CD de suas próprias habilidades.',
    'tag': 'Frade',
    'nvl': '20'
  },
  'Alquimista Iniciado': {
    'descricao': 'No 2° nível, você recebe um livro de fórmulas e pode fabricar poções com fórmulas que conheça de 1° e 2° círculos.',
    'tag': 'Alquimista',
    'nvl': '2'
  },
  'Mistura Básica': {
    'descricao': 'A partir do 3° nível, você pode usar catalisadores em itens alquímicos como se fossem magias.',
    'tag': 'Alquimista',
    'nvl': '3'
  },
  'Aplicação Rápida': {
    'descricao': 'No 5° nível, você pode gastar uma ação completa e 2 PM para usar dois preparados alquímicos ao mesmo tempo. Você precisa ter ambos em suas mãos ou ser capaz de sacá-los como ação livre.',
    'tag': 'Alquimista',
    'nvl': '5'
  },
  'Magia Engarrafada': {
    'descricao': 'No 7° nível, você pode usar Mistura Básica e Aplicação Rápida em poções.',
    'tag': 'Alquimista',
    'nvl': '7'
  },
  'Odores Alquímicos': {
    'descricao': 'A partir do 8° nível, você pode gastar uma ação completa para detectar a presença de itens alquímicos e poções em alcance médio. No caso de itens alquímicos, você descobre seu tipo (preparado, veneno etc.) e uso geral (curar, fornecer bônus etc.). Para poções, você identifica qual magia ela emula e com quantos pontos de mana foi fabricada.',
    'tag': 'Alquimista',
    'nvl': '8'
  },
  'Fabricar Emulsão': {
    'descricao': 'No 9° nível, você aprende a fabricar emulsões com um encanto. Nos níveis 13 e 17, você aprende a fabricar emulsões com respectivamente dois e três encantos.',
    'tag': 'Alquimista',
    'nvl': '9'
  },
  'Mestre Alquimista': {
    'descricao': 'No 10° nível, você pode fabricar poções com fórmulas que conheça de qualquer círculo.',
    'tag': 'Alquimista',
    'nvl': '10'
  },
  'Bombardeio Eficiente': {
    'descricao': 'A partir do 11° nível, quando usa um preparado alquímico ou uma poção que causa dano, você pode gastar 1 PM para que esse item ignore 10 pontos da redução de dano das criaturas atingidas.',
    'tag': 'Alquimista',
    'nvl': '11'
  },
  'Pedra Filosofal': {
    'descricao': 'No 20° nível, você recebe uma pedra filosofal, um material que combina alquimia, magia e sua própria energia vital em uma fórmula única. Enquanto estiver de posse de sua pedra filosofal, você tem Cura Acelerada 10 e, quando faz um teste de Fortitude, rola dois dados e usa o melhor resultado. Além disso, se você ou um aliado em alcance curto for reduzido a 0 PV ou morrer, você pode sacrificar sua pedra filosofal para salvar essa criatura. A pedra se estilhaça em uma explosão de energia positiva que fornece ao alvo o efeito básico da magia Segunda Chance (com o efeito adicional de reconstruir o corpo do alvo, caso tenha sido destruído ou desintegrado). Você só pode ter uma pedra filosofal por vez; se perdê-la, pode fabricar outra com uma semana de trabalho e o gasto de T\$ 18.000.',
    'tag': 'Alquimista',
    'nvl': '20'
  },
  'Arremesso Atlético': {
    'descricao': 'No 2° nível, o alcance de seus ataques com armas de arremesso aumenta em um passo (de curto para médio e de médio para longo). Além disso, quando ataca com uma dessas armas, você pode usar o dano da habilidade Briga no lugar do dano básico da arma. A partir do 10° nível, seus ataques com armas de arremesso contam como ataques desarmados para efeito de suas habilidades de lutador.',
    'tag': 'Atleta',
    'nvl': '2'
  },
  'Poderio Muscular': {
    'descricao': 'No 2° nível, você aprende e pode lançar Primor Atlético, mas apenas em si mesmo. Esta não é uma habilidade mágica e provém de seu extenso treinamento físico.',
    'tag': 'Atleta',
    'nvl': '2'
  },
  'Mais Alto e Mais Rápido': {
    'descricao': 'No 5° nível, seu deslocamento aumenta em +3m. Além disso, você recebe deslocamento de escalada e natação igual à metade de seu deslocamento normal (se já os possui, em vez disso eles aumentam em +3m). Ao contrário do normal, esse deslocamento de natação não fornece a capacidade de respirar debaixo d’água, mas você soma seu nível de atleta no total de rodadas para prender sua respiração.',
    'tag': 'Atleta',
    'nvl': '5'
  },
  'Disciplina Atlética': {
    'descricao': 'A partir do 9° nível, quando falha em um teste de resistência, você pode gastar 2 PM para rolar esse teste novamente, usando Atletismo no lugar da perícia original.',
    'tag': 'Atleta',
    'nvl': '9'
  },
  'Corpo Ideal': {
    'descricao': 'No 20° nível, você atinge o ápice físico de um corpo mortal. Você recebe imunidade a cansaço, condições de metabolismo e veneno, redução de dano 10 e seu dano desarmado e com armas de arremesso aumenta para 2d10 (criaturas Médias).',
    'tag': 'Atleta',
    'nvl': '20'
  },
  'Desmoralizar': {
    'descricao': 'No 2° nível, você aprende e pode lançar Perdição, e pode usar seus aprimoramentos como se tivesse acesso aos mesmos círculos de magia que um clérigo de seu nível. Entretanto, pode lançá-la apenas em criaturas inteligentes (Int –3 ou maior). Esta não é uma habilidade mágica e provém da sua capacidade de abalar a autoconfiança de outras pessoas. Mental.',
    'tag': 'Burguês',
    'nvl': '2'
  },
  'Negociante Nato': {
    'descricao': 'No 3° nível, quando chega em uma nova comunidade, você pode gastar 1 dia fazendo contatos com o comércio local para fazer um teste de Diplomacia (CD 20). Se passar, pode vender itens nessa comunidade por 60% do seu preço (em vez de 50%). Para cada 10 pontos pelos quais o resultado do teste exceder a CD, você aumenta o preço de venda em +10% (até o máximo de 100%). Esta habilidade não se acumula com barganha, e NPCs ainda estão limitados a comprar somente o que desejam, com o dinheiro que possuem.',
    'tag': 'Burguês',
    'nvl': '3'
  },
  'Suborno': {
    'descricao': 'No 4° nível, você aprende e pode lançar Enfeitiçar (atributo-chave Carisma). Esta não é uma habilidade mágica e provém de sua capacidade de instigar os outros com promessas de enriquecimento. A CD para resistir a essa magia aumenta em +2 se você tiver consumido pelo menos 1 tibar de ouro para pagar seu custo.',
    'tag': 'Burguês',
    'nvl': '4'
  },
  'Ostentação': {
    'descricao': 'A partir do 5° nível, você pode se beneficiar de um item vestido adicional. Além disso, a CD para resistir às suas habilidades de burguês aumenta em +1 se você possuir um item banhado a ouro, cravejado de gemas ou de mitral. Esse aumento é cumulativo; possuir três itens diferentes com as três modificações aumenta a CD em +3.',
    'tag': 'Burguês',
    'nvl': '5'
  },
  'Novo Rico': {
    'descricao': 'No 9° nível, para cada item mágico que você estiver vestindo, você recebe +1 PM por nível de poder do item (somente após 1 dia de uso).',
    'tag': 'Burguês',
    'nvl': '9'
  },
  'Magnata': {
    'descricao': 'No 20° nível, quando você usa Desmoralizar, a penalidade em testes de ataque também se aplica à CD das habilidades das criaturas afetadas. Além disso, sempre que consome um tibar de ouro para pagar o custo em PM de uma habilidade, você recebe 10 PV temporários cumulativos, que duram até o fim da cena.',
    'tag': 'Burguês',
    'nvl': '20'
  },
  'Escola de Duelo': {
    'descricao': `No 2° nível, escolha uma escola de duelo entre as seguintes. Uma vez feita, essa escolha não pode ser mudada.<br>
• Escola Ambidestra: Se estiver empunhando duas armas (e pelo menos uma delas for leve), você recebe +2 na Defesa e em Reflexos.<br>
• Escola Clássica: Se estiver usando uma arma corpo a corpo em uma das mãos e nada na outra, você recebe +2 em rolagens de dano com essa arma.<br>
• Escola de Tiro: Você recebe proficiência com armas de fogo leves e de uma mão. Caso receba essa proficiência novamente, com essas armas você pode usar suas habilidades de bucaneiro normalmente usadas com armas corpo a corpo leves ou ágeis.`,
    'tag': 'Duelista',
    'nvl': '2'
  },
  'Truques de Capa': {
    'descricao': `A partir do 4° nível, se estiver usando uma capa esvoaçante (ou outro item semelhante aprovado pelo mestre), você pode gastar 2 PM e a ação indicada para gerar um dos efeitos a seguir.<br>
• Capa Inoportuna (Livre): Reduz a ação necessária para fintar em um passo até o fim do seu turno.<br>
• Distração Oportuna (Reação): Quando faz um teste de Reflexos ou Vontade, você recebe +5 nesse teste.<br>
• Efeito Dramático (Livre): Você recebe +5 em um teste de perícia baseada em Carisma feito nesse turno.<br>
• Impulso (Livre): Você recebe deslocamento +9m e +5 em Acrobacia e Atletismo por 1 rodada.<br>
• Paraquedas (Reação): Quando cai, você reduz o dano da queda em 6d6.<br>
• Rasgar a Capa (Reação): Quando sofre dano, você reduz esse dano à metade. Fazer isso destrói a capa.`,
    'tag': 'Duelista',
    'nvl': '4'
  },
  'Técnica Avançada': {
    'descricao': `No 10° nível, você aprende uma técnica de combate conforme sua escola de duelo. Você só pode usar esta habilidade se estiver usando sua escola.<br>
• Escola Ambidestra: Uma vez por rodada, se uma criatura atacá-lo e errar, você pode gastar 1 PM para fazer um ataque corpo a corpo contra essa criatura (desde que ela esteja em seu alcance).<br>
• Escola Clássica: O dano de sua escola aumenta para +5. Além disso, uma vez por rodada, quando usa a ação agredir, você pode gastar 1 PM. Se fizer isso e pelo menos um de seus ataques for um acerto crítico, você pode fazer um ataque adicional nessa ação.<br>
• Escola de Tiro: Seu dano com armas de fogo aumenta em um passo e seu alcance com essas armas aumenta em uma categoria (de curto para médio, de médio para longo).`,
    'tag': 'Duelista',
    'nvl': '10'
  },
  'Duelista Lendário': {
    'descricao': 'No 20° nível, seu domínio de sua escola atinge o ápice. Quando faz um ataque utilizando sua escola de duelo, você pode gastar 1 PM para rolá-lo novamente. Quando um oponente o ataca enquanto você está usando sua escola de duelo, você pode gastar 1 PM para forçá-lo a rolar o teste novamente (apenas uma vez por ataque).',
    'tag': 'Duelista',
    'nvl': '20'
  },
  'Sítio Sagrado': {
    'descricao': `No 3° nível, você assume um local sagrado para sua divindade.<br>
    O Sítio Sagrado é uma área erma com 5 km de raio, sendo um refúgio para o ermitão e fornece diversas habilidades a ele, algumas das quais o acompanham para além das fronteiras deste local. Caso o sítio sagrado seja destruído, você perde todos os seus PM e só pode recuperá-los ao criar um novo sítio. Fazer isso ocupa um tempo entre aventuras.<br>
    Aliados da Natureza: Dentro do sítio, criaturas não inteligentes (Int –4 ou –5) têm atitude melhor com você, conforme seu tipo: no 7° nível, animais são amistosos e espíritos e monstros, indiferentes. No 15° nível suas categorias de atitude melhoram um passo. Você pode comandar criaturas prestativas para lutar ao seu lado e ajudar a defender o sítio sagrado, mas elas não irão segui-lo para fora dele. O mestre decide quais criaturas estão presentes no sítio (de forma geral, a qualquer momento há um número de criaturas com ND total somado igual ao seu nível).<br>
    Terreno Associado: Ao receber seu sítio sagrado, escolha um terreno entre aquático, ártico, colina, deserto, floresta, montanha, pântano, planície ou subterrâneo. Esse será o tipo de terreno associado ao seu sítio sagrado. Sempre que estiver em um terreno desse tipo, você soma sua Sabedoria (mínimo +1) em Furtividade, Percepção, Misticismo, Religião e Sobrevivência. No 7° nível, e a cada quatro níveis subsequentes, escolha mais um tipo de terreno para associar ao seu sítio ou aumente o bônus de perícias de um tipo de terreno já escolhido em +2. Você também é capaz de atingir uma conexão mais forte com sua divindade dentro do sítio sagrado. Dentro dele, seu redutor de PM por Vínculo com a Terra muda para –2.<br>
    Caminhos Sagrados: Quando está em um terreno de um tipo associado ao seu sítio, você não sofre redução de deslocamento por terreno difícil natural e a CD para rastreá-lo aumenta em +10.<br>
    Base: O sítio sagrado conta como uma base básica. Você paga apenas a metade do custo para aumentar o porte dessa base e para construir cômodos nela.`,
    'tag': 'Ermitão',
    'nvl': '3'
  },
  'Vínculo com a Terra': {
    'descricao': 'No 5° nível, quando você estiver em um terreno de um dos tipos de seu sítio sagrado, suas magias custam –1 PM (cumulativo com outras reduções).',
    'tag': 'Ermitão',
    'nvl': '5'
  },
  'Temperado pelo Clima': {
    'descricao': 'No 11° nível, você recebe RD 5 contra dano dos tipos correspondentes aos terrenos associados ao seu sítio sagrado: aquático (eletricidade), ártico (frio), colina (impacto), deserto (fogo), floresta (corte), montanha (perfuração), pântano (ácido), planície (luz) e subterrâneo (trevas).',
    'tag': 'Ermitão',
    'nvl': '11'
  },
  'Eixo de Pedras': {
    'descricao': 'No 20° nível, você cria um eixo de pedras ritualísticas em seu sítio sagrado. Uma vez por aventura, você pode lançar no eixo de pedras uma quantidade de magias cujo custo em PM total somado seja igual ao seu nível + sua Sabedoria. Essas magias devem ter execução de movimento, padrão ou completa. Até o fim da aventura, se estiver em um terreno de um dos tipos associados ao seu sítio sagrado, uma vez por rodada você pode descarregar uma dessas magias como ação livre sem pagar seu custo.',
    'tag': 'Ermitão',
    'nvl': '20'
  },
  'Bombardeio Sequencial': {
    'descricao': 'No 2° nível, você pode usar sua Sequência Especial ao usar itens alquímicos ou poções (nesse caso, aplica o bônus de ataque acumulado à CD para resistir ao item).',
    'tag': 'Inovador',
    'nvl': '2'
  },
  'Acrobacia Defensiva': {
    'descricao': 'A partir do 3° nível, quando sofre dano, você pode gastar 2 PM para executar uma pirueta defensiva. Você faz um teste de Acrobacia e subtrai o resultado desse teste do dano sofrido.',
    'tag': 'Inovador',
    'nvl': '3'
  },
  'Domínio Excêntrico': {
    'descricao': 'A partir do 4° nível, sempre que passar pelo menos uma semana carregando uma arma exótica ou de fogo superior ou mágica, você recebe proficiência nela.',
    'tag': 'Inovador',
    'nvl': '4'
  },
  'Técnica Revolucionária': {
    'descricao': 'A partir do 7° nível, você pode gastar 2 PM para, até o fim do combate, usar armas que esteja empunhando como se elas tivessem uma das seguintes habilidades de arma, a sua escolha: adaptável, ágil, alongada, dupla (use as estatísticas da arma em ambas as pontas) ou versátil (para uma manobra escolhida ao usar esta habilidade). Esse efeito termina se você ativar sua Técnica Revolucionária novamente.',
    'tag': 'Inovador',
    'nvl': '7'
  },
  'Estilo Único': {
    'descricao': 'No 20° nível, você consolida seu próprio estilo de combate. Escolha dois poderes de guerreiro ou de combate que possua. Para esses poderes, você ignora todos os requisitos e restrições relacionados a armas, incluindo propósito, empunhadura, características e habilidades das armas. Por exemplo, você pode usar Estilo de Duas Mãos com armas leves, Estilo de Arremesso com uma arma de duas mãos ou até Esgrimista com pistolas! O mestre tem a palavra final sobre como os poderes interagem entre si.',
    'tag': 'Inovador',
    'nvl': '20'
  },
  'Fúria Primitiva': {
    'descricao': 'A partir do 2° nível, se não estiver usando armadura e estiver empunhando uma das armas de sua habilidade Machado de Pedra, o custo de sua Fúria é reduzido em –1 PM. Além disso, uma vez por cena, quando entra em fúria, você recebe uma quantidade de PV temporários igual ao seu nível + sua Constituição.',
    'tag': 'Machado de Pedra',
    'nvl': '2'
  },
  'Resiliência Primal': {
    'descricao': 'A partir do 5° nível, graças a seu vigor e força de vontade, você ignora parte de seus ferimentos. Você recebe redução de dano 3. A cada três níveis, sua RD aumenta em 3, até um máximo de RD 15 no 17° nível.',
    'tag': 'Machado de Pedra',
    'nvl': '5'
  },
  'Fúria Rústica': {
    'descricao': 'No 20° nível, quando entra em fúria, você pode gastar 5 PM. Se fizer isso, durante a fúria você recebe Cura Acelerada 10 (cumulativo com outras Curas Aceleradas) e, quando faz a ação agredir, pode fazer um ataque desarmado adicional.',
    'tag': 'Machado de Pedra',
    'nvl': '20'
  },
  'Bravado Magimarcial': {
    'descricao': 'No 2° nível, quando lança uma magia, você pode gastar 1 carga marcial para reduzir seu custo em –1 PM (cumulativo com outras reduções) e, quando faz um ataque, pode gastar 1 carga arcana para receber +1d6 na rolagem de dano.',
    'tag': 'Magimarcialista',
    'nvl': '2'
  },
  'Dança Defensiva': {
    'descricao': 'No 3° nível, quando faz um teste de resistência, você pode gastar 1 carga marcial para receber +5 nesse teste e, quando sofre dano, pode gastar 1 carga arcana para receber redução de dano 10 contra esse dano.',
    'tag': 'Magimarcialista',
    'nvl': '3'
  },
  'Arte Sublime': {
    'descricao': 'A partir do 7° nível, quando usa Bravado Magimarcial ou Dança Defensiva, você pode gastar uma carga adicional do tipo exigido para dobrar seu efeito.',
    'tag': 'Magimarcialista',
    'nvl': '7'
  },
  'Crescendo Vitorioso': {
    'descricao': 'No 20° nível, no início de cada combate, você recebe 1 carga arcana e 1 carga marcial. Além disso, você soma seu total de cargas marciais na CD para resistir às suas habilidades de bardo e o total de suas cargas arcanas em seus testes de ataque e rolagens de dano.',
    'tag': 'Magimarcialista',
    'nvl': '20'
  },
  'Animar Cadáver': {
    'descricao': 'No 2° nível, você pode gastar uma ação completa e 3 PM para animar o cadáver de uma criatura Pequena, Média ou Grande em alcance curto. O cadáver se torna um parceiro iniciante de um tipo a sua escolha, adequado ao seu tamanho e anatomia, que não conta em seu limite de parceiros (mas você só pode ter um parceiro cadáver por vez). Quando sofre dano, você pode sacrificar o parceiro cadáver para reduzir esse dano à metade. Cadáveres sacrificados não podem ser reanimados. A partir do 7° nível, quando você usa esta habilidade, pode gastar 6 PM para criar um parceiro veterano e, a partir do 11° nível, pode gastar 9 PM para criar um parceiro mestre.',
    'tag': 'Necromante',
    'nvl': '2'
  },
  'Necrologia': {
    'descricao': 'No 3° nível, você recebe +2 em Cura, Fortitude e na CD para resistir às suas magias de necromancia. A cada cinco níveis, esse bônus aumenta em +1.',
    'tag': 'Necromante',
    'nvl': '3'
  },
  'Distorção Necrótica': {
    'descricao': 'No 4° nível, escolha uma de suas magias conhecidas de 1° círculo que não seja de necromancia. A escola dessa magia muda para necromancia. Essa mudança não tem efeitos mecânicos (além da troca de escola), mas altera a aparência e natureza de seu efeito (por exemplo, uma Armadura Arcana de necromancia cria uma armadura de ossos ou de sombras, enquanto uma magia Concentração de Combate manifesta espíritos dos mortos que o aconselham durante a luta).',
    'tag': 'Necromante',
    'nvl': '4'
  },
  'Necropotência': {
    'descricao': 'No 5° nível, quando estabelece sua conexão com a morte, você pode gastar o dobro de PV. Se fizer isso, sempre que reduzir um ou mais inimigos vivos a 0 PV ou menos com uma magia de necromancia, você recebe 2 PM temporários. Você pode ganhar um máximo de PM temporários por cena igual ao seu nível. Esses pontos temporários desaparecem no fim da cena.',
    'tag': 'Necromante',
    'nvl': '5'
  },
  'Domínio Sobre a Morte': {
    'descricao': 'No 20° nível, você domina as fronteiras da vida e da morte. O custo em PM de suas magias de necromancia é reduzido à metade (após aplicar aprimoramentos e quaisquer outros efeitos que reduzam custo). Além disso, quando você mata uma criatura viva com uma magia de necromancia, pode gastar 2 PM para erguer seu cadáver como um morto-vivo sob seu controle. Isso funciona como a magia Servo Morto-Vivo, mas você escolhe o tipo de parceiro entre quaisquer aprimoramentos da magia e não precisa pagar seu componente material. Mortos-vivos erguidos dessa forma não contam em seu limite de parceiros durante a cena em que são criados (ao fim da cena, mortos-vivos excedentes, a sua escolha, voltar a ser apenas cadáveres).',
    'tag': 'Necromante',
    'nvl': '20'
  },
  'Santo Curandeiro': {
    'descricao': 'A partir do 2° nível, você pode gastar uma ação de movimento e uma quantidade de PM a sua escolha (limitada pelo seu Carisma). Para cada PM que você gastar, o aliado em alcance médio com a maior redução em seus PV (por dano ou perda de vida) recupera 2d8 pontos de vida por luz. A partir do 6° nível, quando usa Santo Curandeiro, você também pode remover uma condição do alvo entre abalado, apavorado, atordoado, cego, doente, exausto, fatigado ou surdo.',
    'tag': 'Santo',
    'nvl': '2'
  },
  'Vaso do Espírito': {
    'descricao': 'A partir do 3° nível, quando faz um teste de resistência, você pode gastar 1 PM para somar seu Carisma nesse teste.',
    'tag': 'Santo',
    'nvl': '3'
  },
  'Mártir': {
    'descricao': 'A partir do 6° nível, quando um aliado em alcance médio faz um teste de resistência, você pode gastar 1 PM para conceder a ele um bônus nesse teste igual ao seu próprio Carisma. A partir do 12° nível, uma vez por cena, se ele ainda assim falhar, você pode sofrer o efeito no lugar dele (mas você é afetado mesmo que seja imune ao efeito).',
    'tag': 'Santo',
    'nvl': '6'
  },
  'Pira Santa': {
    'descricao': 'No 8° nível, enquanto estiver sob efeito de Ladainha de Combate, você pode gastar uma ação de movimento e uma quantidade de PM a sua escolha (limitada pelo seu Carisma). Para cada PM que gastar, o inimigo de maior ND em alcance médio sofre 2d8 pontos de dano de luz e fica ofuscado por 1 rodada (Fort CD Car reduz à metade).',
    'tag': 'Santo',
    'nvl': '8'
  },
  'Vingador Santificado': {
    'descricao': 'No 20° nível, quando usa Ladainha de Combate, você pode gastar +5 PM. Se fizer isso, os bônus numéricos fornecidos por sua Ladainha dobram e você e os aliados dentro da aura recebem imunidade a acertos críticos e RD igual a 5 + seu Carisma.',
    'tag': 'Santo',
    'nvl': '20'
  },
  'Evasão | Seteiro': {
    'descricao': 'A partir do 3° nível, quando sofre um efeito que permite um teste de Reflexos para reduzir o dano à metade, você não sofre dano algum se passar. Você ainda sofre dano normal se falhar no teste de Reflexos. Esta habilidade exige liberdade de movimentos; você não pode usá-la se estiver de armadura pesada ou na condição imóvel.',
    'tag': 'Seteiro',
    'nvl': '3'
  },
  'Disparo Constritor': {
    'descricao': 'No 5° nível, quando usa a ação mirar, você pode pagar 2 PM. Se fizer isso, pode executar uma manobra entre desarmar, empurrar ou quebrar com um de seus ataques à distância feitos até o fim desse turno.',
    'tag': 'Seteiro',
    'nvl': '5'
  },
  'Rajada de Flechas': {
    'descricao': 'A partir do 10° nível, você pode gastar uma ação completa e 2 PM para alvejar uma área com seus disparos. Escolha um ponto no alcance de sua arma, então faça um ataque à distância e compare-o com a Defesa de cada inimigo num raio de 3m dele. Então faça uma rolagem de dano, com um bônus cumulativo de +2 para cada acerto, e aplique-a em cada inimigo atingido. Você gasta apenas uma munição, independente de quantos inimigos atacou.',
    'tag': 'Seteiro',
    'nvl': '10'
  },
  'Evasão Aprimorada | Seteiro': {
    'descricao': 'No 13° nível, quando sofre um efeito que permite um teste de Reflexos para reduzir o dano à metade, você não sofre dano algum se passar e sofre apenas metade do dano se falhar. Esta habilidade exige liberdade de movimentos; você não pode usá-la se estiver de armadura pesada ou na condição imóvel.',
    'tag': 'Seteiro',
    'nvl': '13'
  },
  'Sentinela': {
    'descricao': 'No 15° nível, uma vez por rodada, quando uma criatura sob efeito de sua Marca da Presa acerta um ataque contra um aliado, você pode gastar 1 PM para fazer um ataque contra essa criatura.',
    'tag': 'Seteiro',
    'nvl': '15'
  },
  'Mestre do Disparo': {
    'descricao': 'No 20° nível, você pode usar sua Marca da Presa como uma ação livre. Além disso, uma vez por rodada, quando faz um ataque com um arco ou besta contra um alvo de sua Marca da Presa, você pode fazer um ataque adicional contra ele.',
    'tag': 'Seteiro',
    'nvl': '20'
  },
  'Canalização Falsa': {
    'descricao': 'No 2° nível, você pode canalizar tanto energia positiva quanto negativa.',
    'tag': 'Usurpador',
    'nvl': '2'
  },
  'Poder de Clérigo': {
    'descricao': 'A partir do 2° nível, você recebe esta habilidade como o clérigo básico (mas não pode escolher Conhecimento Mágico). Você substitui Sabedoria por Carisma em todos os poderes de clérigo e concedidos com efeito baseado nesse atributo.',
    'tag': 'Usurpador',
    'nvl': '2'
  },
  'Discrição Divina': {
    'descricao': 'No 3° nível, você recebe +1 em Furtividade e testes de resistência. A cada seis níveis, esse bônus aumenta em +1.',
    'tag': 'Usurpador',
    'nvl': '3'
  },
  'Poder Capturado': {
    'descricao': 'No 4° nível, você rouba o poder que os deuses concedem a seus devotos. Escolha um deus maior por nível e um poder concedido desse deus (você deve cumprir seus pré-requisitos e não pode escolher poderes exclusivos de qualquer classe, inclusive clérigo). Você pode gastar uma hora e fazer um teste de Enganação (CD é 20 +5 para cada uso adicional no mesmo dia). Se passar, você é considerado um devoto desse deus para efeitos de habilidades e itens, e pode usar o poder concedido escolhido, mas não precisa seguir as Obrigações e Restrições. Se falhar, você perde 3 PM. Este efeito dura até o fim do dia ou até você usá-lo novamente.',
    'tag': 'Usurpador',
    'nvl': '4'
  },
  'Roubo Divino': {
    'descricao': 'No 20° nível, você é capaz de roubar a própria essência divina. Quando lança uma magia com Usurpar, para cada 10 pontos no resultado do teste de Enganação, o total de PM que você gasta nessa magia é reduzido em –1 (cumulativo com outras reduções) e a CD para resistir a ela aumenta em +1.',
    'tag': 'Usurpador',
    'nvl': '20'
  },
  'Valete': {
    'descricao': 'A partir do 2° nível, você já acompanha seu senhor na corte e nos salões nobres. Você se torna treinado em Diplomacia ou Nobreza e recebe um poder de cavaleiro a sua escolha.',
    'tag': 'Vassalo',
    'nvl': '2'
  },
  'Escudeiro Aprendiz': {
    'descricao': 'A partir do 3° nível, você ajuda seu senhor na batalha. Você se torna treinado em Cavalgar e recebe proficiência com armaduras pesadas. Se já tiver proficiência com armaduras pesadas, recebe +2 na Defesa enquanto usa uma armadura pesada.',
    'tag': 'Vassalo',
    'nvl': '3'
  },
  'Guarda do Castelo': {
    'descricao': 'No 4° nível, você já patrulha as muralhas do castelo sozinho. Você se torna treinado em Intuição e recebe um poder de cavaleiro a sua escolha.',
    'tag': 'Vassalo',
    'nvl': '4'
  },
  'Vigilante de Estradas': {
    'descricao': 'A partir do 5° nível, você expande suas responsabilidades para além do castelo. Você recebe a habilidade Montaria e se torna treinado em Percepção.',
    'tag': 'Vassalo',
    'nvl': '5'
  },
  'Cavaleiro do Reino': {
    'descricao': 'No 6° nível, você recebe o título de sir ou dame e atinge o grau mais baixo da nobreza. Você recebe uma arma, armadura ou escudo superior com duas melhorias a sua escolha e recebe um poder de cavaleiro a sua escolha.',
    'tag': 'Vassalo',
    'nvl': '6'
  },
  'Sargento do Reino': {
    'descricao': 'No 7° nível, você adquire uma posição no exército do reino. Você recebe um poder de cavaleiro ou de guerreiro a sua escolha (como um guerreiro de nível igual ao seu para propósitos de pré-requisitos).',
    'tag': 'Vassalo',
    'nvl': '7'
  },
  'Capitão do Reino': {
    'descricao': 'No 8° nível, você se torna um oficial no exército, respeitado e prestigiado por militares, nobres e plebeus. Você recebe o poder Escudeiro e a habilidade Golpe Divino, como um paladino de nível igual ao seu. Esta não é uma habilidade mágica e provém de seu senso de justiça e determinação em combate.',
    'tag': 'Vassalo',
    'nvl': '8'
  },
  'Lorde': {
    'descricao': `No 9° nível você ascende dentro da nobreza, recebendo um feudo — e muitas responsabilidades. Você recebe o poder Autoridade Feudal. Se já possui esse poder, as pessoas convocadas passam a contar como um parceiro veterano. Além disso, escolha um dos caminhos a seguir.<br>
• Caminho do Soldado: Você recebe um poder de guerreiro (como um guerreiro de nível igual ao seu) a sua escolha.<br>
• Caminho do Governante: Você recebe um poder de nobre (como um nobre de nível igual ao seu) a sua escolha.`,
    'tag': 'Vassalo',
    'nvl': '9'
  },
  'Barão': {
    'descricao': 'No 10° nível, você ascende dentro da nobreza e passa a receber impostos de seus plebeus. Você recebe o poder Título e um domínio de nível 1. Se já tiver um domínio, em vez disso ele recebe uma construção gratuita (cujos pré-requisitos seu domínio cumpra).',
    'tag': 'Vassalo',
    'nvl': '10'
  },
  'Visconde': {
    'descricao': 'No 11° nível, você adquire um título mais alto. Se escolheu o Caminho do Soldado, recebe +1 PV por nível de vassalo. Se escolheu o Caminho do Governante, recebe +1 em Inteligência.',
    'tag': 'Vassalo',
    'nvl': '11'
  },
  'Conde': {
    'descricao': 'A partir do 12° nível, você é um alto nobre e tem acesso a equipamentos poderosos. No início de cada aventura, você recebe um “orçamento” de T\$ 30.000 que pode gastar em itens mágicos. Esses itens devem ser devolvidos ou reembolsados no fim da aventura. Além disso, recebe um poder de cavaleiro ou geral a sua escolha.',
    'tag': 'Vassalo',
    'nvl': '12'
  },
  'Marquês': {
    'descricao': 'No 13° nível, seus feitos alçam-no a um título ainda mais alto. Se escolheu o Caminho do Soldado, você recebe redução de dano 5 e +2 na Defesa. Se escolheu o Caminho do Governante, você passa a somar seu Carisma em seus testes de resistência.',
    'tag': 'Vassalo',
    'nvl': '13'
  },
  'Duque': {
    'descricao': 'No 14° nível, você se tornou um dos mais altos nobres do reino. Quando você usa Autoridade Feudal, o nível do parceiro convocado aumenta em um passo. Além disso, você recebe um poder de cavaleiro a sua escolha.',
    'tag': 'Vassalo',
    'nvl': '14'
  },
  'Arquiduque': {
    'descricao': 'No 15° nível você atinge o mais alto grau da nobreza, possuindo uma aura que o distingue das pessoas normais e o torna quase intocável. Uma vez por rodada, quando uma criatura inteligente lhe causar dano, você pode gastar 5 PM para reduzir esse dano a 0.',
    'tag': 'Vassalo',
    'nvl': '15'
  },
  'Conselheiro Real': {
    'descricao': 'A partir do 16° nível, você se torna um dos conselheiros do rei e passa a partilhar do poder de Sua Majestade. Você recebe um poder de cavaleiro a sua escolha e aprende e pode lançar uma magia divina de até 4° círculo a sua escolha (atributo-chave Carisma).',
    'tag': 'Vassalo',
    'nvl': '16'
  },
  'Rei Mercenário': {
    'descricao': 'No 17° nível, você dá seus primeiros passos rumo à majestade, e a terra responde às suas aspirações. Se escolheu o Caminho do Soldado, você recebe 3 pontos de atributo para distribuir como quiser em Força, Destreza e Constituição. Se escolheu o Caminho do Governante, recebe 3 pontos de atributo para distribuir como quiser em Inteligência, Sabedoria e Carisma.',
    'tag': 'Vassalo',
    'nvl': '17'
  },
  'Rei': {
    'descricao': 'No 18° nível, seu reino já não precisa mais do apoio de seu antigo lorde — mas vocês ainda são aliados. Você recebe +1 em Carisma e um poder de cavaleiro a sua escolha.',
    'tag': 'Vassalo',
    'nvl': '18'
  },
  'Alto Rei': {
    'descricao': 'No 19° nível, você se torna um alto rei, senhor de seu reino e do antigo reino de seu lorde. Tem a sua disposição seguidores e riquezas sem fim — seu “orçamento” de itens mágicos aumenta para T\$ 100.000 e seu limite de parceiros aumenta em 2.',
    'tag': 'Vassalo',
    'nvl': '19'
  },
  'Imperador': {
    'descricao': 'No 20° nível, você chegou ao ápice político. Talvez tenha colonizado um continente desconhecido. Talvez tenha conquistado um Império ou um Reinado. De qualquer forma, você agora é um grande imperador, respeitado e temido por todos. Sua fama não tem limites e as pessoas atribuem a você os mais variados poderes. Você recebe +1 em dois atributos diferentes a sua escolha e aprende e pode lançar uma magia divina de até 5° círculo a sua escolha (atributo-chave Carisma). Você pode começar a pensar em dar terras a seu antigo escudeiro, formando mais um rei e continuando o nobre ciclo do cavaleiro vassalo.',
    'tag': 'Vassalo',
    'nvl': '20'
  },
  'Disfarce Elaborado': {
    'descricao': 'No 3° nível, você aprende a simular habilidades práticas úteis para seus disfarces. Sempre que fizer um teste de Enganação para disfarce, você pode escolher um poder (exceto poderes da Tormenta) cujos pré-requisitos cumpra e que esteja relacionado a esse disfarce. Enquanto estiver disfarçado dessa forma, você sofre uma penalidade de –3 PM e pode usar o poder escolhido. A cada seis níveis, você pode assumir uma penalidade adicional de –3 PM ao se disfarçar para escolher um poder adicional.',
    'tag': 'Ventanista',
    'nvl': '3'
  },
  'Virar a Casaca': {
    'descricao': 'No 7° nível, se estiver disfarçado, você pode gastar 1 PM para remover seu disfarce. Quando faz isso, você pode fazer um teste de esconder-se usando Enganação no lugar de Furtividade, mesmo sem camuflagem ou cobertura disponível.',
    'tag': 'Ventanista',
    'nvl': '7'
  },
  'Provocação Ousada': {
    'descricao': 'A partir do 11° nível, em seu primeiro turno em cada cena, você pode gastar uma ação completa para provocar seus inimigos. Você pode deixar um cartão de visitas visível, declarar seu plano ou fazer outra ação que alerte seus inimigos de sua presença e de suas intenções. Até o fim da cena, seus inimigos recebem +2 em testes de Percepção, Sobrevivência e Vontade contra você. Entretanto, no início de seus turnos você recupera 2 PM. Esta habilidade só tem efeito se houver um risco associado a declarar suas ações (a critério do mestre) e recupera um máximo de PM por cena igual ao seu nível.',
    'tag': 'Ventanista',
    'nvl': '11'
  },
  'O Grande Golpe': {
    'descricao': 'No 20° nível, no início de cada aventura, você pode escolher uma quantidade de magias, arcanas ou divinas, igual à sua Inteligência (você pode escolher a mesma magia mais de uma vez). Para cada escolha feita, defina um tipo de cena entre ação, exploração e interpretação. Até o fim da aventura, para cada vez que uma magia foi escolhida, se estiver em uma cena do tipo definido para ela, você pode lançá-la sem gastar PM (limite de PM 20, atributo-chave Inteligência). Esta não é uma habilidade mágica e provém da sua capacidade de enganar outras pessoas.',
    'tag': 'Ventanista',
    'nvl': '20'
  },
};

module.exports = habilidadesClassesRPG;