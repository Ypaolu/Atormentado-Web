const deusesRPG = {

  'Deus da Tormenta': { //Aharadak
    'poderes': {
      'Afinidade com a Tormenta': 'Você recebe +10 em testes de resistência contra efeitos da Tormenta, de suas criaturas e de devotos do Deus da Tormenta. Além disso, seu primeiro poder da Tormenta não conta para perda de Carisma.',
      'Êxtase da Loucura': 'Toda vez que uma ou mais criaturas falham em um teste de Vontade contra uma de suas habilidades mágicas, você recebe 1 PM temporário cumulativo. Você pode ganhar um máximo de PM temporários por cena desta forma igual a sua Sabedoria.',
      'Percepção Temporal': 'Você pode gastar 3 PM para somar sua Sabedoria (limitado por seu nível e não cumulativo com efeitos que somam este atributo) a seus ataques, Defesa e testes de Reflexos até o fim da cena.',
      'Rejeição Divina': 'Você recebe resistência a magia divina +5.',
      'Corromper Equipamento': 'Você pode gastar 2 PM para cobrir uma arma, um escudo ou um esotérico que esteja empunhando com carapaça quitinosa. Até o fim da cena, o item recebe os benefícios de matéria vermelha (Tormenta20, p. 167), cumulativo com outros materiais especiais. Se usar este poder em uma arma produzida com Armamento Aberrante, seu custo é reduzido em –1 PM.',
      'Espalhar Corrupção': 'Quando chega em uma comunidade, você pode gastar um dia e fazer um teste de Religião (CD 20). Se passar, você planta a semente da corrupção no coração das pessoas em uma área equivalente a uma aldeia, um castelo ou um bairro de uma cidade grande. Por uma semana, ou até você partir do lugar, a categoria de atitude dessas pessoas em relação umas às outras piora em um passo, à medida que o senso moral delas se deteriora e seus piores desejos vêm à tona. Isso pode ser útil para gerar conflitos entre elas, embora caiba a você descobrir exatamente como se aproveitar deles.',
      'Júbilo na Dor': 'Quando causa ou sofre dano, você recebe redução de dano 1. Esse efeito é cumulativo e limitado por sua Sabedoria e termina se você passar 1 rodada sem causar ou sofrer dano.',
      'Mediador da Tempestade': 'Você pode se comunicar com lefeu inteligentes (Int –3 ou maior) livremente e recebe +5 em testes de Diplomacia e Intuição com criaturas da Tormenta e devotos de Aharadak.',
    },
    'Obrigações e Restrições': 'No início de qualquer cena de ação, role 1d6. Com um resultado ímpar, você fica fascinado na primeira rodada, perdido em devaneios sobre a futilidade da vida (mesmo que seja imune a esta condição).'
  },
  'Deus da Natureza': { //Allihanna
    'poderes': {
      'Compreender os Ermos': 'Você recebe +2 em Sobrevivência e pode usar Sabedoria para Adestramento (em vez de Carisma).',
      'Dedo Verde': 'Você aprende e pode lançar Controlar Plantas. Caso aprenda novamente essa magia, seu custo diminui em –1 PM.',
      'Descanso Natural': 'Para você, dormir ao relento conta como condição de descanso confortável.',
      'Voz da Natureza': 'Você pode falar com animais (como o efeito da magia Voz Divina) e aprende e pode lançar Acalmar Animal, mas só contra animais. Caso aprenda novamente essa magia, seu custo diminui em –1 PM.',
      'Companheiro Silvestre': 'Você possui um espírito da natureza que o acompanha como um parceiro perseguidor iniciante. Alternativamente, pode receber um bogum inciante. Se perder esse parceiro, você pode receber outro com uma cerimônia que exige 1 dia e T\$ 100 em oferendas.',
      'Espírito Animal': 'Você pode gastar uma ação de movimento e 2 PM para conjurar um espírito animal que o envolve e luta com você. Até o fim da cena, você não pode ser flanqueado e recebe 10 PV temporários e uma arma natural (dano 1d6, crítico x2, tipo a sua escolha entre corte, impacto ou perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com essa arma. Quando usa este poder, você pode gastar PM adicionais (custo total limitado por sua Sabedoria). Para cada PM adicional, os PV temporários aumentam em +5.',
      'Estouro da Trobada': 'Você pode gastar uma ação completa e 2 PM para convocar uma manada de trobos (ou outro animal da região) em um ponto desocupado a sua escolha em alcance curto com duração sustentada. A manada é Enorme e pode passar pelo espaço de outras criaturas. Você pode gastar uma ação de movimento para mover a manada 12m em linha reta. Criaturas pelas quais ela passar sofrem 3d6 pontos de dano de impacto e ficam caídas (Fort CD Sab reduz à metade e evita a condição).',
      'O Sol que nos Aquece': 'Você pode gastar uma ação padrão e 2 PM para projetar uma aura de luz solar em um raio de 6m. Nessa área, habilidades mágicas de fogo ou luz e relacionadas a plantas (como Controlar Plantas) custam –1 PM (cumulativo com outras reduções) e criaturas com sensibilidade a luz e mortos-vivos ficam vulneráveis.',
      'Trilha Desimpedida': 'Você aprende e pode lançar a magia Caminhos da Natureza. Se aprender essa magia, o custo dela diminui em –1 PM.',
    },
    'Devotos': {
      'racas': ['Dahllan', 'Elfo', 'Sílfide', 'Duende', 'Eiradaan', 'Galokk', 'Meio-Elfo', 'Sátiro', 'Centauro', 'Ceratops', 'Elfo-do-Mar', 'Gnoll', 'Nagah', 'Ogro', 'Orc', 'Pteros', 'Tabrachi', 'Velocis', 'Voracis'],
      'classes': ['Bárbaro', 'Caçador', 'Druida', 'Treinador']
    },
    'Obrigações e Restrições': 'Devotos do Deus da Natureza não podem usar armaduras e escudos feitos de metal. Assim, você só pode usar armadura acolchoada, de couro, gibão de peles e escudo leve, ou itens feitos de materiais especiais não metálicos. Devotos do Deus da Natureza não podem descansar em nenhuma comunidade maior que uma aldeia (não perdem seus poderes, mas também não recuperam pontos de vida ou mana). Por isso, sempre preferem o relento a um quarto de estalagem.'
  },
  'Deus da Guerra': { //Arsenal
    'poderes': {
      'Conjurar Arma': 'Você pode gastar 1 PM para invocar uma arma corpo a corpo ou de arremesso com a qual seja proficiente. A arma surge em sua mão, fornece +1 em testes de ataque e rolagens de dano, é considerada mágica e dura pela cena. Você não pode criar armas de disparo, mas pode criar 20 munições.',
      'Coragem Total': 'Você é imune a efeitos de medo, mágicos ou não. Este poder não elimina fobias raciais (como o medo de altura dos minotauros).',
      'Fé Guerreira': 'Você pode usar Sabedoria para Guerra (em vez de Inteligência). Além disso, em combate, pode gastar 2 PM para substituir um teste de perícia (exceto testes de ataque) por um teste de Guerra.',
      'Sangue de Ferro': 'Você pode pagar 3 PM para receber +2 em rolagens de dano e redução de dano 5 até o fim da cena.',
      'Armas da Destruição': 'Você recebe +1 nas rolagens de dano e no multiplicador de crítico com armas nas quais é proficiente.',
      'Expurgar a Derrota': 'Se estiver com 0 PM, você pode gastar seus pontos de vida (exceto PV temporários) no lugar de mana, à taxa de 3 PV por 1 PM. Você não pode reduzir seus PV a 0 ou menos dessa forma e não pode usar este poder se estiver sob efeito de ter descumprido suas Obrigações & Restrições. Pontos de vida gastos dessa forma só podem ser recuperados com descanso.',
      'Ferramentas da Guerra': 'Uma vez por dia, você pode gastar 1 hora e T\$ 10 por item para abençoar uma quantidade de itens limitada por sua Sabedoria. Armas abençoadas dessa forma fornecem +2 em rolagens de dano, e armaduras e escudos fornecem RD 2. Se o usuário de um item abençoado for derrotado em combate, o item é destruído. Os efeitos da bênção duram 1 dia.',
      'Vitória a Qualquer Custo': 'Quando faz um teste de ataque, de resistência ou de Guerra, você pode gastar 2 PM para rolar novamente esse teste. Você pode fazer isso várias vezes no mesmo teste, mas cada novo uso aumenta o custo em +1 PM.',
    },
    'Devotos': {
      'racas': ['Anão', 'Minotauro', 'Galokk', 'Meio-Elfo', 'Bugbear', 'Ceratops', 'Elfo-do-Mar', 'Hobgoblin', 'Kallyanach', 'Kaijin', 'Nezumi', 'Ogro', 'Orc', 'Tengu', 'Voracis', 'Yidishan'],
      'classes': ['Bárbaro', 'Cavaleiro', 'Guerreiro', 'Lutador'],
    },
    'Obrigações e Restrições': 'Um devoto do Deus da Guerra é proibido de ser derrotado em qualquer tipo de combate ou disputa (como um teste oposto para ver quem é mais forte). Caso seu grupo seja derrotado, isso também constitui uma violação das obrigações.'
  },
  'Deus do Sol': { //Azgher
    'poderes': {
      'Espada Solar': 'Você pode gastar 1 PM para fazer uma arma corpo a corpo de corte que esteja empunhando causar +1d6 de dano por fogo até o fim da cena.',
      'Fulgor Solar': 'Você recebe redução de frio e trevas 5. Além disso, quando é alvo de um ataque você pode gastar 1 PM para emitir um clarão solar que deixa o atacante ofuscado por uma rodada.',
      'Habitante do Deserto': 'Você recebe redução de fogo 10 e pode pagar 1 PM para criar água pura e potável suficiente para um odre (ou outro recipiente pequeno).',
      'Inimigo do Deus das Trevas': 'Seus ataques e habilidades causam +1d6 pontos de dano contra mortos-vivos. Quando você usa um efeito que gera luz, o alcance da iluminação dobra.',
      'Imolação Sagrada': 'Você pode gastar uma ação padrão e 1 PM para cobrir seus braços com chamas com duração sustentada. Nesse estado, seus ataques corpo a corpo causam +1d6 pontos de dano de fogo.',
      'O Sol que nos Aquece': 'Você pode gastar uma ação padrão e 2 PM para projetar uma aura de luz solar em um raio de 6m. Nessa área, habilidades mágicas de fogo ou luz e relacionadas a plantas (como Controlar Plantas) custam –1 PM (cumulativo com outras reduções) e criaturas com sensibilidade a luz e mortos-vivos ficam vulneráveis.',
      'Proeminência Solar': 'Suas magias que causam dano de fogo e que têm um teste de resistência recebem o seguinte aprimoramento: +1 PM: criaturas que falhem na resistência ficam em chamas e lentas até apagarem as chamas.',
      'Resplendor Divino': 'Você pode gastar 2 PM para gerar uma aura de luz solar com 9m de raio que dura até o fim da cena. Além de sofrer os efeitos de exposição à luz, criaturas dentro da aura perdem toda camuflagem por escuridão e efeitos semelhantes (como da cobertura de sombras do aprimoramento da magia Escuridão).',
    },
    'Devotos': {
      'racas': ['Suraggel (Aggelus)', 'Qareen', 'Ceratops'],
      'classes': ['Arcanista', 'Bárbaro', 'Caçador', 'Cavaleiro', 'Guerreiro', 'Nobre', 'Paladino'],
    },
    'Obrigações e Restrições': 'O devoto do Deus do Sol deve manter o rosto sempre coberto (com uma máscara, capuz ou trapos). Sua face pode ser revelada apenas ao sumo-sacerdote ou em seu funeral. Devotos do Sol também devem doar para a igreja do Deus do Sol 20% de qualquer tesouro obtido. Essa doação deve ser feita em ouro, seja na forma de moedas ou itens.'
  },
  'Deus da Trapaça': { //Hyninn
    'poderes': {
      'Apostar com o Trapaceiro': 'Quando faz um teste de perícia, você pode gastar 1 PM para apostar com o Deus da Trapaça. Você e o mestre rolam 1d20, mas o mestre mantém o resultado dele em segredo. Você então escolhe entre usar seu próprio resultado ou o resultado oculto do mestre (neste caso, ele revela o resultado).',
      'Farça do Fingidor': 'Você aprende e pode lançar Criar Ilusão. Caso aprenda novamente essa magia, seu custo diminui em –1 PM.',
      'Forma de Macaco': 'Você pode gastar uma ação completa e 2 PM para se transformar em um macaco. Você adquire tamanho Minúsculo (o que fornece +5 em Furtividade e –5 em testes de manobra) e recebe deslocamento de escalar 9m. Seu equipamento desaparece (e você perde seus benefícios) até você voltar ao normal, mas suas outras estatísticas não são alteradas. A transformação dura indefinidamente, mas termina caso você faça um ataque, lance uma magia ou sofra dano.',
      'Golpista Divino': 'Você recebe +2 em Enganação, Jogatina e Ladinagem.',
      'A Ferramenta Certa': 'Você pode gastar 1 PM para fazer uma ferramenta ou um equipamento de aventura de até T\$ 400 aparecer na sua mão ou em um espaço adjacente. O item dura até o fim da cena, ou até deixar sua posse.',
      'Armadilha Divina': 'Você recebe um poder de Armadilha do caçador (Tormenta20, p. 50) a sua escolha. Por ser criada a partir de energia divina, essa armadilha pode ser preparada em locais sem os materiais propícios.',
      'Dom da Furtividade': 'Você soma sua Sabedoria em Furtividade e, para você, lançar magias é um ato pouco chamativo, o que reduz a penalidade para se esconder após conjurar para –10 (mas você ainda precisa de gestos e palavras).',
      'O Dobro ou Nada': 'Quando usa uma habilidade com custo em PM, você pode pagar o dobro desse custo (após aplicar efeitos que alterem o custo) para aumentar a CD da habilidade em +5. Se pelo menos um alvo passar no teste de resistência, você fica alquebrado. Este poder não pode ser usado em magias, incluindo simuladas.',
    },
    'Devotos': {
      'racas': ['Duende', 'Elfo-do-Mar', 'Gnoll', 'Goblin', 'Harpia', 'Hynne', 'Kappa', 'Nagah', 'Sátiro', 'Sílfide'],
      'classes': ['Bardo', 'Bucaneiro', 'Ladino', 'Inventor', 'Nobre']
    },
    'Obrigações e Restrições': 'Um devoto do Deus da Trapaça não recusa participação em um golpe, trapaça ou artimanha (o que muitas vezes inclui missões para roubar... hã, resgatar tesouros), exceto quando prejudica seus próprios aliados. O devoto também deve fazer um ato furtivo, ousado ou proibido por dia (ou por sessão de jogo, o que demorar mais), como oferenda ao Deus da Trapaça. Roubar uma bolsa, enganar um miliciano, invadir o quarto de um nobre... Em termos de jogo, uma ação exigindo um teste de Enganação ou Ladinagem com CD mínima 15 + metade do seu nível.'
  },
  'Deus dos Dragões': { //Kallyadranoch
    'poderes': {
      'Aura de Medo': 'Você pode gastar 2 PM para gerar uma aura de medo de 9m de raio e duração até o fim da cena. Todos os inimigos que entrem na aura devem fazer um teste de Vontade (CD Car) ou ficam abalados até o fim da cena. Uma criatura que passe no teste de Vontade fica imune a esta habilidade por um dia.',
      'Escamas Dracônicas': 'Você recebe +2 na Defesa e em Fortitude.',
      'Presas Primordiais': 'Você pode gastar 1 PM para transformar seus dentes em presas afiadas até o fim da cena. Você recebe uma arma natural de mordida (dano 1d6, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir com outra arma, você pode gastar 1 PM para fazer um ataque corpo a corpo extra com a mordida. Se já possuir outro ataque natural de mordida, em vez disso, o dano desse ataque aumenta em dois passos.',
      'Servos do Dragão': 'Você pode gastar uma ação completa e 2 PM para invocar 2d4+1 kobolds capangas em espaços desocupados em alcance curto. Você pode gastar uma ação de movimento para fazer os kobolds andarem (eles têm deslocamento 9m) ou uma ação padrão para fazê-los causar dano a criaturas adjacentes (1d6–1 pontos de dano de perfuração cada). Os kobolds têm For –1, Des 1, Defesa 12, 1 PV e falham automaticamente em qualquer teste de resistência ou oposto. Eles desaparecem quando morrem ou no fim da cena. Os kobolds não agem sem receber uma ordem. Usos criativos para capangas fora de combate ficam a critério do mestre.',
      'Alimentar-se do Pavor': 'Quando uma criatura em alcance curto sob efeito de uma condição de medo morre, você recebe pontos de vida temporários iguais ao dobro do seu ND, que duram até o fim da cena.',
      'Baforada Dracônica': 'Escolha um elemento entre ácido, eletricidade, fogo, frio, luz ou trevas (uma vez feita, essa escolha não pode ser mudada). Uma vez por rodada, você pode gastar PM (limitados por sua Constituição) para desferir um sopro elemental em uma criatura em alcance curto. Para cada PM que você gastar, o alvo sofre 1d10 pontos de dano do tipo escolhido (Reflexos CD Con reduz à metade). Recarga (movimento).',
      'Poder sem Limites': 'A CD e os limites de PM de suas habilidades (exceto magias e habilidades que as simulem) aumentam em um valor igual ao seu patamar.',
      'Temor Arcano': 'Quando um inimigo em alcance médio sob efeito de uma condição de medo falha em um teste de resistência contra uma de suas magias, você recebe 1 PM temporário cumulativo. Você pode ganhar um máximo de PM temporários por cena igual ao seu nível, e eles desaparecem no fim da cena.',
      'Terror Profundo': 'Você recebe +2 em Intimidação e na CD de seus efeitos de medo.',
    },
    'Devotos': {
      'racas': ['Elfo', 'Kallyanach', 'Kobolds', 'Medusa', 'Nagah', 'Suraggel (sulfure)'],
      'classes': ['Arcanista', 'Cavaleiro', 'Guerreiro', 'Lutador', 'Nobre']
    },
    'Obrigações e Restrições': 'Para subir de nível, além de acumular XP suficiente, o devoto do Deus dos Dragões deve realizar uma oferenda em tesouro. O valor é igual à 20% da diferença do dinheiro inicial do nível que vai alcançar para o nível atual (por exemplo, T\$ 80 para subir para o 4° nível).'
  },
  'Deus da Justiça': { //Khalmyr
    'poderes': {
      'Coragem Total': 'Você é imune a efeitos de medo, mágicos ou não. Este poder não elimina fobias raciais (como o medo de altura dos minotauros).',
      'Dom da Verdade': 'Você pode pagar 2 PM para receber +5 em testes de Intuição, e em testes de Percepção contra Enganação e Furtividade, até o fim da cena.',
      'Espada Justiceira': 'Você pode gastar 1 PM para encantar sua espada (ou outra arma corpo a corpo de corte que esteja empunhando). Ela tem seu dano aumentado em um passo até o fim da cena.',
      'Reparar Injustiça': 'Uma vez por rodada, quando um oponente em alcance curto acerta um ataque em você ou em um de seus aliados, você pode gastar 2 PM para fazer este oponente repetir o ataque, escolhendo o pior entre os dois resultados.',
      'Dom da Vontade': 'Você recebe +2 em Vontade e, uma vez por cena, quando passa em um teste de Vontade contra um efeito de um inimigo ou de um perigo apresentado pelo mestre, recebe 1d4 PM temporários.',
      'Jurista Divino': 'Você pode usar Sabedoria para Nobreza (em vez de Inteligência) e pode usar essa perícia no lugar de Diplomacia e Intimidação.',
      'Pilar da Justiça': 'Você pode gastar 2 PM para receber +2 na Defesa e redução de dano 5 até o fim da cena ou até encerrar este poder (uma ação livre). Enquanto esse efeito estiver ativo, seu deslocamento é reduzido à metade.',
      'Quebrar Encanto': 'Você recebe +2 em testes de ataque para quebrar. Quando usa essa manobra, você pode gastar 2 PM. Se você acertar o ataque, o item e seu portador sofrem o efeito de Dissipar Magia, usando o resultado do teste de quebrar como teste de Misticismo e CD para resistir.',
    },
    'Devotos': {
      'racas': ['Suraggel (Aggelus)', 'Anão', 'Kobolds', 'Tengu'],
      'classes': ['Cavaleiro', 'Guerreiro', 'Nobre', 'Paladino']
    },
    'Obrigações e Restrições': 'Devotos do Deus da Justiça não podem recusar pedidos de ajuda de pessoas inocentes. Também devem cumprir as ordens de superiores na hierarquia da igreja (devotos do Deus da Justiça de nível maior) e só podem usar itens mágicos permanentes criados por devotos do mesmo deus.'
  },
  'Deus da Vida': { //Lena
    'poderes': {
      'Ataque Piedoso': 'Você pode usar armas corpo a corpo para causar dano não letal sem sofrer a penalidade de –5 no teste de ataque.',
      'Aura Restauradora': 'Efeitos de cura usados por você e seus aliados em alcance curto recuperam +1 PV por dado.',
      'Cura Gentil': 'Você soma seu Carisma aos PV restaurados por seus efeitos mágicos de cura.',
      'Curandeira Perfeita': 'Você sempre pode escolher 10 em testes de Cura. Além disso, não sofre penalidade por usar essa perícia sem uma maleta de medicamentos. Se possuir o item, recebe +2 no teste de Cura (ou +5, se ele for aprimorado).',
      'Companheiro Celeste': 'Você possui um luminar (veja p. 277) que o acompanha como um parceiro iniciante. Se perder esse luminar, você pode receber outro com uma cerimônia que exige 1 dia e T\$ 100 em oferendas.',
      'Curar o Espírito': 'Você pode gastar uma ação completa para inspirar esperança em uma criatura que possa tocar. Faça um teste de Carisma (CD 10). Se você passar, a criatura recupera 1d4+1 PM. Você só pode usar este poder uma vez por dia numa mesma criatura.',
      'Magia Piedosa': 'Quando lança uma magia que causa dano, você pode fazer com que ela cause dano não letal.',
      'Transbordar Cura': 'Quando você usa um efeito de cura, quaisquer pontos de vida excedentes desse efeito se tornam pontos de vida temporários, até um valor máximo igual ao dobro do nível do alvo.',
    },
    'Devotos': {
      'racas': ['Dahllan', 'Qareen', 'Eiradaan', 'Ceratops', 'Kappa', 'Kobolds', 'Pteros', 'Velocis'],
      'classes': ['Nobre', 'Paladino']
    },
    'Obrigações e Restrições': 'Devotos do Deus da Vida não podem causar dano letal ou perda de PV a criaturas vivas (fornecer bônus em dano letal também é proibido). Podem causar dano não letal e prejudicar seus inimigos (em termos de jogo, impondo condições), desde que não causem dano letal ou perda de PV. Apenas mulheres podem ser devotas do Deus da Vida. Uma clériga precisa dar à luz pelo menos uma vez antes de receber seus poderes divinos. Paladinos do Deus da Vida podem ser homens (são os únicos devotos masculinos permitidos) ou mulheres.'
  },
  'Deus Samurai': { //Lin-Wu
    'poderes': {
      'Coragem Total': 'Você é imune a efeitos de medo, mágicos ou não. Este poder não elimina fobias raciais (como o medo de altura dos minotauros).',
      'Kiai Divino': 'Uma vez por rodada, quando faz um ataque corpo a corpo, você pode pagar 3 PM. Se acertar o ataque, causa dano máximo, sem necessidade de rolar dados.',
      'Mente Vazia': 'Você recebe +2 em Iniciativa, Percepção e Vontade.',
      'Tradição do Deus Samurai': 'Você considera a katana uma arma simples e, se for proficiente em armas marciais, recebe +1 na margem de ameaça com ela.',
      'Cerimonialista Divino': 'Uma vez por dia, você pode gastar 1 hora para executar uma cerimônia tradicional que afeta até 1 + seu Carisma criaturas por 1 dia. Faça um teste de Religião com um bônus igual ao seu Carisma. Para cada 10 pontos do resultado, cada criatura afetada recebe um dado de auxílio. Quando faz um teste de atributo ou perícia (exceto Enganação, Furtividade e Ladinagem), a criatura pode gastar um deles para receber +1d6 de bônus no teste. Para criaturas que gastarem T\$ 25 em oferendas no ritual, esse bônus muda para +1d8.',
      'Exaltar Honra': 'Você pode gastar 2 PM para gerar uma aura de honradez de 9m de raio que dura até o fim da cena. Dentro dessa área, devotos de Lin-Wu e personagens que sigam algum código de conduta (como Código de Honra ou Código do Herói) recebem +5 em Diplomacia e Nobreza, e todas as criaturas na área sofrem –5 em perícias desonradas (Enganação, Furtividade e Ladinagem). Apenas personagens com a habilidade Abençoado ou Devoto Fiel podem escolher este poder.',
      'Jurista Divino': 'Você pode usar Sabedoria para Nobreza (em vez de Inteligência) e pode usar essa perícia no lugar de Diplomacia e Intimidação.',
      'Mestre de Si': 'Você passa automaticamente no primeiro teste de Vontade contra um efeito de um inimigo que fizer a cada cena.',
      'Saque Celestial': 'Você pode gastar 1 PM para sacar ou guardar uma arma como uma ação livre. Se sacar sua arma e fizer um ataque corpo a corpo no mesmo turno, você recebe +2 nesse teste de ataque e seu dano aumenta em dois passos (apenas uma vez contra cada criatura por cena).',
    },
    'Devotos': {
      'racas': ['Anão', 'Kaijin', 'Kappa', 'Tengu'],
      'classes': ['Cavaleiro', 'Guerreiro', 'Nobre', 'Paladino']
    },
    'Obrigações e Restrições': 'Em termos de jogo, são proibidos de tentar qualquer ação que exigiria um teste de Enganação, Furtividade ou Ladinagem.'
  },
  'Deus da Paz': { //Marah
    'poderes': {
      'Aura de Paz': 'Você pode gastar 2 PM para gerar uma aura de paz com alcance curto e duração de uma cena. Qualquer inimigo dentro da aura que tente fazer uma ação hostil contra você deve fazer um teste de Vontade (CD Car). Se falhar, perderá sua ação. Se passar, fica imune a esta habilidade por um dia.',
      'Dom da Esperança': 'Você soma sua Sabedoria em seus PV em vez de Constituição, e se torna imune às condições alquebrado, esmorecido e frustrado.',
      'Palavras de Bondade': 'Você aprende e pode lançar Enfeitiçar. Caso aprenda novamente essa magia, seu custo diminui em –1 PM.',
      'Talento Artístico': 'Você recebe +2 em Acrobacia, Atuação e Diplomacia.',
      'Cancioneiro da Esperança': 'Você pode gastar uma ação padrão e 2 PM para entoar uma canção de superação e paz. Criaturas escolhidas (limitadas por seu Carisma) em alcance curto recebem +2 em testes (exceto testes de ataque) e +3m de deslocamento até o fim da cena. Se uma criatura afetada for executar uma ação hostil, perde esses bônus.',
      'Companheiro Celeste': 'Você possui um luminar (veja p. 277) que o acompanha como um parceiro iniciante. Se perder esse luminar, você pode receber outro com uma cerimônia que exige 1 dia e T\$ 100 em oferendas.',
      'Discurso Conciliador': 'Quando faz um teste de Diplomacia para mudar atitude, você pode rolar dois dados e usar o melhor resultado ou ambos (como se tivesse usado mudar atitude duas vezes). Se passar em ambos, as mudanças de atitude são cumulativas.',
      'Remorso do Belicista': 'Uma vez por rodada, quando sofre dano de um inimigo, você pode gastar 1 PM. Se fizer isso, ele sofre uma penalidade cumulativa de –2 em testes de ataque e rolagens de dano até o fim da cena. Mental.',
    },
    'Devotos': {
      'racas': ['Suraggel (Aggelus)', 'Elfo', 'Gnoll', 'Hynne', 'Qareen', 'Pteros', 'Sátiro', 'Velocis'],
      'classes': ['Bardo', 'Nobre', 'Paladino']
    },
    'Obrigações e Restrições': 'Devotos do Deus da Paz não podem causar dano, perda de PV e condições a criaturas, exceto enfeitiçado, fascinado e pasmo (fornecer bônus em dano também é proibido). Em combate, só podem recorrer a ações como proteger ou curar — ou fugir, render-se ou aceitar a morte.'
  },
  'Deus dos Monstros': { //Megalokk
    'poderes': {
      'Olhar Amedrontador': 'Você aprende e pode lançar Amedrontar. Caso aprenda novamente essa magia, seu custo diminui em –1 PM.',
      'Presas Primordiais': 'Você pode gastar 1 PM para transformar seus dentes em presas afiadas até o fim da cena. Você recebe uma arma natural de mordida (dano 1d6, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir com outra arma, você pode gastar 1 PM para fazer um ataque corpo a corpo extra com a mordida. Se já possuir outro ataque natural de mordida, em vez disso, o dano desse ataque aumenta em dois passos.',
      'Urro Divino': 'Quando faz um ataque ou lança uma magia, você pode pagar 1 PM para somar sua Constituição (mínimo +1) à rolagem de dano desse ataque ou magia.',
      'Voz dos Monstros': 'Você conhece os idiomas de todos os monstros inteligentes e pode se comunicar livremente com monstros não inteligentes (Int –4 ou menor), como se estivesse sob efeito da magia Voz Divina.',
      'Alimentar-se do Pavor': 'Quando uma criatura em alcance curto sob efeito de uma condição de medo morre, você recebe pontos de vida temporários iguais ao dobro do seu ND, que duram até o fim da cena.',
      'Armas da Selvageria': 'Para você, armas naturais são armas favoritas de Megalokk. Você recebe +2 em rolagens de dano com elas, pode usar Abençoar Arma (Tormenta20, p. 57) nelas e, quando usa esse poder ou a magia Armamento da Natureza, pode aplicar seus benefícios a todas as suas armas naturais (sem custo adicional).',
      'Chamado Monstruoso': 'Você aprende e pode lançar Conjurar Monstro e pode lançar e sustentar essa magia sem violar suas Obrigações & Restrições. Caso aprenda novamente essa magia, seu custo diminui em –1 PM.',
      'Terror Profundo': 'Você recebe +2 em Intimidação e na CD de seus efeitos de medo.',
    },
    'Devotos': {
      'racas': ['Bugbear', 'Centauro', 'Ceratops', 'Elfo-do-Mar', 'Gnoll', 'Goblin', 'Harpia', 'Hobgoblin', 'Kallyanach', 'Kobolds', 'Medusa', 'Minotauro', 'Nagah', 'Nezumi', 'Ogro', 'Orc', 'Suraggel (Sulfure)', 'Trabachi', 'Trog', 'Voracis', 'Yidishan', 'Galokk'],
      'classes': ['Bárbaro', 'Caçador', 'Druida', 'Lutador', 'Treinador']
    },
    'Obrigações e Restrições': 'Você é proibido de usar perícias baseadas em Inteligência ou Carisma (exceto Adestramento e Intimidação) e não pode preparar uma ação, escolher 10 ou 20 em testes e lançar magias sustentadas (pois são ações que exigem foco e paciência).'
  },
  'Deus do Caos': { //Nimb
    'poderes': {
      'Êxtase da Loucura': 'Toda vez que uma ou mais criaturas falham em um teste de Vontade contra uma de suas habilidades mágicas, você recebe 1 PM temporário cumulativo. Você pode ganhar um máximo de PM temporários por cena desta forma igual a sua Sabedoria.',
      'Poder Oculto': 'Você pode gastar uma ação de movimento e 2 PM para invocar a força, a rapidez ou o vigor dos loucos. Role 1d6 para receber +2 em Força (1 ou 2), Destreza (3 ou 4) ou Constituição (5 ou 6) até o fim da cena. Você pode usar este poder várias vezes, mas bônus no mesmo atributo não são cumulativos.',
      'Sorte dos Loucos': 'Você pode pagar 1 PM para rolar novamente um teste recém realizado. Se ainda assim falhar no teste, você perde 1d6 PM.',
      'Transmissão da Loucura': 'Você pode lançar Sussurros Insanos (CD Car). Caso aprenda novamente essa magia, seu custo diminui em –1 PM.',
      'Magia Caótica': 'Quando lança uma magia, você pode gastar +2 PM. Se fizer isso, a CD para resistir a essa magia é calculada com 1d20 + seus modificadores, em vez de 10 + seus modificadores.',
      'Deus do Caos': `Você é o Deus do Caos. Ou um filho ou filha dele. Ou uma casca de banana na qual ele escorregou certa vez. Você pode gastar uma ação padrão e 2 PM para gerar uma habilidade única. Para isso, role 1d6 em cada coluna abaixo.

        1 | Criaturas em um cone de 6m. | Ficam verdes por 1 dia; sofrem –2 em testes baseados em Carisma.
        2 | Até 1d3 criaturas em alcance médio. | Curam 3d6 PV.
        3 | Criaturas em um raio de 9m. |Em seu próximo teste, rolam 2 dados e você escolhe o resultado.
        4 | Criaturas em uma esfera com 6m de raio em alcance curto. | Perdem 3d6+3 pontos de vida.
        5 | Criaturas em 1d3 linhas de 15m. | Recebem 1d4 PM temporários que duram 1 rodada.
        6 | Criaturas escolhidas em alcance curto. | Podem usar Poder Oculto (Tormenta20, p.134) até o fim da cena.`,
      'O Dobro ou Nada': 'Quando usa uma habilidade com custo em PM, você pode pagar o dobro desse custo (após aplicar efeitos que alterem o custo) para aumentar a CD da habilidade em +5. Se pelo menos um alvo passar no teste de resistência, você fica alquebrado. Este poder não pode ser usado em magias, incluindo simuladas.',
      'Só os Loucos Sabem': 'Role duas perícias na Tabela 6-6 (Tormenta20, p. 279). Você se torna treinado nelas (se já for, recebe +3 nessa perícia). No começo de cada dia, você pode gastar 3 PM para rolar novas perícias.',
    },
    'Devotos': {
      'racas': ['Goblin', 'Qareen', 'Sílfide', 'Duende', 'Sátiro', 'Gnoll', 'Orc', 'Trabachi', 'Yidishan'],
      'classes': ['Arcanista', 'Bárbaro', 'Bardo', 'Bucaneiro', 'Inventor', 'Ladino', 'Treinador']
    },
    'Obrigações e Restrições': 'Você sofre –5 em testes de perícias baseadas em Carisma. Além disso, no início de cada cena de ação, role 1d6. Com um resultado 1, você fica confuso (mesmo que seja imune a esta condição).'
  },
  'Deus dos Mares': { //Oceano
    'poderes': {
      'Anfíbio': 'Você pode respirar embaixo d’água e adquire deslocamento de natação igual a seu deslocamento terrestre.',
      'Arsenal das Profundezas': 'Você recebe +2 nas rolagens de dano com azagaias, lanças e tridentes e seu multiplicador de crítico com essas armas aumenta em +1.',
      'Mestre dos Mares': 'Você pode falar com animais aquáticos (como o efeito da magia Voz Divina) e aprende e pode lançar Acalmar Animal, mas só contra criaturas aquáticas. Caso aprenda novamente essa magia, seu custo diminui em –1 PM.',
      'Sopro do Mar': 'Você pode gastar uma ação padrão e 1 PM para soprar vento marinho em um cone de 6m. Criaturas na área sofrem 2d6 pontos de dano de frio (Reflexos CD Sab reduz à metade). Você pode aprender Sopro das Uivantes como uma magia divina. Se fizer isso, o custo dela diminui em –1 PM.',
      'Barreira de Coral': 'Você pode gastar uma ação de movimento e 3 PM para cobrir seu corpo de coral. Até o fim da cena, você recebe +5 na Defesa e, sempre que sofrer um ataque corpo a corpo, o atacante sofre dano de perfuração igual a 1d6 + sua Constituição. Para cada patamar acima de iniciante, esse dano aumenta em +1d6.',
      'Égide dos Mares': 'Você possui um espírito das águas que o acompanha como um parceiro guardião iniciante. Alternativamente, se você tiver o suplemento Ameaças de Arton, pode receber um escudeiro inciante (p. 191). Em ambos os casos, se perder esse parceiro, você pode receber outro com uma cerimônia que exige 1 dia e T\$ 100 em oferendas.',
      'Golpe Tempestuoso': 'Quando acerta um ataque corpo a corpo, você pode gastar 2 PM. Se fizer isso, a criatura é empurrada 3m em uma direção a sua escolha e fica desprevenida por 1 rodada.',
      'Mar Revolto': 'Você pode gastar 1 PM para gerar uma aura de 6m de raio com duração sustentada. No início de seus turnos, criaturas a sua escolha na área devem passar em um teste de Acrobacia (CD Sab, +5 se a criatura estiver dentro da água) para não cair.',
      'Navegador Sagrado': 'Você pode usar Sabedoria para Pilotagem (em vez de Destreza) e, enquanto estiver em uma embarcação aquática, suas magias divinas custam –2 PM.',
    },
    'Devotos': {
      'racas': ['Dahllan', 'Elfo-do-Mar', 'Hynne', 'Kappa', 'Minotauro', 'Sereia/Tritão'],
      'classes': ['Bárbaro', 'Bucaneiro', 'Caçador', 'Druida', 'Treinador']
    },
    'Obrigações e Restrições': 'As únicas armas permitidas para devotos do Deus dos Mares são a azagaia, a lança, o tridente e a rede. Podem usar apenas armaduras leves. O devoto também não pode se manter afastado do oceano por mais de um mês.'
  },
  'Deus da Traição': { //Sszzaas
    'poderes': {
      'Astúcia da Serpente': 'Você recebe +2 em Enganação, Furtividade e Intuição.',
      'Familiar Ofídico': 'Você recebe um familiar cobra (veja a página 38) que não conta em seu limite de parceiros.',
      'Presas Venenosas': 'Você pode gastar uma ação de movimento e 1 PM para envenenar uma arma corpo a corpo que esteja empunhando. Em caso de acerto, a arma causa perda de 1d12 pontos de vida. A arma permanece envenenada até atingir uma criatura ou até o fim da cena, o que acontecer primeiro.',
      'Sangue Ofídico': 'Você recebe resistência a veneno +5 e a CD para resistir aos seus venenos aumenta em +2.',
      'Dom dos Segredos': 'Você pode gastar uma ação padrão e 2 PM para suplicar a Sszzaas por um segredo místico. Faça um teste de Carisma (CD 10, +2 para cada vez que usou este poder no mesmo dia). Se passar, você aprende e pode lançar uma magia de 1° círculo até o fim da cena (atributo-chave Car ou o seu atributo de conjuração, se houver).',
      'Magia Venenosa': 'Suas magias com resistência Fortitude recebem o seguinte aprimoramento. +1 PM: além do normal, criaturas que falharem perdem 1d12 PV por veneno, ou 1d6 se passarem na resistência.',
      'Manto Ardiloso': 'Você aprende a magia Disfarce Ilusório (CD Car). Na primeira vez que interage com alguém enquanto está sob efeito dessa magia, você recebe +10 no teste de Diplomacia para mudar a atitude dela. Caso aprenda novamente essa magia, seu custo diminui em –1 PM.',
      'Mordida de Víbora': 'Você recebe uma arma natural de mordida (dano 1d6, crítico x2, perfuração). Suas presas são retráteis e podem armazenar até 2 doses de veneno de contato. Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, você pode gastar 1 PM para fazer um ataque corpo a corpo extra com a mordida. Se acertar, pode inocular uma das doses de veneno no alvo.',
    },
    'Devotos': {
      'racas': ['Medusa', 'Nagah', 'Trabachi'],
      'classes': ['Arcanista', 'Bardo', 'Bucaneiro', 'Inventor', 'Ladino', 'Nobre']
    },
    'Obrigações e Restrições': 'O devoto deve fazer um ato de traição, intriga ou corrupção por dia (ou por sessão de jogo, o que demorar mais) como oferenda ao Deus da Traição. Sugerir a alguém que foi traído pelo cônjuge, influenciar um guarda a aceitar suborno, instruir um mercador a roubar nos preços, incriminar alguém por um crime que não cometeu, enganar um guerreiro para que mate um oponente rendido e inofensivo... Em termos de jogo, uma ação exigindo um teste de Enganação com CD mínima 15 + metade do seu nível.'
  },
  'Deus do Conhecimento': { //Tanna-Toh
    'poderes': {
      'Conhecimento Enciclopédico': 'Você se torna treinado em duas perícias baseadas em Inteligência a sua escolha.',
      'Mente Analítica': 'Você recebe +2 em Intuição, Investigação e Vontade.',
      'Pesquisa Abençoada': 'Se passar uma hora pesquisando seus livros e anotações, você pode rolar novamente um teste de perícia baseada em Inteligência ou Sabedoria que tenha feito desde a última cena. Se tiver acesso a mais livros, você recebe um bônus no teste: +2 para uma coleção particular ou biblioteca pequena e +5 para a biblioteca de um templo ou universidade.',
      'Voz da Civilização': 'Você está sempre sob efeito de Compreensão.',
      'Biblioteca Divina': 'Você recebe uma perícia treinada. A cada patamar de jogo (Tormenta20, p. 35) acima de iniciante, recebe mais uma perícia treinada.',
      'Espírito do Conhecimento': 'Você pode gastar uma ação padrão e 2 PM para invocar uma manifestação do saber em um espaço desocupado em alcance curto. Ela é um espírito Minúsculo que tem deslocamento de voo 6m, Força nula, Defesa 15, 1 PV, visão no escuro e falha em qualquer teste oposto. No início de seus turnos, ela pode usar a ação movimentar-se uma vez. Você pode perceber tudo que a manifestação for capaz de perceber e pode lançar magias a partir dela (exceto magias de alcance pessoal com alvo você). A manifestação desaparece quando morre ou no fim da cena.',
      'Golpe Semântico': 'Você pode substituir testes de Diplomacia e Intimidação por Conhecimento.',
      'Palavra de Poder': 'Você aprende e pode lançar Comando. Caso aprenda novamente essa magia, seu custo diminui em –1 PM.',
      'Perceber Farsas': 'Você recebe +5 em Intuição e se torna imune a efeitos de ilusão.',
    },
    'Devotos': {
      'racas': ['Golem', 'Kliren', 'Tengu'],
      'classes': ['Arcanista', 'Bardo', 'Inventor', 'Nobre', 'Paladino']
    },
    'Obrigações e Restrições': 'Devotos do Deus do Conhecimento jamais podem recusar uma missão que envolva a busca por um novo conhecimento ou informação; Além disso, o devoto sempre deve dizer a verdade e nunca pode se recusar a responder uma pergunta direta, pouco importando as consequências. É proibido para ele esconder qualquer conhecimento.'
  },
  'Deus das Trevas': { //Tenebra
    'poderes': {
      'Carícia Sombria': 'Você pode gastar 1 PM e uma ação padrão para cobrir sua mão com energia negativa e tocar uma criatura em alcance corpo a corpo. A criatura sofre 2d6 pontos de dano de trevas (Fortitude CD Sab reduz à metade) e você recupera PV iguais à metade do dano causado. Você pode aprender Toque Vampírico como uma magia divina. Se fizer isso, o custo dela diminui em –1 PM.',
      'Manto de Penumbra': 'Você aprende e pode lançar Escuridão. Caso aprenda novamente essa magia, seu custo diminui em –1 PM.',
      'Visão nas Trevas': 'Você enxerga perfeitamente no escuro, incluindo em magias de escuridão.',
      'Zumbificar': 'Você pode gastar uma ação completa e 3 PM para reanimar o cadáver de uma criatura Pequena ou Média adjacente por um dia. O cadáver funciona como um parceiro iniciante de um tipo a sua escolha entre combatente, fortão ou guardião. Além disso, quando sofre dano, você pode sacrificar esse parceiro; se fizer isso, você sofre apenas metade do dano, mas o cadáver é destruído.',
      'Adaga Noturna': 'Você pode gastar 1 PM para fazer uma arma de perfuração que esteja usando causar +1d6 pontos de dano de frio até o fim da cena.',
      'Armadura de Ossos': 'Você pode gastar uma ação de movimento e 2 PM para receber +2 na Defesa e em Intimidação, e redução de corte, frio e trevas 5 até o fim da cena.',
      'Passo Sombrio': 'Uma vez por rodada, você pode gastar 2 PM para se teleportar para um espaço desocupado em alcance curto. Se tanto você quanto esse espaço estiverem sob escuridão, o custo deste poder diminui em –1 PM. Você não pode usar este poder se estiver imóvel.',
      'Toque de Não Vida': 'Você pode gastar uma ação de movimento e 2 PM para fornecer a si mesmo ou a uma criatura adjacente 2d12 PV temporários (que são sempre os primeiros a serem perdidos) e, enquanto os PV temporários durarem, camuflagem leve.',
    },
    'Devotos': {
      'racas': ['Anão', 'Bugbear', 'Gnoll', 'Harpia', 'Hobgoblin', 'Kobolds', 'Medusa', 'Nagah', 'Nezumi', 'Qareen', 'Ogro', 'Orc', 'Osteon', 'Suraggel (sulfure)', 'Trabachi', 'Trog'],
      'classes': ['Arcanista', 'Bardo', 'Druida', 'Ladino', 'Treinador']
    },
    'Obrigações e Restrições': 'O devoto deve se cobrir inteiramente durante o dia, sem expor ao sol nenhum pedaço de pele.'
  },
  'Deus dos Goblinoides': { //Thwor
    'poderes': {
      'Almejar o Impossível': 'Quando faz um teste de perícia, um resultado de 19 ou mais no dado sempre é um sucesso, não importando o valor a ser alcançado.',
      'Fúria Divina': 'Você pode gastar 2 PM para invocar uma fúria selvagem, tornando-se temível em combate. Até o fim da cena, você recebe +2 em testes de ataque e rolagens de dano corpo a corpo, mas não pode executar nenhuma ação que exija paciência ou concentração (como usar a perícia Furtividade ou lançar magias). Se usar este poder em conjunto com a habilidade Fúria, ela também dura uma cena (e não termina se você não atacar ou for alvo de uma ação hostil).',
      'Olhar Amedrontador': 'Você aprende e pode lançar Amedrontar. Caso aprenda novamente essa magia, seu custo diminui em –1 PM.',
      'Tropa Goblinoide': 'Você pode gastar uma ação completa e 2 PM para invocar 1d4+1 goblinoides capangas em espaços desocupados em alcance curto. Você pode gastar uma ação de movimento para fazer os goblinoides andarem (eles têm deslocamento 9m) ou uma ação padrão para fazê-los causar dano a criaturas adjacentes (1d6+1 pontos de dano de corte cada). Os goblinoides têm For 1, Des 1, Defesa 15, 1 PV e falham automaticamente em qualquer teste de resistência ou oposto. Eles desaparecem quando morrem ou no fim da cena. Os goblinoides não agem sem receber uma ordem. Usos criativos para capangas fora de combate ficam a critério do mestre.',
      'Alma de Mudança': 'No início de cada aventura, você pode trocar uma quantidade de poderes (limitada por sua Sabedoria) por poderes diferentes cujos pré-requisitos cumpra. Você não pode trocar este poder.',
      'O Futuro que Vier Disso': 'Quando faz um teste, você pode rolar um dado a sua escolha (d4 a d20) e somar o resultado a esse teste. Quando você faz isso, o mestre recebe um dado do mesmo tipo, que pode gastar para aplicar como penalidade em um de seus testes até o fim da próxima sessão. Você não pode usar este poder novamente na mesma sessão até que o mestre use o dado que recebeu.',
      'Terror Profundo': 'Você recebe +2 em Intimidação e na CD de seus efeitos de medo.',
      'Irmão de Dor': 'Escolha um de seus aliados como seu irmão de dor. Enquanto estiverem em alcance curto um do outro, vocês recebem +2 em testes de ataque e rolagens de dano (esse bônus aumenta para +3 se seu irmão de dor também for duyshidakk). Você pode trocar seu irmão de dor uma vez por aventura.',
    },
    'Obrigações e Restrições': 'Não importando sua raça, o devoto do Deus dos Goblinoides deve ser aceito como membro do povo goblinoide. Também deve se esforçar para que o “Mundo Como Deve Ser” tome o continente (veja a página 386). Deve sempre procurar fazer alianças com goblinoides e só lutar contra eles em último caso.'
  },
  'Deus da Ressurreição': { //Thyatis
    'poderes': {
      'Ataque Piedoso': 'Você pode usar armas corpo a corpo para causar dano não letal sem sofrer a penalidade de –5 no teste de ataque.',
      'Dom da Imortalidade (Paladino)': 'Você é imortal. Sempre que morre, não importando o motivo, volta à vida após 3d6 dias. Apenas paladinos podem escolher este poder. Um personagem pode ter Dom da Imortalidade ou Dom da Ressurreição, mas não ambos.',
      'Dom da Profecia': 'Você pode lançar Augúrio. Caso aprenda novamente essa magia, seu custo diminui em –1 PM. Você também pode gastar 2 PM para receber +2 em um teste.',
      'Dom da Ressurreição (Clérigo e Frade)': 'Você pode gastar uma ação completa e todos os PM que possui (mínimo 1 PM) para tocar o corpo de uma criatura morta há menos de um ano e ressuscitá-la. A criatura volta à vida com 1 PV e 0 PM, e perde 1 ponto de Constituição permanentemente. Este poder só pode ser usado uma vez em cada criatura. Apenas clérigos podem escolher este poder. Um personagem pode ter Dom da Imortalidade ou Dom da Ressurreição, mas não ambos.',
      'Abraço da Fênix': 'Você se torna imune a fogo. Se fosse sofrer dano mágico de fogo, em vez disso cura PV em quantidade igual à metade desse dano (se já faz isso por outro efeito, cura a quantidade completa).',
      'Imolação Sagrada': 'Você pode gastar uma ação padrão e 1 PM para cobrir seus braços com chamas com duração sustentada. Nesse estado, seus ataques corpo a corpo causam +1d6 pontos de dano de fogo.',
      'Magia Piedosa': 'Quando lança uma magia que causa dano, você pode fazer com que ela cause dano não letal.',
      'Redirecionar Destino': 'No início de cada dia, role um d20 e anote seu valor. Uma vez por rodada, quando uma criatura em alcance curto faz um teste, você pode gastar 3 PM para substituir o resultado do d20 desse teste pelo último valor anotado para este poder. O resultado do d20 substituído se torna seu novo valor anotado.',
    },
    'Devotos': {
      'racas': ['Suraggel (Aggelus)', 'Eiradaan'],
      'classes': ['Cavaleiro', 'Guerreiro', 'Inventor', 'Lutador', 'Paladino']
    },
    'Obrigações e Restrições': 'Devotos do Deus da Ressurreição são proibidos de matar criaturas inteligentes (Int –3 ou maior). Podem atacar e causar dano, mas jamais levar à morte.'
  },
  'Deus da Ambição': { //Valkaria
    'poderes': {
      'Almejar o Impossível': 'Quando faz um teste de perícia, um resultado de 19 ou mais no dado sempre é um sucesso, não importando o valor a ser alcançado.',
      'Armas da Ambição': 'Você recebe +1 em testes de ataque e na margem de ameaça com armas nas quais é proficiente.',
      'Coragem Total': 'Você é imune a efeitos de medo, mágicos ou não. Este poder não elimina fobias raciais (como o medo de altura dos minotauros).',
      'Liberdade Divina': 'Você pode gastar 2 PM para receber imunidade a efeitos de movimento por uma rodada.',
      'Alma de Mudança': 'No início de cada aventura, você pode trocar uma quantidade de poderes (limitada por sua Sabedoria) por poderes diferentes cujos pré-requisitos cumpra. Você não pode trocar este poder.',
      'Andarilho Carregado': 'Sua mochila de aventureiro não conta no seu limite de itens vestidos e, se estiver vestindo uma dessas mochilas, você pode usar Sabedoria para estabelecer seu limite de carga (em vez de Força). A critério do mestre, este poder pode ser aplicado a outro item equivalente (como uma mochila de carga).',
      'Aventureiro Inquieto': 'Uma vez por busca (Tormenta20, p. 278), você pode rolar novamente um teste recém-realizado (mas deve aceitar o novo resultado) e, quando recebe uma recompensa ou um castigo aleatório por uma busca (incluindo rolagens na Tabela 8-1; Tormenta20, p. 328), rola dois dados e escolhe entre os dois resultados.',
      'Convicção Ambiciosa': 'Quando luta em desvantagem (um encontro contra o dobro de inimigos que seu grupo, ou com ND maior que o do grupo), você recebe +2 em testes de perícia até o fim da cena. Além disso, se houver um ou mais inimigos de ND igual ou maior que seu nível, você recebe uma ação padrão extra em seu primeiro turno de combate.',
    },
    'Obrigações e Restrições': 'Proibido de fixar moradia em um mesmo lugar, não podendo permanecer mais de 2d10+10 dias na mesma cidade (ou vila, aldeia, povoado...) ou 1d4+2 meses no mesmo reino. Devotos do Deus da Ambição também são proibidos de se casar ou formar qualquer união estável.'
  },
  'Deus da Magia': { //Wynna
    'poderes': {
      'Benção do Mana': 'Você recebe +1 PM a cada nível ímpar.',
      'Centelha Mágica': 'Escolha uma magia arcana ou divina de 1° círculo. Você aprende e pode lançar essa magia.',
      'Escudo Mágico': 'Quando lança uma magia, você recebe um bônus na Defesa igual ao círculo da magia lançada até o início do seu próximo turno.',
      'Teurgista Místico': 'Até uma magia de cada círculo que você aprender poderá ser escolhida entre magias divinas (se você for um conjurador arcano) ou entre magias arcanas (se for um conjurador divino). Pré-requisito: habilidade de classe Magias.',
      'Belo Presente': 'Uma vez por cena, você pode pedir ao Deus da Magia o conhecimento de uma magia que tenha visto sendo lançada nessa aventura e que seja de um círculo a que você tenha acesso. Gaste uma ação padrão e faça um teste de Religião (CD 15 + custo em PM da magia). Se passar, você pode lançar essa magia até o fim do seu próximo turno (pagando seus custos normais).',
      'Familiar Elemental': 'Você possui um espírito arcano que o acompanha como um familiar com as habilidades de um adepto iniciante. Alternativamente, se você tiver o suplemento Ameaças de Arton, pode receber um familiar elemental inciante, escolhido entre aquin\'ne, t\'peel, pakk ou terrier (p. 88). Em ambos os casos, se perder esse parceiro, você pode receber outro com uma cerimônia que exige 1 dia e T\$ 100 em oferendas.',
      'Poder do Vínculo': 'Você pode gastar uma ação de movimento e uma quantidade de PM (limitada ao círculo de magias a que tem acesso) para tocar em uma criatura capaz de lançar magias. O custo em PM da próxima magia que ela lançar diminui em um valor igual aos PM que você gastou.',
      'Sorvo de Mana': 'Sempre que falhar no teste de resistência contra uma magia de um inimigo, você recupera uma quantidade de PM igual ao círculo dela.',
    },
    'Devotos': {
      'racas': ['Elfo', 'Golem', 'Kallyanach', 'Nagah', 'Pteros', 'Qareen', 'Sílfide', 'Duende', 'Eiradaan', 'Sátiro', 'Tengu'],
      'classes': ['Arcanista', 'Bardo', 'Treinador']
    },
    'Obrigações e Restrições': 'Devotos do Deus da Magia devem praticar a bondade e a generosidade de seu deus, jamais recusando um pedido de ajuda de alguém inocente. Além disso, devotos do Deus da Magia são proibidos de matar seres mágicos (elfos, qareen, sílfides e outros a critério do mestre) e conjuradores arcanos.'
  },
};

module.exports = deusesRPG;