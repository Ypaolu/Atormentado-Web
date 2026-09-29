const habilidadesClassesRPG = {
  'Alta Arcana': {
    'descricao': 'No 20° nível, seu domínio das artes arcanas é total. O custo em PM de suas magias arcanas é reduzido à metade (após aplicar aprimoramentos e quaisquer outros efeitos que reduzam custo).',
    'tag': 'Arcanista',
    'nvl': '20'
  },
  'Linhagem Dracônica': {
    'descricao': `Escolha um tipo de dano entre ácido, eletricidade, fogo ou frio.<br>
<b>Básica:</b> Você soma seu Carisma em seus pontos de vida iniciais e recebe redução de dano 5 ao tipo escolhido.<br>
<b>Aprimorada:</b> Suas magias do tipo escolhido custam –1 PM e causam +1 ponto de dano por dado.<br>
<b>Superior:</b> Você passa a somar o dobro do seu Carisma em seus pontos de vida iniciais e se torna imune a dano do tipo escolhido. Além disso, sempre que reduz um ou mais inimigos a 0 PV ou menos com uma magia do tipo escolhido, você recebe uma quantidade de PM temporários igual ao círculo da magia.<br>`,
    'tag': 'Arcanista',
    'nvl': '1'
  },
  'Linhagem Feérica': {
    'descricao': `<b>Básica:</b> Você se torna treinado em Enganação e aprende uma magia de 1° círculo de encantamento ou ilusão, arcana ou divina, a sua escolha.<br>
<b>Aprimorada:</b> A CD para resistir a suas magias de encantamento e ilusão aumenta em +2 e suas magias dessas escolas custam –1 PM.<br>
<b>Superior:</b> Você recebe +2 em Carisma. Se uma criatura passar no teste de resistência contra uma magia de encantamento ou ilusão lançada por você, você fica alquebrado até o final da cena.<br>`,
    'tag': 'Arcanista',
    'nvl': '1'
  },
  'Linhagem Rubra': {
    'descricao': `<b>Básica:</b> Você recebe um poder da Tormenta. Além disso, pode perder outro atributo em vez de Carisma por poderes da Tormenta.<br>
<b>Aprimorada:</b> Escolha uma magia para cada poder da Tormenta que você possui. Essas magias custam –1 PM. Sempre que recebe um novo poder da Tormenta, você pode escolher uma nova magia. Esta herança conta como um poder da Tormenta (exceto para perda de Carisma).<br>
<b>Superior:</b> Você recebe +4 PM para cada poder da Tormenta que tiver. Esta herança conta como um poder da Tormenta (exceto para perda de Carisma).<br>`,
    'tag': 'Arcanista',
    'nvl': '1'
  },
  'Linhagem Abençoada': {
    'descricao': `<b>Básica:</b> Escolha um deus maior. Uma vez feita, essa escolha não pode ser mudada. Você aprende uma magia divina de 1° círculo e pode aprender magias divinas de 1° círculo como magias de feiticeiro. No 2° nível, você recebe um poder concedido do deus escolhido, aprovado pelo mestre, sem precisar ser devoto dele (mas você ainda pode ser devoto desse ou de outro deus).<br>
<b>Aprimorada:</b> Suas magias divinas de círculo igual ou menor que sua Sabedoria custam –1 PM e você pode aprender magias divinas de 2° e 3° círculos como magias de feiticeiro.<br>
<b>Superior:</b> Você recebe +1 em Sabedoria e aprende uma magia divina de cada círculo a que tenha acesso, limitado por sua Sabedoria. A cada dia, após descansar, pode trocar essas magias por outras dos mesmos círculos. Por fim, pode aprender magias divinas de 4° e 5° círculos como magias de feiticeiro.<br>`,
    'tag': 'Arcanista',
    'nvl': '1'
  },
  'Instinto Selvagem': {
    'descricao': 'No 3° nível, você recebe +1 em rolagens de dano, Percepção e Reflexos. A cada seis níveis, esse bônus aumenta em +1.',
    'tag': 'Bárbaro',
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
  'Evasão | Bucaneiro': {
    'descricao': 'A partir do 2° nível, quando sofre um efeito que permite um teste de Reflexos para reduzir o dano à metade, você não sofre dano algum se passar. Você ainda sofre dano normal se falhar no teste de Reflexos. Esta habilidade exige liberdade de movimentos; você não pode usá-la se estiver de armadura pesada ou na condição imóvel.',
    'tag': 'Bucaneiro',
    'nvl': '2'
  },
  'Esquiva Sagaz': {
    'descricao': 'No 3° nível, você recebe +1 na Defesa e em Reflexos. Esse bônus aumenta em +1 a cada quatro níveis. Esta habilidade exige liberdade de movimentos; você não pode usá-la se estiver de armadura pesada ou na condição imóvel.',
    'tag': 'Bucaneiro',
    'nvl': '3'
  },
  'Panache': {
    'descricao': 'A partir do 5° nível, sempre que faz um acerto crítico em combate ou reduz um inimigo a 0 PV, você recupera 1 PM.',
    'tag': 'Bucaneiro',
    'nvl': '5'
  },
  'Evasão Aprimorada': {
    'descricao': 'A partir do 10° nível, quando sofre um efeito que permite um teste de Reflexos para reduzir o dano à metade, você não sofre dano algum se passar e sofre apenas metade do dano se falhar. Esta habilidade exige liberdade de movimentos; você não pode usá-la se estiver de armadura pesada ou na condição imóvel.',
    'tag': 'Bucaneiro',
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
    'descricao': `No 5° nível, escolha entre Bastião ou Montaria.
• Bastião: Se estiver usando armadura pesada, você recebe redução de dano 5 (cumulativa com a RD fornecida por Especialização em Armadura).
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
  'Evasão | Ladino': {
    'descricao': 'A partir do 2° nível, quando sofre um efeito que permite um teste de Reflexos para reduzir o dano à metade, você não sofre dano algum se passar. Você ainda sofre dano normal se falhar no teste de Reflexos. Esta habilidade exige liberdade de movimentos; você não pode usá-la se estiver de armadura pesada ou na condição imóvel.',
    'tag': 'Ladino',
    'nvl': '2'
  },
  'Esquiva Sobrenatural': {
    'descricao': 'No 4° nível, seus instintos são tão apurados que você consegue reagir ao perigo antes que seus sentidos percebam. Você nunca fica surpreendido.',
    'tag': 'Ladino',
    'nvl': '4'
  },
  'Olho nas Costas': {
    'descricao': 'A partir do 8° nível, você consegue lutar contra diversos inimigos como se fossem apenas um. Você não pode ser flanqueado.',
    'tag': 'Ladino',
    'nvl': '8'
  },
  'Evasão Aprimarada': {
    'descricao': 'No 10° nível, quando sofre um efeito que permite um teste de Reflexos para reduzir o dano à metade, você não sofre dano algum se passar e sofre apenas metade do dano se falhar. Esta habilidade exige liberdade de movimentos; você não pode usá-la se estiver de armadura pesada ou na condição imóvel.',
    'tag': 'Ladino',
    'nvl': '10'
  },
  'A Pessoa Certa para o Trabalho': {
    'descricao': 'No 20° nível, você se torna um mestre da ladinagem. Ao fazer um ataque furtivo ou usar uma perícia da lista de ladino, você pode gastar 5 PM para receber +10 no teste.',
    'tag': 'Ladino',
    'nvl': '20'
  },
  'Casca Grossa': {
    'descricao': 'No 3° nível, você soma sua Constituição na Defesa, limitado pelo seu nível e apenas se não estiver usando armadura pesada. Além disso, no 7° nível, e a cada quatro níveis, você recebe +1 na Defesa.',
    'tag': 'Lutador',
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
    'descricao': `No 5° nível, escolha entre égide sagrada e montaria sagrada. Uma vez feita, esta escolha não pode ser mudada. 
• Égide Sagrada: Você pode gastar uma ação de movimento e 2 PM para recobrir de energia seu escudo ou símbolo sagrado. Até o fim da cena, você e todos os aliados adjacentes recebem um bônus na Defesa igual ao seu Carisma. A partir do 11° nível, você pode gastar 5 PM para rolar novamente um teste de resistência contra uma magia recém lançada contra você. Se você passar no teste de resistência e a magia tiver você como único alvo, ela é revertida de volta ao conjurador (que se torna o novo alvo da magia; todas as demais características da magia, incluindo CD do teste de resistência, se mantêm). 
• Montaria Sagrada: Você pode gastar uma ação de movimento e 2 PM para invocar uma montaria sagrada. Para invocar sua montaria você gasta uma ação de movimento e 2 PM. Ela aparece com um brilho de luz dourada ao seu lado e fica até o fim da cena, quando desaparece de volta para o mundo divino de onde veio. Você e sua montaria têm um vínculo mental, sendo sempre capazes de entender um ao outro (não é preciso fazer testes de Adestramento). Ela fornece os benefícios de um parceiro veterano de seu tipo. No 11° nível, passa a fornecer os benefícios de um parceiro mestre. Veja a lista de parceiros na página 260. Uma montaria cumpre qualquer ordem sua, mesmo que signifique arriscar a vida. Se a montaria sagrada morrer, você fica atordoado por uma rodada. Você pode invocar uma nova montaria após um dia de prece e meditação. Veja o quadro para mais detalhes.`,
    'tag': 'Paladino',
    'nvl': '5'
  },
  'Vingador Sagrado': {
    'descricao': 'No 20° nível, você pode gastar uma ação completa e 10 PM para se cobrir de energia divina, assumindo a forma de um vingador sagrado até o fim da cena. Nesta forma, você recebe deslocamento de voo 18m e redução de dano 20. Além disso, seu Golpe Divino tem seu custo redu- zido à metade e causa mais dois dados de dano.',
    'tag': 'Paladino',
    'nvl': '20'
  },
  'Domar Criatura': {
    'descricao': `A partir do 2° nível, você pode gastar uma ação de movimento e 1 PM para fazer um teste de Adestramento oposto ao teste de Vontade de uma criatura não inteligente em alcance curto. Se você vencer, causa 2d8 pontos de dano psíquico não letal à criatura. Se perder, causa metade desse dano. Se a criatura for reduzida a 0 ou menos PV, em vez de cair inconsciente, ela se rende. A cada quatro níveis, você pode gastar +1 PM para aumentar o dano em +2d8. 
    A partir do 5° nível, quando rende uma criatura com ND igual ou menor que seu nível, você pode gastar uma quantidade de pontos de mana igual ao ND dela. Se fizer isso, ela recupera todos os PV perdidos por esta habilidade e, até o fim da cena, você controla as ações dela (ela age durante o seu turno, mas possui as próprias ações).
    A partir do 8° nível, se o ND da criatura for igual ou menor que seu nível –3, ela fica com você até o fim do dia. Enquanto estiver sendo controlada, a criatura conta em seu limite de parceiros. Criaturas que possuam habilidades que não gastam PM e não possuam limite de uso podem usar essas habilidades apenas uma vez por dia. Além disso, algumas criaturas (a critério do mestre) são indomáveis, sendo imunes a este efeito (nesse caso, você recupera os PM gastos ao tentar comandar a criatura).`,
    'tag': 'Treinador',
    'nvl': '2'
  },
  'Treino Especializado': {
    'descricao': `No 5° nível, escolha entre Conquistar pelos Números e Treino Intensivo. 
    • Conquistar pelos Números: Você recebe um segundo melhor amigo. Uma vez por rodada, quando faz uma ação padrão com um de seus melhores amigos, você pode gastar 3 PM para fazer uma ação padrão com o outro. 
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
    'descricao': `No 5° nível, você recebe Proteção Sagrada (se sua divindade canaliza energia positiva) ou Cólera Divina (se canaliza energia negativa). 
        • Proteção Sagrada. Você pode gastar uma ação de movimento e até 2 PM por círculo de magia a que tem acesso para energizar seu símbolo sagrado até o fim da cena. Enquanto você estiver empunhando o símbolo, ele projeta uma aura com 9m de raio. Criaturas a sua escolha dentro dessa aura recebem redução de dano igual à metade do total de PM gastos. 
        • Cólera Divina. Você pode gastar uma ação de movimento e até 2 PM por círculo de magia a que tem acesso para energizar seu símbolo sagrado até o fim da cena. Enquanto você estiver empunhando o símbolo, ele projeta uma aura com 9m de raio. Criaturas a sua escolha dentro dessa aura recebem um bônus em suas rolagens de dano igual à metade do total de PM gastos.`,
    'tag': 'Frade',
    'nvl': '5'
  },
  'Solo Santificado': {
    'descricao': 'No 20° nível, o raio de sua Dádiva da Fé muda para 30m e criaturas afetadas por ela também somam o bônus concedido pela habilidade na CD de suas próprias habilidades.',
    'tag': 'Frade',
    'nvl': '20'
  },
};

module.exports = habilidadesClassesRPG;