const itensRPG = {

//Armas ----------------------------------------

  'Adaga': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Curto (9m)',
    'categoria': 'Arma Simples',
    'dano': '1d4',
    'empunhadura': 'Leve',
    'equipado': false,
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'descricao': 'Fornece +5 em testes de Ladinagem para ocultá-la. Quando ataca com uma adaga, você pode usar sua Destreza em vez de Força nos testes de ataque. Uma adaga pode ser arremessada.'
  },

  'Adaga Oposta': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d4',
    'empunhadura': 'Leve',
    'equipado': false,
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'descricao': 'Muito usada por espadachins como arma secundária, esta adaga possui uma guarda elaborada que a torna mais apropriada para bloqueios. Quando usa uma habilidade que permite fazer um teste de ataque para evitar ou reduzir dano (como o poder Aparar), você recebe +2 nesse teste.'
  },

  'Agulha Trapaceira': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d4',
    'empunhadura': 'Leve',
    'equipado': false,
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'descricao': 'Esta arma consiste em uma adaga com ponta fina e lâmina oca, que pode armazenar uma dose de veneno de contato. Aplicar um veneno nesta arma segue as regras de venenos (Tormenta20, p. 161), mas o veneno permanece até você acertar um ataque (não acaba ao fim da cena) e a CD para resistir a ele aumenta em +2.'
  },

  'Alabarda': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d10',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte/Perfuração',
    'equipado': false,
    'descricao': 'Uma haste de madeira com 2m de comprimento e uma lâmina de machado na ponta. A alabarda é uma arma alongada.'
  },

  'Alfange': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '2d4',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 18,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'descricao': 'Uma versão maior da cimitarra, esta espada tem uma lâmina larga e curvada'
  },

  'Arco Curto': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': 'Médio (30m)',
    'categoria': 'Arma Simples',
    'dano': '1d6',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Ataque a Distância (Disparo)',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'Uma arma antiga e comum, pode ser usado montado.'
  },

  'Arco de Guerra': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': 'Médio (30m)',
    'categoria': 'Arma Exótica',
    'dano': '1d12',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Ataque a Distância (Disparo)',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'Este arco robusto possui braços grossos e resistentes, capazes de disparos poderosos. Como um arco longo, permite que você aplique sua Força às rolagens de dano e não pode ser usado se você estiver montado. A força exigida para puxar o arco de guerra o torna uma arma desbalanceada.'
  },

  'Arco Longo': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': 'Médio (30m)',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Ataque a Distância (Disparo)',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'Este arco reforçado tem a altura de uma pessoa. Ao contrário da versão curta, é primariamente uma arma de guerra. Por ter uma puxada pesada, permite que você aplique sua Força às rolagens de dano (ao contrário de outras armas de disparo). Porém, um arco longo não pode ser usado se você estiver montado.'
  },

  'Arco Montado': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': 'Médio (30m)',
    'categoria': 'Arma Marcial',
    'dano': '1d6',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Ataque a Distância (Disparo)',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'Este arco combina materiais resistentes em uma estrutura mais curta, tornando-o próprio para ser disparado por um arqueiro montado. Você não sofre a penalidade em ataques à distância devido ao balanço de sua montaria (Tormenta20, p. 262). Se você já possui uma habilidade que elimina essa penalidade, em vez disso ela fornece +2 nas rolagens de dano com este arco enquanto você está montado.'
  },

  'Azagaia': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Médio (30m)',
    'categoria': 'Arma Simples',
    'dano': '1d6',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Ataque a Distância (Arremesso)',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'Uma lança leve e flexível, própria para arremesso. Pode ser usada como arma corpo a corpo, mas você sofre uma penalidade de –5 no teste de ataque.'
  },

  'Balestra': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': 'Médio (30m)',
    'categoria': 'Arma Exótica',
    'dano': '1d12',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Ataque a Distância (Disparo)',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'Uma versão mais robusta da besta pesada, que utiliza um sistema de catracas reguláveis para armar seu arco. Esse sistema permite que usuários mais fortes apliquem mais tensão à arma; ao contrário de outras armas de disparo, você aplica sua Força às rolagens de dano com uma balestra. Esta arma é muito pesada e complexa para ser usada sem treinamento especial, por isso é uma arma exótica. Recarregar uma balestra é uma ação padrão.'
  },

  'Bastão Lúdico': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Simples',
    'dano': '1d6',
    'empunhadura': 'Leve',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto',
    'equipado': false,
    'descricao': 'Um bastão lúdico causa dano não letal. Além disso, se for proficiente com armas marciais, você pode usar o bastão para rebater objetos arremessados em sua direção. Uma vez por rodada, quando é atingido por uma arma de arremesso, você pode fazer um teste de ataque com o bastão lúdico. Se o resultado desse teste for maior que o do oponente, você evita o ataque.'
  },

  'Besta de Mão': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Curto (9m)',
    'categoria': 'Arma Simples',
    'dano': '1d6',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Ataque a Distância (Disparo)',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'Esta besta pequena e discreta é bastante popular entre assassinos de várias partes do Reinado e além. Ela é uma arma surpreendente e recarregá-la é uma ação de movimento.'
  },

  'Besta de Repetição': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': 'Médio (30m)',
    'categoria': 'Arma Exótica',
    'dano': '1d8',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Ataque a Distância (Disparo)',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'Esta besta possui uma caixa acoplada com espaço para armazenar até 10 virotes e um sistema de recarga automática. Por seu funcionamento complexo, a besta de repetição é uma arma exótica. Porém, se você for proficiente com esta arma, pode recarregar cada virote como uma ação livre (carregar toda a caixa demora 1 minuto) e, sempre que fizer um ataque com ela, pode gastar 5 virotes para disparar uma saraivada. Se fizer isso, pode atacar até três alvos adjacentes (faça um único teste de ataque e compare com a Defesa de cada alvo) ou causar um dado de dano extra em único alvo.'
  },

  'Besta Dupla': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': 'Médio (30m)',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Ataque a Distância (Disparo)',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'Esta besta possui dois arcos sobrepostos, cada um capaz de armazenar um virote. Isso permite que você use o poder Disparo Rápido. Se já o possui, em vez disso você pode usá-lo sem penalidade nos testes de ataque. Recarregar uma besta dupla é uma ação completa.'
  },

  'Besta Leve': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Médio (30m)',
    'categoria': 'Arma Simples',
    'dano': '1d8',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Ataque a Distância (Disparo)',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'Um arco montado sobre uma coronha de madeira com um gatilho, a besta leve é uma arma que dispara virotes com grande potência. Recarregar uma besta leve é uma ação de movimento.'
  },

  'Besta Pesada': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': 'Médio (30m)',
    'categoria': 'Arma Marcial',
    'dano': '1d12',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Ataque a Distância (Disparo)',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'Versão maior e mais potente da besta leve. Recarregar uma besta pesada é uma ação padrão.'
  },

  'Bico de Corvo': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto/Perfuração',
    'equipado': false,
    'descricao': 'Esta arma consiste em uma haste de madeira de 2m de comprimento com uma ponta de lança em sua extremidade. Na base da ponta de lança há um gancho afiado de um lado e uma cabeça quadrada do outro. O bico de corvo é um martelo alongado e versátil, que fornece +2 em testes para derrubar e quebrar.'
  },

  'Boleadeira': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Curto (9m)',
    'categoria': 'Arma Exótica',
    'dano': '1d4',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Ataque a Distância (Arremesso)',
    'tipoDano': 'Impacto',
    'equipado': false,
    'descricao': 'A boleadeira pode ser usada para executar uma manobra derrubar à distância.'
  },

  'Bordão': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Simples',
    'dano': '1d6',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto',
    'equipado': false,
    'descricao': 'O bordão é uma arma dupla.'
  },

  'Canhão Portátil': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': 'Curto (9m)',
    'categoria': 'Arma de Fogo',
    'dano': '4d10',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 19,
    'multiplicador': 3,
    'proposito': 'Ataque a Distância (Disparo)',
    'tipoDano': 'Impacto',
    'equipado': false,
    'descricao': 'Uma versão menor dos canhões utilizados em embarcações, esta arma possui uma grossa alça de couro que permite carregá-la ao lado do corpo. Um canhão portátil é uma arma desbalanceada. Além disso, se sua Força for menor que 4, sempre que faz um ataque com esta arma você é arrastado 3m para trás. O canhão usa bolas de ferro como munição; recarregá-lo é uma ação completa.'
  },

  'Chakram': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Curto (9m)',
    'categoria': 'Arma Exótica',
    'dano': '1d6',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Ataque a Distância (Arremesso)',
    'tipoDano': 'Corte',
    'equipado': false,
    'descricao': 'Um disco de metal com bordas afiadas, usado para arremesso. Sempre que acerta um ataque com o chakram, você pode fazer com que ele retorne à sua mão (pegá-lo é uma reação) ou ricocheteie contra outro alvo; nesse caso, você faz um novo ataque à distância com uma penalidade cumulativa de –5. Você pode continuar atacando novos alvos até recuperar o chakram ou errar um ataque. Por seu desenho e forma de manuseio, o chakram exige treinamento especial, sendo uma arma exótica.'
  },

  'Chicote': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Exótica',
    'dano': '1d3',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'descricao': 'Esta arma pode ser usada para atacar inimigos a até 4,5m e pode se enroscar nas mãos, pernas ou armas de seus adversários. O chicote é uma arma ágil e versátil, fornecendo +2 em testes para derrubar ou desarmar.'
  },

  'Cimitarra': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d6',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 18,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'descricao': 'Espada com a lâmina curva e muito afiada. A cimitarra é uma arma ágil.'
  },

  'Cinquedea': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d4',
    'empunhadura': 'Leve',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'Também conhecida como “adaga língua de vaca”, esta arma é um meio-termo entre uma espada curta e uma adaga. Sua lâmina triangular, que termina numa ponta muito fina, é feita apenas para estocar, nunca cortar, e causa ferimentos graves. Contra uma criatura desprevenida ou que você esteja flanqueando, a cinquedea causa um dado de dano extra do mesmo tipo.'
  },

  'Clava': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Exótica',
    'dano': '1d6',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto',
    'equipado': false,
    'descricao': 'Um pedaço de madeira empunhado como arma, geralmente usado por bárbaros ou criaturas brutais — ou como arma improvisada, como um galho de árvore ou pedaço de mobília. Sendo fácil de conseguir, seu preço é zero.'
  },

  'Clava-Grão': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Simples',
    'dano': '1d6',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto',
    'equipado': false,
    'descricao': 'Esta arma possui cabo fino e delgado e uma extremidade larga e arredondada. Clavas-grão não são “fabricadas”, mas cultivadas por druidas a partir de sementes específicas que emitem uma energia natural. Essa energia, por sua vez, permite que o usuário da clava-grão estabeleça um elo com a arma. Quando ataca com uma clava-grão, você pode aplicar sua Sabedoria às rolagens de dano (se já faz isso por outra habilidade, em vez disso você recebe +2 nas rolagens de dano, cumulativo com outros efeitos de itens). Por sua afinidade natural, druidas podem usar a clava-grão como uma arma simples.'
  },

  'Corrente de Espinhos': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Exótica',
    'dano': '2d4',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'descricao': 'Esta arma pode ser usada para atacar inimigos a até 4,5m e pode se enroscar nas mãos, pernas ou armas de seus adversários. A corrente de espinhos é uma arma ágil, dupla e versátil, fornecendo +2 em testes para derrubar ou desarmar.'
  },

  'Desmontador': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'empunhadura': 'Duas Mãos',
    'proposito': 'Corpo a Corpo',
    'equipado': false,
    'descricao': 'À primeira vista, o desmontador pode nem parecer uma arma. É uma haste longa, com dois pedaços de metal recurvados na ponta. As partes metálicas possuem um mecanismo de mola, abrindo-se quando as extremidades são pressionadas contra algo, então se fechando. O desmontador é usado para prender pescoços de inimigos, então puxá-los de uma montaria (daí o nome), mantê-los presos à distância ou derrubá-los ao chão. Por isso pode ser usado para agarrar. Um desmontador é uma arma alongada e versátil, fornecendo +2 em testes para agarrar, derrubar e empurrar.'
  },

  'Dirk': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d4',
    'empunhadura': 'Leve',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'Se estiver atacando com um dirk, você pode atacar um oponente pelas costas, caído, desprevenido ou incapaz de lutar sem violar seu Código de Honra (Tormenta20, p. 53) — a tradição dita que seus usuários são honrados e sabem o que estão fazendo!'
  },

  'Espada Bastarda': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Exótica',
    'dano': '1d10',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'descricao': 'A espada bastarda é uma arma adaptável. É muito grande para ser usada com uma só mão sem treinamento especial; por isso é uma arma exótica. Ela pode ser usada como uma arma marcial de duas mãos.'
  },

  'Espada-Calibre': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Exótica',
    'dano': '1d8',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'descricao': 'Uma blasfêmia para alguns, esta arma é uma espada de lâmina pesada acoplada a uma pistola. A espada-calibre é uma arma híbrida que pode ser usada em dois modos: como uma arma corpo a corpo adaptável (dano 1d8, crítico 19, corte) ou como uma arma de fogo (dano 2d6, crítico 19/x3, perfuração, alcance curto). Quando faz um ataque com a espada-calibre em modo corpo a corpo, você pode acionar seu mecanismo para disparar a bala; se acertar, causa +2d6 pontos de dano de perfuração. Para atacar com ela em modo arma de fogo, você deve também ter proficiência com armas de fogo, ou é considerado não proficiente com ela. Recarregar a espada-calibre é uma ação padrão.'
  },

  'Espada Canora': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Exótica',
    'dano': '1d6',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'Esta arma possui frestas na lâmina que produzem um som gracioso quando ela é brandida. Conta como um instrumento musical para bardos. Uma espada canora é uma arma ágil.'
  },

  'Espada Curta': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Simples',
    'dano': '1d6',
    'empunhadura': 'Leve',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'O tipo mais comum de espada, mede entre 40 e 50cm.'
  },

  'Espada de Execução': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '2d6',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 18,
    'multiplicador': 4,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'descricao': 'Esta espada pesada não foi projetada para combate, mas para decapitar condenados à morte — presumivelmente parados. Sua lâmina é muito afiada, mas é difícil usá-la em batalha: você sofre –5 em testes de ataque com esta arma, a menos que gaste uma ação de movimento para prepará-la (isso elimina essa penalidade em seu próximo ataque feito nesse turno). Contudo, um golpe certeiro pode significar uma execução, mesmo em combate...'
  },

  'Espada Larga': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '2d4',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'descricao': 'Esta arma usada por bárbaros e mercenários tem a lâmina menos afiada, mas mais larga e pesada, que a da espada longa.'
  },

  'Espada Longa': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'descricao': 'Espada de dois gumes, tem lâmina reta medindo entre 80cm e 1m.'
  },

  'Espada-Gadanho': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Exótica',
    'dano': '1d6',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 18,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'descricao': 'À primeira vista, esta espada parece um sabre, talvez com lâmina um pouco mais recurvada que o normal. Contudo, o grande truque da espada-gadanho está em seu fio: ela é afiada na parte de dentro, não de fora, pegando muitos inimigos de surpresa. Ela é uma arma ágil e surpreendente. Devido ao seu gume invertido, a espada-gadanho exige treinamento especial para ser empunhada, por isso é uma arma exótica.'
  },

  'Espadim': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'descricao': 'Esta espada cerimonial é usada entre os nobres de algumas nações como um símbolo de status marcial e, frequentemente, é a primeira arma com a qual têm contato em seus treinos de esgrima. Se for treinado em Nobreza, você recebe +1 em testes de ataque e rolagens de dano com um espadim, cumulativo com outros efeitos de itens.'
  },

  'Florete': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d6',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 18,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'A lâmina leve e fina desta espada torna a arma muito precisa. O florete é uma arma ágil.'
  },

  'Foice': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Simples',
    'dano': '1d6',
    'empunhadura': 'Leve',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'descricao': 'Originalmente um instrumento agrícola, consiste de uma lâmina curva presa a um cabo de madeira.'
  },

  'Funda': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Médio (30m)',
    'categoria': 'Arma Simples',
    'dano': '1d4',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Ataque a Distância (Disparo)',
    'tipoDano': 'Impacto',
    'equipado': false,
    'descricao': 'Uma simples tira de couro usada para arremessar pedras polidas. Na falta de munição adequada, pode disparar pedras comuns, mas o dano é reduzido em um passo. Recarregar uma funda é uma ação de movimento. Ao contrário de outras armas de disparo, você aplica sua Força a rolagens de dano com uma funda.'
  },

  'Gadanho': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '2d4',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 4,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'descricao': 'Outra ferramenta agrícola, o gadanho é uma versão maior da foice, para uso com as duas mãos. Foi criada para ceifar cereais, mas também pode ceifar vidas.'
  },

  'Garrucha': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Curto (9m)',
    'categoria': 'Arma de Fogo',
    'dano': '2d4',
    'empunhadura': 'Leve',
    'margemAmeaca': 19,
    'multiplicador': 3,
    'proposito': 'Ataque a Distância (Disparo)',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'Esta pequena arma de fogo, do tamanho de uma mão espalmada, pode ser facilmente escondida em uma manga ou nas dobras de uma veste. Uma garrucha é uma arma ocultável e surpreendente; recarregá-la é uma ação padrão.'
  },

  'Katana': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Exótica',
    'dano': '1d8',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'descricao': 'Lâmina levemente curvada, com apenas um gume. A katana é uma arma adaptável e ágil. É muito grande para ser empunhada com uma só mão sem treinamento especial; por isso, é uma arma exótica. Ela pode ser usada como uma arma marcial de duas mãos.'
  },

  'Khopesh': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Exótica',
    'dano': '1d8',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 19,
    'multiplicador': 3,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'descricao': 'A curvatura de sua lâmina forma um gancho que pode ser usado para desestabilizar os oponentes. A khopesh é uma arma versátil, fornecendo +2 em testes para derrubar.'
  },

  'Kimbata': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Exótica',
    'dano': '1d4',
    'empunhadura': 'Leve',
    'margemAmeaca': 18,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'descricao': 'Esta faca em formato de meia-lua possui uma pequena argola na extremidade do cabo. Essa argola permite movimentos rápidos, capazes de surpreender qualquer oponente. A kimbata é uma arma ocultável e surpreendente, mas é muito pequena para ser usada efetivamente sem treinamento adequado, por isso é uma arma exótica. Quando ataca uma criatura desprevenida com esta arma, você pode usar Furtividade no lugar de Luta para o teste de ataque.'
  },

  'Lança': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Curto (9m)',
    'categoria': 'Arma Simples',
    'dano': '1d6',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'Qualquer arma feita com uma haste de madeira e uma ponta afiada, natural ou metálica. Uma lança pode ser arremessada.'
  },

  'Lança de Falange': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Curto (9m)',
    'categoria': 'Arma Exótica',
    'dano': '1d8',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'Esta lança de infantaria é muito empregada por tropas treinadas para lutar em formação fechada. Ela é uma arma alongada que pode ser arremessada. Entretanto, é muito grande para ser usada com uma mão sem treinamento especial, por isso é uma arma exótica. Ela pode ser usada como uma arma marcial de duas mãos.'
  },

  'Lança de Justa': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'Uma lança de justa funciona como uma lança montada (Tormenta20, p. 148), mas causa dano não letal. Em compensação, se fizer uma investida montada com esta arma e acertar o ataque, você pode fazer a manobra derrubar como uma ação livre. A lança de justa é feita para se estilhaçar com grande impacto, para delírio da torcida; se você acertar o alvo, há 50% de chance de que ela se quebre.'
  },

  'Lança Montada': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'A lança montada é uma arma alongada. Se você estiver montado, pode usá-la com apenas uma mão. Além disso, quando usada numa investida montada, causa +2d8 pontos de dano (note que dados extras não são multiplicados em caso de acerto crítico).'
  },

  'Maça': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Simples',
    'dano': '1d8',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto',
    'equipado': false,
    'descricao': 'Bastão com um peso cheio de protuberâncias na ponta.'
  },

  'Maça-Estrela': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '2d4',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto e Perfuração',
    'equipado': false,
    'descricao': 'Uma maça com cravos, esta arma exige mais treinamento para ser empunhada, mas desfere golpes mais perigosos. Por seu peso e pontas proeminentes, causa dano de impacto e perfuração ao mesmo tempo.'
  },

  'Machadinha': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Curto (9m)',
    'categoria': 'Arma Marcial',
    'dano': '1d6',
    'empunhadura': 'Leve',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'descricao': 'Ferramenta útil para cortar madeira e também inimigos. Uma machadinha pode ser arremessada.'
  },

  'Machado Anão': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Exótica',
    'dano': '1d10',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'descricao': 'Um machado anão é muito grande para ser usado com uma só mão sem treinamento especial; por isso é uma arma exótica. Ele pode ser usado como uma arma marcial de duas mãos.'
  },

  'Machado de Batalha': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'descricao': 'Adaptado do machado de lenhador, este não é um instrumento para corte de árvores, mas sim uma arma capaz de causar ferimentos terríveis.'
  },

  'Machado de Guerra': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d12',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'descricao': 'Este imenso machado de lâmina dupla é uma arma extremamente perigosa.'
  },

  'Machado de Haste': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Exótica',
    'dano': '1d8',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'descricao': 'O machado de haste é uma arma adaptável e alongada. É muito grande para ser usado com uma só mão sem treinamento especial, por isso é uma arma exótica. Ele pode ser usado como uma arma marcial de duas mãos.'
  },

  'Machado Táurico': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Exótica',
    'dano': '2d8',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'descricao': 'Uma haste comprida com uma lâmina extremamente grossa na ponta. Um machado táurico é uma arma desbalanceada. Além disso, é muito grande para ser usado sem treinamento especial; por isso, é uma arma exótica.'
  },

  'Malho': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d10',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto',
    'equipado': false,
    'descricao': 'Uma ferramenta para uso em construções, este martelo possui uma cabeça de madeira dura e pesada, que o torna apropriado para enterrar estacas no chão. Não é tão eficiente quanto os martelos projetados para guerra, mas seu peso excessivo pode desequilibrar os oponentes. O malho é uma arma versátil, fornecendo +2 em testes para derrubar ou empurrar. Por ser feito basicamente de madeira, pode ser fabricado de madeira Tollon.'
  },

  'Mangual': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto',
    'equipado': false,
    'descricao': 'Uma haste metálica ligada a uma corrente com uma esfera de aço na ponta, que pode se enroscar na arma do adversário. O mangual é uma arma versátil, fornecendo +2 em testes para desarmar.'
  },

  'Marrão': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Exótica',
    'dano': '4d4',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto',
    'equipado': false,
    'descricao': 'Uma versão mais pesada da marreta de guerra, esta arma possui uma cabeça de metal capaz de partir pedra, aço e ossos. Um marrão é muito grande para ser usado sem treinamento especial, por isso é uma arma exótica. Além disso, por seu peso, também é uma arma desbalanceada.'
  },

  'Marreta': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '3d4',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto',
    'equipado': false,
    'descricao': 'Uma haste de madeira resistente com uma pesada cabeça de metal ou pedra.'
  },

  'Martelo de Guerra': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto',
    'equipado': false,
    'descricao': 'Outra ferramenta adaptada para combate.'
  },

  'Martelo Leve': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Curto (9m)',
    'categoria': 'Arma Marcial',
    'dano': '1d4',
    'empunhadura': 'Leve',
    'margemAmeaca': 20,
    'multiplicador': 4,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto',
    'equipado': false,
    'descricao': 'Geralmente fabricado de uma única peça de metal, este martelo é muito apreciado por anões como arma secundária. Pode ser arremessado.'
  },

  'Martelo Longo': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '2d4',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 4,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto/Perfuração',
    'equipado': false,
    'descricao': 'Uma haste de madeira com 2m de comprimento, esta arma possui uma ponta de metal afiada ao lado de uma cabeça densa e pesada. Combinando o alcance de uma alabarda com a contundência de um martelo, é uma arma alongada.'
  },

  'Montante': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '2d6',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'descricao': 'Enorme e pesada, esta espada de 1,5m de comprimento é uma arma poderosa.'
  },

  'Montante Cinético': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Exótica',
    'dano': '2d6',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 19,
    'multiplicador': 4,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'descricao': 'Esta espada tem minúsculas esferas de adamante untadas com óleo no interior de sua lâmina. O movimento das esferas faz com que a espada tenha seu peso e impacto aumentados várias vezes, mas a torna imprevisível para um combatente destreinado. Você pode usar um montante cinético como uma arma marcial, mas, nesse caso, se rolar um resultado 1 ou 2 em um teste de ataque com esta arma, erra e atinge a si mesmo, sofrendo o dano do ataque.'
  },

  'Mosquete': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': 'Médio (30m)',
    'categoria': 'Arma de Fogo',
    'dano': '2d8',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Ataque a Distância (Disparo)',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'Uma arma de fogo de uso difícil, mas com poder devastador. Recarregar um mosquete é uma ação padrão.'
  },

  'Picareta': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d6',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 4,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'Ferramenta que quebra pedras com facilidade.'
  },

  'Pique': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Simples',
    'dano': '1d8',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'Essencialmente uma lança muito longa. O pique é uma arma alongada.'
  },

  'Pistola': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Curto (9m)',
    'categoria': 'Arma de Fogo',
    'dano': '2d6',
    'empunhadura': 'Leve',
    'margemAmeaca': 19,
    'multiplicador': 3,
    'proposito': 'Ataque a Distância (Disparo)',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'A arma de fogo mais comum. Recarregar uma pistola é uma ação padrão.'
  },

  'Rapieira': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Exótica',
    'dano': '1d8',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 18,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'A lâmina fina e alongada desta espada de um gume a torna mais precisa, mas exige treinamento especial para ser manuseada de forma equilibrada. A rapieira é uma arma ágil.'
  },

  'Rede': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Curto (9m)',
    'categoria': 'Arma Exótica',
    'empunhadura': 'Uma Mão',
    'proposito': 'Ataque a Distância (Arremesso)',
    'tipoDano': '-',
    'equipado': false,
    'descricao': `A rede tem pequenos dentes em sua trama e uma corda para controlar os inimigos presos. Se você acertar um ataque com a rede, não causa dano. Em vez disso, a vítima fica enredada (deslocamento reduzido à metade, não pode correr nem fazer investidas e sofre –2 na Defesa e em testes de ataque).
Enquanto você estiver segurando a corda, sempre que a vítima se mover você pode fazer um teste de Força oposto contra ela como uma reação. Se você vencer, a vítima só pode se mover até o limite da corda (alcance curto).
A vítima pode se soltar com uma ação completa e um teste de Força ou Acrobacia (CD 20). A rede tem 5 pontos de vida e, se rasgar, qualquer criatura enredada se solta automaticamente. A rede só pode ser usada contra criaturas no máximo uma categoria de tamanho maior que você.`
  },

  'Serrilheira': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d6',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'descricao': 'Este facão possui gume serrilhado e várias rebarbas dispostas ao longo de sua lâmina. Sempre que acerta um ataque com um resultado que ultrapassa a Defesa do alvo por 5 ou mais, você deixa a vítima vulnerável por 1 rodada e sangrando. A aparência agressiva da serrilheira, mesmo para uma arma, impõe –2 em Diplomacia e Enganação, cumulativo com outros efeitos de itens.'
  },

  'Sifão Cáustico': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': 'Especial',
    'categoria': 'Arma de Fogo',
    'dano': '4d6',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Ataque a Distância (Disparo)',
    'tipoDano': 'Ácido',
    'equipado': false,
    'descricao': 'Um sifão cáustico é formado por um cilindro metálico conectado por uma mangueira a uma mochila (que armazena sua munição). Quando acionado, o cilindro dispersa ácido em um cone de 6m (seu alcance máximo). Para atacar, faça um ataque à distância e compare-o com a Defesa de cada criatura na área. O sifão usa ácido como munição (Tormenta20, p. 160); seu reservatório pode armazenar duas doses de ácido, cada uma suficiente para 5 ataques, e carregá-lo é uma ação completa. Se você possuir habilidades que forneçam bônus em rolagens de dano com itens alquímicos, pode aplicar esse bônus com o sifão cáustico. Pela forma como é carregado, o sifão cáustico ocupa também o espaço de um item vestido.'
  },

  'Tacape': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Simples',
    'dano': '1d10',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto',
    'equipado': false,
    'descricao': 'Versão maior e/ou com pregos de uma clava.'
  },

  'Tai-Tai': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': 'Médio (30m)',
    'categoria': 'Arma Marcial',
    'dano': '2d4',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Ataque a Distancia (Disparo)',
    'tipoDano': 'Impacto',
    'equipado': false,
    'descricao': 'Este dispositivo é uma catapulta em miniatura presa ao antebraço, usada para disparar pedras polidas. Na falta de munição adequada, pode disparar pedras comuns, como uma funda, mas o dano é reduzido em um passo. Amarrar ou desamarrar um tai-tai no braço é uma ação completa e recarregá-lo é uma ação de movimento. Você pode segurar objetos com a mão do braço ao qual o tai-tai está amarrado, mas não pode dispará-lo enquanto faz isso. Se você tiver a habilidade Arremessador, o dano de seus ataques com um tai-tai aumenta em um passo.'
  },

  'Tan-Korak': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto',
    'equipado': false,
    'descricao': 'Um tan-korak é um bastão metálico de formato peculiar, com ganchos e reentrâncias, e um anel na extremidade. É uma arma versátil, fornecendo +2 em testes para derrubar ou desarmar, e pode ser usada para causar dano letal ou não letal, a sua escolha.'
  },

  'Tridente': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Curto (9m)',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'descricao': 'Uma lança com três pontas. O tridente é uma arma versátil, fornecendo +2 em testes para derrubar. Um tridente pode ser arremessado.'
  },

  'Adaga da Bruma': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Curto (9m)',
    'categoria': 'Arma Simples',
    'dano': '1d4',
    'danoSecundario': '2',
    'empunhadura': 'Leve',
    'equipado': false,
    'margemAmeaca': 19,
    'multiplicador': 2,
    'bonus': '2',
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'especifico': true,
    'descricao': 'Esta lâmina fina, que parece estar sempre envolta em névoa suave, é uma adaga formidável. Se acertar um ataque com esta arma, você pode gastar 2 PM para se tornar invisível por 1 rodada.'
  },

  'Arco das Sombras': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': 'Médio (30m)',
    'categoria': 'Arma Simples',
    'dano': '1d6',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Ataque a Distância (Disparo)',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'especifico': true,
    'descricao': 'Este arco curto sombrio parece absorver a luz ao redor. Quando ataca com esta arma, você pode gastar 2 PM. Se fizer isso e acertar o ataque, o alvo fica cego por 1 rodada (Fort CD Des evita).'
  },

  'Arco do Crepúsculo': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': 'Médio (30m)',
    'categoria': 'Arma Marcial',
    'dano': '3d8',
    'danoSecundario': '2',
    'bonus': '2',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Ataque a Distância (Disparo)',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'especifico': true,
    'descricao': 'Um arco longo formidável que muda de cor conforme o sol se põe. Quando ataca com esta arma, você pode gastar 1 PM. Se fizer isso e acertar o ataque, o alvo fica ofuscado por 1d4 rodadas.'
  },

  'Arco do Poder': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': 'Médio (30m)',
    'categoria': 'Arma Marcial',
    'dano': '3d8',
    'danoSecundario': '2',
    'bonus': '2',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Ataque a Distância (Disparo)',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'especifico': true,
    'descricao': `O arco do poder conta como um arco longo formidável, mas parece apenas o corpo de um arco — não tem corda e não aceita flechas. Contudo, quando você o empunha e faz o gesto de puxar a corda inexistente, o arco cria uma corda e uma flecha de energia dourada. O arco do poder é capaz de ler suas intenções, produzindo diferentes tipos de flechas energéticas a sua escolha.
• Flecha Normal: 3d8 pontos de dano de essência.
• Flecha Piedosa: 4d8 pontos de dano de essência não letal.
• Flecha Explosiva: 3d6 pontos de dano de fogo no alvo e em todas as criaturas adjacentes a ele. Essas têm direito a um teste de Reflexos (CD Des) para reduzir o dano à metade.
• Flecha-Rede: Não causa dano, mas deixa a vítima agarrada por uma rede de energia. A criatura pode se soltar passando em um teste de Força ou Acrobacia (CD 25). A rede se dissipa quando a criatura se solta ou no fim da cena.`
  },

  'Avalanche': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d12',
    'danoSecundario': '2+1d6+2',
    'bonus': '2',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'especifico': true,
    'descricao': 'Este machado de guerra de gelo eterno congelante formidável fornece redução de fogo 10. Você pode gastar uma ação padrão e 6 PM para brandilo acima de sua cabeça e invocar uma tempestade de gelo que afeta alcance curto ao seu redor. Criaturas na área recebem camuflagem leve e sofrem 3d6 pontos de dano de impacto e 3d6 pontos de frio por rodada. Você não sofre os efeitos nocivos da tempestade (o dano e a chance de falha pela camuflagem) e pode gastar 1 PM no início de cada um de seus turnos para mantê-la.'
  },

  'Azagaia dos Relâmpagos': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Médio (30m)',
    'categoria': 'Arma Simples',
    'dano': '1d6',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Ataque a Distância (Arremesso)',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'especifico': true,
    'descricao': 'Quando arremessada, esta azagaia se transforma em um Relâmpago (8d6 de dano de eletricidade numa linha com alcance médio; CD For ou Des a sua escolha). Quando atinge o fim do alcance ela volta a ser uma azagaia e volta para você no fim do turno.'
  },

  'Azagaia Fantasma': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Longo (90m)',
    'categoria': 'Arma Simples',
    'dano': '1d6',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Ataque a Distância (Arremesso)',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'especifico': true,
    'descricao': 'Esta azagaia caçadora é feita de um material transparente como cristal. Quando a arremessa, você pode gastar 1 PM para que ela ignore a RD do alvo. Ela volta para você no fim do turno.'
  },

  'Besta Estelar': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Médio (30m)',
    'categoria': 'Arma Simples',
    'dano': '1d8',
    'danoSecundario': '2',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'bonus': '2',
    'proposito': 'Ataque a Distância (Disparo)',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'especifico': true,
    'descricao': 'Incrustada com gemas que brilham como estrelas, esta é uma besta leve cravejada de gemas formidável. Você pode gastar 3 PM para disparar um projétil mágico que não causa dano, mas emite luzes coloridas, deixando inimigos em um raio de 9m do ponto de impacto fascinados por 1d4 rodadas (Von CD Des evita).'
  },

  'Besta Explosiva': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': 'Médio (30m)',
    'categoria': 'Arma Marcial',
    'dano': '1d12',
    'danoSecundario': '2',
    'bonus': '2',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Ataque a Distância (Disparo)',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'especifico': true,
    'descricao': `Esta besta pesada formidável é feita de madeira escurecida, similar a carvão. Quando usa uma besta explosiva, você pode gastar 3 PM para transformar o virote disparado por ela em uma Bola de Fogo. Você pode mirar esta Bola de Fogo em uma criatura ou em um ponto em alcance médio.
No primeiro caso, faça um ataque contra o alvo. Se acertar, ele sofre o dano do disparo mais 6d6 de fogo. Além disso, todas as criaturas a até 6m do alvo sofrem 6d6 pontos de dano de fogo (Ref CD Des reduz à metade). Porém, se o ataque errar, o virote se desfaz em uma nuvem de cinzas inofensivas.
No segundo caso, ela funciona como a magia de mesmo nome. Nenhum teste de ataque é necessário e todas as criaturas a 6m do ponto escolhido sofrem 6d6 pontos de dano de fogo (Ref reduz à metade).`
  },

  'Cajado da Destruição': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Simples',
    'dano': '1d6',
    'danoSecundario': '2',
    'bonus': '2',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto',
    'equipado': false,
    'especifico': true,
    'descricao': 'Este bordão formidável escuro e reforçado com ponteiras de metal é procurado por conjuradores de batalha. Conta como um cajado arcano. Além dos benefícios desse esotérico, quando você lança uma magia de dano, ela causa +1 ponto de dano por dado.'
  },

  'Cajado da Vida': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Simples',
    'dano': '1d6',
    'danoSecundario': '2',
    'bonus': '2',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto',
    'equipado': false,
    'especifico': true,
    'descricao': 'Bordão formidável branco com runas prateadas. Conta como um cajado arcano, mas afeta magias divinas. Além disso, quando você lança uma magia de cura, ela cura +2 pontos de vida por dado.'
  },

  'Cajado do Poder': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Simples',
    'dano': '1d6',
    'danoSecundario': '4',
    'bonus': '4',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto',
    'equipado': false,
    'especifico': true,
    'descricao': 'Este bordão defensor magnífico tem cabo reto e liso, com uma joia cintilante na ponta. Conta como um cajado arcano. Além dos benefícios desse esotérico, o custo de suas magias arcanas diminui em –1 PM (cumulativo com Mestre em Escola) e a CD para resistir a elas aumenta em +2 (para um aumento total de +3).'
  },

  'Clava de Lava': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Exótica',
    'dano': '1d6',
    'danoSecundario': '2 + 1d6',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'bonus': '2',
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto',
    'equipado': false,
    'especifico': true,
    'descricao': 'Esta clava de madeira escura apresenta fendas que emitem calor e luz alaranjada. É uma clava maciça flamejante formidável; quando acerta um ataque com ela, você pode gastar 1 PM para aumentar o dano de fogo para +3d6.'
  },

  'Espada Baronial': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'danoSecundario': '1',
    'bonus': '1',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'especifico': true,
    'descricao': 'Esta espada longa de guarda reta fornece +1 em testes de ataque e rolagens de dano. Este bônus aumenta em +1 se você possuir um código de conduta (de honra, do herói...), for devoto de Deus da Justiça ou for treinado em Nobreza. Os bônus são cumulativos — um personagem com um código de conduta, devoto do Deus da Justiça e treinado em Nobreza recebe +4 em ataque e dano.'
  },

  'Espada da Tempestade': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'danoSecundario': '2',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 18,
    'multiplicador': 2,
    'bonus': '2',
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'especifico': true,
    'descricao': 'Esta espada longa precisa formidável trovejante possui uma lâmina azulada, gravada com runas que brilham raivosas durante tempestades. Quando faz um acerto crítico, você pode gastar 2 PM para estender o efeito de atordoamento do encanto trovejante a todas as criaturas a sua escolha em alcance curto.'
  },

  'Espada do Guardião': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'danoSecundario': '2',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'bonus': '2',
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'especifico': true,
    'descricao': 'Uma espada longa defensora formidável com um cabo robusto e inscrições rúnicas protetoras. Uma vez por rodada, você pode gastar 3 PM para criar uma barreira que fornece RD 10 a você e todos os aliados em um raio de 6m por 1 rodada.'
  },

  'Espada Solar': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Exótica',
    'dano': '1d10',
    'danoSecundario': '4',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'bonus': '4',
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'especifico': true,
    'descricao': 'Esta espada bastarda magnífica emite uma luz dourada que aquece o entorno. Você pode gastar 3 PM para fazer a espada emitir um clarão que cega todos os inimigos em alcance curto por 1 rodada (Ref CD For ou Des evita).'
  },

  'Espada Sortuda': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Simples',
    'dano': '1d6',
    'danoSecundario': '2',
    'bonus': '2',
    'empunhadura': 'Leve',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'especifico': true,
    'descricao': 'Esta espada curta formidável é cravejada de brilhantes. Você recebe +2 nos testes de resistência e pode gastar 3 PM para rolar novamente um teste recém realizado (apenas uma vez por teste). Se possuir o poder Sortudo, em vez disso seu custo diminui em –1 PM.'
  },

  'Florete do Vendaval': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d6',
    'danoSecundario': '2',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 17,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'especifico': true,
    'descricao': 'Um florete leve formidável de mitral, ornamentado com penas e linhas suaves. Você pode gastar 3 PM para ganhar deslocamento de voo 12m por 2 rodadas. Durante esse tempo, você recebe +5 na Defesa contra ataques à distância.'
  },

  'Florete Fugaz': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d6',
    'danoSecundario': '2',
    'bonus': '2',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 18,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'especifico': true,
    'descricao': 'Este florete formidável tem o cabo e a guarda trabalhados com prata e pedrarias. Quando usa a ação agredir, você pode gastar 1 PM. Se fizer isso e acertar um crítico no turno, pode fazer um ataque adicional contra a mesma criatura.'
  },

  'Lâmina da Luz': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Exótica',
    'dano': '1d10',
    'danoSecundario': '2',
    'bonus': '2',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'especifico': true,
    'descricao': 'Espada bastarda formidável. Você pode gastar uma ação de movimento e 2 PM para erguer a lâmina da luz acima de sua cabeça. Se fizer isso, ela irradia luz brilhante em alcance médio até o fim da cena. Todos os inimigos dentro da luz ficam ofuscados.'
  },

  'Lança Animalesca': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Curto (9m)',
    'categoria': 'Arma Simples',
    'dano': '1d6',
    'danoSecundario': '2',
    'bonus': '2',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'especifico': true,
    'descricao': 'Espinhos e folhas vivas brotam desta lança formidável. Se você usar a habilidade Forma Selvagem, aplica o bônus de +2 em ataque e dano da lança animalesca em suas armas naturais.'
  },

  'Lança da Fênix': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Curto (9m)',
    'categoria': 'Arma Simples',
    'dano': '1d6',
    'danoSecundario': '4 + 1d6',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'bonus': '4',
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'especifico': true,
    'descricao': 'Esta lança flamejante magnífica tem a ponta forjada no formato de uma chama. Sempre que reduz um inimigo a 0 PV, você recupera 10 PV. Além disso, uma vez por cena, caso você seja reduzido a 0 PV, pode gastar 5 PM para renascer como uma fênix. Se fizer isso, você é reerguido com metade de seus PV totais e gera uma explosão que causa 10d6 pontos de dano de fogo em todas as demais criaturas em um raio de 9m.'
  },

  'Língua do Deserto': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d6',
    'danoSecundario': '2',
    'bonus': '2',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 18,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'especifico': true,
    'descricao': 'Cimitarra formidável. Você pode gastar uma ação de movimento e 1 PM para transformar a lâmina dela em chamas até o fim da cena. Nessa condição, o dano da arma aumenta em um passo e passa a ser do tipo fogo. Você pode gastar uma ação de movimento e 2 PM para fazer as chamas brilharem com muita força. Isso deixa os inimigos em alcance curto desprevenidos por uma rodada.'
  },

  'Maça do Terror': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Simples',
    'dano': '1d8',
    'danoSecundario': '2',
    'bonus': '2',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto',
    'equipado': false,
    'especifico': true,
    'descricao': 'Esta maça formidável é feita com um osso e um crânio e permite que você lance a magia Amedrontar (CD For ou Car a sua escolha). Caso já conheça a magia, o custo para lançá-la diminui em –1 PM.'
  },

  'Machado da Natureza': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'danoSecundario': '2',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 19,
    'multiplicador': 3,
    'bonus': '2',
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'especifico': true,
    'descricao': 'Este machado de batalha preciso formidável tem aparência rústica, coberto por musgos e vinhas. Sempre que você faz um acerto crítico com ele, recupera 1d12+1 PV.'
  },

  'Machado do Abismo': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'danoSecundario': '2',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'bonus': '2',
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'especifico': true,
    'descricao': 'Este machado de lâmina dupla é feito de metal negro e emite um leve brilho púrpura. É um machado de batalha macabro formidável. Você pode gastar uma ação de movimento e 3 PM para invocar uma onda de energia abissal. Quando faz isso, criaturas a sua escolha em um raio de 9m sofrem 4d8 pontos de dano de essência e ficam abaladas por 1 rodada (Vontade CD For ou Des reduz o dano à metade e evita a condição).'
  },

  'Machado do Vulcão': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d12',
    'danoSecundario': '2 + 1d6',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 4,
    'bonus': '2',
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'especifico': true,
    'descricao': 'Este machado de guerra maciço flamejante formidável tem textura vítrea, com magma rodopiando em seu interior. Você pode gastar uma ação de movimento e 3 PM para causar uma detonação vulcânica em um quadrado de 3m em alcance médio. Criaturas nessa área sofrem 3d10 pontos de dano de fogo e ficam em chamas (Ref CD For ou Des reduz à metade e evita a condição).'
  },

  'Machado Silvestre': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'danoSecundario': '2',
    'bonus': '2',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'especifico': true,
    'descricao': 'O cabo e a lâmina deste machado de batalha formidável são cobertos de gravuras representando plantas e animais selvagens. Quando você usa o machado silvestre em um ambiente ermo e ao ar livre, causa +1d8 de dano e recebe o poder Trespassar. Caso já possua este poder, pode utilizá-lo sem pagar pontos de mana.'
  },

  'Martelo da Terra': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d10',
    'danoSecundario': '2',
    'bonus': '2',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto',
    'equipado': false,
    'especifico': true,
    'descricao': 'Este martelo de guerra cravejado de gemas formidável de adamante é adornado com cristais brilhantes e gravuras de montanhas. Você pode gastar uma ação de movimento e 3 PM para invocar uma rachadura no solo, que percorre uma linha de 18m. Criaturas nessa área são tragadas pela rachadura de 1,5m de profundidade (Ref CD For ou Des evita). Uma criatura tragada fica caída e vulnerável até sair da rachadura, o que requer uma ação completa.'
  },

  'Martelo do Titã': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'danoSecundario': '2',
    'bonus': '2',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto',
    'equipado': false,
    'especifico': true,
    'descricao': 'Este martelo de guerra formidável, feito de rochas negras e pesadas, tem aparência robusta. Sempre que você faz um acerto crítico com ele, pode gastar 2 PM para empurrar o alvo 6m para trás.'
  },

  'Martelo dos Anões': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'danoSecundario': '2',
    'bonus': '2',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto',
    'equipado': false,
    'especifico': true,
    'descricao': 'Este martelo de guerra formidável é feito de pedra e aço. Quando empunhado por um anão, adquire o encanto arremesso e aumenta seu dano em +1d8 (ou +2d8 se usado contra criaturas Grandes ou maiores).'
  },

  'Punhal das Profundezas': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Curto (9m)',
    'categoria': 'Arma Simples',
    'dano': '1d4',
    'danoSecundario': '2',
    'empunhadura': 'Leve',
    'equipado': false,
    'margemAmeaca': 19,
    'multiplicador': 2,
    'bonus': '2',
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'especifico': true,
    'descricao': 'Uma adaga formidável curva feita de um material escuro e úmido, com cheiro de sal. Quando ataca com este punhal, você pode gastar 1 PM para causar +3d6 pontos de dano de ácido.'
  },

  'Punhal Do Deus da Traição': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Curto (9m)',
    'categoria': 'Arma Simples',
    'dano': '1d4',
    'danoSecundario': '2',
    'bonus': '2',
    'empunhadura': 'Leve',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'especifico': true,
    'descricao': 'Esta adaga assassina formidável venenosa tem lâmina negra e ondulada. Você pode gastar uma ação padrão e 2 PM para transformar o punhal do Deus da Traição em um objeto inofensivo de tamanho similar, como uma colher ou pena. Nenhuma magia é capaz de detectar essa transformação. Transformar o punhal em arma é uma ação livre. Uma vez por rodada, quando ataca, você pode gastar 2 PM. Se fizer isso e acertar o ataque, a vítima fica envenenada, perdendo 1d12 pontos de vida por rodada durante 3 rodadas. Uma arma venenosa verte um líquido verde e viscoso. Além disso, seus dados de dano extra de um ataque furtivo aumentam para d8, e quando faz um Ataque Furtivo, você pode gastar 2 PM. Se fizer isso, pode rolar novamente quaisquer resultados 1 nesses dados de dano extra.'
  },

  'Vingadora Sagrada': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'danoSecundario': '2',
    'bonus': '2',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'especifico': true,
    'descricao': 'Esta espada longa formidável revela todo o seu poder apenas quando empunhada por um paladino. Se você for um paladino, recebe +5 em testes de ataque e rolagens de dano, o custo de seu Golpe Divino é reduzido em –1 PM e você e seus aliados em alcance curto recebem resistência a magia +5.'
  },

// Munições ---------------------------------------

  'Balas': {
    'tipo': 'Munições',
    'quantidade': 20,
    'espaco': 1.0,
    'descricao': 'Uma bolsa com 20 balas (pequenas esferas de chumbo) e pólvora. Recarregar uma pistola ou um mosquete é uma ação padrão.'
  },

  'Bola de Ferro': {
    'tipo': 'Munições',
    'quantidade': 1,
    'espaco': 0.5,
    'descricao': 'Estas esferas metálicas com pólvora são a munição de canhões portáteis. Diferente de outras munições, são vendidas individualmente.'
  },

  'Flechas': {
    'tipo': 'Munições',
    'quantidade': 20,
    'espaco': 1.0,
    'descricao': 'Uma aljava com 20 flechas, hastes de madeira com ponta metálica e penas para estabilizar o voo. Recarregar um arco com uma flecha é uma ação livre.'
  },

  'Flechas Assobiadoras': {
    'tipo': 'Munições',
    'quantidade': 20,
    'espaco': 1.0,
    'descricao': 'Estas flechas simulam o canto de um pássaro quando disparadas. Um grupo pode usar estas flechas para se comunicar à distância (ainda que de forma rudimentar). Além disso, o som distrativo desta flecha permite que ela seja usada para fazer uma finta contra qualquer alvo dentro do alcance dela (normalmente, uma finta só pode ser feita contra alvos em alcance curto).'
  },

  'Flechas de Caça': {
    'tipo': 'Munições',
    'quantidade': 20,
    'espaco': 1.0,
    'descricao': 'Estas flechas possuem cabeças chatas e pesadas, criadas para atordoar presas pequenas em vez de destruí-las completamente, como outros tipos de flechas fariam. Uma flecha de caça causa dano de impacto não letal.'
  },

  'Flechas/Virotes Pesados': {
    'tipo': 'Munições',
    'quantidade': 20,
    'espaco': 1.0,
    'descricao': 'Estas munições são versões de ponta mais pesada e afiada das flechas ou virotes normais. Você sofre –2 em testes de ataque com estas flechas, mas ignora 5 pontos da RD dos alvos.'
  },

  'Pedras': {
    'tipo': 'Munições',
    'quantidade': 20,
    'espaco': 1.0,
    'descricao': 'Um saco de couro com 20 pedras polidas. Recarregar uma funda com uma pedra de qualquer tipo é uma ação de movimento.'
  },

  'Virotes': {
    'tipo': 'Munições',
    'quantidade': 20,
    'espaco': 1.0,
    'descricao': 'Uma aljava com 20 setas de madeira. Recarregar uma besta leve é uma ação de movimento; já recarregar uma besta pesada é uma ação padrão.'
  },

//Armaduras ------------------------------------

  'Armadura Acolchoada': {
    'tipo': 'Armaduras',
    'espaco': 2.0,
    'bonusDefesa': 1,
    'categoria': 'Armadura Leve',
    'penalidadeArmadura': 0,
    'equipado': false,
    'descricao': 'O peitoral desta armadura é feito de couro curtido em óleo fervente, para ficar mais rígido, enquanto as demais partes são feitas de couro flexível.'
  },

  'Armadura Completa': {
    'tipo': 'Armaduras',
    'espaco': 5.0,
    'bonusDefesa': 10,
    'categoria': 'Armadura Pesada',
    'penalidadeArmadura': -5,
    'equipado': false,
    'descricao': 'A mais forte e pesada das armaduras, formada por placas de metal forjadas e encaixadas de modo a cobrir o corpo inteiro. Inclui uma túnica acolchoada para ser usada sob as placas. Correias e fivelas distribuem o peso da armadura pelo corpo inteiro. Esta armadura precisa ser feita sob medida para cada usuário; um ferreiro cobra T\$ 200 para adaptar uma armadura completa a um novo usuário.'
  },

  'Armadura de Chumbo': {
    'tipo': 'Armaduras',
    'espaco': 5.0,
    'bonusDefesa': 7,
    'categoria': 'Armadura Pesada',
    'penalidadeArmadura': -5,
    'equipado': false,
    'descricao': 'Esta armadura extremamente pesada e desajeitada faz o usuário parecer mais uma estátua do que um cavaleiro... No entanto, é a preferida de alguns infelizes que já sofreram nas mãos de arcanistas. Uma armadura de chumbo é mais pesada e incômoda do que uma armadura completa, sem oferecer a mesma proteção. No entanto, fornece redução de dano 2/mundano e resistência a magia +2, cumulativo com outros efeitos de itens.'
  },

  'Armadura de Couro': {
    'tipo': 'Armaduras',
    'espaco': 2.0,
    'bonusDefesa': 2,
    'categoria': 'Armadura Leve',
    'penalidadeArmadura': 0,
    'equipado': false,
    'descricao': 'Uma túnica almofadada feita em linho ou lã. É a armadura mais leve, mas protege todo o corpo, fornecendo +2 em Fortitude.'
  },

  'Armadura de Engenhoqueiro Goblin': {
    'tipo': 'Armaduras',
    'espaco': 2.0,
    'bonusDefesa': 3,
    'categoria': 'Armadura Leve',
    'penalidadeArmadura': -2,
    'equipado': false,
    'descricao': 'Uma armadura de engenhoqueiro goblin recobre o corpo inteiro e é feita de pedaços desencontrados de couro, rebites e até cota de malha. Mas essa base logo fica enterrada sob camadas sucessivas de objetos, pois a armadura possui incontáveis ganchos, bolsos, tiras, prendedores e outros lugares para guardar ou pendurar itens. Você pode levar até 2 espaços em itens guardados na armadura, em vez de em sua carga normal. Além disso, pode levar até mais 8 espaços dessa forma (para um total de 10), mas se fizer isso, sua penalidade de armadura aumenta em –1 para cada espaço extra (indo até –10). Por ser feita especialmente para engenhoqueiros, esta armadura não aplica sua penalidade em testes para ativar engenhocas. Por outro lado, por sua natureza enjambrada, ela não pode ter sua penalidade reduzida por quaisquer efeitos (como a melhoria ajustada) e causa –5 em testes de Furtividade.'
  },

  'Armadura de Folhas': {
    'tipo': 'Armaduras',
    'espaco': 2.0,
    'bonusDefesa': 2,
    'categoria': 'Armadura Leve',
    'penalidadeArmadura': 0,
    'equipado': false,
    'descricao': 'Esta armadura é um traje de tecido leve sobre o qual são costuradas várias camadas de folhas especialmente preparadas com óleos naturais. É uma armadura leve que fornece pouca defesa, mas permite que o usuário se mantenha conectado com as forças da natureza. Se for treinado em Sobrevivência, você recebe +2 PM com esta armadura (somente após 1 dia de uso), cumulativo com outros efeitos de itens.'
  },

  'Armadura de Hussardo Alado': {
    'tipo': 'Armaduras',
    'espaco': 5.0,
    'bonusDefesa': 10,
    'categoria': 'Armadura Pesada',
    'penalidadeArmadura': -6,
    'equipado': false,
    'descricao': 'Uma armadura de hussardo alado é uma armadura completa com um adicional: duas hastes longas nas costas, cobertas de penas, que parecem asas! Quando você avança a galope, as “asas” zunem ao vento, criando um som desconcertante e amedrontador. Quando faz uma investida montada, você pode fazer um teste de Intimidação para assustar o alvo de sua investida. Esse efeito só funciona uma vez por cena com cada oponente.'
  },

  'Armadura de Justa': {
    'tipo': 'Armaduras',
    'espaco': 5.0,
    'bonusDefesa': 9,
    'categoria': 'Armadura Pesada',
    'penalidadeArmadura': -5,
    'equipado': false,
    'descricao': 'Esta meia armadura é feita especialmente para ser usada por cavaleiros em justas. Assim, é toda feita de placas de metal, bastante adornada, e tem aparência aristocrática e tradicional. Seu grande diferencial, contudo, é a proteção extra no lado do peito do usuário que provavelmente será atingido pela lança do oponente — o lado em que ele próprio não empunha sua lança. A armadura de justa fornece +5 em testes para resistir a ser derrubado enquanto montado (cumulativo com outros efeitos de itens) e, contra armas de perfuração, seu bônus na Defesa aumenta em +2. Contudo, devido a seu peso e estrutura, sua penalidade de armadura aumenta em 2 se você não estiver montado.'
  },

  'Armadura de Pedra': {
    'tipo': 'Armaduras',
    'espaco': 5.0,
    'bonusDefesa': 12,
    'categoria': 'Armadura Pesada',
    'penalidadeArmadura': -5,
    'equipado': false,
    'descricao': 'Além de sua defesa elevada, uma armadura de pedra fornece redução de dano 2 (cumulativo com outros efeitos de itens). Contudo, toda essa proteção tem um custo: seu deslocamento é reduzido pela metade por essa armadura pesada, em vez de em 3m. A armadura de pedra não pode receber a melhoria material especial.'
  },

  'Armadura Sensual': {
    'tipo': 'Armaduras',
    'espaco': 2.0,
    'bonusDefesa': 1,
    'categoria': 'Armadura Leve',
    'penalidadeArmadura': 0,
    'equipado': false,
    'descricao': 'Uma armadura sensual é feita de pedaços (minúsculos) de cota de malha, (pouquíssimas) escamas ou tiras (extremamente finas) de metal. A armadura sensual não oferece muita proteção, mas permite usar o poder Atraente. Se você já tiver esse poder, em vez disso o bônus fornecido por ele aumenta para +5.'
  },

  'Brigantina': {
    'tipo': 'Armaduras',
    'espaco': 5.0,
    'bonusDefesa': 5,
    'categoria': 'Armadura Pesada',
    'penalidadeArmadura': -2,
    'equipado': false,
    'descricao': 'Também chamada de “brigandina”, esta armadura é uma opção para combatentes que não podem comprar armaduras de placas. À primeira vista, a brigantina só tem vantagens — feita de uma vestimenta de couro com pequenas placas metálicas rebitadas, é mais flexível que armaduras metálicas comuns, ainda fornecendo a proteção do aço. Contudo, a brigantina tem um defeito: embora as múltiplas pe- quenas placas protejam bem contra armas de corte e impacto, é fácil para uma arma de perfuração penetrar entre elas. Contra armas de perfuração, o bônus na Defesa de uma brigantina diminui em –2.'
  },

  'Brunea': {
    'tipo': 'Armaduras',
    'espaco': 5.0,
    'bonusDefesa': 5,
    'categoria': 'Armadura Pesada',
    'penalidadeArmadura': -2,
    'equipado': false,
    'descricao': 'Colete de couro coberto com plaquetas de metal sobrepostas, como escamas de um peixe.'
  },

  'Cota de Moedas': {
    'tipo': 'Armaduras',
    'espaco': 2.0,
    'bonusDefesa': 4,
    'categoria': 'Armadura Leve',
    'penalidadeArmadura': -3,
    'equipado': false,
    'descricao': 'O cúmulo da ostentação, esta armadura se assemelha a uma brunea, com um diferencial — em vez de discos metálicos, a malha é formada por moedas entrelaçados! Você recebe +2 em Diplomacia (cumulativo com melhorias da armadura). O mestre pode mudar o bônus para uma penalidade de –2 contra pessoas que desprezam ostentação.'
  },

  'Cota Fora da Lei': {
    'tipo': 'Armaduras',
    'espaco': 2.0,
    'bonusDefesa': 5,
    'categoria': 'Armadura Leve',
    'penalidadeArmadura': -5,
    'equipado': false,
    'descricao': 'A forma arredondada da armadura e as ranhuras em sua superfície redirecionam projéteis, tornando-a ideal para proteger o usuário contra balas e flechas. Muito útil quando todos ao seu redor levam pistolas na cintura! Contra armas de disparo, o bônus na Defesa de um colete fora da lei aumenta em +2.'
  },

  'Cota de Malha': {
    'tipo': 'Armaduras',
    'espaco': 5.0,
    'bonusDefesa': 6,
    'categoria': 'Armadura Pesada',
    'penalidadeArmadura': -2,
    'equipado': false,
    'descricao': 'Longa veste de anéis metálicos interligados, formando uma malha flexível e resistente, que vai até os joelhos.'
  },

  'Couraça': {
    'tipo': 'Armaduras',
    'espaco': 2.0,
    'bonusDefesa': 5,
    'categoria': 'Armadura Leve',
    'penalidadeArmadura': -4,
    'equipado': false,
    'descricao': 'A mais robusta das armaduras leves, formada por uma placa metálica que protege o peito e as costas, presa sobre um casaco de couro.'
  },

  'Couro Batido': {
    'tipo': 'Armaduras',
    'espaco': 2.0,
    'bonusDefesa': 3,
    'categoria': 'Armadura Leve',
    'penalidadeArmadura': -1,
    'equipado': false,
    'descricao': 'Versão mais pesada da armadura de couro, reforçada com rebites de metal.'
  },

  'Gibão de Peles': {
    'tipo': 'Armaduras',
    'espaco': 2.0,
    'bonusDefesa': 4,
    'categoria': 'Armadura Leve',
    'penalidadeArmadura': -3,
    'equipado': false,
    'descricao': 'Armadura é formada por várias camadas de peles e couro de animais.'
  },

  'Loriga Segmentada': {
    'tipo': 'Armaduras',
    'espaco': 5.0,
    'bonusDefesa': 7,
    'categoria': 'Armadura Pesada',
    'penalidadeArmadura': -3,
    'equipado': false,
    'descricao': 'Composta por tiras horizontais de metal.'
  },

  'Meia Armadura': {
    'tipo': 'Armaduras',
    'espaco': 5.0,
    'bonusDefesa': 8,
    'categoria': 'Armadura Pesada',
    'penalidadeArmadura': -4,
    'equipado': false,
    'descricao': 'Uma cota de malha reforçada com placas de metal.'
  },

  'Armadura da Luz': {
    'tipo': 'Armaduras',
    'espaco': 5.0,
    'bonusDefesa': 15,
    'categoria': 'Armadura Pesada',
    'penalidadeArmadura': -6,
    'equipado': false,
    'especifico': true,
    'descricao': 'Esta armadura completa banhada a ouro reforçada guardiã zelosa possui o símbolo do Deus da Justiça gravado no peitoral. Se você possuir um código de conduta (de honra, do herói...) ou for devoto de uma divindade que canaliza apenas energia positiva, recebe redução de dano igual ao seu Carisma. Também fornece +2 em Diplomacia (O mestre pode mudar o bônus para uma penalidade de –2 contra pessoas que desprezam ostentação. Além disso, pode atrair a cobiça de ladrões. (Banhado a Ouro). Uma vez por rodada, se um aliado adjacente for alvo de um ataque, você pode gastar 1 PM para se tornar o alvo do ataque, que então é resolvido normalmente. (Zeloso).'
  },

  'Armadura das Sombras Profundas': {
    'tipo': 'Armaduras',
    'espaco': 5.0,
    'bonusDefesa': 8,
    'categoria': 'Armadura Pesada',
    'penalidadeArmadura': 0,
    'equipado': false,
    'especifico': true,
    'descricao': 'Esta cota de malha sob medida defensora sombria negra e translúcida parece feita de pura escuridão. Você recebe redução de luz 10 e pode lançar Invisibilidade. Caso já conheça essa magia, o custo para lançá-la diminui em –1 PM.'
  },

  'Armadura do Dragão Ancião': {
    'tipo': 'Armaduras',
    'espaco': 5.0,
    'bonusDefesa': 14,
    'categoria': 'Armadura Pesada',
    'penalidadeArmadura': -5,
    'equipado': false,
    'especifico': true,
    'descricao': 'Esta armadura completa guardiã invulnerável feita de escamas douradas iridescentes é incrivelmente resistente. Você recebe redução de eletricidade, fogo e frio 10. Além disso, enquanto estiver com menos da metade dos seus pontos de vida, você pode emitir um rugido dracônico idêntico ao efeito de um item assustador (Tormenta20, p. 338).'
  },

  'Armadura do Inverno Perene': {
    'tipo': 'Armaduras',
    'espaco': 2.0,
    'bonusDefesa': 7,
    'categoria': 'Armadura Leve',
    'penalidadeArmadura': -4,
    'equipado': false,
    'especifico': true,
    'descricao': 'Esta couraça defensora gélida de gelo eterno é coberta por névoa gelada. Quando você usa a habilidade ativada do encanto gélido, recebe 20 PV (em vez de 10). Além disso, pode lançar Área Escorregadia (CD Sab) como uma ação de movimento — o efeito assume a forma de uma fina camada de gelo escorregadio. Caso já conheça essa magia, o custo para lançá-la diminui em –1 PM.'
  },

  'Armadura dos Espíritos': {
    'tipo': 'Armaduras',
    'espaco': 4.0,
    'bonusDefesa': 13,
    'categoria': 'Armadura Leve',
    'penalidadeArmadura': -3,
    'equipado': false,
    'especifico': true,
    'descricao': 'Composta de placas impossivelmente leves, essa meia armadura reforçada guardiã de mitral existe apenas na posse de valorosos heróis presenteados pelos celestiais. Ela conta como uma armadura leve para fins de aplicar sua Destreza na Defesa e para uso de habilidades que normalmente não podem ser usadas com armadura pesada (como Escaramuça e Evasão).'
  },

  'Baluarte Anão': {
    'tipo': 'Armaduras',
    'espaco': 5.0,
    'bonusDefesa': 13,
    'categoria': 'Armadura Pesada',
    'penalidadeArmadura': -6,
    'equipado': false,
    'especifico': true,
    'descricao': 'Esta armadura completa reforçada defensora de adamante fornece proteção sem igual. Fornece redução de dano 5 (Adamante). Se você não se deslocar em seu turno, a RD que ela fornece aumenta para 10 até seu próximo turno.'
  },

  'Carapaça Demoníaca': {
    'tipo': 'Armaduras',
    'espaco': 5.0,
    'bonusDefesa': 15,
    'categoria': 'Armadura Pesada',
    'penalidadeArmadura': -6,
    'equipado': false,
    'especifico': true,
    'descricao': 'Esta armadura completa macabra reforçada guardiã é forjada para fazer com que o usuário pareça um demônio — o elmo tem o formato de uma cabeça demoníaca com chifres e o usuário enxerga através da boca aberta e repleta de dentes. Essa aparência assustadora fornece +2 em Intimidação, mas impõe uma penalidade de –2 em Diplomacia. (Macabro). Se você for devoto de uma divindade que canaliza apenas energia negativa, os seus ataques corpo a corpo causam +1d8 de dano de trevas.'
  },

  'Cota da Serpente Marinha': {
    'tipo': 'Armaduras',
    'espaco': 5.0,
    'bonusDefesa': 10,
    'categoria': 'Armadura Pesada',
    'penalidadeArmadura': -1,
    'equipado': false,
    'especifico': true,
    'descricao': 'Esta cota de malha ajustada guardiã azul-esverdeada é feita com escamas de monstros marinhos. Você recebe deslocamento de natação 12m e pode lançar Sopro das Uivantes (CD Sab). Caso já conheça essa magia, o custo para lançá-la diminui em –1 PM.'
  },

  'Cota Élfica': {
    'tipo': 'Armaduras',
    'espaco': 4.0,
    'bonusDefesa': 8,
    'categoria': 'Armadura Pesada',
    'penalidadeArmadura': 0,
    'equipado': false,
    'especifico': true,
    'descricao': 'Composta de anéis finíssimos, esta cota de malha defensora de mitral parece ser feita de seda. Ela permite que você aplique sua Destreza na Defesa como se fosse uma armadura leve.'
  },

  'Couraça do Comando': {
    'tipo': 'Armaduras',
    'espaco': 2.0,
    'bonusDefesa': 7,
    'categoria': 'Armadura Leve',
    'penalidadeArmadura': -2,
    'equipado': false,
    'especifico': true,
    'descricao': 'Esta couraça banhada a ouro sob medida defensora irradia uma aura de autoridade. Você recebe +1 em Carisma. Se usar o poder Comandar, o bônus fornecido aumenta para +2. Fornece +2 em Diplomacia. O mestre pode mudar o bônus para uma penalidade de –2 contra pessoas que desprezam ostentação. Além disso, pode atrair a cobiça de ladrões. (Banhado a Ouro).'
  },

  'Couraça do Guardião Celeste': {
    'tipo': 'Armaduras',
    'espaco': 2.0,
    'bonusDefesa': 7,
    'categoria': 'Armadura Leve',
    'penalidadeArmadura': -4,
    'equipado': false,
    'especifico': true,
    'descricao': 'Esta couraça banhada a ouro defensora protetora é adornada com asas douradas no peitoral e nas ombreiras. Você recebe +1 em Carisma (somente após um dia de uso) e seus efeitos de cura de luz curam +1 PV por dado de cura.'
  },

  'Couro de Monstro': {
    'tipo': 'Armaduras',
    'espaco': 2.0,
    'bonusDefesa': 6,
    'categoria': 'Armadura Leve',
    'penalidadeArmadura': -3,
    'equipado': false,
    'especifico': true,
    'descricao': 'Gibão de peles defensor é feito do couro de monstros, como basiliscos e serpes. Se você usar o poder Ataque Poderoso ou fizer uma investida, recebe um bônus de +2d6 nas rolagens de dano.'
  },

  'Loriga do Centurião': {
    'tipo': 'Armaduras',
    'espaco': 5.0,
    'bonusDefesa': 9,
    'categoria': 'Armadura Pesada',
    'penalidadeArmadura': -3,
    'equipado': false,
    'especifico': true,
    'descricao': 'Esta loriga segmentada defensora é dourada com detalhes em vermelho e possui o símbolo do antigo Deus da Força, gravado no peitoral. Se estiver liderando uma ou mais criaturas (em termos de jogo, se estiver usando o poder Comandar ou similar), seus ataques corpo a corpo causam +2d6 de fogo.'
  },

  'Manto da Noite': {
    'tipo': 'Armaduras',
    'espaco': 2.0,
    'bonusDefesa': 5,
    'categoria': 'Armadura Leve',
    'penalidadeArmadura': 0,
    'equipado': false,
    'especifico': true,
    'descricao': 'Este couro batido ajustado defensor sombrio é negro com partes metálicas foscas. Quando usa esta armadura, você não sofre penalidade em testes de Furtividade por se mover em seu deslocamento normal e a penalidade que você sofre em testes de Furtividade por atacar diminui para –10. Você recebe +5 em Furtividade e ignora a penalidade de armadura do item para testes dessa perícia. (Sombrio).'
  },

// Escudos --------------------------------------

  'Broquel': {
    'tipo': 'Escudos',
    'espaco': 0.5,
    'bonusDefesa': 0,
    'penalidadeArmadura': -1,
    'dano': '1d4',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'tipoDano': 'Impacto',
    'equipado': false,
    'descricao': 'Este escudo parece pequeno demais para ter qualquer uso, protegendo apenas a mão e o pulso (o que impede o uso dessa mão). Contudo, ele não é como outros escudos: em vez de atuar como uma barreira fixa entre o usuário e seus inimigos, ajuda a bloquear os ataques contra ele. Você não recebe o bônus na Defesa por um broquel, como normal. Em vez disso, uma vez por rodada, quando é atingido por um ataque, você pode fazer um teste de ataque corpo a corpo. Para cada 10 pontos do resultado desse teste, você reduz o dano sofrido em 2 pontos. Um broquel pode ser usado para atacar como um escudo leve.'
  },

  'Escudo de Vime': {
    'tipo': 'Escudos',
    'espaco': 2.0,
    'bonusDefesa': 2,
    'penalidadeArmadura': -2,
    'equipado': false,
    'descricao': 'Este escudo é grande e desajeitado, mas extremamente leve devido a seu material. Parece não proteger muito, pois existem pequenas “falhas” entre as fibras de vime. À primeira vista, apenas um louco usaria este tipo de proteção — mas, justamente por ser leve, volumoso e com uma trama aberta, pode ser movido com facilidade para confundir os inimigos. Não é preso ao braço, mas precisa ser empunhado com as duas mãos, impedindo que você empunhe uma arma ou qualquer outro item (um parceiro capaz de empunhar escudos pode segurar o escudo para você, mas não poderá fornecer seus benefícios enquanto faz isso) e é muito desajeitado para ser empunhado montado ou usado para atacar. Além de seus bônus na Defesa, o escudo de vime fornece camuflagem leve. Além disso, em seu turno, se estiver usando o escudo, você pode escolher um aliado adjacente. Se fizer isso, fornece seu bônus na Defesa e camuflagem a ele. Contudo, caso você ou o aliado sofram um acerto crítico, o escudo é destruído.'
  },

  'Escudo Leve': {
    'tipo': 'Escudos',
    'espaco': 1.0,
    'bonusDefesa': 1,
    'penalidadeArmadura': -1,
    'dano': '1d4',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'tipoDano': 'Impacto',
    'equipado': false,
    'descricao': 'Tipicamente feito de madeira, este escudo é amarrado no antebraço, deixando a mão livre. Você pode carregar um objeto na mão que empunha o escudo, mas não manusear uma arma.'
  },

  'Escudo Pesado': {
    'tipo': 'Escudos',
    'espaco': 2.0,
    'bonusDefesa': 2,
    'penalidadeArmadura': -2,
    'dano': '1d6',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'tipoDano': 'Impacto',
    'equipado': false,
    'descricao': 'Normalmente feito de aço, este escudo é preso ao antebraço e também deve ser empunhado com firmeza, impedindo o usuário de usar aquela mão.'
  },

  'Escudo Torre': {
    'tipo': 'Escudos',
    'espaco': 2.0,
    'bonusDefesa': 2,
    'penalidadeArmadura': -4,
    'equipado': false,
    'descricao': 'Este escudo grande e retangular é feito de madeira e reforçado com aço e couro. É preso ao antebraço como um escudo pesado mas, devido a seu tamanho, não pode ser usado para atacar, ou por um personagem montado. Você pode gastar uma ação de movimento para tirar o escudo e fixá-lo chão, transformando-o em uma barreira que pode fornecer cobertura leve (conforme o normal para cobertura; veja Tormenta20, p. 239). Recolocar o escudo, desafixando-o do chão, também é uma ação de movimento.'
  },

  'Sagna': {
    'tipo': 'Escudos',
    'espaco': 2.0,
    'bonusDefesa': 2,
    'penalidadeArmadura': -3,
    'dano': '1d6',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'tipoDano': 'Impacto',
    'equipado': false,
    'descricao': 'Este grande escudo de madeira também pode ser usado para deslizar pelas ondas. Enquanto você o usa dessa forma, a penalidade de armadura deste escudo e de sua armadura para natação não são aplicadas. Além disso, quando passa em um teste para natação, você avança seu deslocamento normal (em vez de metade); se você já tiver deslocamento de natação, em vez disso ele aumenta em +3m. Um sagna pode ser usado para atacar como um escudo pesado.'
  },

  'Escudo da Ira Vulcânica': {
    'tipo': 'Escudos',
    'espaco': 2.0,
    'bonusDefesa': 6,
    'penalidadeArmadura': -2,
    'dano': '1d6',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'tipoDano': 'Impacto',
    'equipado': false,
    'especifico': true,
    'descricao': 'Feito de rocha vulcânica e gravado com runas de magma, este escudo pesado guardião fornece redução de fogo 10 e permite que você lance Explosão de Chamas como uma ação de movimento (Ref CD Car; se já puder lançar essa magia, sua área é dobrada).'
  },

  'Escudo da Luz Estelar': {
    'tipo': 'Escudos',
    'espaco': 1.0,
    'bonusDefesa': 3,
    'penalidadeArmadura': -1,
    'dano': '1d4',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'tipoDano': 'Impacto',
    'equipado': false,
    'especifico': true,
    'descricao': 'Este escudo leve defensor parece feito de cristal e brilha com a luz das estrelas. Você recebe +5 em Percepção. Além disso, pode lançar Luz e usar seus aprimoramentos como se tivesse acesso aos mesmos círculos de magia que um arcanista de seu nível (CD Int). Caso já conheça essa magia, o custo para lançá-la diminui em –1 PM.'
  },

  'Escudo da Natureza Viva': {
    'tipo': 'Escudos',
    'espaco': 1.0,
    'bonusDefesa': 3,
    'penalidadeArmadura': -1,
    'dano': '1d4',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'tipoDano': 'Impacto',
    'equipado': false,
    'especifico': true,
    'descricao': 'Este escudo leve defensor de madeira Tollon é feito de madeira viva e constantemente floresce com plantas. Você recebe +2 em Fortitude e pode lançar Curar Ferimentos (CD Sab). Caso já conheça essa magia, o custo para lançá-la diminui em –1 PM.'
  },

  'Escudo do Deus do Sol': {
    'tipo': 'Escudos',
    'espaco': 2.0,
    'bonusDefesa': 6,
    'penalidadeArmadura': -2,
    'dano': '1d6',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'tipoDano': 'Impacto',
    'equipado': false,
    'especifico': true,
    'descricao': 'Este escudo pesado guardião é forjado na forma de um sol estilizado. Você pode gastar uma ação padrão e 10 PM para fazê-lo emitir uma luz brilhante e quente num cone com alcance curto. A luz gera os efeitos da magia Visão da Verdade e causa 6d6 pontos de dano de fogo em todos os seus inimigos (mortos-vivos e criaturas vulneráveis a luz solar sofrem 6d8 pontos de dano). Você pode gastar 1 PM no início de cada um de seus turnos para manter a luz.'
  },

  'Escudo do Conjurador': {
    'tipo': 'Escudos',
    'espaco': 1.0,
    'bonusDefesa': 3,
    'penalidadeArmadura': -1,
    'dano': '1d4',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'tipoDano': 'Impacto',
    'equipado': false,
    'especifico': true,
    'descricao': 'Este escudo leve defensor tem uma pequena tira de couro na parte interna, sobre a qual um conjurador pode lançar uma magia. A magia não surte efeito na hora; em vez disso, fica inscrita na tira. A tira pode então ser lida como um pergaminho, descarregando a magia em seus alvos/área. Uma vez que a magia seja descarregada, outra pode ser armazenada.'
  },

  'Escudo do Eclipse': {
    'tipo': 'Escudos',
    'espaco': 2.0,
    'bonusDefesa': 4,
    'penalidadeArmadura': -2,
    'dano': '1d6',
    'danoSecundario': '1d8',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'tipoDano': 'Impacto',
    'equipado': false,
    'especifico': true,
    'descricao': 'Este escudo pesado defensor é completamente negro e parece absorver a luz. Ele fornece redução de trevas 10 e causa +1d8 de dano de trevas num ataque. Além disso, você pode gastar uma ação de movimento e 2 PM para lançar Escuridão.'
  },

  'Escudo do Grifo': {
    'tipo': 'Escudos',
    'espaco': 2.0,
    'bonusDefesa': 4,
    'penalidadeArmadura': -2,
    'dano': '1d6',
    'danoSecundario': '1d8',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'tipoDano': 'Impacto',
    'equipado': false,
    'especifico': true,
    'descricao': 'Este escudo pesado defensor é forjado no formato de uma asa gigante. Você recebe redução de dano 10 contra ataques à distância e pode lançar Sopro das Uivantes (CD Sab). Caso já conheça essa magia, o custo para lançá-la diminui em –1 PM.'
  },

  'Escudo do Trovão': {
    'tipo': 'Escudos',
    'espaco': 2.0,
    'bonusDefesa': 6,
    'penalidadeArmadura': 0,
    'dano': '1d6',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'tipoDano': 'Impacto',
    'equipado': false,
    'especifico': true,
    'descricao': 'Este escudo pesado guardião de mitral é decorado com raios em alto-relevo. Sempre que você sofre dano de um ataque corpo a corpo, pode gastar 2 PM para liberar um estrondo sônico que empurra inimigos adjacentes 3m para trás (Fort CD Car evita).'
  },

  'Escudo Espinhoso': {
    'tipo': 'Escudos',
    'espaco': 2.0,
    'bonusDefesa': 4,
    'penalidadeArmadura': -2,
    'dano': '1d6',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'tipoDano': 'Impacto',
    'equipado': false,
    'especifico': true,
    'descricao': 'Este escudo pesado defensor é coberto de espinhos. Você pode gastar uma ação de movimento e 2 PM para disparar um espinho em um alvo em alcance curto. O espinho acerta automaticamente e causa 1d10+2 pontos de dano de perfuração.'
  },

  'Escudo do Leão': {
    'tipo': 'Escudos',
    'espaco': 2.0,
    'bonusDefesa': 4,
    'penalidadeArmadura': -2,
    'dano': '1d6',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'tipoDano': 'Impacto',
    'equipado': false,
    'especifico': true,
    'descricao': 'Este escudo pesado defensor é forjado como uma cabeça de leão rugindo. Uma vez por rodada, você pode gastar 2 PM para fazer a cabeça criar vida e morder uma criatura adjacente. A mordida acerta automaticamente e causa 2d6+2 pontos de dano de perfuração.'
  },

// Acessórios -------------------------------------

  'Algibeira Mordedora': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Quando uma criatura faz um teste de Ladinagem para punga contra você, sofre 6d6 pontos de dano de corte e fica agarrada pela algibeira. Para se soltar, a criatura precisa gastar uma ação padrão e passar em um teste de Acrobacia (CD do item) — você pode liberar a criatura proferindo uma palavra de comando (uma ação livre).'
  },

  'Algibeira Provedora': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Você pode gastar uma ação completa para enfiar sua mão na algibeira e procurar por um item mundano não superior que ocupe até 1 espaço. Role 1d20. Se rolar 6 ou mais, você encontra o item. Ele dura até se afastar a mais de 9m de você ou até você procurar outro item. Se rolar 5 ou menos, você sai de mãos vazias e a algibeira perde seus poderes por 1 dia. Se rolar 1 natural, a algibeira cria dentes, lhe dá uma mordida (causando 4d6 pontos de dano de corte) e desaparece em uma nuvem de purpurina!'
  },

  'Ampulheta da Harmonia Temporal': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Uma ampulheta dourada com areia prateada que parece flutuar em ciclos irregulares. Quando invertida, permite que você manipule levemente o fluxo do tempo ao redor, desacelerando ou acelerando pequenos eventos. Uma vez por dia, você pode realizar uma tarefa que normalmente consome de 1 minuto a 1 hora como uma ação completa.'
  },

  'Amuleto da Robustez': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este disco com corrente de ouro é usado como um colar. Você recebe +2 em Constituição (somente após um dia de uso).'
  },

  'Amuleto da Visão Etérea': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este amuleto de cristal translúcido é preso a uma corrente de prata e brilha quando exposto à luz. Você recebe resistência a ilusões +5 e pode lançar Visão Mística. Caso já conheça essa magia, pode lançá-la como uma ação livre.'
  },

  'Amuleto do Amparo': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este medalhão forjado em prata traz a figura de uma mão aberta. Quando você faz um teste para ajudar, o bônus que fornece aumenta em +2.'
  },

  'Anel da Beleza Ilusória': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este anel de ouro contém uma gema que reflete a luz de maneira incomum. Enquanto estiver vestindo este anel, você aparenta ser mais belo — não apenas conforme os padrões estéticos de seu povo ou raça, mas também de acordo com as preferências de cada observador. Você recebe +5 em testes de perícias baseadas em Carisma, exceto Intimidação, e pode lançar Enfeitiçar. Se já puder lançar essa magia, seu custo diminui em –1 PM.'
  },

  'Anel da Chama Dançante': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Um anel de ouro com uma pequena chama mágica viva que nunca se apaga. A chama mágica — na verdade um pequeno elemental — atua como um parceiro vigilante veterano e permite que você lance Controlar Fogo (se já puder lançar essa magia, seu custo diminui em –1 PM).'
  },

  'Anel da Energia': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Você recebe +5 PM (somente após um dia de uso).'
  },

  'Anel da Liberdade': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Forjado em ouro, este anel é uma relíquia da Igreja do Deus da Ambição . Você fica permanentemente sob efeito de Libertação.'
  },

  'Anel da Proteção': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este anel desvia ataques contra seu usuário. Você recebe +2 de Defesa.'
  },

  'Anel da Proteção Mental': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este anel de platina contém uma pequena pedra lunar que brilha suavemente. Você recebe resistência a efeitos mentais +5.'
  },

  'Anel da Regeneração': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Você recebe Cura Acelerada 5 (somente após um dia de uso).'
  },

  'Anel da Vitalidade': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Você recebe +10 PV (somente após um dia de uso).'
  },

  'Anel de Invisibilidade': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Ao colocar este anel de prata, você fica sob efeito de Invisibilidade. O efeito termina se você fizer um ataque ou lançar uma magia ofensiva, mas você pode tirar e recolocar o anel (uma ação padrão) para que ele volte a funcionar.'
  },

  'Anel de Telecinesia': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Você pode lançar Telecinesia (CD Int). Caso já conheça a magia, o custo para lançá-la diminui em –1 PM.'
  },

  'Anel do Escudo Mental': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Você recebe imunidade a magias de adivinhação.'
  },

  'Anel do Pacto Oneroso': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'O anel permite lançar uma magia divina de até 4° círculo a sua escolha, sem custo em PM. Contudo, para cada utilização, você deve realizar uma penitência ou busca determinada pelo mestre. Você não pode lançar uma nova magia até que a penitência pela magia anterior tenha sido cumprida.'
  },

  'Anel do Sustento': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Você não precisa comer ou beber e precisa dormir apenas duas horas por noite para descansar. Os efeitos do anel só se ativam após uma semana de uso.'
  },

  'Anel Refletor': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este aro de platina é poderoso contra conjuradores. Uma vez por rodada, quando você é alvo de uma magia, pode gastar PM igual ao custo dela para refleti-la de volta ao seu conjurador. As características da magia (efeitos, CD...) se mantêm, mas você toma qualquer decisão exigida por ela.'
  },

  'Bainha Mágica': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Esta bainha de couro curtido e prata muda de tamanho para acomodar qualquer arma corpo a corpo. Você pode lançar Arma Mágica em qualquer arma na bainha sem pagar seu custo em PM.'
  },

  'Bastão da Grande Harmonia': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este bastão de madeira de carvalho é gravado com símbolos antigos e irregulares que irradiam uma energia suave. Você pode gastar uma ação padrão e 3 PM para gerar um pulso de energia tranquilizante em um raio de 9m. Outras criaturas nessa área devem fazer um teste de Vontade (CD Sab); aquelas que falharem largam quaisquer armas que estejam empunhando e ficam pasmas por 1 rodada (apenas uma vez por cena). Além disso, você pode lançar Guardião Divino. Se já puder lançar essa magia, seu custo diminui em –1 PM.'
  },

  'Bastão do Sonhador': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este bastão longo e esquelético possui uma gema cintilante na ponta e permite que você entre nos sonhos de uma pessoa adormecida. Em termos de jogo, você pode lançar Sonho. Se já puder lançar essa magia, uma vez por mês pode entregar um item para a pessoa ou roubar um item de posse dela. No primeiro caso, quando a pessoa acordar, estará com o item na vida real. No segundo, você precisa fazer um teste de Vontade oposto contra a pessoa. Se você vencer, quando sair do sonho estará com o item dela.'
  },

  'Berço das Fadas': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este saco de dormir mágico é feito de tecido macio e aveludado, em um tom de azul profundo que lembra o céu noturno. Mesmo ao relento e sem um acampamento, oferece condição de descanso confortável. Além disso, enquanto está no saco de dormir, você é considerado sob efeito da magia Suporte Ambiental.'
  },

  'Bola de Cristal': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Esta pequena esfera revela pessoas e lugares distantes. Olhar através dela é uma ação completa e gera a magia Vidência (CD Sab).'
  },

  'Botas Aladas': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Você pode gastar 2 PM para fazer asas brotarem dos calcanhares destas botas e receber deslocamento de voo 12m por uma rodada. Você pode gastar 1 PM no início de cada um de seus turnos para manter esse efeito.'
  },

  'Botas do Andarilho das Sombras': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Estas botas de couro escuro são incrivelmente silenciosas, permitindo ao usuário se mover sem emitir sons. Você recebe +5 em testes de Furtividade realizados em ambientes urbanos ou escuros. Além disso, uma vez por dia, você pode lançar Salto Dimensional — mas apenas se existir no destino uma sombra de tamanho suficiente para sua passagem.'
  },

  'Botas Velozes': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Você recebe +3m em seu deslocamento e pode lançar Velocidade (apenas sobre você mesmo).'
  },

  'Braçadeiras da Força do Colosso': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Estas braçadeiras de ferro negro são incrivelmente pesadas, mas fornecem um aumento massivo na força física do portador. Você recebe +4 em Força (somente após um dia de uso). Além disso, uma vez por cena, pode gastar 5 PM para aumentar esse bônus para +8 por 1 rodada.'
  },

  'Braçadeiras do Arqueiro': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Você recebe +2 em rolagens de dano com armas de ataque à distância (cumulativo com outros itens).'
  },

  'Bracelete do Coração Vivaz': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este bracelete de ouro adornado com um coração fornece +10 PV (somente após um dia de uso). Além disso, quando você é reduzido a 0 PV ou menos, pode gastar 2 PM para curar 2d8+2 PV por luz.'
  },

  'Braceletes da Amizade Intensa': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Estes dois braceletes de prata são gravados com símbolos antigos de união e lealdade. Quando colocados (cada um numa pessoa diferente), estabelecem uma ligação poderosa entre seus usuários. Em alcance médio, ambos podem se comunicar por telepatia — podendo ver, ouvir e sentir tudo que o outro vê, ouve e sente. Também podem sempre sentir em que direção e distância o outro está. Por fim, quando um usuário recebe cura mágica ou outro efeito mágico benéfico, o outro também é afetado se estiver em alcance curto. O preço do item é pelo par!'
  },

  'Braceletes de Bronze': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Estes braceletes geram um campo de força invisível, porém tangível. Você recebe +4 na Defesa, cumulativo com outros itens mágicos, mas não com armaduras.'
  },

  'Braceletes de Ouro': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Como braceletes de bronze, mas fornece +8 na Defesa.'
  },

  'Brincos da Sagacidade': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este par de brincos de safira aguça o raciocínio. Você recebe +1 em Inteligência (somente após um dia de uso).'
  },

  'Brincos do Deus da Paz': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'A primeira criatura que o atacar em uma cena deve fazer um teste de Vontade (CD Car). Se falhar, perderá a ação. Se você atacar uma criatura, o efeito dos brincos é cancelado por um dia. Se você possuir Aparência Inofensiva (ou um poder similar) os efeitos acumulam, afetando as duas primeiras criaturas que o atacarem em uma cena.'
  },

  'Caixa dos Ecos Perdidos': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Esta pedra esculpida em formato de crânio gera o efeito da magia Profanar, com o crânio como ponto de origem. Mortos-vivos e devotos de deuses que canalizam apenas energia negativa na área de efeito recebem +2 em testes e Defesa.'
  },

  'Cálice das Marés': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este cálice de prata oferece ao portador o poder de comandar as águas. Você pode lançar Controlar Água (se já puder lançar essa magia, seu custo diminui em –1 PM).'
  },

  'Capa Nebulosa': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Feita com finos fios de névoa mágica, esta capa permite ao usuário desaparecer em nevoeiros ou escuridão, como se fizesse parte da névoa ou das trevas. Sempre que você estiver sob camuflagem leve por escuridão ou neblina, essa camuflagem se torna total.'
  },

  'Caveira Maldita': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Esta pedra esculpida em formato de crânio gera o efeito da magia Profanar, com o crânio como ponto de origem. Mortos-vivos e devotos de deuses que canalizam apenas energia negativa na área de efeito recebem +2 em testes e Defesa.'
  },

  'Chapéu do Disfarce': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Você pode lançar Disfarce Ilusório (CD Car), com o aprimoramento que inclui odores e sensações e muda o bônus em Enganação para disfarces para +20, sem pagar seu custo em PM. Você não pode usar outros aprimoramentos. Como parte do disfarce, o chapéu pode mudar para um elmo, faixa, tiara, gorro, touca e assim por diante.'
  },

  'Chapéu dos Truques Infinitos': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Esta cartola ornamentada com estrelas e luas permite conjurar uma variedade de efeitos mágicos menores. Você pode lançar livremente qualquer versão truque de qualquer magia de 1° círculo que ofereça esse aprimoramento, mesmo que não a conheça.'
  },

  'Chapéu Pensador': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este estranhíssimo “chapéu” na verdade tem o formato triangular de um telhado, com uma chaminé no topo, onde está alojado um ninho de pássaros ruidosos. Você recebe a habilidade Engenhosidade (Tormenta20, p. 68); caso já possua essa habilidade, o bônus fornecido por ela aumenta em +2.'
  },

  'Chave dos Planos': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Esta pequena chave de metal parece comum à primeira vista, mas é capaz de abrir portas para lugares distantes. Inserida na fechadura de uma porta comum, permite que você lance Teletransporte ou Viagem Planar, sem necessidade de componente material, desde que também exista uma porta de qualquer tipo no local de chegada.'
  },

  'Cinto da Desmaterialização': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este cinto feito de couro e metal possui um fecho especial que permite ao usuário desmaterializar seu corpo por um curto período. Você pode lançar Forma Etérea, mas apenas em você mesmo.'
  },

  'Cinto da Flecha Veloz': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este cinto de couro ajustável permite ao usuário acelerar seus movimentos com arcos e bestas. Você recebe a habilidade Ataque Extra (Tormenta20, p. 66), mas só pode usá-la com armas de disparo. Se já a possui, em vez disso o custo para usá-la com armas de disparo diminui em –1 PM.'
  },

  'Cinto da Força do Gigante': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este cinto largo é feito de couro com rebites de ferro. Você recebe +2 em Força (somente após um dia de uso).'
  },

  'Cinto da Leveza Graciosa': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este cinto mágico reduz o peso do usuário, tornando-o mais ágil e permitindo saltos mais altos e movimentos mais suaves. Você recebe +5 em Acrobacia e está sempre sob o efeito básico de Queda Suave.'
  },

  'Cinto do Campeão': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este cinturão de ouro é cravejado de joias e possui gravuras de gladiadores e pugilistas minotauros. Você recebe +1 em Força e a habilidade Briga (veja a página 76; somente após um dia de uso). Caso já a possua, seu dano desarmado será calculado como se você possuísse quatro níveis de lutador a mais (máximo 2d12). Por fim, caso possua o poder Torcida, o bônus que você recebe por ele aumenta para +3.'
  },

  'Cinto dos Caminhos Cruzados': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este cinto de couro possui fivelas de metal intrincadas que brilham com energia mágica. Uma vez por cena, você pode gastar uma ação de movimento e 3 PM para trocar de lugar com um aliado em alcance curto — vocês dois se teletransportam para onde o outro está.'
  },

  'Cinturão do Trobo': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este cinto de couro resistente aumenta a força do usuário para erguer peso. Você recebe +5 em testes de Atletismo para erguer peso e sua capacidade de carga aumenta em 5 espaços.'
  },

  'Colar da Fúria Monstruosa': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Você adquire a habilidade Fúria do bárbaro; caso já possua essa habilidade, seus bônus em testes de ataque e rolagens de dano aumentam em +1.'
  },

  'Colar da Perseverança': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este colar de âmbar proporciona ao usuário um aumento considerável em sua determinação. Você recebe +5 em Vontade e +2 em todos os testes estendidos.'
  },

  'Colar das Bolas de Fogo': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este colar de ouro possui cinco pequenos rubis incrustados (ou 1d4+1 rubis, se for encontrado num tesouro). Você recebe redução de fogo 10 e pode lançar Bola de Fogo (CD Int ou Car; se já puder lançar essa magia, você recebe 2 PM para gastar em aprimoramentos dela). Quando lança Bola de Fogo, você pode gastar uma ação de movimento para arrancar e quebrar um dos rubis. Se fizer isso, aumenta a CD para resistir a magia em +2 e todos os dados de dano dela em um passo (ambos os efeitos são cumulativos com bônus de outros itens). Se quebrar todos os rubis, o colar perde seus poderes.'
  },

  'Colar do Tirano': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Cada colar tem conexão planar com uma ou mais coleiras (tipicamente 1d8) destinadas a prisioneiros escravizados. Uma vez por rodada, o usuário do colar do tirano pode causar 2d8+2 pontos de dano de eletricidade a um escravo encoleirado. Tentativas mundanas de remover a coleira causam o mesmo dano — apenas efeitos como Dissipar Magia permitem destrancá-las. Além disso, qualquer dano ou efeito nocivo causado ao usuário do colar também afeta todos os escravos encoleirados.'
  },

  'Colar Guardião': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este diamante lapidado preso em uma corrente de platina deflete ataques contra seu usuário. Você recebe +5 na Defesa.'
  },

  'Coração do Inverno': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este cristal azul claro é muito frio ao toque, parecendo emitir uma aura gélida. Se estiver empunhando o cristal, você pode lançar Raio Polar (CD Int ou Car; se já puder lançar essa magia, seus dados de dano aumentam em um passo). Deixado em um aposento fechado e pequeno (equivalente a no máximo uma área de 9m de raio), faz com que seu interior se torne muito frio (abaixo de –10°C).'
  },

  'Corda da Escalada': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Esta corda de 15m é bastante fina, mas forte o suficiente para suportar até seis criaturas Médias (ou 120 espaços). Com um comando (uma ação de movimento), a corda se move em qualquer direção (incluindo para cima) a 3m por rodada, fixando-se firmemente onde você quiser. Ela pode se desamarrar e voltar da mesma forma.'
  },

  'Corda da Resignação': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Esta corda feita de fibras mágicas possui um feitiço de aprisionamento. Quando é usada para amarrar alguém, a CD do teste de Acrobacia para escapar aumenta em +20. Além disso, uma vítima amarrada tem sua força de vontade drenada, e fica alquebrada e esmorecida.'
  },

  'Coroa da Floresta Sussurrante': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Esta tiara feita de galhos e folhas sempre verdes tem pequenas flores que se abrem ao toque. Ao vesti-la, você é considerado sob efeito da magia Voz Divina e pode lançar Acalmar Animal e Controlar Plantas (CD Sab; se já puder lançar uma dessas magias, pode lançá-la como uma ação de movimento).'
  },

  'Coroa da Majestade Distorcida': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Esta coroa de prata escura é adornada com pedras de obsidiana. Usada por alguns monarcas, permite exercer uma aura de autoridade inquestionável. Você recebe +1 de Carisma (somente após um dia de uso) e pode lançar Comando (CD Car) como uma ação de movimento e com um bônus de +2 na CD. Contudo, aqueles que passam em seu teste de resistência uma única vez não podem mais ser afetados — talvez explicando algumas prisões ou banimentos sem motivo aparente...'
  },

  'Coroa Majestosa': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Esta coroa de ouro possui dezenas de pedras preciosas. Você recebe +2 em Carisma (somente após um dia de uso).'
  },

  'Cristal da Voz Silenciosa': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Usado como pingente junto à garganta, este cristal permite ao usuário falar com uma voz mágica, audível apenas para as pessoas que ele selecionar, em alcance curto. Além de muito útil para comunicações secretas, o cristal também permite lançar magias sem necessidade de falar.'
  },

  'Cristal do Tempo Célere': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este cristal azulado contém em seu interior uma pequena porção de gás mágico que afeta a passagem do tempo. Quando o cristal é quebrado, pode acelerar o tempo dentro de um aposento. Em termos de jogo, gastar o cristal permite um intervalo entre aventuras no tempo de 1 dia.'
  },

  'Elixir da Eternidade': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este elixir dourado, guardado em uma ampola de vidro de alta qualidade, é capaz de preservar a vitalidade de uma criatura viva por um longo período. Quando ingerido, evita que o usuário envelheça. Até o fim da aventura, você recebe resistencia a trevas +5, torna-se imune a efeitos mágicos de envelhecimento e, se estiver usando a regra opcional de idades variadas (p. 288), ignora todas as suas complicações de idade.'
  },

  'Elixir da Mente Dividida': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este elixir de cor verde esmeralda permite ao usuário dividir sua consciência em duas partes. Quando ingerido, permite executar uma ação de movimento e uma ação padrão adicionais por rodada (esse efeito não se acumula com outros efeitos mágicos que concedem ações adicionais) até o fim da cena. Contudo, enquanto sua mente está dividida, você perde a capacidade de se focar plenamente em qualquer tarefa: sofre uma penalidade de –5 em testes de perícia (exceto testes feitos como reação) e é considerado em condição ruim para lançar magias (Tormenta20, p. 170). Além disso, quando o efeito acaba, você fica fatigado por 1 dia.'
  },

  'Elmo do Teletransporte': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Você pode lançar Salto Dimensional e Teletransporte, mas apenas em você mesmo. Caso já conheça as magias, o custo para lançá-las diminui em –1 PM.'
  },

  'Espelho da Oposição': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este item lembra um espelho normal com cerca de 1m de comprimento e 1,5m de altura. Pode ser fixado em qualquer superfície e ativado (ou desativado) com um comando. Quando uma criatura observa seu reflexo, o espelho cria uma cópia sua, com as mesmas habilidades e equipamento. A duplicata ataca a criatura original; quando um dos dois é derrotado, a duplicata e seus itens desaparecem.'
  },

  'Espelho da Verdade': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'A imagem de qualquer criatura ou objeto refletida no espelho revela sua forma verdadeira, como a magia Visão da Verdade — sendo assim um item muitas vezes encontrado em locais de alta segurança. O espelho também pode ser utilizado por um conjurador como a superfície reflexiva para lançar Vidência, aumentando a CD dessa magia em +5 e estendendo seu efeito de Visão da Verdade ao alvo observado.'
  },

  'Espelho do Aprisionamento': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este item de cristal, com 1,5m de altura e moldura de metal, pode ser fixado em qualquer superfície e ativado (ou desativado) com um comando. Qualquer criatura que se aproxime a alcance curto do espelho do aprisionamento e enxergue seu próprio reflexo deve passar em um teste de Reflexos (CD Int) ou será transportada magicamente para um espaço extradimensional dentro do espelho, ficando presa ali. O tamanho da criatura não importa — mas construtos, mortos-vivos e objetos não podem ser transportados. Com um comando, é possível conversar com uma criatura presa no espelho ou libertá-la. Se o espelho for quebrado, todas as criaturas dentro dele são libertadas.'
  },

  'Espelho do Outro Lado': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Uma vez por aventura, você pode encarar o espelho para conversar por alguns minutos com sua contraparte espiritual. O resultado da interação é imprevisível, pois o reflexo pode se manifestar como um aliado solícito que oferece conselhos ou como um crítico severo que diminui sua autoconfiança. Em termos de regras, role 1d10–3. Se você rolar um número positivo, recebe esse número em d6 de auxílio — até o fim da aventura, quando faz um teste de perícia, pode gastar até 2d6 e adicionar o resultado como bônus no teste (cumulativo com bônus de outros itens). Se você rolar um número negativo, o mestre recebe esse número em d6. Até o fim da aventura, quando você faz um teste de perícia, o mestre pode gastar qualquer quantidade desses dados e impor o resultado como uma penalidade no teste, representando inseguranças incutidas em você por sua própria alma!'
  },

  'Estatueta Animista': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Esta estatueta de pedra é esculpida na forma de um animal. Quando é atirada no chão e a palavra de comando é proferida, transforma-se no animal correspondente. O animal fornece os benefícios de um parceiro veterano até o fim da cena, quando então volta à sua forma de estatueta. O tipo de parceiro é definido pelo animal: raposa (ajudante; perícias definidas na fabricação do item), onça (assassino), águia (atirador), lobo (combatente), leão (fortão) ou urso (guardião).'
  },

  'Estola da Serenidade': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Esta faixa de pano com inscrições mágicas é usada sobre a nuca, com as duas extremidades caindo na frente do corpo. Você recebe +2 em Sabedoria (somente após um dia de uso).'
  },

  'Faixas do Pugilista': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Estas faixas surradas são amarradas nos punhos, nos braços ou na testa. Você recebe +2 em testes de ataque e rolagens de dano com ataques desarmados (cumulativo com outros itens).'
  },

  'Ferraduras da Velocidade': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este conjunto de ferraduras pode ser fixado nos cascos de um cavalo (ou outro parceiro montaria, a critério do mestre) para aumentar seu deslocamento em +3m.'
  },

  'Flauta Fantasma': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Se for treinado em Atuação, você pode lançar Esculpir Sons (CD Car) sem pagar seu custo em PM.'
  },

  'Frigideira do Chef Anão': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'É um instrumento de Ofício (cozinheiro) que fornece +5 nessa perícia. Também pode ser usada como uma maça maciça formidável de adamante ou, em situações de emergência, como um escudo pesado defensor de adamante que, por não ter suportes próprios, exige as duas mãos.'
  },

  'Gaiola dos Arcanos': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este item é uma gaiola de prata pequena e robusta, com um pequeno cristal pulsante em seu interior. Quando uma criatura usa uma habilidade mágica em um raio de 9m da gaiola, o cristal suga 1 PM por círculo da magia lançada, ou 2 PM no caso de outras habilidades mágicas, dessa criatura. Os efeitos de várias gaiolas no mesmo aposento são cumulativos.'
  },

  'Garrafa da Fumaça Eterna': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Você pode abrir a tampa desta ânfora de metal para lançar a magia Névoa sem pagar seu custo em PM. A fumaça persiste até a garrafa ser tampada. Após isso, dissipa-se no fim da cena (ou após 4 rodadas, sob vento forte, ou 1 rodada, sob um vendaval).'
  },

  'Gema da Luminosidade': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este cristal tem a aparência de um longo prisma. Com um comando, emite luz equivalente a uma tocha ou então um raio brilhante, que deixa uma criatura em alcance curto cega por 1d4 rodadas (Fort CD Car evita).'
  },

  'Gema da Profanação': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Esta gema preciosa foi abençoada por uma ou mais divindades malignas do Panteão que canalizam energia negativa. O custo de suas habilidades mágicas que causam dano de trevas diminui em –2 PM.'
  },

  'Gema da Purificação': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Esta gema preciosa foi abençoada por uma divindade piedosa. Você pode lançar a magia Purificação. Caso seja devoto de uma divindade que canaliza energia positiva e/ou já conheça essa magia, seu custo diminui em –1 PM (essas reduções são cumulativas entre si).'
  },

  'Gema da Santificação': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Esta gema preciosa foi abençoada por uma ou mais divindades que canalizam energia positiva. Toda a área em alcance curto da gema é considerada sob efeito da magia Consagrar. Se for devoto de uma dessas divindades, você pode também pagar PM para ativar seus aprimoramentos por uma cena.'
  },

  'Gema da Telepatia': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Você pode lançar Compreensão e Enfeitiçar (CD Car) sem pagar seu custo em PM.'
  },

  'Gema Elemental': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Você pode lançar Conjurar Elemental sem pagar seu custo em PM.'
  },

  'Instrumentos da Celeridade': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Existe uma versão destas ferramentas mágicas para cada perícia de Ofício. Conta como instrumentos do Ofício em questão aprimorado e permite fabricar um item adicional da mesma categoria e que tenha o mesmo tempo de fabricação ao mesmo tempo. Você precisa pagar o custo e fazer o teste de cada item.'
  },

  'Lâmpada da Ilusão Impecável': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Esta lâmpada de cristal contém uma chama dourada que nunca apaga. Quando sua cobertura é removida, ela projeta ilusões perfeitamente detalhadas de qualquer coisa que o usuário deseje — você pode lançar a magia Criar Ilusão, mas apenas para efeitos visuais (CD Int; se já puder lançar essa magia, recebe 2 PM para gastar em aprimoramentos dela). Contudo, a perfeição absoluta das imagens aumenta a CD para resistir à magia em +5.'
  },

  'Lanterna da Revelação': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este item funciona como um lampião normal, mas sua luz revela todas as criaturas e objetos invisíveis no alcance.'
  },

  'Luvas da Delicadeza': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Estas luvas de tecido fino permitem manipulação delicada. Você recebe +1 em Destreza (somente após um dia de uso).'
  },

  'Manoplas da Força do Ogro': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este par de luvas é feito de couro grosso com rebites de ferro. Você recebe +1 em Força (somente após um dia de uso).'
  },

  'Manto da Aranha': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este manto é feito de seda negra com fios de prata bordados. Você recebe deslocamento de escalada igual ao seu deslocamento terrestre, +5 em testes de resistência contra venenos e imunidade a teias mundanas ou mágicas. Além disso, pode lançar Teia (CD Des). Caso já conheça a magia, o custo para lançá-la diminui em –1 PM.'
  },

  'Manto da Resistência': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este manto de tecido grosso e pesado protege seu usuário. Você recebe +2 em testes de resistência.'
  },

  'Manto do Fascínio': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este manto de veludo possui bordados de ouro. Você recebe +1 em Carisma (somente após um dia de uso).'
  },

  'Manto do Morcego': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este manto marrom escuro ou negro fornece +5 em Furtividade e permite que você fique pendurado de ponta-cabeça no teto, como um morcego. Além disso, você pode gastar uma ação padrão para segurar as pontas do manto e se transformar em um morcego. Seu tamanho muda para Minúsculo e você recebe deslocamento de voo 12m e uma arma natural de mordida (dano 1d4, perfuração). Em outros aspectos, isso funciona como a Forma Selvagem do druida. Você só pode se transformar em morcego à noite ou em ambientes escuros.'
  },

  'Manto Élfico': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Indistinguível de um manto cinza comum. Entretanto, quando usado com o capuz cobrindo o rosto, fornece +5 em Furtividade.'
  },

  'Manual do Bom Exercício': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este tomo volumoso contém exercícios de musculação, mas escondido entre as palavras há um poderoso efeito mágico. Ler o livro leva uma semana e aumenta seu valor de Força em +1 permanentemente (o atributo só pode ser aumentado uma vez com o Manual). Assim que o livro é lido, a magia desaparece de suas páginas e ele se torna um item mundano.'
  },

  'Manual dos Movimentos Precisos': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este tomo volumoso descreve exercícios de coordenação e equilíbrio, mas mesclado às palavras há um poderoso efeito mágico. Funciona como um Manual do Bom Exercício, mas fornece +1 de Destreza.'
  },

  'Manual da Saúde Corporal': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este tomo volumoso contém exercícios de resistência e dietas saudáveis, mas suas palavras trazem um poderoso efeito mágico. Funciona como um Manual do Bom Exercício, mas fornece +1 de Constituição.'
  },

  'Máscara da Raposa': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Usando-a, você parece estar em vários lugares, e em nenhum. Você pode lançar Imagem Espelhada (se já puder lançar essa magia, pode lançá-la como uma ação de movimento e seu custo diminui em –1 PM).'
  },

  'Máscara do Predador': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Esta máscara metálica rústica amplifica os sentidos do caçador, facilitando o rastreio de sua presa. Você recebe +5 em testes de Investigação para procurar e em testes de Sobrevivência para rastrear. Você também recebe a habilidade Marca da Presa do caçador. Se já a possui, o custo para usá-la diminui em –1 PM (essa redução não conta para suas habilidades baseadas no total de PM gastos em Marca da Presa).'
  },

  'Medalhão do Deus da Vida': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Quando você é reduzido a 0 ou menos PV, esta joia emite uma explosão de energia positiva que cura 100 PV (antes que você caia). Este poder só se ativa uma vez por dia.'
  },

  'Mochila de Carga': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este item, que parece uma simples mochila de pano, está na verdade ligado a um espaço interdimensional — fazendo com que seja maior por dentro do que por fora. A mochila de carga aumenta sua capacidade de carga em 10 espaços (ela própria não gasta um espaço). Se a mochila for rasgada, os objetos em seu interior são destruídos. Criaturas vivas colocadas no interior da mochila podem sobreviver até 10 minutos, mas depois disso ficarão sem ar.'
  },

  'Monóculo da Franqueza': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Esta lente emoldurada em prata revela intenções e pensamentos ocultos. Observando alguém em alcance curto através do monóculo, o usuário recebe uma leitura superficial de sua mente, discernindo mentiras ou intenções escusas. Você recebe +10 em testes de Intuição para perceber mentiras.'
  },

  'Ocarina da Melodia Distante': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este instrumento musical feito de porcelana fornece +2 em Atuação. Contudo, seu verdadeiro potencial só é revelado quando é tocado por um bardo — o bônus em Atuação aumenta para +5 e o alcance de suas Músicas de bardo aumenta em um passo (de curto para médio e de médio para longo).'
  },

  'Óculos da Revelação': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Quando invoca o poder destas lentes, você pode lançar a magia Lendas e Histórias.'
  },

  'Olhos do Corvo': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Esta tira de tecido deve ser amarrada sobre os olhos como uma venda, cobrindo-os com desenhos que imitam olhos de ave. Enquanto usa o item, você fica cego em ambientes iluminados, mas em ambientes escuros (escuridão leve ou total, mundana ou mágica) enxerga normalmente e fica imune às condições cego e ofuscado.'
  },

  'Orbe das Tempestades': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Esta esfera de vidro com 20cm de diâmetro contém fumaça e raios em seu interior. Você pode lançar Controlar o Clima e Fúria do Panteão (CD Sab). Caso já conheça as magias, o custo para lançá-las diminui em –1 PM. Além disso, você e todos os seus aliados adjacentes ficam sob efeito de Suporte Ambiental.'
  },

  'Papiro das Estrelas': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Um pergaminho preto que parece conter constelações em sua superfície. Desenrolado, projeta um mapa celeste mágico que revela localizações ocultas, caminhos seguros ou perigos iminentes. Fornece +5 em testes de Sobrevivência para orientar-se e rastrear, e em testes de Percepção para evitar ser surpreendido por inimigos nos ermos.'
  },

  'Pedra da Passagem': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Uma pequena pedra dourada que emite uma leve pulsação de luz. Você pode gastar uma ação padrão e 3 PM para segurá-la contra uma superfície sólida e produzir uma abertura de tamanho Médio. Afeta apenas superfícies não mágicas com RD 8 ou menos. Não abre buracos em seres vivos. Não abre buracos em golens ou osteon. Não abre buracos em armadilhas ou evita perigos complexos, mesmo que você ache as palavras “porta” ou “parede” em algum lugar da descrição. Não abre buracos em nada exceto portas e paredes. Francamente...!'
  },

  'Pena da Criação': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Conta como instrumentos de Ofício (escriba) aprimorado. Uma vez por cena, você pode gastar uma ação completa para desenhar um monstro em um pergaminho ou outra superfície que aceite tinta. Faça um teste de Ofício (escriba) com CD 10. Se passar, você lança o efeito básico de Conjurar Monstro sem gastar PM. Para cada 5 pontos pelos quais o resultado do teste exceder a CD, você recebe +1 PM para gastar em aprimoramentos. Você pode usar esse efeito mesmo sem ser treinado no Ofício apropriado (mas talvez o monstro invocado seja um pouco... esquisito).'
  },

  'Pergaminho da Verdade Cósmica': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este perigoso pergaminho contém uma revelação divina tão poderosa e terrível que pode destruir a mente do leitor (avisos a esse respeito estão gravados no estojo externo). Abrir e olhar o pergaminho exige fazer um teste de Vontade (CD 40). Nenhum tipo de habilidade ou efeito que conceda sucessos automáticos ou permita escolher 10 funciona para esse teste. Em caso de falha, sua mente se despedaça — você sofre o efeito debilidade de Rogar Maldição, em sua versão permanente. Contudo, em caso de sucesso, você pode imediatamente lançar Intervenção Divina, para qualquer divindade que deseje, sem precisar gastar ou sacrificar PM, independente do efeito que peça. Uma vez utilizado, o pergaminho se desfaz em cinzas; o mesmo acontece com a verdade revelada, sendo impossível uma mente mortal contê-la.'
  },

  'Pérola da Nulificação Mágica': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Quando é ativada (uma ação de movimento), esta pequena pérola multicolorida produz o efeito básico da magia Campo Antimagia ao redor de seu portador, com duração de cena (em vez de sustentada). Contudo, o item tem apenas uma utilização; quando o efeito termina, a pérola adquire tom acinzentado, perdendo seu poder.'
  },

  'Pingente da Dor Partilhada': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Esta joia delicada, feita de prata escurecida, é ornamentada com um pequeno rubi em formato de lágrima, pulsando suavemente no ritmo do coração de seu portador. Quando um aliado em alcance curto se fere, você pode gastar 2 PM. Se fizer isso, o aliado não sofre o dano, mas você perde PV em quantidade igual ao dano que ele teria sofrido (após quaisquer efeitos que reduzam dano que seu aliado possua ou use, como RD ou Durão).'
  },

  'Pingente da Saúde': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'O usuário desta joia verde em um cordão de prata recebe imunidade a doenças e venenos. Os efeitos só se ativam após uma semana de uso.'
  },

  'Pingente da Sensatez': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Esta pequena pérola com uma corrente leve é usada como um colar. Você recebe +1 em Sabedoria (somente após um dia de uso).'
  },

  'Pulseiras da Celeridade': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Esta pulseira de platina aguça todos os seus movimentos. Você recebe +2 em Destreza (somente após um dia de uso).'
  },

  'Robe do Arquimago': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este traje pesado alinha-se com as energias arcanas emitidas por seu usuário para gerar um campo protetor. Se você for um conjurador arcano, recebe um bônus na Defesa igual a 5 + o círculo de magia mais alto que puder lançar e um bônus em testes de resistência igual à metade do bônus na Defesa. Assim, um arcanista de 9° nível (capaz de lançar magias de 3° círculo) recebe +8 na Defesa e +4 em testes de resistência.'
  },

  'Saco dos Ventos Silenciosos': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este saco de algodão cru parece conter uma brisa constante. Quando aberto, libera um vento silencioso que pode ser usado para purificar ambientes, suavizar quedas ou aliviar calor extremo. Você pode lançar Criar Elementos (apenas ar), Queda Suave e Suporte Ambiental (apenas contra calor). Se já puder lançar qualquer dessas magias, seu custo diminui em –1 PM.'
  },

  'Sandálias do Deus da Ambição': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Estas sandálias leves permitem andar sobre qualquer superfície, incluindo água e neve. Você ignora terrenos difíceis, pode caminhar sobre líquidos (como o aprimoramento da magia Libertação) e recebe +5 em testes de Acrobacia para atrevessar terreno escorregadio e em testes Atletismo para escalar.'
  },

  'Símbolo Abençoado': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Conta como um símbolo sagrado. Se você for devoto do deus, o custo de suas magias divinas diminui em –1 PM (cumulativo com o poder Símbolo Sagrado Energizado). Apenas devotos desse deus podem fabricar um símbolo abençoado.'
  },

  'Tapete Voador': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Com um comando, este tapete flutua, fornecendo deslocamento de voo 12m. O tapete tem 3m x 3m e pode carregar seis criaturas Médias (ou 120 espaços). Se você estiver em alcance longo do tapete, pode comandar o voo dele.'
  },

  'Tiara da Sapiência': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Esta tiara delicada possui uma gema que descansa sobre a testa. Você recebe +2 em Inteligência (somente após um dia de uso).'
  },

  'Tomo da Compreensão': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este livro volumoso contém ensinamentos para tornar o leitor mais centrado e aguçar sua percepção, mas também possui um poderoso efeito mágico. Funciona como um Manual do Bom Exercício, mas fornece +1 de Sabedoria.'
  },

  'Tomo da Liderança e Influência': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este livro de encadernação luxuosa contém instruções detalhadas para convencer e inspirar os demais, mas as páginas escondem um poderoso efeito mágico. Funciona como um Manual do Bom Exercício, mas fornece +1 de Carisma.'
  },

  'Tomo da Técnica Definitiva': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Destinado a guerreiros que desenvolveram seu próprio Golpe Pessoal, este manual permite aprimorar ainda mais sua técnica. Estudar o tomo exige uma ação entre aventuras. Uma vez que você tenha feito isso, seu Golpe Pessoal recebe novos efeitos num total de até 2 PM, que não contam no limite para construí-lo e que não aumentam seu custo em PM. Quando sobe de nível e reconstrói seu golpe, você pode alterá-los. Se você possuir mais de um Golpe Pessoal, esse efeito se aplica apenas a um deles.'
  },

  'Tomo dos Companheiros': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Você pode gastar uma ação completa e 3 PM para ler um trecho do livro e convocar um parceiro veterano de um tipo a sua escolha, que surge em um espaço desocupado adjacente. O parceiro dura até o fim do dia ou até você conjurar outro parceiro com o tomo.'
  },

  'Tomo dos Grandes Pensamentos': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Este livro pesado contém exercícios para aprimorar o raciocínio e a memória, mas mesclado às palavras há um poderoso efeito mágico. Funciona como um Manual do Bom Exercício, mas fornece +1 de Inteligência.'
  },

  'Torque do Vigor': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'O acabamento deste colar ou bracelete remete a um animal poderoso, como um urso ou lobo. Você recebe +1 em Constituição (somente após um dia de uso).'
  },

  'Vassoura Voadora': {
    'tipo': 'Acessórios',
    'espaco': 0,
    'descricao': 'Como um tapete voador, mas pode carregar duas pessoas (ou 40 espaços).'
  },

// Itens ------------------------------------------

  'Ábaco': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 0.5,
    'descricao': 'Este instrumento fornece a seu usuário a capacidade de fazer operações matemáticas complexas em pouco tempo. Muito útil para determinar custos e margens de lucro! Para usar um ábaco você precisa ser treinado em Conhecimento. Se você fizer um teste de Ofício para sustento, recebe TO, em vez de T\$. Além disso, se possuir Poder Monetário, o limite de TO que você pode gastar por dia aumenta em +2.'
  },

  'Água Benta': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 0.5,
    'descricao': `Produzida com a magia Abençoar Alimentos, esta água sagrada é um poderoso recurso na luta contra o mal. Para usar a água benta, você gasta uma ação padrão e escolhe um morto-vivo, demônio ou diabo em alcance curto (a água benta é inofensiva contra outras criaturas). O alvo sofre 2d10 pontos de dano de luz (Reflexos CD Sab reduz à metade).
Além de seus usos tradicionais, água benta pode ser usada como um catalisador. Abissais e mortos-vivos afetados por uma magia divina lançada com ela sofrem –2 em testes de resistência e 2 dados extras de dano (se aplicável).`
  },

  'Água Benta Concentrada': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 0.5,
    'descricao': 'Criada com os mais puros ingredientes, esta água funciona como água benta (Tormenta20, p. 155), mas causa 4d10 pontos de dano. É fabricada com o mesmo aprimoramento de Abençoar Alimentos, mas seu componente material custa T\$ 30.'
  },

  'Algemas': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Um par de algemas para criaturas Médias. Prender uma criatura que não esteja indefesa exige empunhar a algema, agarrar o alvo (veja “Manobras de Combate”, no Capítulo 5) e vencer um novo teste de agarrar contra ela. Você pode prender os dois pulsos da pessoa (–5 em testes que exijam o uso das mãos, impede conjuração) ou um dos pulsos dela em um objeto imóvel adjacente, caso haja, para impedir que ela se mova. Escapar das algemas exige uma ação completa e um teste de Acrobacia contra CD 30 ou de Força contra CD 25 — ou ter as chaves...'
  },

  'Ampulheta': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Um objeto delicado, usado para medir o tempo. Um ciclo da ampulheta normalmente equivale a uma hora. Usada por nobres para manter controle de seus compromissos e por alquimistas para medir o tempo de certas reações. Quando escolhe 10 em um teste de Ofício (alquimista), você considera o resultado do d20 como um 12 automático.'
  },

  'Amuleto do Deus da Justiça': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Quando faz um teste de perícia, você pode fazer um teste de Sabedoria (CD 10). Se passar, pode escolher 10 para esse teste de perícia (em vez de usar o valor rolado no d20). Uma vez que você use este efeito em um teste, o amuleto perde seus “poderes”, tornando-se inútil.'
  },

  'Amuleto do Deus do Caos': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Quando faz um teste de perícia, você pode fazer um teste de Inteligência (CD 10). Se fizer o teste de Inteligência e falhar nele, pode rolar novamente o teste de perícia e usar o melhor resultado. Uma vez que você use este efeito em um teste, o amuleto perde seus “poderes”, tornando-se inútil.'
  },

  'Aparelho de Chá': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Um conjunto de xícaras delicadas, pires e um bule. Qualquer um que se depare com um aparelho de chá fica automaticamente mais predisposto a conversar. Uma vez por cena, você recebe +1d4 em um teste de Diplomacia ou Enganação feito com alguém que esteja tomando chá com você.'
  },

  'Apanhador de Sonhos': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Este item é uma pequena estrutura de madeira, cordões, contas e penas feita por um sacerdote para proteger o descanso de seus fiéis. Se estiver em posso de um apanhador de sonhos, recebe +2 em testes de resistência quando estiver dormindo.'
  },

  'Armação para Mochila': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': -4.0,
    'descricao': 'Uma armação para mochila é uma estrutura de metal amarrada aos ombros, tórax e cintura do usuário. A mochila de aventureiro então é encaixada nessa estrutura, garantindo que o peso seja mais bem distribuído, diminuindo a fadiga. Com uma armação, uma mochila de aventureiro passa a aumentar sua capacidade de carga em 6 espaços (em vez de 2). Entretanto, a ação necessária para sacar seus itens aumenta em um passo (de livre para movimento, de movimento para padrão e de padrão para completa).'
  },

  'Arpéu': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Um gancho de aço amarrado na ponta de uma corda para se fixar em muros, janelas, parapeitos de prédios... Prender um arpéu exige um teste de Pontaria (CD 15). Subir um muro com a ajuda de uma corda fornece +5 no teste de Atletismo.'
  },

  'Asas do Texugo': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 2.0,
    'descricao': 'Consiste em uma mochila vestida às costas, da qual se projetam duas asas retráteis. Pedais, manivelas e roldanas permitem o “bater” das asas, sustentando um voo um tanto irregular, mas controlável. Para voar com as asas do texugo, é necessário gastar uma ação de movimento para estender as asas (quando não estão em uso, elas ficam dobradas dentro da “mochila”). Isso faz com que você passe a ocupar o espaço de uma criatura uma categoria de tamanho maior que a sua. Para sair do chão é necessário fazer um teste de Atletismo para saltar (CD 15) para pegar impulso. Se passar, você recebe deslocamento de voo 12m por 1 rodada, +1 rodada para cada 5 pontos pelos quais o resultado superar a CD. Saltar de um ponto elevado, como do telhado de um celeiro, fornece +5 nesse teste. Ao fim do tempo de voo, você plana rumo ao chão (como no efeito básico da magia Queda Suave). Enquanto está voando, você fica vulnerável e em condição ruim para lançar magias (você ignora essas penalidades se for treinado em Pilotagem).'
  },

  'Aspersório': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Este item parece uma maça, mas sua cabeça é um reservatório de água benta feito de metal perfurado. Você pode gastar uma ação padrão para dispersar uma dose de água benta (normal ou concentrada) em um cone de 4,5m; a CD para resistir à água benta aumenta em +2. Um aspersório pode armazenar até 3 doses de água benta. Carregá-lo exige uma ação completa e o gasto das doses.'
  },

  'Astrolábio': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Um avançado instrumento de navegação, que usa a posição relativa das estrelas para guiar seu usuário. Sua complexidade, no entanto, limita seu uso a pessoas que receberam educação avançada. Você pode usar Conhecimento no lugar de Sobrevivência para orientar-se.'
  },

  'Bandoleira de Poções': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Um cinto de couro com bolsos que comportam pequenos frascos. Se você estiver vestindo uma bandoleira, pode sacar itens alquímicos e poções como uma ação livre.'
  },

  'Bainha Adornada': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Coberta de fios de ouro, gemas e outros ornamentos, esta bainha permite que você use armas como parte de um traje da corte (Tormenta20, p. 159). Com isso você pode participar de bailes, festas e encontros da nobreza devidamente armado, sem chamar atenção.'
  },

  'Barraca': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Esta barraca de lona conta como um saco de dormir para duas pessoas e fornece +2 em testes de Sobrevivência para acampar.'
  },

  'Bússola': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Este avançadíssimo instrumento de navegação funciona por princípios simples, mas depende de materiais raros. Por meio de um ímã, a bússola sempre aponta para o norte. Quando faz um teste de Sobrevivência para orientar-se, você rola dois dados e usa o melhor resultado.'
  },

  'Cajado de Pastor': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 2.0,
    'descricao': 'Um cajado comprido, com uma extremidade reta e a outra em semicírculo. Usado originalmente para guiar ovelhas, é símbolo de algumas religiões pacíficas e campestres. Se você rezar uma Missa (Tormenta20, p. 58) usando um cajado de pastor, cada participante recebe 5 PV e 1 PM temporários (cumulativos com os efeitos da missa).'
  },

  'Cálice Consagrado': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Um cálice santificado feito de um material relacionado ao deus (ouro para Deus do Sol, madeira para Deus da Natureza, obsidiana para Deus das Trevas...). Se você for um devoto da divindade, pode usar o cálice para beber uma poção ou para aplicá-la em um aliado. Se fizer isso, o efeito da poção aumenta em +1 dado do mesmo tipo. Para usar o cálice você precisa gastar uma ação de movimento derramando a poção em seu interior, além do tempo necessário para consumi-la ou aplicá-la. A critério do mestre, esse efeito pode não funcionar com devotos de um deus inimigo (por exemplo, Deus do Sol e Deus das Trevas).'
  },

  'Cinto de Utilidades': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Um cinturão de couro cheio de bolsos e fivelas, com espaço para os vários equipamentos esquisitos de um inventor. Se você estiver vestindo um cinto de utilidades, pode sacar e guardar engenhocas como uma ação livre.'
  },

  'Colar do Suplicante': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Este colar simples possui 10 contas de um material ligado à divindade em questão, como jade para Deus Samurai ou cristal para Deus da Magia. Se você estiver vestindo um colar do suplicante de um deus do qual é devoto, uma vez por dia você pode gastar uma ação de movimento e uma das contas para recuperar 1 PM. Uma vez que as contas sejam gastas, o colar perde seu efeito.'
  },

  'Condecoração Militar': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Condecorações não são compradas, são conquistadas! Uma condecoração militar é concedida por um reino ou igreja após uma missão bem-sucedida. Se estiver ostentando sua condecoração, no início de cada combate, você recebe uma quantidade de PV temporários, cumulativos com outros bônus de itens e com outras condecorações, igual a 3x o patamar em que a condecoração foi conquistada (por exemplo, 6 PV para uma condecoração obtida em patamar veterano).'
  },

  'Corda': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Um rolo com 10 metros de corda de cânhamo. Possui diversas utilidades: pode ajudar a descer um buraco ou muro (+5 em testes de Atletismo nessas situações), amarrar pessoas etc. Dar um nó firme ou especial (por exemplo, capaz de deslizar, se desfazer com um puxão etc.) exige um teste de Destreza (CD 15). Arrebentar a corda exige 2 pontos de dano de corte ou uma ação padrão e um teste de Força (CD 20).'
  },

  'Dente Falso': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 0.0,
    'descricao': 'Um minúsculo frasco disfarçado como um dente, dentro de sua boca. Permite que você carregue um preparado alquímico consumível ou uma poção sem ocupar espaços. Além disso, permite ingerir esse item como uma ação de movimento. É preciso quebrar o dente falso para ingerir seu conteúdo: uma vez que você faça isso, o dente falso é perdido. Você só pode ter um dente falso instalado em sua boca por vez (a menos que, de alguma forma, possua mais de uma boca...).'
  },

  'Diagrama Anatômico': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Este pergaminho com esquemas detalhados do corpo das principais raças humanoides à primeira vista parece feito para auxiliar curandeiros... No entanto, basta um olhar mais atento para perceber que ele mostra as regiões mais vulneráveis desses corpos, além de explicar as melhores maneiras de atacá-las. Quando usa Ataque Furtivo, você recebe +1 na margem de ameaça.'
  },

  'Emblema Religioso': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Esta chapa fina de cobre maleável é gravada com a imagem de uma figura religiosa importante e vendida ou distribuída para peregrinos e fiéis em igrejas e templos. É um lembrete dos ensinamentos religiosos que até mesmo os devotos mais humildes ou ignorantes recebem. Existem emblemas religiosos específicos para cada deus e eles só funcionam com devotos da divindade específica. Você pode gastar uma ação de movimento e 1 PM para receber os benefícios de ser treinado em Religião em um teste dessa perícia até o fim da cena.'
  },

  'Espelho': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Este pequeno espelho possui diversas utilidades: observar cantos, fazer sinais de luz e, claro, garantir que você esteja apresentável.'
  },

  'Espelho Refletor': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Este pequeno espelho pode ser usado para refletir qualquer luz nos olhos de um inimigo, cegando-o temporariamente. Você pode gastar uma ação de movimento para fazer um teste de Ladinagem oposto a um teste de Reflexos de uma criatura em alcance curto. Se você vencer o teste oposto, ela fica desprevenida contra seu próximo ataque realizado até o fim do seu próximo turno. Pode ser usado apenas uma vez por cena — após isso, os inimigos sabem que devem se proteger contra o truque.'
  },

  'Estetoscópio': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Você pode gastar uma ação padrão para fazer um teste de Investigação para ajudar a si mesmo e aplicar o bônus a um teste de Cura, ou de Ladinagem para abrir fechadura ou sabotar, que você realize até o fim do seu próximo turno.'
  },

  'Estrepes': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Pequenas peças de metal com pontas afiadas. Você pode gastar uma ação padrão para cobrir com estrepes um quadrado de até 3m de lado adjacente a você. Eles causam 1d4 pontos de dano de perfuração em qualquer criatura que pise na área. Uma criatura que sofra dano dos estrepes fica lenta até o fim do próximo turno dela.'
  },

  'Favor da Pessoa Amada': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Este item não pode ser comprado nem fabricado, apenas conquis- tado por meio de interpretação — deve ser dado espontaneamente para que tenha efeito em regras. O favor da pessoa amada é uma mecha de cabelo, lenço perfumado, bilhete de amor, flor seca ou outro item pessoal (mas sem valor monetário) que alguém muito querido dá a um herói. Em geral, é mantido preso sob a armadura ou roupa, em contato com o corpo. Fornece +2 PM, cumulativo com bônus de outros itens. Se você e sua pessoa amada tiverem uma desavença ou decepcionarem um ao outro de alguma forma, este item para de funcionar.'
  },

  'Férula': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Um cajado luxuoso (feito de madeira de boa qualidade ou de um metal precioso) com um símbolo sagrado no topo. Usado em procissões, na leitura de textos sagrados e na administração de sacramentos. O efeito de sua habilidade Canalizar Energia aumenta em +1d6. Uma férula pode ser usada como arma, com as estatísticas de uma maça.'
  },

  'Lampião': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Um cilindro com uma alça e duas portinholas. Uma chama alimentada por óleo é acesa dentro do cilindro e uma das portinholas aberta deixa a luz sair. Acender um lampião é uma ação padrão e sua luz ilumina um raio com 15m. Carregar um lampião com óleo é uma ação padrão e ele dura uma cena.'
  },

  'Lampião de Foco': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Esta lanterna sofisticada funciona como um lampião, mas possui uma cobertura e pequenos espelhos que concentram a luz em um cone de 24m.'
  },

  'Leque': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Permite que damas e cavalheiros se abanem ou escondam a boca, para fofocar em paz. Muitos usuários se abanam como uma verdadeira mania, principalmente após ouvir algo ultrajante. Uma vez por cena, quando faz um teste de Vontade, você pode se abanar para usar seu Carisma em vez de Sabedoria nesse teste.'
  },

  'Livro de Métodos Anti-Deus do Caos': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Você pode gastar 1 minuto consultando o livro e 1 PM para substituir testes de Jogatina por testes de Conhecimento até o fim da cena. Certos cassinos, tavernas e grupos de jogadores que notem alguém consultando um destes livros podem bani-lo do jogo (ou fazer coisa bem pior).'
  },

  'Lupa': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Uma lente de aumento em uma armação metálica, com cabo de madeira. Equipamento indispensável para detetives. Quando faz um teste de Investigação para procurar usando uma lupa, você pode rolar dois dados e usar o melhor resultado.'
  },

  'Mapa': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Um mapa de uma região (determinada pelo mestre ao ser adquirido). Fornece +5 em testes de Sobrevivência para orientar-se nessa região.'
  },

  'Mecanismo de Mola': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Esta estrutura de metal com molas é presa ao antebraço e fica engatilhada até que seja ativada, com um movimento do pulso do usuário. Você pode manter uma arma leve com a qualidade ocultável no mecanismo de mola. Ao ativá-lo, saca essa arma como uma ação livre e ela recebe a qualidade surpreendente para esse ataque.'
  },

  'Mochila': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 0.0,
    'descricao': 'Uma bolsa de lona com tiras para ser carregada nas costas. Não conta como item vestido.'
  },

  'Mochila de Aventureiro': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': -2.0,
    'descricao': 'Feita de couro resistente, esta mochila é repleta de bolsos para prender equipamento. Vestir uma mochila de aventureiro aumenta sua capacidade de carga em 2 espaços (ela própria não gasta um espaço).'
  },

  'Mochila Discreta': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 0.0,
    'descricao': 'Como uma mochila normal, mas tem um compartimento oculto onde o usuário pode esconder objetos equivalentes a 1 espaço. Esses itens contam em sua capacidade de carga, mas você recebe +5 em testes de Ladinagem para ocultá-los (cumulativo com qualquer bônus concedido pelo próprio item). Uma mochila discreta deve ser vestida, mas não ocupa espaço de carga do personagem.'
  },

  'Óleo': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 0.5,
    'descricao': 'Um frasco com óleo inflamável para lampião. Você pode atirar o frasco em uma criatura em alcance curto com uma ação padrão. Se ela sofrer dano de fogo até o fim do seu próximo turno, sofre 1d6 pontos de dano extra e fica em chamas.'
  },

  'Organizador de Pergaminhos': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Um estojo de madeira ou couro rígido. Se você estiver vestindo um organizador de pergaminhos, pode sacar pergaminhos como uma ação livre.'
  },

  'Panfleto de Aforismos': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Cada panfleto de aforismos é específico de um deus e só funciona com seus devotos. Se estiver debilitado, enjoado, exausto, fatigado, fraco ou vulnerável, você pode gastar uma ação completa e 1 PM para remover uma dessas condições.'
  },

  'Patuá': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Esses saquinhos são vestidos como amuletos, pendurados no pescoço, e protegem o devoto de todos os males. Se tiver uma devoção, você recebe redução de dano 2/mundano e resistência a magia +1.'
  },

  'Pé de Cabra': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Esta barra de ferro fornece +5 em testes de Força para abrir portas, janelas e baús fechados. Um pé de cabra pode ser usado como arma, com as estatísticas de uma clava.'
  },

  'Prancheta': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Uma simples tabuleta de madeira com um pergaminho, no qual o usuário pode fingir escrever alguma coisa. Alguém que carrega uma prancheta é imediatamente identificado como uma figura de autoridade — talvez um inspetor de alguma guilda, ou um enviado de um nobre. Você pode fazer testes de Nobreza para etiqueta mesmo sem ser treinado.'
  },

  'Saco de Dormir': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Um colchão com uma coberta fina o bastante para ser enrolada e amarrada, é especialmente útil para aventureiros, que nunca sabem onde vão passar a noite. Dormir ao relento sem um acampamento e um saco de dormir diminui sua recuperação de PV e PM (veja a página 106).'
  },

  'Símbolo Sagrado': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Um medalhão de madeira ou metal com o símbolo de uma divindade. Se você estiver vestindo (normalmente com uma corrente ao redor do pescoço) ou empunhando o símbolo sagrado de um deus do qual é devoto, recebe +1 em testes de resistência.'
  },

  'Sinete': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Um estojo de madeira ou metal contendo cera, papéis e um anel ou carimbo com o símbolo pessoal do usuário. Reduz em –1 PM o custo das habilidades Autoridade Feudal e Favor e de outras habilidades em que, a critério do mestre, seu símbolo pessoal tenha algum peso.'
  },

  'Texto Sagrado': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Cada texto sagrado é específico de um deus e só funciona com seus devotos. Se estiver abalado, alquebrado, apavorado, esmorecido ou frustrado, você pode gastar uma ação completa e 1 PM para remover uma dessas condições.'
  },

  'Tocha': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Um bastão de madeira com algum combustível na ponta (geralmente trapos embebidos em parafina). Acender uma tocha é uma ação padrão. Ela ilumina um raio de 9m e dura uma cena. Pode ser usada como uma arma simples leve (dano 1d4 de impacto mais 1 de fogo, crítico x2).'
  },

  'Vara de Madeira': {
    'tipo': 'Gerais',
    'categoria': 'Equipamentos de Aventura',
    'espaco': 1.0,
    'descricao': 'Uma haste com 3m de comprimento. Útil para alcançar pontos distantes, mas frágil demais para servir como arma.'
  },

  'Alaúde Élfico': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Feito com madeira de alta qualidade e manufatura delicada, este alaúde gera notas vívidas e emocionantes. Enquanto empunha este item, você pode usar a habilidade Inspiração como uma ação de movimento. Conta como um instrumento musical.'
  },

  'Apito de Caça': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Este pequeno apito fornece +1 em Adestramento e permite usar manejar animal com um parceiro não inteligente (Int –4 ou –5) como ação livre uma vez por rodada.'
  },

  'Baralho Marcado': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Um baralho com marcações sutis, que só o usuário é capaz de reconhecer. Uma inspeção casual não revela nada além de um baralho comum. Você recebe +2 em testes de Jogatina com cartas. Contudo, se rolar 1 natural em um teste de Jogatina com este baralho, você é descoberto, o que pode levar a uma bela briga de taverna...'
  },

  'Cítara Heptatônica': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Um instrumento peculiar, com som misterioso, que gera uma atmosfera mística. Criaturas a sua escolha sob efeito de sua Inspiração recebem +2 na CD da primeira habilidade mágica que usarem.'
  },

  'Clarim da Ambição': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Feito de um fino metal, este clarim produz um som marcial, que muitos associam a um chamado às armas. Criaturas a sua escolha sob efeito de sua Inspiração recebem um bônus adicional de +1 em testes de resistência.'
  },

  'Coleção de Livros': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Uma pequena coleção de tomos e tratados sobre um assunto. Fornece +1 em Conhecimento, Guerra, Misticismo, Nobreza ou Religião (definido quando o item é comprado ou fabricado).'
  },

  'Cornamusa dos Anões': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 2.0,
    'descricao': 'Criada pelos anões para reverberar na acústica de cavernas, este instrumento é similar a uma gaita de foles, mas possui roncões imensos, que sobem pelas costas do músico numa curva e repousam em seus ombros. Diferente de outros instrumentos, a cornamusa é vestida e não empunhada (mas você ainda precisa ter pelo menos uma mão livre para usá-la). Enquanto você estiver vestindo a cornamusa, o custo de sua Inspiração é reduzido –1 PM, mas você sofre –2 na Defesa.'
  },

  'Equipamento de Viagem': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Um saco de lona contendo instrumentos úteis para sobreviver nos ermos, como pederneira (pedra para fazer fogo), panelas e talheres para cozinhar, anzól e linha para pescar e uma pequena pá. Um personagem sem este item sofre –5 em testes de Sobrevivência para fazer um acampamento. Não inclui saco de dormir ou barraca.'
  },

  'Espelho Cirúrgico': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Uma haste de metal ou madeira com um espelho na ponta, dotada de mecanismos que permitem controlar o ângulo do reflexo a partir da outra extremidade. Muito usado por médicos de campo que só podem contar consigo mesmos para suturar seus ferimentos. Se estiver usando um espelho cirúrgico, você não sofre a penalidade de –5 em testes de Cura em si mesmo.'
  },

  'Estandarte': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Um pedaço de tecido, geralmente retangular e com enfeites, com uma representação do brasão ou símbolo de uma família, senhor feudal ou deus. Montado em uma estrutura de madeira reforçada com metal, precisa ser empunhado com uma mão. Se você estiver empunhando um estandarte, seus capangas recebem +1 na Defesa e em rolagens de dano.'
  },

  'Estandarte Portátil': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Igual ao estandarte, mas feito para ser usado nas costas ou preso à sela de uma montaria. Deixa as mãos livres. Contudo, se estiver preso às costas, impõe uma penalidade de armadura de –2 e, se estiver preso à montaria, conta como um item vestido dela (veja p. 238).'
  },

  'Estojo de Disfarces': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Um conjunto de cosméticos, tintas para cabelo e algumas próteses simples (como bigodes e narizes falsos). Um personagem sem este item sofre –5 em testes de Enganação para disfarce.'
  },

  'Flauta Mística': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Um instrumento delicado, repleto de runas e pequenas gemas místicas. Um bardo que empunhe este item aumenta a CD para resistir às magias lançadas por ele em +1. Conta como um instrumento musical.'
  },

  'Flauta do Deserto': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Um instrumento delicado, repleto de runas e pequenas gemas místicas. Um bardo que empunhe este item aumenta a CD para resistir às magias lançadas por ele em +1. Conta como um instrumento musical.'
  },

  'Gaita de Foles': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Um instrumento polêmico — algumas culturas adoram seu som, mas a maioria das pessoas odeia! Apenas um músico muito habilidoso consegue transformar o lamento da gaita de foles em algo agradável. Ao usar Inspiração, faça um teste de Atuação (CD 20 + total de PM gastos na habilidade). Se passar, o bônus concedido pela Inspiração aumenta em +1. Se falhar, a habilidade não tem efeito, mas os PM são gastos da mesma forma.'
  },

  'Gazua': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Uma barra fina de ferro, com a ponta torta ou em forma de gancho. Um personagem sem este item sofre –5 em testes de Ladinagem para abrir fechaduras.'
  },

  'Instrumentos de <Ofício>': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Existe uma versão deste item para cada perícia de Ofício. Por exemplo, martelo, pregos e serrote para Ofício (carpinteiro), pergaminhos em branco, tinta e pena para Ofício (escriba) e assim por diante. Um personagem sem os instrumentos de seu Ofício sofre –5 nessa perícia.'
  },

  'Instrumento Musical': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Um instrumento típico, como um bandolim, flauta ou lira. Veja o quadro acima para as regras deste item.'
  },

  'Lira de Casco de Tartaruga': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Um instrumento suave, que produz um som pacífico e acalentador. Bardos que usam liras costumam ser belos jovens em togas esvoaçantes. Suas Músicas e magias de bardo de cura recuperam +1 PV por dado de cura.'
  },

  'Luneta': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Este instrumento valioso consiste de um cilindro metálico com duas lentes. Fornece +5 em testes de Percepção para observar coisas em alcance longo ou além.'
  },

  'Maleta de Medicamentos': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Caixa de madeira com ervas, unguentos, bandagens e outros materiais úteis. Um personagem sem este item sofre –5 em Cura.'
  },

  'Marionetes': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Embora não produza nenhum som, este conjunto de bonecos articulados pode ser empregado como um “instrumento musical”. Você recebe +2 no teste oposto de Atuação para usar os poderes Música: Balada Fascinante e Fascinar em Massa, e na CD dos poderes Manipular e Manipular em Massa.'
  },

  'Molde Pré-Fabricado': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'A maior parte das engenhocas usa alguns princípios básicos, modificados e personalizados por cada inventor. Um molde pré-fabricado é um conjunto de peças já montadas, presentes em diversos tipos de engenhocas. Existe um molde para cada escola de magias. Usar um molde pré-fabricado diminui o tempo de fabricação de uma engenhoca que simule uma magia da respectiva escola para três dias.'
  },

  'Pandeiro das Estradas': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Um instrumento de ritmos populares, que convida todos a se juntar ao seu som. Você pode gastar uma ação de movimento, em vez de uma ação padrão, para manter a concentração em uma Música de bardo que exija isso.'
  },

  'Sela': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Uma peça de couro e pelego colocada sobre o lombo da montaria, sobre a qual o cavaleiro se senta. Inclui arreios para conduzir o animal. Um personagem montado em uma montaria sem sela sofre –5 em testes de Cavalgar. Usada no animal, a sela não ocupa espaço de carga do personagem.'
  },

  'Tambor das Profundezas': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Enquanto empunha este item, o alcance da habilidade Inspiração e de qualquer Música de Bardo é dobrado. Conta como um instrumento musical.'
  },

  'Tamborete Marcial': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Menor que um tambor, este instrumento é tocado com um par de baquetas pequenas. Produz um som rápido e cadenciado. Criaturas a sua escolha sob efeito de sua Inspiração recebem +3m em deslocamento.'
  },

  'Trombeta do Cruzado': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Esta trombeta santificada infunde energia divina nas criaturas que você convoca. Se estiver empunhando esta trombeta quando usa um poder concedido ou uma magia divina que convoca capangas (como Servos do Dragão ou Conjurar Mortos-vivos), o custo da habilidade é reduzido em –1 PM e os capangas convocados recebem +2 em rolagens de dano. Conta como um instrumento musical.'
  },

  'Trombeta dos Minotauros': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Quando você usa Inspiração, cada criatura a sua escolha sob efeito dessa habilidade recebe uma ação de movimento extra em seu próximo turno.'
  },

  'Violino Soprano': {
    'tipo': 'Gerais',
    'categoria': 'Ferramentas',
    'espaco': 1.0,
    'descricao': 'Um instrumento difícil de ser dominado, usado pelos bardos mais habilidosos. Ver um mestre violinista em ação é um grande incentivo ao virtuosismo em qualquer área. Cada criatura a sua escolha sob efeito de sua Inspiração recebe um bônus adicional de +1d4 em seu próximo teste de perícia (exceto testes de ataque).'
  },

  'Andrajos de Aldeão': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Consiste de camisa larga e calças soltas ou blusa e saia e não inclui botas — os mais pobres andam descalços. Fornece +2 em testes de Investigação para interrogar (ninguém se importa com o que um aldeão escuta) e, se você possuir o poder Aparência Inofensiva, a CD para resistir a ele aumenta em +2. Porém, impõe –2 em perícias baseadas em Carisma contra pessoas que se importam com classe social.'
  },

  'Anel Eclesiástico': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Este anel é um símbolo da autoridade de um sacerdote. Pessoas comuns tendem a se impressionar com estes anéis, até mesmo se ajoelhando para beijá-los na mão de seus portadores. Se for um clérigo ou frade e estiver vestindo um anel eclesiástico, você recebe +1 em Diplomacia e Intimidação.'
  },

  'Avental de Forja': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Um avental grosso, feito de couro tratado alquimicamente. Um artesão protegido dessa forma não precisa se preocupar com faíscas e pequenas gotas de metal derretido respingando sobre seu peito. Evitando ferimentos sérios, pode se arriscar mais ao trabalhar. Se estiver usando um avental de forja, você pode perder 1d6 PV para receber +1 em um teste de Ofício (cumulativo com outros itens).'
  },

  'Bandana': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Fornece +1 em Intimidação.'
  },

  'Botas Reforçadas': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Grossas e resistentes, estas botas de cano alto protegem contra perigos do terreno. Aumentam seu deslocamento em +1,5m se ele for reduzido por terreno difícil (após a redução).'
  },

  'Camisa Bufante': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Blusa colorida, com mangas e golas longas e encrespadas. Fornece +1 em Atuação.'
  },

  'Camisolão': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Esta roupa de dormir pode não ser muito elegante, mas com certeza é confortável! Feita de tecido macio (de preferência listrado), aberta o bastante para ser fresca no calor, aconchegante o suficiente para aquecer no frio, proporciona uma boa noite de sono a qualquer um. Inclui gorro com pompom (um acessório indispensável). Dormir com um camisolão e nenhum outro item vestido transforma condições de descanso confortáveis em luxuosas.'
  },

  'Capa com Dragonas': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Uma capa elegante com ombreiras, utilizada como parte de uniformes. Enquanto você estiver vestindo esta capa, sua armadura conta como um traje da corte e pode ser usada em bailes, festas e encontros da nobreza sem chamar atenção.'
  },

  'Capa Esvoaçante': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Fornece +1 em Enganação.'
  },

  'Capa Pesada': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Uma capa de couro grossa e resistente. Protege e aquece o corpo, fornecendo +1 em Fortitude.'
  },

  'Carcaça do Predador Primal': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Esta carcaça de um animal ou monstro é trabalhada na forma de uma capa ou manto. Quando adquire a forma de uma criatura selvagem (como pelo poder Forma Selvagem ou pela magia Metamorfose), o bônus na Defesa concedido pela forma aumenta em +1.'
  },

  'Casaca de Apetrechos': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 0.0,
    'descricao': 'Este casacão pesado recobre todo o corpo do usuário, estendendo-se até abaixo de seus joelhos. É forrado de bolsos por dentro e por fora, sendo ideal para carregar muitos pequenos itens de utilidade variada. Uma casaca de apetrechos aumenta sua capacidade de carga em 4 espaços (ela própria não gasta um espaço). Por ser volumosa e desajeitada, impõe uma penalidade de armadura de –2 e não pode ser usada com armadura.'
  },

  'Casaco Longo': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Feito de peles ou couro grosso forrado com lã, e impermeabilizado com óleo, este casaco é quente e pesado. Fornece +5 em testes de Fortitude para resistir a efeitos de frio, mas impõe penalidade de armadura de –2.'
  },

  'Chapéu Arcano': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Ele fornece +1 ponto de mana, mas apenas se você possuir a habilidade de classe Caminho do Arcanista.'
  },

  'Chapéu Emplumado': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Popular entre capitães piratas e duelistas fanfarrões, este enorme chapéu tem abas largas e uma gigantesca pluma. Na primeira rodada de um combate, você pode gastar uma ação de movimento para saudar seus inimigos. Se fizer isso, você recebe 1 PM temporário que dura até o fim da cena.'
  },

  'Elmo Leve': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Um capuz de couro ou peles, ou um capacete aberto. Fornece fortificação 25%, mas impõe –2 em Iniciativa e Percepção. Se você tiver proficiência com armaduras pesadas, anula essa penalidade.'
  },

  'Elmo Pesado': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Uma coifa (capuz de cota de malha) ou capacete fechado. Fornece fortificação 50%, mas impõe –5 em Iniciativa e Percepção. Se você tiver proficiência com armaduras pesadas, reduz essa penalidade para –2.'
  },

  'Enfeite de Elmo': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Um adorno chamativo, como crina de cavalo, plumas, asas ou um totem de animal. Fornece resistência a medo +2.'
  },

  'Farrapos de Ermitão': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Trapos “adornados” com plantas e raízes. Uma pessoa vestindo farrapos de ermitão não parece muito civilizada, e sofre –2 em Diplomacia e em testes de Investigação para interrogar. Entretanto, recebe +2 em Adestramento.'
  },

  'Garras do Predador Primal': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Estas garras de um animal ou monstro são trabalhadas na forma de um colar ou um par de braceletes. Quando adquire a forma de uma criatura selvagem (como pelo poder Forma Selvagem ou pela magia Metamorfose), você recebe +1 nas rolagens de dano com armas naturais.'
  },

  'Gorro de Ervas': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Formado por duas camadas de tecido, este chapéu é preenchido com ervas preparadas para auxiliar a concentração do usuário. Fornece +1 em Vontade.'
  },

  'Hábito Monástico': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Uma vestimenta simples, em geral de tecido cru, amarrada com um cinto de corda. A humildade dos religiosos que vestem estes hábitos só é rivalizada por sua temperança. Fornece +2 em Vontade contra efeitos mentais e aumenta em +2 a CD da magia Tranquilidade. Porém, impõe –2 em perícias baseadas em Carisma contra pessoas ricas, nobres ou arrogantes.'
  },

  'Jaqueta de Couro': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Uma jaqueta feita de couro que protege costas e braços, mas é aberta na frente. O couro pode variar de preto a marrom, com ou sem gola. Comum entre exploradores, ladinos e qualquer humanoide com aparência bonita e “perigosa”. Você recebe +1 em testes de Investigação para interrogar e gasta apenas metade do dinheiro (arredondado para cima) neles.'
  },

  'Luva de Falcoaria': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Esta luva recobre o antebraço do usuário, permitindo que uma ave de rapina pouse sobre ele sem machucá-lo com suas garras. Concede +2 em testes de Adestramento com pássaros e criaturas semelhantes (a critério do mestre).'
  },

  'Luva de Pelica': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Estas luvas delicadas preservam o tato e impedem que o suor deixe os dedos escorregadios. Fornecem +1 em Ladinagem.'
  },

  'Luva Magnética': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Esta luva tem pequenos ímãs nas pontas dos dedos, sendo útil para surrupiar objetos ferrosos sem chamar a atenção. A vítima de um teste de Ladinagem para punga sofre uma penalidade de –5 no teste de Percepção para notar que foi vítima disso.'
  },

  'Manopla': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Luva metálica que permite socos mais perigosos — o dano de seus ataques desarmados torna-se letal. Uma manopla conta como uma arma para receber melhorias e encantos para usá-los em seus ataques desarmados.'
  },

  'Manto Camuflado': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Um manto camuflado é feito para um tipo de terreno específico (veja a habilidade Explorador, na página 51). Por exemplo, um manto camuflado para floresta pode ser verde e marrom e coberto de folhas, enquanto um manto urbano pode ser cinza ou negro. Usar um manto camuflado no terreno correto fornece +2 em Furtividade.'
  },

  'Manto de Alto Sacerdote': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Um manto longo com mangas, que cobre todo o corpo. Esta batina é ricamente adornada, feita de tecidos finos de alta qualidade, e tem mais em comum com as vestimentas de um nobre do que com o hábito de um frade. Se você possuir o poder Autoridade Eclesiástica, recebe +1 PM por patamar acima de iniciante (somente após um dia de uso).'
  },

  'Manto Eclesiástico': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Um manto típico de igrejas e templos. Fornece +1 em Religião.'
  },

  'Máscara Bucal': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Esta máscara nada mais é que um pano que cobre nariz e boca do usuário. Ela permite respirar mas esconde boa parte das feições, deixando à mostra apenas olhos, testa e orelhas. A preferida de onze entre dez bandoleiros de estradas. Qualquer pessoa que veja um personagem usando uma máscara bucal deve passar em um teste de Percepção (CD 25) para ser capaz de descrevê-lo mais tarde (útil para fugir das autoridades após um crime).'
  },

  'Máscara Completa': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Esta máscara cobre totalmente o rosto. Como a área da máscara é maior, geralmente ela tem a forma de uma criatura ou entidade — ursos, demônios, golens, javalis... Tudo que couber na imaginação do artesão. Pode ser feita de argila, madeira, porcelana ou metal. Escolha uma perícia baseada em Carisma. A máscara concede +1 em testes dessa perícia, de acordo com sua forma (uma máscara de demônio pode ajudar em Intimidação, por exemplo).'
  },

  'Máscara de Baile': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Tapa a região dos olhos, testa e às vezes o nariz, deixando à mostra a boca, o queixo e as orelhas. Muito popular em bailes e festas requintadas... Ou picantes. Uma vez por cena, se estiver em um baile, festa ou outra situação apropriada (de acordo com o mestre), você pode colocar uma máscara de baile (ou trocar de máscara) para repetir um teste de Diplomacia ou Enganação.'
  },

  'Máscara de Soldador': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Uma chapa metálica que recobre o rosto, com um visor protegido por uma lente grossa e escurecida. A máscara garante maior segurança para os olhos e o rosto de um artesão, permitindo que ele chegue bem perto do item no qual está trabalhando e examine os mínimos detalhes. Quando faz um teste de Ofício, você pode fazer um teste de Percepção para ajudar a si mesmo e aplicar o bônus a esse teste.'
  },

  'Monóculo': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Uma lente corretiva utilizada para enxergar melhor com um olho, encaixada na órbita ocular do usuário. Isso é o que dizem para os tolos — na verdade, o monóculo é um símbolo de dignidade, austeridade e empáfia. Quando você usa a habilidade Orgulho em um teste de Vontade, o bônus fornecido por ela aumenta em +2.'
  },

  'Óculos de Aeronauta': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Esta proteção para os olhos é indispensável para baloeiros e aeronautas em geral. Fornece +1 em Pilotagem (cumulativo com outros bônus de itens).'
  },

  'Palmar': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Este equipamento é usado nas mãos, parecendo leques ou pequenas pranchas que as recobrem. Um personagem usando palmares não pode empunhar nada em nenhuma das mãos. Contudo, quando passa em um teste de Atletismo para natação, avança seu deslocamento inteiro (em vez de metade).'
  },

  'Penas do Predador Primal': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Estas penas de um animal ou monstro são costuradas como uma capa ou um capuz. Quando adquire a forma de uma criatura selvagem (como pelo poder Forma Selvagem ou pela magia Metamorfose), enquanto estiver nessa forma você recebe +2 em Atletismo e seu deslocamento aumenta em +3m.'
  },

  'Peruca': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Muitos aristocratas desejam penteados extravagantes sem todo o trabalho necessário para moldar seus cabelos. Ou simplesmente estão com piolhos, raspam a cabeça e desejam continuar bonitos. De qualquer forma, uma peruca permite que um personagem com Carisma menor que 0 seja considerado como se tivesse Carisma 0 para fins de perícias originalmente baseadas nesse atributo (exceto Adestramento) durante uma cena. Após a cena, a peruca deve ser penteada, limpa e recolocada, um processo que demora 1 hora e gasta T\$ 10.'
  },

  'Piercing de Umbigo': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Esta joia, muito apreciada por devotos do Deus da Paz, deve ser usada na barriga ou em outra parte do corpo visível e, por assim dizer, sensual. A CD para resistir às suas habilidades que causam as condições enfeitiçado, fascinado ou pasmo aumenta em +1, mas apenas se você estiver sem armadura ou usando uma armadura sensual (Heróis de Arton, Capítulo 3: Arsenal dos Heróis).'
  },

  'Robe Místico': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Um manto longo, adornado com temas arcanos. Fornece +1 em Misticismo.'
  },

  'Rondel': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Dois discos de aço costurados rebitados na armadura. Aumentam o bônus na Defesa de sua armadura em +1 (cumulativo com outros bônus de itens), mas afetam seus movimentos, impondo –2 em testes de ataque. Se você tiver proficiência com armaduras pesadas, anula essa penalidade.'
  },

  'Roupão Elegante': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Este traje de veludo é refinado e casual ao mesmo tempo, dando ao usuário uma aparência de descontração, autoconfiança e requinte. Você recebe +5 em testes de Diplomacia dentro de uma de suas estruturas (como sua base, negócio ou domínio) — é preciso estar em casa para que este item tenha efeito. Contudo, o roupão exige um ar relaxado: você não recebe seu benefício se estiver vestindo um item que forneça algum bônus em perícias baseadas em Força, Destreza ou Constituição, ou uma armadura.'
  },

  'Rufo': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Esta gola adornada e apertada é ajustada ao redor do pescoço, dando a aparência de que o usuário está sufocando... mas aumentando muito sua elegância em certos círculos. Se você usar um traje da corte em conjunto com um rufo, o traje passa a fornecer +1 em Diplomacia (cumulativo com quaisquer bônus do próprio traje).'
  },

  'Sandálias': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Um solado resistente para proteger os pés de objetos pontiagudos como pedras e espinhos, mas não da chuva. Muitas vezes sandálias são usadas como sinal de humildade e abnegação. Impõem uma penalidade de –2 em testes para resistir a condições climáticas e para evitar ser derrubado no chão. Entretanto, fornecem +1 ponto de mana, mas apenas se você for um conjurador divino.'
  },

  'Sapatos Confortáveis': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Calçados apropriados para uso em jornadas longas, preservando os pés do usuário. Se estiver vestindo sapatos confortáveis, você ignora o primeiro teste de Fortitude para marcha forçada (Tormenta20, p. 270). A critério do mestre, esse benefício pode se aplicar em outros testes de Fortitude para situações semelhantes.'
  },

  'Sapatos de Camurça': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Leves e resistentes, aprimoram o equilíbrio e a firmeza dos pés, fornecendo +1 em Acrobacia.'
  },

  'Sapatos de Salto Alto': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Para alguns, a elegância vem antes do conforto, e a prova são estes verdadeiros instrumentos de tortura em nome da moda. Com estes sapatos, seu deslocamento é reduzido em –1,5m e você falha automaticamente em testes de Fortitude para marcha forçada. Em compensação, uma vez por cena você pode escolher uma criatura e caminhar na frente dela (uma ação completa). Se fizer isso, você pode usar o poder Atraente pelo restante da cena contra essa criatura (se já tiver esse poder, em vez disso o bônus que ele fornece contra essa criatura aumenta para +5).'
  },

  'Tabardo': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Uma peça de tecido usada como um colete, cobrindo o peito e as costas. Geralmente ostenta a heráldica de um reino, igreja, casa nobre ou ordem de cavaleiros. Fornece +1 em Diplomacia.'
  },

  'Tonsura': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 0.0,
    'descricao': 'Não uma roupa, mas um estilo de cabelo. A tonsura pode significar que o devoto tem o topo da cabeça raspado, ou toda a frente do couro cabeludo, ou ainda algum corte mais exótico. A maioria das pessoas acha um sacerdote tonsurado bastante engraçado e “bonitinho”. Impõe –5 em Intimidação, mas permite usar o poder Aparência Inofensiva. Se já tiver este poder, em vez disso você pode usá-lo contra as duas primeiras criaturas inteligentes que o atacarem em uma cena. Uma tonsura conta como um item vestido porque você precisa deixar a cabeça à mostra, mas não ocupa um espaço.'
  },

  'Traje da Corte': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Roupas de luxo, feitas sob medida e adequadas à nobreza e realeza. Inclui algumas joias, como anéis e colares. Em certos ambientes (um baile, um salão de palácio), um personagem que não esteja vestindo este item sofre –5 em perícias baseadas em Carisma.'
  },

  'Traje de Viajante': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 0,
    'descricao': 'Inclui botas, calças ou saias, cinto, camisa de linho e capa com capuz. A roupa padrão de aventureiros.'
  },

  'Túnica do Virtuoso': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 0,
    'descricao': 'Esta túnica de algodão tem um corte simples e prático, que faz jus às verdadeiras virtudes de um paladino. Conta como uma Virtude Paladinesca (Tormenta20, p. 84) para cálculo dos PM adicionais que você recebe por esses poderes (somente após um dia de uso).'
  },

  'Veste Acolchoada': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Este traje completo (casaco, calças, capuz) é feito de tecido resistente estofado com lã ou algodão. Usado sob uma armadura, aumenta sua penalidade de armadura em –2, mas reduz o multiplicador de crítico de qualquer ataque sofrido em –1 (mínimo x2).'
  },

  'Veste de Seda': {
    'tipo': 'Gerais',
    'categoria': 'Vestuários',
    'espaco': 1.0,
    'descricao': 'Esta roupa leve e elegante deixa seus movimentos os mais livres possíveis. Fornece +1 em Reflexos.'
  },

  'Afiador Solar': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 1.0,
    'descricao': 'Esta pequena pedra de amolar canaliza luz para suas armas. Quando lança uma magia que tenha como alvo uma arma e que forneça dados adicionais de dano a ela, você pode mudar o tipo desse dano adicional para luz.'
  },

  'Báculo da Retribuição': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 1.0,
    'descricao': 'Este bastão longo possui uma ponta curva, geralmente adornada com um símbolo religioso. Sempre que gastar pelo menos 1 PM em uma magia de cura de luz, role 1d4. Com um resultado 4, além do normal, a magia recupera 1 PM de cada criatura curada.'
  },

  'Bolsa de Pó': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 1.0,
    'descricao': 'Uma bolsa com pó multicolorido, fabricado a partir das pétalas trituradas de flores que nascem apenas na Pondsmânia. Quando lança uma magia de encantamento ou ilusão, você recebe +2 PM para gastar em aprimoramentos.'
  },

  'Cajado Arcano': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 2.0,
    'descricao': 'Um cajado típico, feito de madeira de boa qualidade e entalhado com runas. O limite de PM que você pode gastar em magias arcanas e a CD para resistir a elas aumentam em +1. Para fornecer seus benefícios, um cajado precisa ser empunhado com as duas mãos. Ele pode ser usado como arma, com as estatísticas de um bordão.'
  },

  'Cetro Elemental': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 1.0,
    'descricao': 'Este cetro possui uma pedra preciosa em sua ponta: esmeralda (ácido), topázio (eletricidade), rubi (fogo) ou safira (frio). Quando lança uma magia que causa dano do tipo da pedra, o dano aumenta em um dado do mesmo tipo.'
  },

  'Compasso Místico': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 1.0,
    'descricao': 'Este compasso ostenta marcações geométricas combinadas com símbolos arcanos. Quando lança uma magia com efeito em área, você pode excluir um alvo da área afetada.'
  },

  'Contas de Oração': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 1.0,
    'descricao': 'Elas têm a função de ajudar o devoto a contar as orações ou cânticos que já fez, assim auxiliando-o a se concentrar em suas orações. Aumenta seu limite de PM para magias divinas em +1.'
  },

  'Costela de Lich': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 1.0,
    'descricao': 'Suas magias causam +1d6 pontos de dano de trevas. Se estiver empunhando esta varinha você não recupera PV por efeitos mágicos de cura.'
  },

  'Dedo de Ente': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 1.0,
    'descricao': 'Sempre que gastar pelo menos 1 PM para lançar uma magia, role 1d4. Com um resultado 4, você recupera 1 PM.'
  },

  'Estola': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 1.0,
    'descricao': 'Uma faixa larga e comprida que sacerdotes usam em torno do pescoço. Cada estola é adornada com símbolos que remetem a uma magia divina específica, e o uso de um destes acessórios indica que o sacerdote está ocupado com algum dever eclesiástico ligado a essa magia. A CD para resistir à magia divina representada na estola aumenta em +2. Ao contrário de outros itens esotéricos, uma estola pode ser vestida em vez de empunhada.'
  },

  'Flauta Convocadora': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 1.0,
    'descricao': 'Esta réplica de flauta é esculpida em um único pedaço de cristal. Quando lança uma magia que conjura capangas, você conjura um capanga adicional do mesmo tipo.'
  },

  'Frasco Purificador': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 1.0,
    'descricao': 'Este pequeno vasilhame contém 10 doses de uma combinação de água e especiarias santificadas. Quando lança uma magia que tenha uma criatura como alvo, você pode gastar uma quantidade dessas doses (limitada por sua Sabedoria); para cada dose gasta, o alvo da magia também recupera 1d4 PV. Recarregar um frasco purificador é uma ação completa e consome 2 doses de água benta. Um frasco purificador só pode ser usado por devotos de divindades que canalizam energia positiva.'
  },

  'Luva de Ferro': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 1.0,
    'descricao': 'Um conjunto de dedais interligados por correntes. Suas magias arcanas pessoais que concedem bônus na Defesa ou em testes de resistências têm esse bônus aumentado em +1.'
  },

  'Mandala Onírica': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 1.0,
    'descricao': 'Esta mandala é feita de delicados fios metálicos entrelaçados. Quando ao menos um inimigo falha no teste de Vontade de uma de suas magias, você recebe 1 PM temporário (limitado pelo total de PM gasto na magia).'
  },

  'Medalhão Afiado': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 1.0,
    'descricao': 'Um pequeno medalhão com bordas afiadas e a imagem de uma arma gravada. Quando você lança uma magia que fornece um bônus em testes de ataque, ela também fornece +1 na margem de ameaça desses ataques.'
  },

  'Medalhão de Prata': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 1.0,
    'descricao': 'Gravado com uma runa pessoal do conjurador, este medalhão de prata diminui em –1 PM o custo de magias de alcance pessoal.'
  },

  'Orbe Cristalino': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 1.0,
    'descricao': 'Esta esfera perfeita concentra seu poder mágico. O limite de PM que você pode gastar em magias arcanas aumenta em +1.'
  },

  'Ostensório Santificado': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 1.0,
    'descricao': 'Uma obra de arte dedicada ao deus, muitas vezes contendo uma relíquia. Escolha uma magia que você possa lançar. Seu custo diminui em –1 PM (cumulativo com outras reduções), mas somente se for lançada em devotos do seu deus.'
  },

  'Rede de Almas': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 1.0,
    'descricao': 'Esta pequena rede decorada com ossos só pode ser usada por devotos de divindades que canalizam energia negativa. Quando lança uma magia divina de trevas, para cada resultado máximo nos dados de dano da magia (incluindo dados maximizados), você recebe 1 PV temporário cumulativo.'
  },

  'Tomo Hermético': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 1.0,
    'descricao': 'Um livro de tratados que aumentam a sua compreensão sobre uma escola de magia específica. A CD para resistir a suas magias arcanas dessa escola aumenta em +2.'
  },

  'Turíbulo Ungido': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 1.0,
    'descricao': 'Um vaso ou incensário formado por um fornilho na ponta de uma corrente, onde se queimam ervas e incensos. Aumenta a área de suas magias em +1,5m (uma magia que afeta um raio de 3m passa a afetar um raio de 4,5m, por exemplo).'
  },

  'Varinha Arcana': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 1.0,
    'descricao': 'Uma varinha típica, feita de madeira de boa qualidade e entalhada com runas. A CD para resistir a suas magias arcanas aumenta em +1.'
  },

  'Varinha Armamentista': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 1.0,
    'descricao': 'Feita de metal ou marfim, esta varinha canaliza seu poder pessoal para a energia da magia. Aumenta o bônus de dano fornecido pelo poder Arcano de Batalha em +2.'
  },

  'Cajado das Marés': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 1.0,
    'especifico': true,
    'descricao': 'Este cajado arcano glacial é feito de coral azul e conchas. Você recebe deslocamento de natação 9m (se já possui deslocamento de natação, ele aumenta em +3m). Além disso, você pode gastar uma ação de movimento e 2 PM para conjurar um redemoinho que empurra todos os inimigos adjacentes 4,5m para longe de você (Ref CD Int evita).'
  },

  'Cálice Sagrado': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 1.0,
    'especifico': true,
    'descricao': 'Este cálice pode ser luxuoso ou humilde — de ouro e adornado com gemas, ou de barro e feitio rústico —, conforme a divindade à qual foi consagrado. O custo de suas magias divinas diminui em –2 PM e todos os efeitos variáveis delas aumentam em +1 por dado.'
  },

  'Relógio do Arcanista': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 1.0,
    'especifico': true,
    'descricao': 'Este relógio de bolso com corpo de prata possui símbolos arcanos no lugar de números em seu mostrador, e permite manipular o tempo necessário para lançar magias arcanas. Quando lança uma magia arcana com execução de movimento, padrão ou completa, você pode gastar +4 PM para lançá-la como uma ação livre. Se você possuir o poder Magia Acelerada, em vez disso o custo para usá-lo diminui em –2 PM.'
  },

  'Varinha Milenar': {
    'tipo': 'Gerais',
    'categoria': 'Esotéricos',
    'espaco': 1.0,
    'especifico': true,
    'descricao': 'A varinha milenar conta como uma varinha arcana, mas aumenta a CD para resistir a suas magias arcanas em +4 e aumenta todos os dados de dano de suas magias arcanas em um passo. É um item poderoso, mas exigente: se um inimigo passar em um teste de resistência contra uma magia sua, você perde 1 PV por PM gasto na magia.'
  },

  'Ácido': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Preparados',
    'espaco': 0.5,
    'descricao': 'Frasco de vidro contendo um ácido alquímico altamente corrosivo. Para usar o ácido, você gasta uma ação padrão e escolhe uma criatura em alcance curto. Essa criatura sofre 2d4 pontos de dano de ácido (Reflexos CD Des reduz à metade).'
  },

  'Ácido Concentrado': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Preparados',
    'espaco': 0.5,
    'descricao': 'Como ácido, mas o alvo sofre 4d8 pontos de dano de ácido e fica vulnerável até o fim da cena (Reflexos CD Des reduz à metade e evita a condição).'
  },

  'Analgésico': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Preparados',
    'espaco': 0.5,
    'descricao': 'Mais barato e menos eficiente que cura verdadeira, um analgésico apenas mascara os sintomas dos ferimentos, permitindo que um personagem continue lutando por pura força de vontade. Usar um analgésico é uma ação padrão. Ao usá-lo, role 2d4. Esse é o máximo de pontos de mana que você poderá gastar com essa dose do analgésico. Até o fim da cena, ou até atingir esse máximo de PM, sempre que sofrer dano você pode gastar 1 PM para reduzir esse dano em 5.'
  },

  'Bálsamo Restaurador': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Preparados',
    'espaco': 0.5,
    'descricao': 'Uma pasta verde e fedorenta, feita de ervas medicinais. Usá-la é uma ação completa e recupera 2d4 pontos de vida.'
  },

  'Bomba': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Preparados',
    'espaco': 0.5,
    'descricao': 'Uma granada rudimentar. Para usar a bomba, você precisa empunhá-la, gastar uma ação de movimento para acender seu pavio e uma ação padrão para arremessá-la em um ponto em alcance curto. Criaturas a até 3m desse ponto sofrem 6d6 pontos de dano de impacto (Reflexos CD Des reduz à metade).'
  },

  'Cosmético': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Preparados',
    'espaco': 0.5,
    'descricao': 'Perfume ou maquiagem. Usá-lo é uma ação completa e fornece +2 em testes de perícias baseadas em Carisma até o fim da cena.'
  },

  'Elixir do Amor': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Preparados',
    'espaco': 0.5,
    'descricao': 'Um humanoide que beba este líquido adocicado fica apaixonado pela primeira criatura que enxergar (condição enfeitiçado; Vontade CD Car anula). O efeito dura 1d3 dias.'
  },

  'Essência de Mana': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Preparados',
    'espaco': 0.5,
    'descricao': 'Esta poção feita de ervas raras e compostos alquímicos recupera energia pessoal. Beber a essência de mana é uma ação padrão e recupera 1d4 pontos de mana.'
  },

  'Estalinho Alquímico': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Preparados',
    'espaco': 0.5,
    'descricao': 'Este preparado gera uma onda de choque e um estouro muito alto (o tal “estalinho”) quando detonado. Para usá-lo, você precisa empunhá-lo e gastar uma ação padrão para arremessá-lo em um ponto em alcance curto. Criaturas a até 3m desse ponto sofrem 4d6 pontos de dano de impacto e ficam surdas (Fortitude CD Des reduz à metade e evita a condição).'
  },

  'Extrato de Gelo Eterno': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Preparados',
    'espaco': 0.5,
    'descricao': 'Um frasco de vidro contendo um líquido congelante. Para usar o extrato, você gasta uma ação padrão e escolhe uma criatura em alcance curto. Essa criatura sofre 2d12 pontos de dano de frio e fica lenta por 1 rodada (Reflexos CD Des reduz à metade e evita a condição).'
  },

  'Extrato de Oxxdon': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Preparados',
    'espaco': 0.5,
    'descricao': 'Este frasco de vidro contém um extrato da substância secretada pelo oxxdon, capaz de arruinar objetos metálicos. Para usá-lo, você deve gastar uma ação padrão e arremessá-lo em um quadrado de 1,5m em alcance curto. Objetos não mágicos de metal na área são destruídos e criaturas de metal (como golens) ficam fatigadas, mesmo que sejam imunes a essa condição. Em ambos os casos, um teste de Fortitude (CD Des) para cada item ou criatura evita o efeito. Remover a fadiga causada pelo extrato exige 1 hora de trabalho, T\$ 50 em materiais e passar em um teste de Ofício (artesão) contra CD 20.'
  },

  'Fogo Alquímico': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Preparados',
    'espaco': 0.5,
    'descricao': 'Frasco de cerâmica contendo uma substância que entra em combustão em contato com o ar. Para usar o fogo alquímico, você gasta uma ação padrão e escolhe uma criatura em alcance curto. Essa criatura sofre 1d6 pontos de dano de fogo e fica em chamas. Um teste de Reflexos (CD Des) reduz o dano à metade e evita as chamas.'
  },

  'Frasco Abissal': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Preparados',
    'espaco': 0.5,
    'descricao': 'Para usar o frasco abissal, você gasta uma ação padrão e arremessa-o em um ponto em alcance curto. Todas as criaturas a até 3m desse ponto sofrem 6d6 pontos de dano de fogo e ficam em chamas (Reflexos CD Des reduz à metade e evita a condição). As chamas causadas por este preparado são mais fortes: causam 2d6 pontos de dano de fogo por rodada e exigem que a vítima gaste uma ação completa e passe em um teste de Reflexos (CD 20) ou mergulhe em água para apagá-las.'
  },

  'Granada Redentora': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Preparados',
    'espaco': 0.5,
    'descricao': 'Este dispositivo contém uma carga de um preparado curativo santificado. Para usar a granada redentora, você precisa empunhá-la e gastar uma ação padrão para arremessá-la em um ponto em alcance curto. Criaturas a até 3m desse ponto recuperam 6d4 pontos de vida por luz. Este item só pode ser fabricado por devotos de deuses que canalizam energia positiva.'
  },

  'Incenso': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Preparados',
    'espaco': 0.5,
    'descricao': 'Estes bastões delgados podem ser acesos, lentamente liberando um cheiro agradável no ambiente. Como alternativa, incensos podem ser grânulos queimados em braseiros. Seja como for, a atmosfera criada pela queima de um incenso facilita a conexão com os deuses. Se gastar um incenso como parte de uma Missa, cada participante recebe 2 PM temporários (cumulativos com os efeitos da Missa).'
  },

  'Lucidílico': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Preparados',
    'espaco': 0.5,
    'descricao': 'Este líquido, uma criação atribuída a devotos do Deus do Caos, parece ser formado por cores e texturas variadas, frequentemente em movimento. Bebê-lo é uma ação padrão; ao fazer isso, e no início de cada um dos seus turnos, role um dado. Em um resultado ímpar, você perde 1 PM. Em um resultado par, você pode executar uma ação de movimento adicional nesse turno. A cada três resultados pares em sequência, a ação adicional pode ser padrão. O efeito do lucidílico dura até o fim da cena ou até você ficar sem PM.'
  },

  'Pó de Cinza': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Preparados',
    'espaco': 0.5,
    'descricao': 'Este pó mineral serve como lubrificante para mecanismos. Gastar uma dose de pó de cinza fornece +5 em um teste de Ladinagem para abrir fechaduras ou sabotar (cumulativo com o bônus fornecido por outros itens).'
  },

  'Pó do Aparecimento': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Preparados',
    'espaco': 0.5,
    'descricao': 'Um item favorito de aventureiros que se deparam com muitos inimigos invisíveis. Um frasco contendo um pó de alguma cor berrante bastante grudento. Para usá-lo, você gasta uma ação padrão e escolhe um ponto em alcance curto. Criaturas invisíveis a até 3m desse ponto deixam de estar invisíveis e passam a ter apenas camuflagem leve. Remover o pó do aparecimento demora 1 minuto.'
  },

  'Pó do Desaparecimento': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Preparados',
    'espaco': 0.5,
    'descricao': 'Uma criatura ou objeto coberto por este pó torna-se invisível (como em Invisibilidade) por 2d6 rodadas. O usuário não sabe quando a invisibilidade vai terminar.'
  },

  'Santa Granada de Mão': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Preparados',
    'espaco': 0.5,
    'descricao': 'Unindo fé e ciência, este controverso equipamento é a melhor escolha contra hordas de mortos-vivos e abissais. Para usar a granada, você precisa empunhá-la, gastar uma ação de movimento para acender seu pavio e uma ação padrão para arremessá-la em um ponto em alcance curto. Mortos–vivos e abissais a até 3m desse ponto sofrem 6d12 pontos de dano de luz (Reflexos CD Sab reduz à metade). Este item só pode ser fabricado por devotos de deuses que canalizam energia positiva.'
  },

  'Visco Persistente': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Preparados',
    'espaco': 0.5,
    'descricao': 'O líquido leitoso contido neste frasco se transforma em uma gosma corrosiva instantaneamente em contato com o ar. Para usá-lo, você gasta uma ação padrão e escolhe uma criatura em alcance curto. Essa criatura sofre 4d4 pontos de dano de ácido e fica enredada (Fortitude CD Des reduz à metade e evita a condição). Uma criatura enredada pode se soltar com uma ação padrão e um teste de Atletismo contra a CD do visco.'
  },

  'Baga-de-Fogo': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Catalisadores',
    'espaco': 0.5,
    'descricao': 'Pequeno fruto vermelho, apreciado por seu sabor picante. Usado como catalisador, adiciona +1d6 de dano de fogo a magias.'
  },

  'Cristal Reflexivo': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Catalisadores',
    'espaco': 0.5,
    'descricao': 'Um fragmento de um material refletor como espelho, que duplica as propriedades divinatórias de certas magias. Quando lança uma magia de adivinhação, você recebe +1 na Defesa pela duração da magia.'
  },

  'Dente-de-Dragão': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Catalisadores',
    'espaco': 0.5,
    'descricao': 'Uma flor comum em regiões montanhosas, especialmente nas Sanguinárias, possui formato parecido com uma presa de monstro. Suas propriedades místicas aumentam o dano de magias em um dado do mesmo tipo.'
  },

  'Essência Abissal': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Catalisadores',
    'espaco': 0.5,
    'descricao': 'Um líquido espesso, produzido através do sangue de criaturas demoníacas. Aumenta os dados de dano de magias de fogo em uma categoria — d4 para d6, d6 para d8, d8 para d10 e d10 para d12 (o máximo).'
  },

  'Essência Fantasmal': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Catalisadores',
    'espaco': 0.5,
    'descricao': 'Uma pasta fabricada a partir de ectoplasma encontrado em locais de aparições fantasmagóricas. A magia ignora 5 pontos da RD de todas as criaturas afetadas.'
  },

  'Favo de Mel': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Catalisadores',
    'espaco': 0.5,
    'descricao': 'Um favo doce e saboroso. Quando lança uma magia divina, você pode remover uma condição de cansaço de uma das criaturas afetadas por ela. Ao contrário de outros catalisadores, você pode empunhar vários favos de mel na mesma mão e usá-los na mesma magia para afetar criaturas diferentes.'
  },

  'Fitilho Consagrado': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Catalisadores',
    'espaco': 0.5,
    'descricao': 'Esta pequena fita é amarrada ao pulso (não precisa ser empunhada, nem conta como um item vestido). Quando lança uma magia divina, você pode gastar o fitilho para receber +1 PM para gastar em um aprimoramento.'
  },

  'Flor de Orlyn': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Catalisadores',
    'espaco': 0.5,
    'descricao': 'Quando aplicada a uma magia de cura que afeta uma criatura, esta flor dourada faz com que uma segunda criatura no alcance da magia recupere uma quantidade de PV igual à metade do efeito da magia.'
  },

  'Frasco de Luz': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Catalisadores',
    'espaco': 0.5,
    'descricao': 'Este pequeno frasco cristalino contém uma gota de um líquido luminoso. Fornece +2 na CD de magias de luz.'
  },

  'Lantejoula': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Catalisadores',
    'espaco': 0.5,
    'descricao': 'Um pequeno pedaço de um material reflexivo, que é consumido como parte da magia. Diminui o custo de magias de ilusão em –1 PM.'
  },

  'Líquen Lilás': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Catalisadores',
    'espaco': 0.5,
    'descricao': 'Esta estranha planta tem aspecto cristalino e cresce em abundância na região das Uivantes. Adiciona +1d6 de dano de frio a magias.'
  },

  'Musgo Púrpura': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Catalisadores',
    'espaco': 0.5,
    'descricao': 'Encontrado em florestas fechadas, esse fungo cintilante possui propriedades que fornecem +2 na CD de magias de ilusão.'
  },

  'Noz Saltadora': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Catalisadores',
    'espaco': 0.5,
    'descricao': 'Uma semente encantada com uma fagulha de magia de teletransporte. Após lançar a magia, você pode se teletransportar para qualquer espaço desocupado em 4,5m.'
  },

  'Ossos de Monstro': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Catalisadores',
    'espaco': 0.5,
    'descricao': 'Pequenas falanges de criaturas monstruosas, tratadas com óleos alquímicos. Fornece +2 na CD de magias de necromancia.'
  },

  'Pena de Anjo': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Catalisadores',
    'espaco': 0.5,
    'descricao': 'Os alvos de uma magia divina lançada com uma pena de anjo recuperam 1d8 PV (além dos efeitos da magia).'
  },

  'Pedra de Sombras': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Catalisadores',
    'espaco': 0.5,
    'descricao': 'Este fragmento de escuridão sólida reduz em –1 PM o custo de magias de trevas.'
  },

  'Pó de Cristal': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Catalisadores',
    'espaco': 0.5,
    'descricao': 'Uma pitada de pó de um mineral cristalino puro, como quartzo ou topázio. Diminui o custo de magias de encantamento em –1 PM.'
  },

  'Pó de Giz': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Catalisadores',
    'espaco': 0.5,
    'descricao': 'Calcário esmagado em pó, uma substância comum que, usada como catalisador, diminui o custo de magias de convocação em –1 PM.'
  },

  'Presa do Deus da Trapaça': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Catalisadores',
    'espaco': 0.5,
    'descricao': 'Você recebe 25% de chance de ignorar ataques e efeitos (incluindo de área) por 1 rodada.'
  },

  'Ramo Verdejante': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Catalisadores',
    'espaco': 0.5,
    'descricao': 'Esta combinação de ervas potencializa magias de cura, aumentando sua cura em +1 PV por dado.'
  },

  'Saco de Sal': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Catalisadores',
    'espaco': 0.5,
    'descricao': 'Um pequeno saco de couro com sal marinho. Fornece +2 na CD de magias de abjuração.'
  },

  'Seixo de Âmbar': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Catalisadores',
    'espaco': 0.5,
    'descricao': 'Essa “gema” feita de seiva de árvore fossilizada diminui o custo de magias de transmutação em –1 PM.'
  },

  'Terra de Cemitério': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Catalisadores',
    'espaco': 0.5,
    'descricao': 'Adiciona +1d6 de dano de trevas a magias.'
  },

  'Vela Eclesiástica': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Catalisadores',
    'espaco': 0.5,
    'descricao': 'Esta vela sagrada funciona como um foco para suas preces. Usada como catalisador em uma magia divina com duração sustentada, permite que ela não conte no limite de magias que você pode sustentar simultaneamente. Ao contrário de outros catalisadores, a vela é consumida lentamente enquanto a magia é sustentada. Por isso, ela deve ser empunhada por toda a duração da magia. Você só pode ter uma magia sustentada adicional dessa forma por vez.'
  },

  'Beladona': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Venenos',
    'espaco': 0.5,
    'descricao': 'Ingestão, vítima fica paralisada (lenta) por 3 rodadas. A CD para fabricar e para resistir a este veneno aumenta em +5.'
  },

  'Bolor Hemorrágico': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Venenos',
    'espaco': 0.5,
    'descricao': 'Esta pasta marrom reduz a capacidade de cicatrização. Contato, vítima fica sangrando e a CD para remover essa condição aumenta em +5 (fica sangrando).'
  },

  'Bruma Sonolenta': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Venenos',
    'espaco': 0.5,
    'descricao': 'Inalação, vítima fica inconsciente (enjoada por 1 rodada).'
  },

  'Cicuta': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Venenos',
    'espaco': 0.5,
    'descricao': 'Ingestão, perde 1d12 PV por rodada durante 3 rodadas (perde 1d12 PV).'
  },

  'Essência de Sombra': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Venenos',
    'espaco': 0.5,
    'descricao': 'Contato, vítima fica debilitada (fraca).'
  },

  'Fumaça Onírica': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Venenos',
    'espaco': 0.5,
    'descricao': 'Este gás de cores variadas afeta a mente, fazendo a vítima experimentar ilusões encantadoras. Inalação, vítima fica fascinada por 3 rodadas, apenas uma vez por cena (ofuscada por 1 rodada). Este veneno é resistido com Vontade.'
  },

  'Gás Moroso': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Venenos',
    'espaco': 0.5,
    'descricao': 'Este gás azulado inibe as reações, reduzindo as capacidades de defesa. Inalação, vítima fica vulnerável (vulnerável por 1 rodada).'
  },

  'Névoa Tóxica': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Venenos',
    'espaco': 0.5,
    'descricao': 'Inalação, perde 1d12 PV por rodada durante 3 rodadas (perde 1d12 PV).'
  },

  'Peçonha Comum': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Venenos',
    'espaco': 0.5,
    'descricao': 'Contato, perde 1d12 PV.'
  },

  'Peçonha Concentrada': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Venenos',
    'espaco': 0.5,
    'descricao': 'Contato, perde 1d12 PV por rodada durante 3 rodadas (perde 1d12 PV).'
  },

  'Peçonha Potente': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Venenos',
    'espaco': 0.5,
    'descricao': 'Contato, perde 2d12 PV por rodada durante 3 rodadas (perde 2d12 PV).'
  },

  'Pó de Lich': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Venenos',
    'espaco': 0.5,
    'descricao': 'Ingestão, perde 4d12 PV por rodada durante 5 rodadas (perde 4d12 PV). A CD para fabricar e para resistir a este veneno aumenta em +5.'
  },

  'Riso do Deus do Caos': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Venenos',
    'espaco': 0.5,
    'descricao': 'Este gás púrpura faz a vítima rir descontroladamente e agir de forma caótica. Inalação, vítima fica confusa (lenta por 1 rodada).'
  },

  'Seiva Necrótica': {
    'tipo': 'Gerais',
    'categoria': 'Alquímicos',
    'tipoGeral': 'Venenos',
    'espaco': 0.5,
    'descricao': 'Preparada a partir da seiva de plantas impregnadas de energia negativa, esta substância causa ferimentos que não cicatrizam naturalmente. Contato, perde 2d6 PV por rodada durante 3 rodadas (perde 2d6 PV). Pontos de vida perdidos por seiva necrótica só podem ser recuperados com efeitos mágicos de luz.'
  },

  'Captador de Luz': {
    'tipo': 'Gerais',
    'categoria': 'Aparatos',
    'espaco': 1.0,
    'descricao': 'Um conjunto de lentes e cristais adaptado à engenhoca, capaz de não apenas captar a luz mundana do ambiente, mas também a energia positiva presente nela. Toda cura de luz fornecida pela engenhoca aumenta em +1 por dado. Funciona apenas com engenhocas com efeitos de cura de luz.'
  },

  'Comutador': {
    'tipo': 'Gerais',
    'categoria': 'Aparatos',
    'espaco': 1.0,
    'descricao': 'Uma bobina de metal místico, capaz de captar e potencializar a energia do ambiente. Diminui o custo total dos aprimoramentos da engenhoca em –1 PM.'
  },

  'Conversor-Alimentador': {
    'tipo': 'Gerais',
    'categoria': 'Aparatos',
    'espaco': 1.0,
    'descricao': 'Este frasco de vidro é ligado a tubos de metal e estranhos mecanismos em forma de antena. Comporta três doses de essência de mana (ou outros preparados alquímicos que forneçam PM). Quando ativa a engenhoca, você pode gastar um preparado alquímico que forneça PM e usar os PM fornecidos para pagar seu custo de aprimoramentos e para sustentá-la (caso se aplique).'
  },

  'Engenho de Automação': {
    'tipo': 'Gerais',
    'categoria': 'Aparatos',
    'espaco': 1.0,
    'descricao': 'Este aparato envolve dezenas de engrenagens e pistões que funcionam sob a instrução de cartões perfurados, agindo por si só segundo um padrão programado. Acoplado a uma engenhoca que simula uma magia com duração sustentada, permite que ela não conte no limite de magias que você pode sustentar simultaneamente. Você só pode ter uma engenhoca sustentada adicional dessa forma por vez. Pré-requisito: conversor-alimentador.'
  },

  'Espera para Melhorias': {
    'tipo': 'Gerais',
    'categoria': 'Aparatos',
    'espaco': 1.0,
    'descricao': 'Este aparato funciona como um adaptador que permite instalar melhorias de outros itens na engenhoca. Fazer isso segue as mesmas regras e custos para aplicar melhorias em itens convencionais. De forma geral, se uma melhoria afeta uma característica da magia simulada pela engenhoca, ela pode ser aplicada (uma engenhoca que simula Armadura Arcana poderia receber melhorias de armaduras, por exemplo). Para materiais especiais, o custo da melhoria é baseado no tipo de efeito que ela vai gerar (arma, armadura ou esotérico — se mais de um for aplicável, você deve escolher apenas uma). Uma engenhoca pode receber mais de uma espera, e cada uma permite instalar uma melhoria (mas efeitos iguais não se acumulam, como normal). A critério do mestre, melhorias que não se apliquem naturalmente a engenhocas ainda podem ser aplicadas.'
  },

  'Estabilizador': {
    'tipo': 'Gerais',
    'categoria': 'Aparatos',
    'espaco': 1.0,
    'descricao': 'Uma gaiola de arame fino que envolve uma engenhoca. Aumenta a CD para resistir ao efeito da engenhoca em +2.'
  },

  'Estimulador de Sobrecarga': {
    'tipo': 'Gerais',
    'categoria': 'Aparatos',
    'espaco': 1.0,
    'descricao': 'Um mecanismo de aparência agressiva, com engrenagens barulhentas que giram de forma independente. Aumenta o dano provocado pela engenhoca em +1 dado. Funciona apenas em engenhocas que causam dano.'
  },

  'Gatilho de Corda': {
    'tipo': 'Gerais',
    'categoria': 'Aparatos',
    'espaco': 1.0,
    'descricao': 'Um mecanismo simples, com algumas engrenagens e uma chave. Este aparato só pode ser instalado em engenhocas que simulem magias com execução de ação padrão, e permite que você ative a engenhoca com uma ação de movimento. Contudo, uma vez que a engenhoca seja ativada, você só poderá ativá-la novamente após dar corda no gatilho, o que exige uma ação completa.'
  },

  'Giroscópico': {
    'tipo': 'Gerais',
    'categoria': 'Aparatos',
    'espaco': 1.0,
    'descricao': 'Este sistema de contrapesos, amortecedores e roldanas é instalado ao redor da engenhoca, deixando-a sempre estável. Você não aplica sua penalidade de armadura por armadura nos testes de ativação da engenhoca (mas aplica penalidades de armadura de outras fontes).'
  },

  'Ligação de Convergência': {
    'tipo': 'Gerais',
    'categoria': 'Aparatos',
    'espaco': 1.0,
    'descricao': 'Este aparato deve ser acoplado a duas engenhocas (nem mais, nem menos), transformando ambas em uma. As duas engenhocas contam como uma só para efeitos do limite de engenhocas que você pode manter ao mesmo tempo. Contudo, uma vez que uma delas seja ativada, a outra não pode ser ativada na mesma cena. Nas cenas seguintes, é possível ativar a outra engenhoca, mas se o efeito da anterior ainda estiver ativo (como por durar 1 dia), ele é dissipado.'
  },

  'Remontagem de Portabilidade': {
    'tipo': 'Gerais',
    'categoria': 'Aparatos',
    'espaco': 1.0,
    'descricao': 'Este aparato é na verdade uma modificação total da engenhoca: uma série de molas, hastes e fios que permite que a engenhoca seja “desmontada” e unida a um item de vestuário. A engenhoca não ocupa nenhum espaço e, enquanto o item estiver vestido, conta como se também estivesse vestida (sem contar no limite de itens vestidos). Contudo, ela modifica drasticamente o item de vestuário. Qualquer um que o veja pode notar que há uma engenhoca mesclada ao item. Você só pode ter uma engenhoca vestida desta forma por vez.'
  },

  'Sequenciador de Ativação': {
    'tipo': 'Gerais',
    'categoria': 'Aparatos',
    'espaco': 1.0,
    'descricao': 'Este mecanismo complexo, cheio de partes móveis, alavancas e engrenagens, é acoplado simultaneamente a três engenhocas. Uma vez por cena, você pode gastar uma ação completa para ativar o sequenciador. No início de cada um dos seus próximos turnos, uma das engenhocas acopladas ao sequenciador é ativada como uma ação livre, em uma ordem definida ao acoplá-las ao aparato. Não é possível diminuir a ação necessária para ativar o sequenciador. Você faz os testes de Ofício (engenhoqueiro) normalmente para cada engenhoca. Se algum dos testes falhar, além de essa engenhoca não ser ativada, a sequência de ativação termina (as próximas não serão mais ativadas como ação livre).'
  },

  'Sistema de Refrigeração': {
    'tipo': 'Gerais',
    'categoria': 'Aparatos',
    'espaco': 1.0,
    'descricao': 'Um conjunto de ventoinhas que fazem ar fresco circular entre os componentes da engenhoca e tubos cheios d’água, que dissipam calor por sua correnteza interna. Uma vez por dia, você pode gastar uma ação completa e 1 PM para acionar as ventoinhas e resfriar a engenhoca. Fazer isso reduz a CD de ativação da engenhoca em –5.'
  },

  'Supressor de Segurança': {
    'tipo': 'Gerais',
    'categoria': 'Aparatos',
    'espaco': 1.0,
    'descricao': 'Este sistema de mecanismos de contingência é instalado dentro da engenhoca e interrompe a operação do item em caso de mau funcionamento. Uma vez por cena, a engenhoca não enguiça com uma falha no teste de ativação (ela não ativa seu efeito, mas a CD para o próximo teste não aumenta e ela continua funcionando sem precisar ser consertada).'
  },

  'Transformador Místico': {
    'tipo': 'Gerais',
    'categoria': 'Aparatos',
    'espaco': 1.0,
    'descricao': 'Um conjunto de cristais ligados a mecanismos complexos, capaz de captar a energia mágica inerente a certos objetos e convertê-la para que possa ser usada em engenhocas. Permite acoplar um item esotérico à engenhoca, que fornece seus benefícios à magia simulada por ela (sem necessidade de ser empunhado). Acoplar ou remover o esotérico exige 1 hora de trabalho.'
  },

  'Abraço da Noite': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.0,
    'descricao': 'Até o fim do dia, você pode usar o poder Carícia Sombria uma vez. Se já o possui, pode usá-lo uma vez causando 4d6 pontos de dano de trevas (em vez de 2d6). Pela graça da Mãe Noite, mortos-vivos podem receber o benefício deste prato especial. Deus das Trevas.'
  },

  'Assado de Entranhas': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.0,
    'descricao': 'Este assado tem uma aparência pouco agradável, mas desperta os instintos mais primais. Feito com técnicas simples dos ermos, pode ser fabricado também com Sobrevivência. Até o fim do dia, você pode invocar esses instintos para receber +1 nas rolagens de dano com armas corpo a corpo por uma cena. Deus dos Monstros.'
  },

  'Baba de Troll': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.5,
    'descricao': 'Uma bebida sem álcool, à base de leite, castanhas, nozes e mel. Fornece +1d4 em um teste a sua escolha até o fim do dia. Não é alcoólica e não exige teste de Fortitude.'
  },

  'Baga Celeste Cozida': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.0,
    'descricao': 'Preparadas adequadamente, fornecem qualidades místicas de flutuação. Todo dano de queda que você sofre é reduzido em −1d6.'
  },

  'Barba Queimada': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.5,
    'descricao': 'Forte e amarga, esta cerveja anã fortalece o corpo e o espírito. Fornece redução de dano 2. CD 20.'
  },

  'Batata do Deus da Ambição': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.5,
    'descricao': 'Batatas cortadas em tiras e mergulhadas em óleo fervente. Você recebe +1d6 em um teste a sua escolha realizado até o fim do dia. Para não esquecer, deixe 1d6 em cima da sua ficha. De preferência, amarelo.'
  },

  'Benção dos Mares': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.0,
    'descricao': 'Até o fim do dia, você pode invocar o poder do Deus dos Mares para adquirir deslocamento de natação, igual ao seu deslocamento, por uma cena (se já possuir esse deslocamento, em vez disso ele aumenta em +3m). Deus dos Mares.'
  },

  'Bolinho de Jade': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.0,
    'descricao': 'Até o fim do dia, você pode usar o poder Kiai Divino uma vez. Se já o possui, pode usá-lo uma vez sem pagar seu custo em PM. Deus Samurai.'
  },

  'Bombas de Saber': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.0,
    'descricao': 'Este doce assado recheado com creme lhes dá a energia para estudar noite adentro. Uma vez até o fim do dia, quando vai fazer um teste de perícia, você pode receber os benefícios de ser treinado nessa perícia para esse teste. Deus do Conhecimento.'
  },

  'Caldo do Deus da Vida': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.0,
    'descricao': 'Esta sobremesa a base de milho é perfeita para celebrar a fertilidade do campo. Uma comida tão doce é ideal para acalentar aventureiros cansados após um dia difícil. Quando recebe cura mágica de luz, você recupera +2 PV. Deus da Vida.'
  },

  'Cerveja Ambiciosa': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.5,
    'descricao': 'A bebida mais comum nas tavernas do Reinado. Fornece +1 em testes de resistência. CD 15.'
  },

  'Coragem de Sangue': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.0,
    'descricao': 'Açúcar para energia, especiarias com propriedades fortificantes e vinho para coragem são misturados em uma receita de gosto forte e pungente, servida em chamas, que desperta o instinto de luta. Uma vez até o fim do dia, quando faz a ação agredir, você pode executar um ataque extra. Deus da Guerra.'
  },

  'Cozido de Pimenta': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.0,
    'descricao': 'Um prato forte, capaz de trazer lágrimas aos olhos do mais resistente dos comensais. Fornece +1 em Fortitude (cumulativo com bônus de outros itens).'
  },

  'Deleite Mágico': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.0,
    'descricao': 'Ao consumir este folhado místico, escolha uma magia de 1° círculo. Até o fim do dia, você pode lançá-la uma única vez, sem aprimoramentos, gastando 2 PM (atributo-chave Sabedoria). Deus da Magia.'
  },

  'Dilínio': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.5,
    'descricao': 'Seu limite de gasto de PM aumenta em +1. CD 20. Não é possível fabricar este item.'
  },

  'Frescor do Deus do Caos': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.0,
    'descricao': 'Ao ingerir este prato, escolha um deus aleatoriamente. Você recebe o benefício do prato desse deus (se for Deus do Caos, role novamente duas vezes, repetindo isso sempre que rolar o Deus do Caos). Deus do Caos.'
  },

  'Gorad Quente': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.5,
    'descricao': 'Gorad e leite, servidos quentes. Não tem erro. O gorad ativa o cérebro, fornecendo +2 PM temporários.'
  },

  'Grogue Negro': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.5,
    'descricao': 'Rum misturado com especiarias. Quando você usa Audácia, o bônus fornecido pelo poder aumenta em +1. CD 15.'
  },

  'Grogue Rubro': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.5,
    'descricao': 'Uma variação do grogue negro, com especiarias picantes que fazem a bebida adquirir uma coloração avermelhada — e quem a bebe, certa inclinação para a violência. Você pode usar Audácia para testes de ataque. CD 20.'
  },

  'Hidromel Uivante': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.5,
    'descricao': 'Fabricada nas montanhas geladas, esta bebida aquece e incita. Fornece +2 em rolagens de dano corpo a corpo. CD 20.'
  },

  'Joia do Deserto': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.0,
    'descricao': 'Uma vez até o fim do dia, você pode fazer uma arma corpo a corpo de corte que esteja empunhando se cobrir de chamas. Ela causa +1d6 pontos de dano de fogo (ou +2d6 contra mortos-vivos). As chamas duram até você acertar três ataques ou até o fim da cena (o que acontecer primeiro). Deus do Sol.'
  },

  'Justos do Deus da Justiça': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.0,
    'descricao': 'Assim como a justiça, este biscoitinho foi criado para chegar a todos. Até o fim do dia, quando fizer um teste de perícia, você pode gastar o efeito deste prato para escolher 10 nesse teste (em vez de usar o valor rolado no d20). Deus da Justiça.'
  },

  'Justos Virtuosos': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.0,
    'descricao': 'Este biscoito, propositalmente semelhante à receita do Deus da Justiça, guarda uma surpresa na forma de um recheio azedo, capaz de estragar qualquer apetite. Uma vez nesse dia, quando um inimigo em alcance curto usa uma habilidade, você pode invocar o poder deste doce para ser afetado por essa habilidade como se fosse um aliado desse inimigo (se aplicável). Deus da Traição.'
  },

  'Licor Feérico': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.5,
    'descricao': 'De aparência enevoada, esta bebida tem gosto adocicado, difícil de descrever. Escolha uma habilidade. O custo para ativar essa habilidade diminui em –1 PM. CD 25.'
  },

  'Macarrão dos Mineiros': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.5,
    'descricao': 'Você recebe +5 PV temporários.'
  },

  'Manjar da Paz': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.0,
    'descricao': 'Uma vez nesse dia, quando uma criatura em alcance curto fizer um ataque, você pode fazer com que ela role dois dados e use o pior resultado. Deus da Paz.'
  },

  'Manjar de Sombras': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.0,
    'descricao': 'A origem da receita original deste prato se perdeu, mas sua essência se manteve inalterada. Consiste em um manjar com ingredientes cultivados em terras próximas de cemitérios, que protege o corpo contra energias sombrias. Você ignora os próximos 10 pontos de dano de trevas que sofrer.'
  },

  'Ouro de Dragão': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.0,
    'descricao': 'Este creme doce é considerado uma iguaria reservada aos maiores sacerdotes do Deus dos Dragões. Uma vez até o fim do dia, você pode evocar a força do Deus dos Dragões para receber +1 em testes de ataque por uma cena. Deus dos Dragões.'
  },

  'Ovos de Raposa': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.0,
    'descricao': 'O tempero do Deus da Trapaça garante que estes ovos recheados tenham sempre um sabor diferente e inesperado. Uma vez nesse dia, você pode rolar novamente um teste de Enganação ou Ladinagem recém-feito. Deus da Trapaça.'
  },

  'Pão do Deus dos Goblinoides': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.5,
    'descricao': 'Uma vez até o fim do dia, quando faz um teste de Fortitude ou de perícia baseada em Força, você pode rolá-lo novamente. Deus dos Goblinoides.'
  },

  'Prato do Aventureiro': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.5,
    'descricao': 'Um cozido de galinha com legumes, esta é uma refeição simples, mas nutritiva. Em sua próxima noite de sono, você aumenta a sua recuperação de pontos de vida em +1 por nível.'
  },

  'Presente da Terra': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.0,
    'descricao': 'Esta granola especial usa ingredientes acessíveis, encontrados em qualquer ambiente natural; você pode usar Sobrevivência no lugar de Ofício (cozinheiro) para fabricar este prato. Uma vez até o fim do dia, você pode rolar novamente um teste de Adestramento ou Sobrevivência recém-feito. Deus da Natureza.'
  },

  'Ração de Viagem': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.5,
    'descricao': 'Própria para viagens, uma porção desta ração alimenta uma pessoa por um dia. É feita de alimentos conservados, como carne defumada, frutas secas, pão, queijo e biscoitos. Se mantida seca dura bastante, mas quando molhada se estraga em 24 horas.'
  },

  'Refeição Comum': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.5,
    'descricao': 'Uma refeição típica inclui pão, queijo, cozido de carne ou galinha com legumes e uma caneca de bebida, geralmente cidra, vinho ou cerveja.'
  },

  'Renascer Gentil': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.0,
    'descricao': 'Esta pastilha refrescante e ardida, tradicionalmente distribuída por devotos a pessoas em dificuldade, é carregada de esperanças. A primeira vez até o fim do dia em que seus PV forem reduzidos a 0 ou menos por dano, em vez disso eles são reduzidos a 1. Deus da Ressurreição.'
  },

  'Sidra Trapaceira': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.5,
    'descricao': 'Esta bebida doce deixa qualquer um mais falante, fornecendo +2 em testes de perícias originalmente baseadas em Carisma. CD 15.'
  },

  'Sopa de Peixe': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.5,
    'descricao': 'Um cozido de peixe com verduras. É um prato humilde, mas garante um descanso relaxante. Em sua próxima noite de sono, você aumenta a sua recuperação de pontos de mana em +1 por nível.'
  },

  'Suflê Rubro': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.0,
    'descricao': 'No início de qualquer cena de ação, role 1d6. Com um resultado ímpar, você fica fascinado na primeira rodada, perdido em devaneios sobre a futilidade da vida. Com um resultado par, entretanto, você enxerga falhas na Criação que podem ser exploradas a seu favor. Você recebe +5 em um teste de perícia a sua escolha feito até o fim de seu próximo turno. Deus da Tormenta.'
  },

  'Tesouro do Deus da Ambição': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.0,
    'descricao': 'Este prato, que mistura grãos com carnes menos nobres e temperos fortes, é popular entre viajantes, sendo frequentemente preparado em acampamentos à beira das estradas. Uma vez nesse dia, você recebe +5 em um teste de resistência contra efeitos de movimento. Deus da Ambição.'
  },

  'Vinho Élfico': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.0,
    'descricao': 'De sabor complexo, aguça a mente, fornecendo +1 na CD para resistir a suas habilidades. CD 20.'
  },

  'Vinho Luxuoso': {
    'tipo': 'Gerais',
    'categoria': 'Alimentações',
    'espaco': 0.0,
    'descricao': 'Fornece 3 PM temporários. CD 15.'
  },

  'Alforje': {
    'tipo': 'Gerais',
    'categoria': 'Animais',
    'espaco': 0,
    'descricao': 'Sacos de couro feitos para serem presos em uma sela. Permitem que um parceiro montaria carregue até 10 espaços de item para você.'
  },

  'Arreios da Irmandade': {
    'tipo': 'Gerais',
    'categoria': 'Animais',
    'espaco': 1,
    'descricao': 'Feitos de couro com nós e fivelas que permitem ajustes precisos, estes arreios permitem que um animal de tração puxe um veículo da forma mais confortável e eficiente possível. Contam como um item vestido do animal e aumentam o deslocamento de um veículo de tração animal em +3m.'
  },

  'Armadura de Montaria Leve': {
    'tipo': 'Gerais',
    'categoria': 'Animais',
    'espaco': 2,
    'descricao': 'Esta armadura permite que a montaria se exponha mais e, consequentemente, auxilie seu cavaleiro com mais eficiência. Deve ser vestida pela montaria e aumenta um bônus numérico fornecido por ela em +1 (se for fixo) ou em um passo (se for um bônus rolado).'
  },

  'Armadura de Montaria Pesada': {
    'tipo': 'Gerais',
    'categoria': 'Animais',
    'espaco': 5,
    'descricao': 'Como a armadura de montaria leve, mas aumenta o bônus em +2 ou em dois passos. Contudo, diminui o deslocamento da montaria em –3m. Montarias voadoras não podem usar armaduras pesadas.'
  },

  'Caparazão': {
    'tipo': 'Gerais',
    'categoria': 'Animais',
    'espaco': 1,
    'descricao': 'Uma espécie de “roupa” para montarias, o caparazão é uma cobertura de tecido finamente decorado que adorna e protege o corpo do animal. Uma montaria vestindo um caparazão fornece +1 em Diplomacia e Intimidação (além de seus benefícios usuais).'
  },

  'Estribos': {
    'tipo': 'Gerais',
    'categoria': 'Animais',
    'espaco': 1,
    'descricao': 'Estes apoios para os pés fazem parte do equipamento básico de um ginete. Deve ser vestido pela montaria. Quando você faz uma investida montada, causa +1d8 pontos de dano.'
  },

  'Ornamento': {
    'tipo': 'Gerais',
    'categoria': 'Animais',
    'espaco': 1,
    'descricao': 'Muito usado em desfiles, justas e outras ocasiões em que uma montaria precisa se mostrar garbosa. Uma vez por cena, se você estiver montado e for treinado em Cavalgar, pode se exibir com sua montaria para receber +1d4 em um teste de perícia baseada em Carisma.'
  },

  'Balão Goblin': {
    'tipo': 'Gerais',
    'categoria': 'Veículos',
    'espaco': 0,
    'descricao': 'Feito de imensas bolsas de couro e outros tecidos remendados, com uma gôndola parecida com um grande cesto, o balão goblin é um engenho tecnológico sem igual. Um balão tem tamanho Enorme, deslocamento voo 12m, Defesa 5 (+ Des do baloeiro), 100 PV e pode carregar até 8 criaturas Médias ou 160 espaços. Ao contrário do que possa parecer, quedas de balões raramente são fatais. Quando o balão perde mais da metade de seus PV, começa a perder ar e flutua lentamente na direção do solo. Cada ocupante sofre 4d6 pontos de dano de impacto (Ref CD 15 reduz à metade). Um balão só cai de forma perigosa caso perca todos os seus PV. Neste caso, os ocupantes sofrem dano normal pela queda, de acordo com a altura. Remendar um balão em pleno voo exige uma ação completa e um teste de Ofício (artesão) contra CD 15. Se você passar no teste, recupera 1d8 PV do balão.'
  },

  'Barcaça': {
    'tipo': 'Gerais',
    'categoria': 'Veículos',
    'espaco': 0,
    'descricao': 'Este pequeno navio tem um único mastro, de vela quadrangular, e alguns remos para suplementar a força da vela. Pode navegar em rios e mar aberto. Além do piloto, requer 10 tripulantes para auxiliar na operação da vela. Uma barcaça tem tamanho Enorme, deslocamento de natação 6m, Defesa 10 (+ Des do piloto), 120 PV, RD 5 e pode carregar até 15 criaturas Médias ou 300 espaços.'
  },

  'Biga de Guerra': {
    'tipo': 'Gerais',
    'categoria': 'Veículos',
    'espaco': 0,
    'descricao': 'Uma biga de guerra é como uma pequena carroça de duas rodas blindada, mas ainda assim leve e ágil, puxada por dois cavalos rápidos. O piloto fica de pé, com uma mão nas rédeas e a outra livre para empunhar armas. Se estiver conduzindo uma biga, você pode fazer investidas como se estivesse montado. Além disso, os tripulantes não sofrem penalidades em testes de ataque por atacar com armas de arremesso em uma biga em movimento. Uma biga de guerra tem tamanho Grande, deslocamento 12m, Defesa 12 (+ Des do piloto), 75 PV, RD 5, pode carregar até 2 criaturas Médias ou 40 espaços e fornece cobertura leve a quem estiver nela.'
  },

  'Carroça': {
    'tipo': 'Gerais',
    'categoria': 'Veículos',
    'espaco': 0,
    'descricao': 'Veículo de duas ou quatro rodas, aberto, normalmente usado para transportar cargas pesadas. É puxada por dois cavalos ou um trobo. Inclui os arreios necessários para controlar os animais. Uma carroça tem tamanho Grande, deslocamento 9m, Defesa 8 (+ Des do condutor), 50 PV e pode carregar até 4 criaturas Médias ou 80 espaços.'
  },

  'Carruagem': {
    'tipo': 'Gerais',
    'categoria': 'Veículos',
    'espaco': 0,
    'descricao': 'Veículo de quatro rodas, capaz de transportar até quatro pessoas em uma cabine fechada, mais dois condutores do lado de fora. É puxada por dois cavalos ou um trobo. Inclui os arreios necessários para controlar os animais. Tem as mesmas estatísticas de uma carroça, mas fornece cobertura leve a seus passageiros.'
  },

  'Canoa': {
    'tipo': 'Gerais',
    'categoria': 'Veículos',
    'espaco': 0,
    'descricao': 'Construída a partir de um único tronco de árvore, é a mais simples das embarcações. Tem as mesmas estatísticas de uma carroça, mas com deslocamento de natação.'
  },

  'Dirigível Goblin': {
    'tipo': 'Gerais',
    'categoria': 'Veículos',
    'espaco': 0,
    'descricao': 'Uma versão maior e mais robusta do balão goblin (Tormenta20, p. 163), e proporcionalmente mais perigoso, este veículo é formado por vários conjuntos de bolsas de ar quente (ou gás mais leve que o ar) amarradas a uma gôndola alongada, semelhante ao casco de um navio. O formato da gôndola e a disposição das cordas dos balões torna mais fácil equipar o veículo com armas como balestras e, por que não, um eventual canhão! Um dirigível tem tamanho Enorme, deslocamento de voo 12m, Defesa 5 (+ Des do piloto), 180 PV e pode carregar até 16 criaturas Médias ou 320 espaços. Segue as mesmas regras de queda e reparos do balão goblin.'
  },

  'Jangada': {
    'tipo': 'Gerais',
    'categoria': 'Veículos',
    'espaco': 0,
    'descricao': 'Um barco típico de pescadores, é essencialmente uma plataforma flutuante, com um mastro simples e um leme. Além do piloto, requer um tripulante para auxiliar na operação da vela. Tem tamanho Grande, deslocamento de natação 9m, Defesa 6 (+ Des do piloto), 50 PV, RD 5 e pode carregar até 4 criaturas Médias ou 80 espaços.'
  },

  'Veleiro': {
    'tipo': 'Gerais',
    'categoria': 'Veículos',
    'espaco': 0,
    'descricao': 'Com três mastros, é o típico navio de viagem, muito popular entre mercadores. Além do piloto, requer um navegador, um capitão e 30 tripulantes. Tem tamanho Colossal, deslocamento de natação 12m, 220 PV, RD 5 e pode carregar até 60 criaturas Médias ou 1.200 espaços.'
  },

// Artefatos --------------------------------------

  'A Armadura de Crânio Negro': {
    'tipo': 'Armaduras',
    'espaco': 5.0,
    'bonusDefesa': 14,
    'categoria': 'Armadura Leve',
    'penalidadeArmadura': 0,
    'equipado': false,
    'artefato': true,
    'descricao': 'A Armadura de Crânio Negro é uma armadura completa fortificada guardiã macabra que parece se mover sozinha (suas placas deslizam para manter o usuário protegido e defendê-lo). Apesar de seu peso e rigidez, não atrapalha os movimentos, permitindo saltos e acrobacias em meio ao combate: conta como uma armadura leve com penalidade de armadura 0. Contudo, tem um efeito colateral: bombardeia o usuário com pensamentos da pessoa cujas memórias foram usadas em sua confecção, um membro do Esquadrão Infernal. No início de cada combate, você deve fazer um teste de Vontade (CD 25) ou fica atordoado por 1 rodada.'
  },

  'A Espada-Deus': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '2d12',
    'danoSecundario': '6',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 16,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'bonus': 6,
    'tipoDano': 'Corte',
    'equipado': false,
    'artefato': true,
    'descricao': `A Espada-Deus é uma espada longa atroz precisa pungente ameaçadora magnífica veloz, com dano básico de 2d12 e pode usar Ataque Extra, do guerreiro, mas apenas com a Espada-Deus. Se já a possui, em vez disso, o custo para usá-la com a Espada-Deus diminui em -1 PM. (Veloz). A espada-deus ignora redução de dano e seus acertos críticos afetam até mesmo criaturas imunes a acertos críticos. A espada-deus é indestrutível.
Quando há chance de combate, a Espada-Deus vibra na mão do usuário, ou mesmo na bainha. Apenas personagens com pelo menos 15 níveis em classes com Luta como perícia inicial podem usar a espada-deus. Os demais erram todos os ataques com a arma.`
  },

  'A Joia da Alma': {
    'tipo': 'Gerais',
    'categoria': 'Artefato',
    'espaco': 1.0,
    'descricao': `Qualquer um que toque a Joia da Alma terá seu passado esmiuçado pela pedra. Como efeito colateral, recuperará instantaneamente todas as memórias de sua vida, tanto momentos bons quanto ruins, desde o nascimento até agora. Por contrariar leis da natureza, muitas vezes isso acontece de forma dolorosa. Nem todos estão preparados para o turbilhão de emoções acarretado pela lembrança. O portador mantém todas as lembranças enquanto segurar a joia. Ao soltá-la, as memórias retornam ao esquecimento.
Portar a Joia da Alma fornece +3 em Inteligência (somente após um dia de uso). O artefato é cobiçado por arcanistas que memorizam magias, pois impede que elas sumam da memória — para magos, o custo para lançar magias arcanas diminui para 0 PM (custos de aprimoramentos ainda precisam ser pagos).
Empunhar a Joia da Alma exige um teste de Vontade (CD 25). Se falhar, o personagem fica atordoado por uma rodada e larga o artefato no chão. Se passar, consegue segurar a Joia sem efeitos colaterais. Mesmo assim, precisa repetir o teste no início de cada dia, com a CD aumentando cumulativamente em +1 por dia. Se falhar, fica frustrado. Se falhar novamente, fica esmorecido. Se falhar num terceiro teste, sua sanidade se esvai. Se for um personagem jogador, torna-se um NPC sob controle do mestre — a Joia não foi feita para ser empunhada por mortais.`
  },

  'A Vingança do Rei Elfo': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': 'Médio (30m)',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'danoSecundario': '6',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 19,
    'multiplicador': 3,
    'bonus': '6',
    'proposito': 'Ataque a Distância (Disparo)',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'artefato': true,
    'descricao': 'Vingança do Rei Elfo é um arco longo atroz preciso pungente magnífico. Se você for elfo e/ou devoto do Deus Elfo, recebe um bônus adicional cumulativo de +1 em testes de ataque e rolagens de dano (ou seja, +2 se for ambos). Além disso, por pertencer ao rei de uma raça orgulhosa, reage à personalidade de seu portador: você soma seu Carisma ao dano.'
  },

  'Lorde Enxame': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'danoSecundario': '5',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'bonus': '5',
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'artefato': true,
    'descricao': 'Lorde Enxame é uma espada longa certeira cruel anticriatura (humanoides) magnífica venenosa. Seu usuário pode lançar a magia Legião (CD Car), mas apenas em criaturas que, a critério do mestre, tenham natureza insetoide (inclui alguns kaiju). Por fim, ela é uma arma inteligente com as seguintes características: Artefato (nível 20); Ego 39, Int 5, Sab 2, Car 4 e 31 PM; Perícias Conhecimento +21, Enganação +20, Percepção +18; Magias Compreensão, Enxame de Pestes, Visão Mística (CD 25, atributo-chave Inteligência). Ele é capaz de falar e tem percepção às cegas (médio).'
  },

  'O Baralho do Caos': {
    'tipo': 'Gerais',
    'categoria': 'Artefato',
    'espaco': 1.0,
    'descricao': `Este artefato parece um baralho comum, com cartas bastante gastas. Ele pode ser usado para jogos e fornece +10 em testes de Jogatina para seu usuário — mas caso ele abuse da sorte, o bônus se transforma em uma penalidade de –10. O mestre decide o que é “abusar da sorte”.
Porém, o verdadeiro poder do Baralho do Caos se revela quando um personagem diz “Eu aposto tudo” e saca de uma a quatro cartas, a sua escolha. O artefato muda para ter 22 cartas, cada uma com um símbolo específico. As cartas devem ser sacadas ao mesmo tempo e seus efeitos acontecem instantaneamente — para o bem ou para o mal. Role 1d% na tabela ao lado para cada carta, para saber qual foi sacada (role novamente resultados repetidos). Um personagem treinado em Jogatina pode fazer um teste (CD 30) para ignorar uma carta que não queira e sacar outra no lugar (apenas uma vez).
Quando é usado dessa forma, o Baralho do Caos desaparece, para reaparecer em uma mesa de jogo qualquer de algum lugar do reino.<br>

D%     |  Carta     |   Efeito<br>
01-05  |  Abismo    |   Receba redução de dano<br>
06-09  |  Amigo     |   Um de seus parceiros o trai<br>
10-14  |  Anel 	    |   +5 pontos de mana<br>
15-19  |  Árvore    |   +10 pontos de vida<br>
20-24  |  Coração   |   +1 em um atributo a sua escolha<br>
25-28  |  Crânio    |   Enfrente cópia sombria<br>
29-33  |  Donzela   |   Derrote um monstro e suba de nível<br>
34-38  |  Fogo 	    |   Ressuscite quando morrer<br>
39-43  |  Gema 	    |   Receba tesouro mundano<br>
44-48  |  Lua 	    |   Receba 1d4 Desejos<br>
49-52  |  Martelo   |   Perca todos os itens mágicos<br>
53-56  |  Noite     |   –1 em todos os testes de resistência<br>
57-60  |  Presas    |   Perca dinheiro e itens mundanos<br>
61-65  |  Servo     |   Receba os serviços de um espírito<br>
66-70  |  Sol 	    |   Receba uma arma mágica maior<br>
71-75  |  Tentáculo |   –1 em um atributo aleatório<br>
76-80  |  Tolo 	    |   Perca 10.000 XP e saque outra carta<br>
81-85  |  Trono     |   +2 em Diplomacia e um feudo<br>
86-90  |  Vizir     |   Receba a resposta para uma pergunta<br>
91-94  |  Nada 	    |   Escape de um perigo qualquer<br>
95-98  |  Vazio     |   Sua alma deixa seu corpo<br>
99-100 |  Curinga   |   Ganhe 10.000 XP ou saque mais duas cartas<br>`
  },

  'O Escudo Impérvio': {
    'tipo': 'Escudos',
    'espaco': 2.0,
    'bonusDefesa': 8,
    'penalidadeArmadura': -2,
    'dano': '1d6',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'tipoDano': 'Impacto',
    'equipado': false,
    'artefato': true,
    'descricao': 'O Escudo Impérvio é um escudo pesado que fornece +8 na Defesa, +5 em testes de resistência e redução de dano 30.'
  },

  'O Kailash': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Curto (9m)',
    'categoria': 'Arma Exótica',
    'dano': '1d4',
    'danoSecundario': '4 + 1d6',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'bonus': '4',
    'proposito': 'Ataque a Distância (Arremesso)',
    'tipoDano': 'Impacto',
    'equipado': false,
    'artefato': true,
    'descricao': `O Kailash é uma boleadeira precisa de arremesso dilacerante flamejante magnífica, com as seguintes habilidades: 
• Captura: Quando o Kailash é arremessado para agarrar à distância, seu cordão cresce e forma um laço ou rede, fornecendo +5 no teste de manobra. Além disso, se for usada para agarrar uma criatura Pequena ou menor, pode agarrar criaturas desses tamanhos adjacentes ao alvo principal (você faz um único teste e compara o resultado com os testes de cada criatura). 
• Arrastar: Se você tiver agarrado uma ou mais criaturas com o Kailash, pode gastar uma ação de movimento para fazer um novo teste de agarrar contra essas criaturas. Se vencer, arrasta-as até 9m em qualquer direção. 
• Nova Arma: Sob um comando do usuário, o Kailash pode distender um ou mais de seus espigões, que então funcionam como empunhaduras ou extremidades agressivas, mudando a forma e os poderes da arma. O artefato se transforma em uma maça-estrela anticriatura (mortos-vivos), uma picareta anticriatura (gigantes) ou uma lança anticriatura (dragões). O artefato mantém seus demais encantos e poderes.`
  },

  'O Monóculo da Verdade': {
    'tipo': 'Gerais',
    'categoria': 'Artefato',
    'espaco': 1.0,
    'descricao': 'O usuário do Monóculo da Verdade recebe +10 PM (apenas após um dia de uso) e +10 em Iniciativa, Intuição e Percepção. Além disso, pode lançar as magias Orientação e Visão da Verdade e pode usar seus aprimoramentos como se tivesse acesso aos mesmos círculos de magia que um clérigo de seu nível.'
  },

  'O Olho do Deus da Traição': {
    'tipo': 'Gerais',
    'categoria': 'Artefato',
    'espaco': 1.0,
    'descricao': `O cajado permite ao personagem lançar qualquer magia que conheça ou tenha ouvido falar — seja arcana ou divina — como se fosse uma habilidade mágica, sem precisar gastar pontos de mana. O personagem ainda pode usar aprimoramentos, mas precisa pagar por eles.
Lançar uma magia exige um teste de Misticismo (CD 20 + o custo em PM da magia, incluindo aprimoramentos). Se o teste falhar, a magia não funciona ou provoca algum efeito imprevisível (alvo trocado, efeito invertido, Teletransporte para um local diferente...) ou assim parece. Na verdade, sempre que uma magia “falha”, isso quer dizer que o Deus da Traição está no controle — e as coisas estão saindo exatamente como ele planejou, seguindo algum plano intrincado e desconhecido pelo portador do cajado.
Apesar de poderoso, o Olho do Deus da Traição é uma peça pouco conhecida. Reconhecê-lo e descobrir como usá-lo exige um teste de Conhecimento (CD 30).`
  },

  'Os Rubis da Virtude': {
    'tipo': 'Gerais',
    'categoria': 'Artefato',
    'espaco': 1.0,
    'descricao': `Cada Rubi fornece a seu portador um nível de experiência em uma classe que ele já possua. Para isso, a gema deve ser incrustada no corpo da criatura, o que exige um teste de Cura (CD 25). O efeito leva um dia para se manifestar. Por sua invulnerabilidade, cada Rubi fornece redução de dano 2 e +1 em testes de resistência, cumulativos com efeitos já existentes — incluindo outros rubis. Por fim, por sua indetectabilidade, cada rubi torna o portador mais difícil de observar por meios mágicos. Um conjurador que lance uma magia de adivinhação contra o portador de um destes artefatos deve passar em um teste de Misticismo (CD 30 + a quantidade de rubis) ou a magia não terá efeito.`
  },

  'Slash Calliber': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'danoSecundario': '3 + 1d6',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'bonus': '3',
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'artefato': true,
    'descricao': 'Slash Calliber é uma espada longa certeira cruel elétrica formidável. Você pode lançar Relâmpago (se já puder lançar essa magia, seu custo diminui em –1 PM). Ela é uma arma inteligente com as seguintes características: artefato (nível 20); Ego 31, Int 1, Sab –1, Car 5 e 25 PM; Perícias Enganação +21, Intimidação +21, Intuição +18, Percepção +18; Magias Compreensão, Relâmpago (CD 25, atributo-chave Carisma). Ela é capaz de falar (mais do que devia) e tem visão no escuro.'
  },

  'Wakizashi da Morte': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Simples',
    'dano': '1d6',
    'danoSecundario': '2',
    'empunhadura': 'Leve',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'bonus': '2',
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'artefato': true,
    'descricao': `A Wakizashi da Morte é uma espada curta formidável. Qualquer criatura inteligente (Int –3 ou maior) que veja seu reflexo na lâmina enxerga o momento da própria morte. Essa criatura passa a receber +2 na Defesa e em testes de resistência. Contudo, quando o evento profetizado se aproxima, em vez disso ela sofre –10 na Defesa e em testes de resistência, e qualquer ataque que a acerte é um crítico automático. Tudo conspira para que a profecia se cumpra. 
Quando a morte prevista não envolve combate, os efeitos mudam. Por exemplo, um personagem marcado para morrer de doença recebe +5 em Fortitude, mas falha automaticamente ao entrar em contato com a peste que vai matá-lo. 
Nem sempre o destino profetizado é inevitável. Caso o condenado consiga eliminar por completo a causa da morte (matando o assassino, erradicando a doença...), o futuro muda. Contudo, muitas vezes essa solução será ilusória: o assassino tinha um irmão gêmeo, ou a doença “erradicada” volta mais forte.`
  },

// Litúrgicos

  'Cilício Vivo': {
    'tipo': 'Gerais',
    'categoria': 'Litúrgico',
    'espaco': 1.0,
    'descricao': `Esta cinta de couro possui anzóis enferrujados e afiados. Para usar o cilício vivo, você deve amarrá-lo em sua coxa ou braço (ele conta como um item vestido), de forma a cravar os anzóis em sua carne. O cilício então bebe de seu sangue, adquirindo uma consistência úmida e pulsante. Isso reduz seus PV máximos em 1 por nível. Porém, a dor constante o mantém vigilante, fornecendo um bônus de +1 em todos os seus testes (cumulativo com outros bônus de itens). Se você for um devoto do Deus da Tormenta, o bônus aumenta para +2. Se for um devoto do Deus da Tormenta de patamar campeão ou superior, o cilício vivo também aumenta seus PM máximos em +1 por nível. Acessório maior, preço T\$ 37.000.`
  },

  'Coração Corrompido': {
    'tipo': 'Gerais',
    'categoria': 'Litúrgico',
    'espaco': 1.0,
    'descricao': `Este pequeno baú de madeira esconde um coração cinzento e ressequido. Se um devoto do Deus da Tormenta matar uma criatura inteligente e derramar um pouco do sangue dela no coração, ele volta à “vida”, ficando vermelho e pulsante. Enquanto o coração corrompido estiver vivo, qualquer dano ou condição causado ao devoto será absorvido pelo item. O coração pode absorver até 100 pontos de dano e três condições. Quando isso acontecer, volta ao seu estado “morto”... até um novo sacrifício ser feito. O devoto não precisa estar em posse do coração para o efeito funcionar, apenas saber onde ele está. Isso significa que o devoto pode deixar o item escondido, mas, claro, quanto mais longe ele estiver, mais difícil será “revivê-lo” se necessário. Acessório maior, T\$ 45.000.`
  },

  'Coroa de Flores': {
    'tipo': 'Gerais',
    'categoria': 'Litúrgico',
    'espaco': 1.0,
    'descricao': `Este adereço é feito com ramos verdejantes e flores brancas, rosas, amarelas e lilases e, abençoado pela magia da natureza, permanece sempre vistoso. Se você for um devoto do Deus da Natureza e vestir a coroa de flores, recebe +1 em Sabedoria (apenas após 1 dia de uso) e suas magias com efeitos numéricos variáveis recebem um bônus de +1 por dado (por exemplo, Curar Ferimentos lançada para curar 4d8+4 PV irá curar 4d8+8 PV). Acessório menor, preço T\$ 9.000.`
  },

  'Cajado das Matas': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Simples',
    'dano': '1d6',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto',
    'equipado': false,
    'liturgico': true,
    'descricao': `Este bordão é feito com galhos retorcidos e trançados com couro. Se você for devoto do Deus da Natureza, ele se torna um bordão formidável e, enquanto você estiver ao ar livre e pisando sobre terra, fornece +2 na Defesa (cumulativo com outros bônus de itens). Se for um devoto de patamar campeão ou superior, a arma se torna um bordão magnífico. Arma específica menor, preço T\$ 27.000.`
  },

  'Tapeçaria da Guerra': {
    'tipo': 'Gerais',
    'categoria': 'Litúrgico',
    'espaco': 1.0,
    'descricao': `Esta tapeçaria velha e manchada de sangue mostra um campo de batalha, com imagens representando terreno, tropas e objetivos. Analisar a tapeçaria aguça a sua percepção estratégica — ela funciona como uma ferramenta aprimorada, fornecendo +2 em Guerra. Se você for um devoto do Deus da Guerra, estiver em combate e gastar uma ação completa para analisar a tapeçaria, a magia do item se revela, com as imagens se movendo para representar a batalha na qual você está. Como parte da ação completa, você faz um teste de Guerra (CD 20). Se você passar, o bônus em Guerra se estende para todos os testes de perícia, seus e de seus aliados em alcance curto, até o fim da cena. Se passar por 20 ou mais (ou seja, se somar 40 ou mais no teste de Guerra), você e seus aliados em alcance curto recebem uma ação padrão adicional, cada um em seu próximo turno (apenas uma vez por cena). Analisar a tapeçaria requer as duas mãos. Acessório maior, preço T\$ 35.000.`
  },

  'Machado da Bravura': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'danoSecundario': '1',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'bonus': 1,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'liturgico': true,
    'descricao': `Este machado de batalha certeiro e cruel tem cabo de madeira marrom escura com um reforço de metal nas laterais e lâmina única, feita de aço com muitos entalhes representando batalhas e monstros. Se você for um devoto do Deus da Guerra, ele se torna um machado de batalha certeiro cruel formidável. Sempre que você fizer uma investida, recebe 1 PM temporário cumulativo. Você pode ganhar um número máximo de PM temporários por dia igual a sua Sabedoria. Arma específica menor, preço T\$ 25.000.`
  },

  'Alfange Dourado': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '2d6',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 18,
    'multiplicador': 3,
    'bonus': -2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'liturgico': true,
    'descricao': `A lâmina deste alfange maciço é feita de ouro alquimicamente tratado para ser duro como aço. Isso o torna muito pesado (–2 em testes de ataque), mas muda seu dano base para 2d6. Se você for um devoto do Deus do Sol, pode gastar uma ação completa para entoar palavras sagradas e encostar ouro (itens ou tibares) na lâmina do alfange dourado. Se fizer isso, o ouro derrete e a arma brilha com energia mágica. Até o fim do dia, o alfange dourado perde sua penalidade em testes de ataque e recebe um bônus em testes de ataque e rolagens de dano de acordo com o sacrifício: bônus de +2 para T\$ 10, +3 para T\$ 100, +4 para T\$ 500 e +5 para T\$ 1.000. Arma específica média, preço T\$ 36.000.`
  },

  'Cimitarra Solar': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d6',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 18,
    'multiplicador': 2,
    'bonus': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'liturgico': true,
    'descricao': `Esta cimitarra pungente tem cabo de marfim e lâmina de aço reluzente. Quando reflete a luz do sol, o aço tem um brilho dourado. Se você for um devoto do Deus do Sol, a arma se torna uma cimitarra pungente flamejante formidável. Sob a luz do sol, a cimitarra reluz mais forte, com um brilho dourado, e aumenta o dano da bola de fogo que dispara (pelo encanto flamejante) para 12d6. Se você for de patamar campeão ou superior, a arma se torna uma cimitarra precisa flamejante magnífica. Arma específica média, preço T\$ 54.000.`
  },

  'Adaga Sorrateira': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Curto (9m)',
    'categoria': 'Arma Simples',
    'dano': '1d4',
    'empunhadura': 'Leve',
    'equipado': false,
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'liturgico': true,
    'descricao': `Esta adaga é feita do que parece ser metal enferrujado. Se você for um devoto do Deus da Trapaça, ela se torna uma adaga formidável. Além disso, na primeira vez em que você passar em um teste de Enganação ou Furtividade em cada cena, você recebe +5 em um teste ou rolagem a sua escolha até o fim da cena (cumulativo com outros bônus de itens). Se você for de patamar campeão ou superior, a arma se torna uma adaga magnífica. Arma específica menor, preço T\$ 22.500.`
  },

  'Cubo Armadilha': {
    'tipo': 'Gerais',
    'categoria': 'Litúrgico',
    'espaco': 1.0,
    'descricao': `Este pequeno cubo de metal possui diversos botões em sua superfície, mas se você apertá-los nada acontece... Exceto se você for um devoto do Deus da Trapaça. Um devoto da Trapaça pode gastar uma ação padrão para apertar os botões e escolher um espaço desocupado em alcance curto. O cubo então flutua até esse espaço e desaparece, ficando invisível e intangível. O primeiro inimigo que entrar nesse espaço é atingido por diversas serras e lâminas que surgem do nada, sofrendo 10d8 pontos de dano de corte (Ref CD Int reduz à metade). Para cada dado de dano que rolar um resultado mínimo ou máximo (ou seja, “1” ou “8”), role 1d8 extra, repetindo o processo a cada resultado mínimo ou máximo. O cubo então reaparece e flutua para seu dono (se ele estiver até alcance longo) ou fica parado no chão (se ele estiver mais longe do que isso).
Uma criatura que veja o cubo armadilha sendo ativado pode simplesmente evitar o espaço para onde ele foi, de modo que este item funciona melhor quando usado com preparação. Além disso, uma criatura que procure por armadilhas tem direito a um teste de Investigação (CD 30 + Int do usuário). Se passar, percebe a forma etérea do cubo e pode passar por ele sem ativá-lo (embora não consiga desarmá-lo ou pegá-lo). Se passar e for devota do Deus da Trapaça, o cubo reaparece e flutua para ela, adotando-a como nova dona! Acessório médio, preço T\$ 25.000.`
  },

  'Lança da Dominação': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Curto (9m)',
    'categoria': 'Arma Simples',
    'dano': '1d6',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'liturgico': true,
    'descricao': `Esta 'resistencia': maciça é feita de uma única haste de metal cinza escuro, e tem um tênue brilho alaranjado. Se você for um devoto do Deus dos Dragões, torna-se uma lança maciça que fornece +1 em testes de ataque e rolagens de dano e, a cada acerto, causa +1d10 pontos de dano de ácido, eletricidade, fogo ou frio (a escolha do usuário a cada golpe). Cada vez que você sobe de nível enquanto estiver com a lança, os bônus que ela fornece em ataque e dano aumentam em +1 (até um máximo de +6). Entretanto, a cada mês que você passar separado da lança da dominação, os bônus dela diminuem em –1 (até um mínimo de +1). Arma específica média, preço T\$ 45.000.`
  },

  'Ossos Dracônicos': {
    'tipo': 'Gerais',
    'categoria': 'Litúrgico',
    'espaco': 1.0,
    'descricao': `Este item possui a forma de um acessório — como um colar, máscara, colete ou par de brincos — feito de ossos especialmente densos e duros. Qualquer um que toque nos ossos dracônicos sente que eles emanam uma tênue energia — calor, frio, estática ou outra, conforme a natureza do dragão a partir do qual foram feitos. A energia é desconfortável, mas não a ponto de causar dano ou impor qualquer penalidade. Se forem vestidos, os ossos dracônicos fornecem +4 em Intimidação e –2 em Diplomacia. Se forem vestidos por um devoto do Deus dos Dragões, emprestam o poder armazenado neles, fornecendo também +2 em Força, +2 em Carisma e +2 na CD de todas as habilidades do devoto. Acessório maior, preço T\$ 90.000.`
  },

  'Espada Monástica': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 19,
    'multiplicador': 2,
    'bonus': 1,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'liturgico': true,
    'descricao': `Esta espada longa certeira possui lâmina de aço reluzente e cabo de ouro com orações ao Deus da Justiça inscritas. Se você for um devoto do Deus da Justiça e estiver empunhando a espada monástica, pode gastar uma ação de movimento para ler um dos versículos inscritos nela e fazer um teste de Religião (CD 20). Se passar, a arma se torna formidável. Se passar por 10 ou mais, ela gera o efeito básico de Oração. Se passar por 20 ou mais, a arma se torna magnífica. Estes efeitos duram até o fim da cena. Arma específica média, preço T\$ 54.000.`
  },

  'Armadura do Julgamento': {
    'tipo': 'Armaduras',
    'espaco': 5.0,
    'bonusDefesa': 11,
    'categoria': 'Armadura Pesada',
    'penalidadeArmadura': -6,
    'equipado': false,
    'liturgico': true,
    'descricao': `Esta armadura completa polida reforçada é feita de aço reluzente quase tão reflexivo quanto um espelho. Se você for um devoto do Deus da Justiça, ela se torna uma armadura completa polida reforçada defensora. Sempre que uma criatura atacá-lo, você pode gastar 2 PM para fazê-la ver seus pecados refletidos na armadura. A criatura fica pasma por 1 rodada (apenas uma vez por cena) e frustrada (Von CD Sab reduz para apenas frustrada). Note que a penalidade em testes mentais imposta pela frustração pode tornar mais fácil convencer a criatura a abandonar a luta através de Diplomacia ou outros efeitos que exijam testes de Vontade — um caminho digno para devotos do Deus da Justiça que queiram julgar seus inimigos em vez de apenas executá-los sumariamente! Se você for um devoto de patamar campeão ou superior, a armadura se torna uma armadura completa polida reforçada guardiã. Armadura específica média, preço T\$ 54.000.`
  },

  'Caldeirão da Vida': {
    'tipo': 'Gerais',
    'categoria': 'Litúrgico',
    'espaco': 1.0,
    'descricao': `Esta grande panela de ferro é abençoada com o poder do Deus da Vida, e permite preparar refeições únicas. Para isso, você precisa gastar 1 hora, T\$ 5 e fazer um teste de Ofício (cozinheiro) contra CD 15. Se você passar, faz comida suficiente para até 5 criaturas Médias ou Pequenas (uma criatura Minúscula come o equivalente à metade de uma criatura Média, uma criatura Grande ou Enorme come o dobro e uma criatura Colossal come o quádruplo). Todos que se alimentarem dela recebem +2 nos testes de resistência por um dia e, se forem devotos do Deus da Vida, recebem também 10 PV temporários. Também é possível preparar um prato especial no caldeirão. Nesse caso, faça um único teste de Ofício (cozinheiro) com a CD do prato especial +5 e some o custo da comida do caldeirão ao do prato especial. Se você passar, os benefícios do prato se acumulam com os da comida do caldeirão. Acessório médio, preço T\$ 25.000.`
  },

  'Alabarda da Coragem': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d10',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 19,
    'multiplicador': 3,
    'bonus': 1,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte/Perfuração',
    'equipado': false,
    'liturgico': true,
    'descricao': `Esta alabarda certeira precisa possui fitas decorativas que dançam como a cauda de um dragão quando ela é usada em batalha. Se você for um devoto do Deus Samurai, ela se torna uma alabarda certeira precisa formidável que fornece +5 em Iniciativa. Sempre que você for o primeiro a agir em um combate, recebe 2 PM temporários por nível, que duram até o fim da cena. Arma específica média, preço T\$ 36.000.`
  },

  'Katana da Determinação': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Exótica',
    'dano': '1d8',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 18,
    'multiplicador': 2,
    'bonus': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'liturgico': true,
    'descricao': `Esta katana precisa e pungente é feita de aço de uma terra distante e tem cabo coberto de tiras de couro trançadas. A lâmina tem coloração avermelhada, sinal do Deus Samurai para que seus devotos nunca se esqueçam da tragédia que se abateu sobre seu povo. Se você for um devoto do Deus Samurai, a arma se torna uma katana precisa pungente formidável que ignora a imunidade a acertos críticos de lefeu. Sempre que você derrotar um lefeu com a katana, cura 2d8+2 PV e recebe +2 nas rolagens de dano (cumulativo com esse efeito e de outros itens) até o fim da cena. Se você for um devoto de patamar campeão ou superior, ela se torna uma katana precisa pungente magnífica. Arma específica média, preço T\$ 54.000.`
  },

  'Instrumento da Alegria': {
    'tipo': 'Gerais',
    'categoria': 'Litúrgico',
    'espaco': 1.0,
    'descricao': `Um instrumento musical comum, como um bandolim, flauta ou tambor, aprimorado (+1 em Atuação). Se você for treinado em Atuação e estiver empunhando o instrumento da alegria, pode gastar uma ação padrão e 1 PM para tocar uma música envolvente, que fornece +2 em testes de perícia para você e seus aliados em alcance médio até o fim da cena (cumulativo com outros bônus de itens). Se você for devoto do Deus da Paz e usar um poder de Música, pode ativar o efeito do item com uma ação livre. Acessório médio, preço T\$ 10.500.`
  },

  'Véu Diáfano': {
    'tipo': 'Gerais',
    'categoria': 'Litúrgico',
    'espaco': 1.0,
    'descricao': `Esta roupa leve e semitransparente conta como uma veste de seda aprimorada. Se você for um devoto do Deus da Paz, o véu diáfano torna sua aparência misteriosa e sedutora, fornecendo +1 em Carisma (apenas após 1 dia de uso) e +2 na Defesa (cumulativo com outros bônus de itens). Acessório médio, preço T\$ 13.500.`
  },

  'Colar de Presas': {
    'tipo': 'Gerais',
    'categoria': 'Litúrgico',
    'espaco': 1.0,
    'descricao': `Este adereço é feito com dentes e garras de monstros unidos por tendões. Se for vestido, fornece +2 em Intimidação, mas impõe –2 em Diplomacia. Mais do que isso, carrega em seu âmago o instinto brutal das feras e, se você for um devoto do Deus dos Monstros, fornece também +2 em testes de ataque e rolagens de dano com armas naturais. Acessório médio, preço T\$ 21.000.`
  },

  'Maça Monstruosa': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Simples',
    'dano': '1d8',
    'danoSecundario': '2',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto',
    'equipado': false,
    'liturgico': true,
    'descricao': `Esta maça atroz é feita de rocha vulcânica pontiagu- da e afiada. Se você for um devoto do Deus dos Monstros, ela se torna uma arma formidável e seu dano aumenta em dois passos. Se você for de patamar campeão ou superior, seu dano aumenta em mais dois passos (para um total de quatro). Arma específica menor, preço T\$ 27.000.`
  },

  'Alguma coisa do Deus do Caos...': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Simples',
    'dano': '3d8',
    'danoSecundario': '2',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'bonus': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'liturgico': true,
    'descricao': `Uma frigideira. Um salame. Uma pluma de avestruz prateada. Todos esses objetos, e quaisquer outros, podem ser itens litúrgicos do Deus do Caos. Esse itens só aparecem para devotos do Caos e sempre em momentos inesperados. O devoto sabe instintivamente que a adaga na bota do guarda, a espiga de milho caída no campo ou a panela do cozinheiro goblin é um item sagrado de seu deus. Nas mãos de um devoto do Deus do Caos, o item funciona como uma arma corpo a corpo simples de uma mão formidável veloz. Independente da forma do item, causa 3d8 pontos de dano (se necessário, role 1d3 para cada ataque, sendo 1 = corte, 2 = impacto e 3 = perfuração), com crítico x2. Quando faz um ataque com o item litúrgico, você pode gastar 1 PM. Se fizer isso e acertar, para cada resultado ímpar que rolar em um dado de dano, rola um dado extra de dano do mesmo tipo, repetindo o processo a cada resultado ímpar. Arma específica média, preço T\$ 54.000.`
  },

  'Jarro das Profundezas': {
    'tipo': 'Gerais',
    'categoria': 'Litúrgico',
    'espaco': 1.0,
    'descricao': `Este vaso de madrepérola é coberto de imagens de animais marítimos. Se você for um devoto do Deus dos Mares e estiver empunhando o jarro das profundezas, pode gastar uma ação padrão e PM para gerar alguns efeitos. Por 1 PM, cria 2 litros de água salgada. Essa água não pode ser bebida pela maioria dos seres, mas serve para cumprir suas Obrigações & Restrições de se manter em contato com o mar. Também por 1 PM, dispara uma onda de água que se derrama em um cone de 6m à sua frente e derruba quaisquer criaturas na área (Ref CD Sab evita). Por fim, por 2 PM você invoca um elemental da água que atua como um parceiro destruidor (dano de frio) ou guardião veterano até o fim da cena. Acessório menor, preço T\$ 9.000.`
  },

  'Tridente Aquoso': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Curto (9m)',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'bonus': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'equipado': false,
    'liturgico': true,
    'descricao': `Este tridente pungente é feito de coral azulado, e suas três pontas emanam uma tênue névoa gelada. Se você for um devoto do Deus dos Mares, ele se torna um tridente pungente congelante formidável. Se o tridente aquoso for mergulhado em água (exige uma ação de movimento e um reservatório de água grande o suficiente, como uma tina, cocho, banheira, rio...), torna-se magnífico até o fim da cena. Arma específica média, preço T\$ 54.000.`
  },

  'Adaga Ofídica': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': 'Curto (9m)',
    'categoria': 'Arma Simples',
    'dano': '1d4',
    'danoSecundario': '1',
    'empunhadura': 'Leve',
    'equipado': false,
    'margemAmeaca': 19,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Perfuração',
    'liturgico': true,
    'descricao': `Esta adaga cruel é feita da presa de uma serpente gigantesca. Possui um compartimento oco no cabo com veneno (peçonha concentrada) que é magicamente reposto a cada golpe. Se você for um devoto do Deus da Traição, ela se torna uma adaga cruel formidável que ignora qualquer resistência ou imunidade a veneno de uma criatura atingida. Se você for de patamar campeão ou superior, o veneno vira peçonha potente. Arma específica média, preço T\$ 36.000.`
  },

  'Bordão Sabichão': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Simples',
    'dano': '1d6',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto',
    'equipado': false,
    'liturgico': true,
    'descricao': `Este bordão maciço é feito de metal e cravejado de gemas, todas da mesma cor (cada cajado individual tem sua cor). Se você for um devoto do Deus do Conhecimento, ele se torna um bordão maciço formidável piedoso. Além disso, sempre que você faz um teste de perícia, pode gastar 2 PM. Nesse caso, o item sussurra um conselho ou lembrete, permitindo que você some sua Sabedoria ao teste. Arma específica maior, preço T\$ 72.000.`
  },

  'Escrivaninha Consagrada': {
    'tipo': 'Gerais',
    'categoria': 'Litúrgico',
    'espaco': 2.0,
    'descricao': `Esta caixa de madeira repleta de dobradiças possui o símbolo do Deus do Conhecimento pintado na tampa. Ela pode ser aberta e desdobrada para virar uma escrivaninha portátil, útil para aventureiros que querem ter um espaço para ler e escrever mesmo nos ermos. Se você for um devoto do Deus do Conhecimento e usar a escrivaninha consagrada para estudar por 1 hora, dobra seu bônus de treinamento em uma perícia baseada em Int ou Sab a sua escolha por 1 dia. Além disso, caso possa fabricar pergaminhos, uma vez por aventura recebe 1d3 pergaminhos que poderia ter criado. Considere que você escreveu esses pergaminhos durante seu tempo livre. A escrivaninha consagrada ocupa 2 espaços. Acessório menor, preço T\$ 9.000.`
  },

  'Vestido Noturno': {
    'tipo': 'Gerais',
    'categoria': 'Litúrgico',
    'espaco': 1.0,
    'descricao': `Este vestido negro possui pequenos diamantes costurados em seu tecido, que cintilam como as estrelas do céu noturno. Conta como uma veste de seda aprimorada cravejada de gemas, fornecendo +2 em Enganação e Reflexos. Se você for um devoto do Deus das Trevas e vestir este item, pode gastar uma ação padrão e 5 PM para ficar invisível até o fim da cena (recebe camuflagem total e +10 em testes de Furtividade contra ouvir, e criaturas que não possam vê-lo ficam desprevenidas contra seus ataques). Esse efeito termina se você fizer uma ação hostil direta contra uma criatura (para mais detalhes, veja a magia Invisibilidade). Acessório médio, preço T\$ 21.000.`
  },

  'Machado Bestial': {
    'tipo': 'Armas',
    'espaco': 2.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d12',
    'danoSecundario': '2',
    'empunhadura': 'Duas Mãos',
    'margemAmeaca': 20,
    'multiplicador': 3,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'liturgico': true,
    'descricao': `Este machado de guerra atroz possui cabo feito da madeira de árvores milenares, que nascem apenas no continente sul, e lâmina de aço regado pelo sangue dos incontáveis massacres que já ocorreram nessa terra bestial. Se você for um devoto do Deus dos Goblinoides, ele se torna um machado de guerra atroz formidável. Sempre que você entrar em fúria, o machado bestial se retorce e cresce, energizado pela sua raiva, e seu dano aumenta em um passo. Se você for de patamar campeão ou superior, o dano aumenta em mais um passo (dois passos ao todo). Arma específica menor, preço T\$ 22.500.`
  },

  'Espada Imaculada': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 18,
    'multiplicador': 2,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Corte',
    'equipado': false,
    'liturgico': true,
    'descricao': `Esta espada longa precisa tem cabo de aço tingido de vermelho vivo, com asas de pássaro servindo de guarda-mão. Se você for um devoto do Deus da Ressurreição, ela se torna uma espada longa precisa formidável e você pode gastar 2 PM para fazer a lâmina dela se tornar plasma vermelho até o fim da cena. Nesse estado, o bônus de ataque da espada muda para +4 e seu dano aumenta em dois passos, muda para fogo não letal e ignora 20 pontos de redução de dano. Arma específica média, preço T\$ 45.000.`
  },

  'Pira Póstera': {
    'tipo': 'Gerais',
    'categoria': 'Litúrgico',
    'espaco': 1.0,
    'descricao': `Esta pequena bacia de cerâmica negra possui linhas rajadas vermelhas. Se você for um devoto do Deus da Ressurreição e estiver em posse da pira póstera, recebe +1 em Sabedoria (apenas após 1 dia de posse). Além disso, uma vez por dia pode enchê-la de água e olhar dentro dela para ter visões de possíveis perigos futuros. Uma vez até o fim do dia, quando faz um teste de Iniciativa, Percepção ou de resistência, você pode rolar novamente esse teste. Acessório médio, preço T\$ 15.000.`
  },

  'Botas Inquietas': {
    'tipo': 'Gerais',
    'categoria': 'Litúrgico',
    'espaco': 1.0,
    'descricao': `Esse par de botas reforçadas é bastante surrado, com marcas dos diversos terrenos pelos quais já passou: carrapichos de florestas, manchas das águas escuras de pântanos, pequenos rasgos das pedras afiadas de montanhas... Se você for um devoto do Deus da Ambição e vestir as botas inquietas, sente um grande desejo de viajar e desbravar o mundo — e a disposição para tal empreitada! Você recebe +1 em Constituição (apenas após 1 dia de uso) e +5 em testes de Fortitude para marcha forçada. Além disso, sempre que realizar uma investida durante um combate, recebe 1 PM temporário cumulativo (até um máximo de 3 PM por patamar por dia). Acessório médio, preço T\$ 15.000.`
  },

  'Mangual Aventureiro': {
    'tipo': 'Armas',
    'espaco': 1.0,
    'alcance': '-',
    'categoria': 'Arma Marcial',
    'dano': '1d8',
    'danoSecundario': '1',
    'empunhadura': 'Uma Mão',
    'margemAmeaca': 20,
    'multiplicador': 2,
    'bonus': 1,
    'proposito': 'Corpo a Corpo',
    'tipoDano': 'Impacto',
    'equipado': false,
    'liturgico': true,
    'descricao': `Este mangual certeiro e cruel tem o cabo e a cabeça feitos de aço, interligados por uma corrente folheada a ouro. Se você for um devoto do Deus da Ambição, ele se torna um mangual dançarino formidável. Se você estiver lutando em um lugar no qual nunca esteve antes, o dano do mangual aventureiro aumenta em dois passos. Arma específica média, preço T\$ 40.000.`
  },

  'Argolas Místicas': {
    'tipo': 'Gerais',
    'categoria': 'Litúrgico',
    'espaco': 1.0,
    'descricao': `Esta peculiar peça de vestuário consiste de tiras de couro cru conectadas por pequenas argolas metálicas. O conjunto é costurado, tratado com óleos alquímicos e abençoado por louvores ao Deus da Magia. Quando um devoto do Deus da Magia lança uma magia, a energia flui pelas tiras (que funcionam como canais) em direção às argolas (que funcionam como um tipo de ímã místico), acumulando-se nelas. Normalmente, quando um arcanista conjura um feitiço, quantidades residuais da mana canalizada se dissipam na natureza. As argolas impedem isso, potencializando o esforço do conjurador. Em termos de regras, se você estiver vestindo as argolas místicas, for um devoto do Deus da Magia e lançar uma magia, recebe +2 PM para gastar em aprimoramentos. Esses PM podem ultrapassar o limite de gasto de mana do devoto. As argolas podem ser usadas sobre outras roupas (respeitando-se o limite de quatro itens vestidos). Acessório médio, preço T\$ 25.500.`
  },

  'Varinha da Generosidade': {
    'tipo': 'Gerais',
    'categoria': 'Litúrgico',
    'espaco': 1.0,
    'descricao': `Esta varinha arcana poderosa de madeira Tollon tem várias runas que emanam um brilho púrpura quando encontram a luz da lua. Se você for um devoto do Deus da Magia, a varinha gera um campo de força que fornece redução de dano 5. Além disso, sempre que você lança uma magia, a mana usada na conjuração flui através da varinha para um aliado em alcance curto a sua escolha. Esse aliado recebe 1 PM temporário por círculo da magia lançada (limitado pelo total de PM gastos na magia). Cada aliado só pode receber mana de uma varinha da generosidade uma vez por dia. Acessório médio, preço T\$ 30.000.`
  },

// Moldes -----------------------------------------

/*

'Nome da Arma': {
'tipo': 'Armas',
'espaco': 0,
'alcance': '',
'categoria': '',
'dano': '',
'danoSecundario': '',
'empunhadura': '',
'margemAmeaca': 20,
'multiplicador': 2,
'proposito': '',
'tipoDano': '',
'equipado': false,
'descricao': ''
},

'Nome da Armadura': {
'tipo': 'Armaduras',
'espaco': 0,
'bonusDefesa': 0,
'categoria': '',
'penalidadeArmadura': 0,
'equipado': false,
'descricao': ''
},

'Nome do Escudo': {
'tipo': 'Escudos',
'espaco': 0,
'bonusDefesa': 0,
'penalidadeArmadura': 0,
'dano': '',
'margemAmeaca': 20,
'multiplicador': 2,
'tipoDano': '',
'equipado': false,
'descricao': ''
},

'Nome da Munição': {
'tipo': 'Munições',
'quantidade': 0,
'espaco': 0,
'descricao': ''
},

'Nome do Item': {
'tipo': 'Gerais',
'categoria': '',
'espaco': 0,
'descricao': ''
},

*/

};

module.exports = itensRPG;