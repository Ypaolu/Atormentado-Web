const racasRPG = {
    'Humano': {
        'HabilidadesRaca': {
            'Versátil': 'Você se torna treinado em duas perícias a sua escolha (não precisam ser da sua classe). Você pode trocar uma dessas perícias por um poder geral a sua escolha.'
        }
    },
    'Anão': {
        'deslocamento': '6m',
        'BonusAtributos': {
            'constituição': 2,
            'sabedoria': 1,
            'destreza': -1
        },
        'HabilidadesRaca': {
            'Conhecimento das Rochas': 'Você recebe visão no escuro e +2 em testes de Percepção e Sobrevivência realizados no subterrâneo.',
            'Devagar e Sempre': 'Seu deslocamento é 6m (em vez de 9m). Porém, seu deslocamento não é reduzido por uso de armadura ou excesso de carga.',
            'Duro como Pedra': 'Você recebe +3 pontos de vida no 1° nível e +1 por nível seguinte.',
            'Tradição de Heredrimm': 'Você é perito nas armas tradicionais anãs, seja por ter treinado com elas, seja por usá-las como ferramentas de ofício. Para você, todos os machados, martelos, marretas e picaretas são armas simples. Você recebe +2 em ataques com essas armas.'
        }
    },
    'Dahllan': {
        'BonusAtributos': {
            'sabedoria': 2,
            'destreza': 1,
            'inteligência': -1
        },
        'HabilidadesRaca': {
            'Amiga das Plantas': 'Você pode lançar a magia Controlar Plantas (atributo-chave Sabedoria). Caso aprenda novamente essa magia, seu custo diminui em –1 PM.',
            'Armadura de Allihanna': 'Você pode gastar uma ação de movimento e 1 PM para transformar sua pele em casca de árvore, recebendo +2 na Defesa até o fim da cena.',
            'Empatia Selvagem': 'Você pode se comunicar com animais por meio de linguagem corporal e vocalizações. Você pode usar Adestramento para mudar atitude e persuasão com animais (veja Diplomacia, na página 118). Caso receba esta habilidade novamente, recebe +2 em Adestramento.'
        }
    },
    'Elfo': {
        'deslocamento': '12m',
        'BonusAtributos': {
            'inteligência': 2,
            'destreza': 1,
            'constituição': -1
        },
        'HabilidadesRaca': {
            'Graça de Glórienn': 'Seu deslocamento é 12m (em vez de 9m).',
            'Sangue Mágico': 'Você recebe +1 ponto de mana por nível.',
            'Sentidos Élficos': 'Você recebe visão na penumbra e +2 em Misticismo e Percepção.'
        }
    },
    'Goblin': {
        'tamanho': 'Pequeno',
        'BonusAtributos': {
            'destreza': 2,
            'inteligência': 1,
            'carisma': -1,
        },
        'HabilidadesRaca': {
            'Engenhoso': 'Você não sofre penalidades em testes de perícia por não usar ferramentas. Se usar a ferramenta necessária, recebe +2 no teste de perícia.',
            'Espelunqueiro': 'Você recebe visão no escuro e deslocamento de escalada igual ao seu deslocamento terrestre.',
            'Peste Esguia': 'Seu tamanho é Pequeno (veja a página 106), mas seu deslocamento se mantém 9m. Apesar de pequenos, goblins são rápidos.',
            'Rato das Ruas': 'Você recebe +2 em Fortitude e sua recuperação de PV e PM nunca é inferior ao seu nível.'
        }
    },
    'Lefou': {
        'BonusAtributos': {
            'carisma': -1
        },
        'HabilidadesRaca': {
            'Cria da Tormenta': 'Você é uma criatura do tipo monstro e recebe +5 em testes de resistência contra efeitos causados por lefeu e pela Tormenta.',
            'Deformidade': 'Todo lefou possui defeitos físicos que, embora desagradáveis, conferem certas vantagens. Você recebe +2 em duas perícias a sua escolha. Cada um desses bônus conta como um poder da Tormenta (exceto para perda de Crisma). Você pode trocar um desses bônus por um poder da Tormenta a sua escolha (ele também não conta para perda de Carisma).',
        }
    },
    'Minotauro': {
        'BonusAtributos': {
            'força': 2,
            'constituição': 1,
            'sabedoria': -1,
        },
        'HabilidadesRaca': {
            'Chifres': 'Você possui uma arma natural de chifres (dano 1d6, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com os chifres.',
            'Couro Rígido': 'Sua pele é dura como a de um touro. Você recebe +1 na Defesa.',
            'Faro': 'Você tem olfato apurado. Contra inimigos em alcance curto que não possa ver, você não fica desprevenido e camuflagem total lhe causa apenas 20% de chance de falha.',
            'Medo de Altura': 'Se estiver adjacente a uma queda de 3m ou mais de altura (como um buraco ou penhasco), você fica abalado.'
        }
    },
    'Qareen': {
        'BonusAtributos': {
            'carisma': 2,
            'inteligência': 1,
            'sabedoria': -1,
        },
        'HabilidadesRaca': {
            'Desejos': 'Se lançar uma magia que alguém tenha pedido desde seu último turno, o custo da magia diminui em –1 PM. Fazer um desejo ao Qareen é uma ação livre.',
            'Resistência Elemental': 'Conforme sua ascendência, você recebe redução 10 a um tipo de dano. Escolha uma: frio (qareen da água), eletricidade (do ar), fogo (do fogo), ácido (da terra), luz (da luz) ou trevas (qareen das trevas).',
            'Tatuagem Mística': 'Você pode lançar uma magia de 1° círculo a sua escolha (atributo-chave Carisma). Caso aprenda novamente essa magia, seu custo diminui em –1 PM.',
        }
    },
    'Golem': {
        'deslocamento': '6m',
        'BonusAtributos': {
            'força': 2,
            'constituição': 1,
            'carisma': -1,
        },
        'HabilidadesRaca': {
            'Chassi': 'Seu corpo artificial é resistente, mas rígido. Seu deslocamento é 6m, mas não é reduzido por uso de armadura ou excesso de carga. Você recebe +2 na Defesa, mas possui penalidade de armadura –2. Você leva um dia para vestir ou remover uma armadura (pois precisa acoplar as peças dela a seu chassi). Por ser acoplada, sua armadura não conta no limite de itens que você pode usar (mas você continua só podendo usar uma armadura).',
            'Criatura Artificial': 'Você é uma criatura do tipo construto. Recebe visão no escuro e imunidade a efeitos de cansaço, metabólicos e de veneno. Além disso, não precisa respirar, alimentar-se ou dormir, mas não se beneficia de cura mundana e de itens da categoria alimentação. Você precisa ficar inerte por oito horas por dia para recarregar sua fonte de energia. Se fizer isso, recupera PV e PM por descanso em condições normais (golens não são afetados por condições boas ou ruins de descanso). Por fim, a perícia Cura não funciona em você, mas Ofício (artesão) pode ser usada no lugar dela.',
            'Fonte Elemental': 'Você possui um espírito elemental preso em seu corpo. Escolha entre água (frio), ar (eletricidade), fogo (fogo) e terra (ácido). Você é imune a dano desse tipo. Se fosse sofrer dano mágico desse tipo, em vez disso cura PV em quantidade igual à metade do dano. Por exemplo, se um golem com espírito elemental do fogo é atingido por uma Bola de Fogo que causa 30 pontos de dano, em vez de sofrer esse dano, ele recupera 15 PV.',
            'Propósito de Criação': 'Você foi construído “pronto” para um propósito específico e não teve uma infância. Você não tem direito a escolher uma origem, mas recebe um poder geral a sua escolha.',
        }
    },
    'Hynne': {
        'tamanho': 'Pequeno',
        'deslocamento': '6m',
        'BonusAtributos': {
            'destreza': 2,
            'carisma': 1,
            'força': -1,
        },
        'HabilidadesRaca': {
            'Arremessador': 'Quando faz um ataque à distância com uma funda ou uma arma de arremesso, seu dano aumenta em um passo.',
            'Pequeno e Rechonchudo': 'Seu tamanho é Pequeno (veja a página 106) e seu deslocamento é 6m. Você recebe +2 em Enganação e pode usar Destreza como atributo-chave de Atletismo (em vez de Força).',
            'Sorte Salvadora': 'Quando faz um teste de resistência, você pode gastar 1 PM para rolar este teste novamente.',
        }
    },
    'Kliren': {
        'proficiencia': 'Armas de Fogo',
        'BonusAtributos': {
            'inteligência': 2,
            'carisma': 1,
            'força': -1,
        },
        'HabilidadesRaca': {
            'Híbrido': 'Sua natureza multifacetada fez com que você aprendesse conhecimentos variados. Você se torna treinado em uma perícia a sua escolha (não precisa ser da sua classe).',
            'Engenhosidade': 'Quando faz um teste de perícia, você pode gastar 2 PM para somar sua Inteligência no teste. Você não pode usar esta habilidade em testes de ataque. Caso receba esta habilidade novamente, seu custo é reduzido em –1 PM.',
            'Ossos Frágeis': 'Você sofre 1 ponto de dano adicional por dado de dano de impacto. Por exemplo, se for atingido por uma clava (dano 1d6), sofre 1d6+1 pontos de dano. Se cair de 3m de altura (dano 2d6), sofre 2d6+2 pontos de dano.',
            'Vanguardista': 'Você recebe proficiência em armas de fogo e +2 em Ofício (um qualquer, a sua escolha).',
        }
    },
    'Medusa': {
        'BonusAtributos': {
            'destreza': 2,
            'carisma': 1,
        },
        'HabilidadesRaca': {
            'Cria de Megalokk': 'Você é uma criatura do tipo monstro e recebe visão no escuro.',
            'Natureza Venenosa': 'Você recebe resistência a veneno +5 e pode gastar uma ação de movimento e 1 PM para envenenar uma arma que esteja usando. A arma causa perda de 1d12 pontos de vida. O veneno dura até você acertar um ataque ou até o fim da cena (o que acontecer primeiro). (Veneno)',
            'Olhar Atordoante': 'Você pode gastar uma ação de movimento e 1 PM para forçar uma criatura em alcance curto a fazer um teste de Fortitude (CD Carisma). Se a criatura falhar, fica atordoada por uma rodada (apenas uma vez por cena).',
        }
    },
    'Osteon': {
        'BonusAtributos': {
            'constituição': -1,
        },
        'HabilidadesRaca': {
            'Armadura Óssea': 'Você recebe redução de corte, frio e perfuração 5.',
            'Memória Póstuma': 'Você se torna treinado em uma perícia (não precisa ser da sua classe) ou recebe um poder geral a sua escolha. Como alternativa, você pode ser um osteon de outra raça humanoide que não humano. Neste caso, você ganha uma habilidade dessa raça a sua escolha. Se a raça era de tamanho diferente de Médio, você também possui sua categoria de tamanho.',
            'Natureza Esquelética': 'Você é uma criatura do tipo morto-vivo. Recebe visão no escuro e imunidade a efeitos de cansaço, metabólicos, de trevas e de veneno. Além disso, não precisa respirar, alimentar-se ou dormir. Por fim, efeitos mágicos de cura de luz causam dano a você e você não se beneficia de itens da categoria alimentação, mas dano de trevas recupera seus PV.',
            'Preço da Não Vida': 'Você precisa passar oito horas sob a luz de estrelas ou no subterrâneo. Se fizer isso, recupera PV e PM por descanso em condições normais (osteon não são afetados por condições boas ou ruins de descanso). Caso contrário, sofre os efeitos de fome.',
        }
    },
    'Sereia/Tritão': {
        'HabilidadesRaca': {
            'Canção dos Mares': 'Você pode lançar duas das magias a seguir: Amedrontar, Comando, Despedaçar, Enfeitiçar, Hipnotismo ou Sono (atributo-chave Carisma). Caso aprenda novamente uma dessas magias, seu custo diminui em –1 PM.',
            'Mestre do Tridente': 'Para você, o tridente é uma arma simples. Além disso, você recebe +2 em rolagens de dano com azagaias, lanças e tridentes.',
            'Transformação Anfíbia': 'Você pode respirar debaixo d’água e possui uma cauda que fornece deslocamento de natação 12m. Quando fora d’água, sua cauda desaparece e dá lugar a pernas (deslocamento 9m). Se permanecer mais de um dia sem contato com água, você não recupera PM com descanso até voltar para a água (ou, pelo menos, tomar um bom banho!).',
        }
    },
    'Sílfide': {
        'tamanho': 'Minúsculo',
        'BonusAtributos': {
            'carisma': 2,
            'destreza': 1,
            'força': -2,
        },
        'HabilidadesRaca': {
            'Asas de Borboleta': 'Seu tamanho é Minúsculo. Você pode pairar a 1,5m do chão com deslocamento 9m. Isso permite que você ignore terreno difícil e o torna imune a dano por queda (a menos que esteja inconsciente). Você pode gastar 1 PM por rodada para voar com deslocamento de 12m.',
            'Espírito da Natureza': 'Você é uma criatura do tipo espírito, recebe visão na penumbra e pode falar com animais livremente.',
            'Magia das Fadas': 'Você pode lançar duas das magias a seguir (atributo-chave Carisma): Criar Ilusão, Enfeitiçar, Luz (como uma magia arcana) e Sono. Caso aprenda novamente uma dessas magias, seu custo diminui em –1 PM.',
        }
    },
    'Suraggel': {
        'BonusAtributos': { },
        'HabilidadesRaca': {
            'Herança Divina': 'Você é uma criatura do tipo espírito e recebe visão no escuro.',
        }
    },
    'Trog': {
        'BonusAtributos': {
            'constituicao': 2,
            'força': 1,
            'inteligência': -1
        },
        'HabilidadesRaca': {
            'Mau Cheiro': 'Você pode gastar uma ação padrão e 2 PM para expelir um gás fétido. Todas as criaturas (exceto trogs) em alcance curto devem passar em um teste de Fortitude contra veneno (CD Constituição) ou ficarão enjoadas durante 1d6 rodadas. Uma criatura que passe no teste de resistência fica imune a esta habilidade por um dia.',
            'Mordida': 'Você possui uma arma natural de mordida (dano 1d6, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com a mordida.',
            'Reptiliano': 'Você é uma criatura do tipo monstro e recebe visão no escuro, +1 na Defesa e, se estiver sem armadura ou roupas pesadas, +5 em Furtividade.',
            'Sangue Frio': 'Você sofre 1 ponto de dano adicional por dado de dano de frio.',
        }
    },
    'Duende': {
        'HabilidadesRaca': {
            'Aversão a  Ferro': 'Um material rígido e inflexível, o ferro é nocivo a duendes. Você sofre 1 ponto de dano adicional por dado de dano de ataques com armas de ferro e sofre 1d6 pontos de dano por rodada se estiver empunhando ou vestindo um item de ferro. Isso também se aplica a aço, que inclui ferro em sua composição. Na prática, duendes usam apenas armas de madeira ou de materiais especiais, como mitral.',
            'Aversão a Sinos': 'O badalar de um sino representa ordem e devoção, algo que faz mal a duendes. Se você escutar esse som, fica alquebrado e esmorecido até o fim da cena. No início de qualquer cena em um ambiente urbano no qual haja uma ou mais igrejas ou templos (o que inclui praticamente todas as aldeias e cidades do Reinado!), role 1d6. Em um resultado 1, você escutará um sino badalando em algum lugar.',
            'Tabu': 'Você possui um tabu — algo que nunca pode fazer (ou deixar de fazer). Crie seu tabu junto com o mestre. Em termos de regras, a esquisitice de seu tabu impõe uma penalidade de –5 em Diplomacia, Iniciativa, Luta ou Percepção, a sua escolha (um tabu que afete seu comportamento, por exemplo, impõe –5 em Diplomacia). Se você desrespeitar seu tabu, fica fatigado por um dia (mesmo que seja imune a essa condição). Nenhum efeito pode curar essa condição. Se no dia seguinte continuar desrespeitando o tabu, você fica exausto. Se no terceiro dia não mudar seu comportamento, você morre.'
        }
    },
    'Eiradaan': {
        'BonusAtributos': {
            'sabedoria': 2,
            'carisma': 1,
            'força': -1
        },
        'HabilidadesRaca': {
            'Essência Feérica': 'Você é uma criatura do tipo espírito, recebe visão na penumbra e pode falar com animais livremente.',
            'Magia Instintiva': 'Você pode usar Sabedoria no lugar de seu atributo-chave de magias arcanas e Misticismo. Além disso, quando lança uma magia, você recebe +1 PM para gastar em seus aprimoramentos (não cumulativo com outros efeitos que fornecem PM para aprimoramentos, como bolsa de pó; Tormenta20, p. 159).',
            'Sentidos Místicos': 'Você está sempre sob o efeito básico da magia Visão Mística.',
            'Canção da Melancolia': 'Quando faz um teste de Vontade contra efeitos mentais, você rola dois dados e usa o pior resultado.',
        }
    },
    'Galokk': {
        'tamanho': 'Grande',
        'BonusAtributos': {
            'força': 1,
            'constituição': 1,
            'carisma': -1
        },
        'HabilidadesRaca': {
            'Força dos Titãs': 'Quando acerta um ataque corpo a corpo ou de arremesso, você pode gastar 1 PM. Se fizer isso, sempre que rolar o resultado máximo em um dado de dano da arma, role um dado extra, até um limite de dados extras igual à sua Força.',
            'Meio Gigante': 'Você é uma criatura do tipo humanoide (gigante). Seu tamanho é Grande e você pode usar Força como atributo-chave de Intimidação.',
            'Infância entre os Pequenos': 'Você se torna treinado em uma perícia a sua escolha.',
        }
    },
    'Meio-Elfo': {
        'BonusAtributos': {
            'inteligência': 1,
        },
        'HabilidadesRaca': {
            'Ambição Herdada': 'Você recebe um poder geral ou poder único de origem (Tormenta20, p. 85) a sua escolha.',
            'Entre dois Mundos': 'Você recebe +1 em perícias baseadas em Carisma.',
            'Sangue Élfico': 'Você recebe visão na penumbra e +1 ponto de mana a cada nível ímpar (incluindo o 1°). Além disso, é considerado um elfo para efeitos relacionados a raça.',
        }
    },
    'Sátiro': {
        'deslocamento': '12m',
        'BonusAtributos': {
            'carisma': 2,
            'destreza': 1,
            'sabedoria': -1
        },
        'HabilidadesRaca': {
            'Festeiro Feérico': 'Você é uma criatura do tipo espírito, recebe visão na penumbra e +2 em Atuação e Fortitude.',
            'Instrumentista Mágico': 'Se estiver empunhando um instrumento musical, você pode lançar as magias Amedrontar, Enfeitiçar, Hipnotismo e Sono (atributo-chave Carisma). Caso aprenda novamente uma dessas magias, seu custo diminui em –1 PM.',
            'Marrada': 'Você possui uma arma natural de marrada (dano 1d6, crítico x2, impacto). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com a marrada.',
            'Pernas Caprinas': 'Seu deslocamento é 12m e você pode usar Destreza como atributo-chave de Atletismo (em vez de Força).'
        }
    },
    'Meio-Orc': {
        'BonusAtributos': {
            'força': 2,
        },
        'HabilidadesRaca': {
            'Adaptável': 'Você recebe +2 em Intimidação e se torna treinado em uma perícia a sua escolha.',
            'Criatura das Profundezas': 'Você recebe visão no escuro e +2 em testes de Percepção e Sobrevivência realizados no subterrâneo.',
            'Sangue Orc': 'Você recebe +1 em rolagens de dano com armas corpo a corpo e de arremesso e é considerado um orc para efeitos relacionados a raça.',
        }
    },
    'Orc': {
        'BonusAtributos': {
            'força': 2,
            'constituição': 1,
            'inteligência': -1
        },
        'HabilidadesRaca': {
            'Feroz': 'Você recebe +2 em rolagens de dano com armas corpo a corpo e de arremesso. Quando sofre dano de um inimigo, esse bônus se torna +4 até o fim de seu próximo turno.',
            'Habitante das Cavernas': 'Você recebe visão no escuro e +2 em testes de Percepção e Sobrevivência realizados no subterrâneo. Entretanto, recebe sensibilidade a luz.',
            'Vigor Brutal': 'Você recebe +2 em Fortitude e soma sua Força em seu total de pontos de vida.',
        }
    },
    'Trabachi': {
        'BonusAtributos': {
            'constituição': 2,
            'força': 1,
            'carisma': -1
        },
        'HabilidadesRaca': {
            'Batráquio': 'Você recebe visão na penumbra e deslocamento de natação igual ao seu deslocamento terrestre.',
            'Linguarudo': 'Sua língua é uma arma natural que pode atacar inimigos a até 3m (dano 1d4, crítico x2, impacto). Ela é uma arma versátil, fornecendo +2 em testes para desarmar e derrubar. Uma vez por rodada, quando usa a ação agredir com outra arma, você pode gastar 1 PM para fazer um ataque corpo a corpo extra com a língua.',
            'Saltador': 'Você recebe +10 em testes de Atletismo para saltar.',
        }
    },
    'Ogro': {
        'tamanho': 'Grande',
        'BonusAtributos': {
            'força': 3,
            'constituição': 2,
            'inteligência': -1,
            'carisma': -1
        },
        'HabilidadesRaca': {
            'Quanto Maior o Tamanho...': 'Você é um humanoide do subtipo gigante; seu tamanho é Grande e você recebe visão na penumbra.',
            '...Maior a Porrada!': 'Quando acerta um ataque corpo a corpo, você pode gastar 1 PM para causar +1d8 pontos de dano do mesmo tipo.',
                'Camada de Ingenuidade': 'Você sofre –5 em Intuição e Vontade.',
        }
    },
    'Bugbear': {
        'BonusAtributos': {
            'força': 2,
            'destreza': 1,
            'carisma': -1
        },
        'HabilidadesRaca': {
            'Empunhadura Poderosa': 'Ao usar uma arma feita para uma categoria de tamanho maior que a sua (por exemplo, uma arma aumentada para uma criatura Pequena ou Média), a penalidade que você sofre nos testes de ataque diminui para –2. Caso receba esta habilidade novamente, a penalidade diminui para 0 e você pode também usar armas de até duas categorias de tamanho maiores que a sua com uma penalidade de –5 nos testes de ataque.',
            'Saborear Pavor': 'Você pode usar Força como atributo-chave de Intimidação (em vez de Carisma). Além disso, se estiver em alcance curto de outra criatura abalada ou apavorada, você recebe um bônus em testes de ataque igual à penalidade causada pela condição.',
            'Sentidos de Predador': 'Você recebe faro e visão no escuro.',
        }
    },
    'Hobgoblin': {
        'BonusAtributos': {
            'constituição': 2,
            'destreza': 1,
            'carisma': -1
        },
        'HabilidadesRaca': {
            'Arte da Guerra': 'Você é treinado em Guerra e recebe proficiência em armas marciais. Se receber essa proficiência novamente, recebe +2 em rolagens de dano com essas armas.',
            'Metalurgia Hobgoblin': 'Você recebe +2 em Ofício (armeiro) e, se for treinado nesta perícia, pode fabricar armas e armaduras superiores com uma melhoria. Se aprender a fabricar itens superiores desses tipos por outra habilidade, gasta apenas 1⁄4 do preço das melhorias que aplica nesses itens (em vez de 1⁄3).',
            'Táticas de Guerrilha': 'Você recebe visão no escuro e +2 em Furtividade.',
        }
    },
    'Centauro': {
        'tamanho': 'Grande',
        'deslocamento': '12m',
        'BonusAtributos': {
            'sabedoria': 2,
            'força': 1,
            'inteligência': -1
        },
        'HabilidadesRaca': {
            'Avantajado': 'Seu tamanho é Grande e seu deslocamento é 12m.',
            'Cascos': 'Você possui uma arma natural de cascos (dano 1d8, crítico x2, impacto). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com os cascos.',
            'Ginete Natural': 'Você é considerado montado para efeito de fazer investidas e para benefícios das armas que empunha, e pode escolher o poder Carga de Cavalaria mesmo sem cumprir seus pré-requisitos. Entretanto, não pode se beneficiar de uma montaria e, se estiver carregando um cavaleiro, sofre −2 em testes (além das penalidades de sobrecarga, se houver) e é considerado em condição ruim para lançar magias.',
            'Medo de Altura': 'Se estiver adjacente a uma queda de 3m ou mais (como um buraco ou penhasco), você fica abalado.',
        }
    },
    'Gnoll': {
        'BonusAtributos': {
            'constituição': 2,
            'sabedoria': 1,
            'inteligência': -1
        },
        'HabilidadesRaca': {
            'Faro': 'Você tem olfato apurado. Contra inimigos em alcance curto que não possa ver, você não fica desprevenido e camuflagem total lhe causa apenas 20% de chance de falha.',
            'Mordida': 'Você possui uma arma natural de mordida (dano 1d6, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com a mordida.',
            'Oportunista': 'Você recebe +2 nas rolagens de dano contra criaturas que tenham sofrido dano de outras criaturas desde seu último turno.',
            'Rendição': 'Quando um inimigo se rende, você recebe 1d4 PM temporários cumulativos. Da mesma forma, quando é reduzido a um quarto de seus PV ou menos, seu instinto é se render. Caso continue lutando, fica alquebrado.',
        }
    },
    'Kallyanach': {
        'BonusAtributos': { },
        'HabilidadesRaca': {
            'Herança Dracônica': 'Você é uma criatura do tipo monstro e recebe redução 5 contra um tipo de dano a sua escolha entre ácido, eletricidade, fogo, frio, luz ou trevas.',
        }
    },
    'Kaijin': {
        'BonusAtributos': {
            'força': 2,
            'constituição': 1,
            'carisma': -2
        },
        'HabilidadesRaca': {
            'Couraça Rubra': 'Você recebe redução de dano 2. Sua couraça conta como um poder da Tormenta, exceto para perda de Carisma.',
            'Cria da Tormenta': 'Você é uma criatura do tipo monstro e recebe +5 em testes de resistência contra efeitos causados por lefeu e pela Tormenta. Além disso, efeitos da Tormenta que não afetem lefou também não afetam você.',
            'Disforme': 'Por sua anatomia anômala, você não pode empunhar nem vestir itens, a menos que sejam mágicos ou especialmente adaptados para você (o que demora um dia e custa 50% do preço do item, sem contar melhorias). Seus itens iniciais, e aqueles recebidos por sua origem ou habilidades, são adaptados para você. Esta habilidade conta como um poder da Tormenta, exceto para perda de Carisma.',
            'Terror Vivo': 'Você pode usar Força como atributo-chave de Intimidação (em vez de Carisma) e recebe um poder da Tormenta a sua escolha, que não conta para perda de Carisma.',
        }
    },
    'Kappa': {
        'BonusAtributos': {
            'destreza': 2,
            'constituição': 1,
            'carisma': -1
        },
        'HabilidadesRaca': {
            'Alma da Água': 'Você é uma criatura do tipo espírito e tem deslocamento de natação igual ao seu deslocamento terrestre.',
            'Carapaça Kappa': 'Você não pode ser flanqueado e recebe cobertura leve se estiver submerso ou caído. Você soma sua Constituição na Defesa, limitado pelo seu nível, mas apenas se não estiver usando armaduras pesadas (se já faz isso, como pela habilidade Casca Grossa, em vez disso você recebe +2 na Defesa).',
            'Cura das Águas': 'Você pode lançar a magia Curar Ferimentos (atributo-chave Sabedoria). Caso aprenda novamente essa magia, seu custo diminui em –1 PM. Você não pode usar esta habilidade se a água de sua cabeça estiver derramada.',
            'Tigela D\'Água': 'Sempre que falhar por 5 ou mais em um teste para evitar ser agarrado, derrubado ou empurrado, você derrama a água de sua cabeça. Você fica enjoado até encher a tigela novamente (o que exige uma fonte de água e uma ação padrão).',
        }
    },
    'Nezumi': {
        'tamanho': 'Pequeno',
        'BonusAtributos': {
            'constituição': 2,
            'destreza': 1,
            'inteligência': -1
        },
        'HabilidadesRaca': {
            'Empunhadura Poderosa': 'Ao usar uma arma feita para uma categoria de tamanho maior que a sua (por exemplo, uma arma aumentada para uma criatura Pequena ou Média), a penalidade que você sofre nos testes de ataque diminui para –2. Caso receba esta habilidade novamente, a penalidade diminui para 0.',
            'Pequeno, mas não metade': 'Seu tamanho é Pequeno, mas seu deslocamento se mantém 9m e você recebe resistência a medo +5 contra criaturas maiores que você e +2 em Intimidação.',
            'Roedor': 'Você possui uma arma natural de mordida (dano 1d6, crítico x2, corte). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com a mordida. Além disso, quando faz um acerto crítico com sua mordida, você deixa a armadura da vítima avariada ou, se ela estiver sem armadura, aumenta em +1 o multiplicador desse crítico.',
            'Sentidos Murídeos': 'Você recebe faro e visão na penumbra.',
        }
    },
    'Tengu': {
        'BonusAtributos': {
            'destreza': 2,
            'inteligência': 1
        },
        'HabilidadesRaca': {
            'Asas Desorientadoras': 'Quando estão livres, suas asas podem ser usadas para distrair seus oponentes. Se não estiver usando-as para voar, você recebe os benefícios de Finta Aprimorada. Se tiver esse poder, em vez disso o bônus em Enganação para fintar aumenta para +5.',
            'Caminhante do Céu': 'Você pode pairar a 1,5m do chão com deslocamento 9m. Isso permite que você ignore terreno difícil e o torna imune a dano por queda (a menos que esteja inconsciente). Você pode gastar 1 PM por rodada para voar com deslocamento de 12m. Você precisa de espaço para abrir suas asas; quando paira ou voa, ocupa o espaço de uma criatura de uma categoria de tamanho maior que a sua.',
            'Espírito Corvino': 'Você é uma criatura do tipo espírito e recebe visão no escuro e +2 em Percepção.',
        }
    },
    'Minauro': {
        'BonusAtributos': {
            'força': 1,
        },
        'HabilidadesRaca': {
            'Faro': 'Você tem olfato apurado. Contra inimigos em alcance curto que não possa ver, você não fica desprevenido e camuflagem total lhe causa apenas 20% de chance de falha.',
            'Mente Aberta': 'Você recebe +2 em Diplomacia e Investigação.',
            'Plurivalente': 'Você recebe um poder geral a sua escolha.',
        }
    },
    'Kobolds': {
        'BonusAtributos': {
            'destreza': 2,
            'força': -1
        },
        'HabilidadesRaca': {
            'Ajuntamento Escamoso': 'Embora sejam um grupo de kobolds, para todos os efeitos vocês são uma única criatura Média com dois braços. Entretanto, contam como Pequenos para efeitos dos espaços por onde podem passar e, quando fazem um teste de resistência contra um efeito que afeta apenas uma criatura e não causa dano, rolam dois dados e usam o melhor resultado. Por fim, têm vulnerabilidade a dano de área.',
            'Praga Monstruosa': 'Vocês são criaturas do tipo monstro e recebem visão no escuro e +2 em Sobrevivência.',
            'Sensibilidade a Luz': 'Quando expostos à luz do sol ou similar, vocês ficam ofuscados.',
        }
    },
    'Harpia': {
        'BonusAtributos': {
            'destreza': 2,
            'carisma': 1,
            'inteligência': -1
        },
        'HabilidadesRaca': {
            'Asas de Abutre': 'Você possui asas no lugar dos braços e das mãos. Você pode pairar a 1,5m do chão com deslocamento 12m. Isso permite que você ignore terreno difícil e o torna imune a dano por queda (a menos que esteja inconsciente). Se não estiver usando armadura pesada, você pode gastar 1 PM por rodada para voar com deslocamento de 12m.',
            'Cria de Masmorra': 'Você é uma criatura do tipo monstro e recebe visão no escuro e +2 em Intimidação e Sobrevivência.',
            'Grito Aterrorizante': 'Você pode gastar uma ação padrão e 1 PM para emitir um grito estridente. Criaturas em alcance curto ficam abaladas (Von CD Car evita).',
            'Pés Rapinantes': 'Seus pés podem ser usados como mãos ou como duas armas naturais de garras (dano 1d6 cada, crítico x2, corte). Uma vez por rodada, quando usa a ação agredir para atacar com uma arma, você pode gastar 1 PM para fazer um ataque corpo a corpo extra com uma das garras, desde que ela esteja livre e não tenha sido usada para atacar neste turno. Como alternativa, se tiver habilidades que exijam uma arma secundária (como Estilo de Duas Armas), você pode usá-las com suas garras.',
        }
    },
    'Ceratops': {
        'tamanho': 'Grande',
        'BonusAtributos': {
            'constituição': 2,
            'força': 1,
            'destreza': -1,
            'inteligência': -1
        },
        'HabilidadesRaca': {
            'Chifres': 'Você possui uma arma natural de chifres (dano 1d8, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com os chifres.',
            'Papel Tribal': 'Você possui uma arma natural de chifres (dano 1d8, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com os chifres.',
            'Paquidérmico': 'Seu tamanho é Grande. Você recebe +1 na Defesa e pode usar Força como atributo-chave de Intimidação (em vez de Carisma).',
            'Medo de Altura': 'Se estiver adjacente a uma queda de 3m ou mais (como um buraco ou penhasco), você fica abalado.',
        }
    },
    'Pteros': {
        'BonusAtributos': {
            'sabedoria': 2,
            'destreza': 1,
            'inteligência': -1
        },
        'HabilidadesRaca': {
            'Ligação Natural': 'Você possui uma ligação mental com uma criatura inteligente (Int –3 ou mais). Vocês podem se comunicar mentalmente em alcance longo e sempre sabem em que direção e distância podem encontrar o outro. Você pode trocar a criatura com a qual mantém o vínculo no início de cada aventura.',
            'Mãos Rudimentares': 'Suas mãos não permitem que você empunhe itens, a menos que sejam mágicos ou especialmente adaptados para você (o que demora um dia e custa 50% do preço do item, sem contar melhorias). Seus itens iniciais, e aqueles recebidos por sua origem ou habilidades, são adaptados para você.',
            'Pés Rapinantes': 'Seus pés são duas armas naturais de garras (dano 1d6 cada, crítico x2, corte). Uma vez por rodada, quando usa a ação agredir para atacar com uma arma, você pode gastar 1 PM para fazer um ataque corpo a corpo extra com uma das garras, desde que ela esteja livre e não tenha sido usada para atacar neste turno. Como alternativa, se tiver habilidades que exijam uma arma secundária (como Estilo de Duas Armas), você pode usá-las com suas garras.',
            'Senhor dos Céus': 'Você pode pairar a 1,5m do chão com deslocamento 9m. Isso permite que você ignore terreno difícil e o torna imune a dano por queda (a menos que esteja inconsciente). Se não estiver usando armadura pesada, você pode gastar 1 PM por rodada para voar com deslocamento de 12m. Quando abre suas asas para pairar ou voar, você ocupa o espaço de uma criatura de uma categoria de tamanho maior que a sua.',
            'Sentidos Rapinantes': 'Você recebe visão na penumbra e +2 em Percepção e Sobrevivência.',
        }
    },
    'Velocis': {
        'deslocamento': '12m',
        'BonusAtributos': {
            'destreza': 2,
            'sabedoria': 1,
            'inteligência': -1
        },
        'HabilidadesRaca': {
            'Através de Espinheiros': 'Você recebe redução de corte e perfuração 2 e não sofre redução em seu deslocamento por terreno difícil natural.',
            'Sentidos Selvagens': 'Você recebe +2 em Sobrevivência, visão na penumbra e faro (contra inimigos em alcance curto que não possa ver, você não fica desprevenido e camuflagem total lhe causa apenas 20% de chance de falha).',
            'Velocista da Planície': 'Seu deslocamento é 12m. Você pode usar Destreza como atributo-chave de Atletismo (em vez de Força) e, quando faz testes de Atletismo para correr ou saltar, pode rolar dois dados e usar o melhor resultado.',
        }
    },
    'Voracis': {
        'BonusAtributos': {
            'destreza': 2,
            'constituição': 1,
            'inteligência': -1
        },
        'HabilidadesRaca': {
            'Garras': 'Suas mãos são duas armas naturais de garras (dano 1d6 cada, crítico x2, corte). Uma vez por rodada, quando usa a ação agredir para atacar com uma arma, você pode gastar 1 PM para fazer um ataque corpo a corpo extra com uma das garras, desde que ela esteja livre e não tenha sido usada para atacar neste turno. Como alternativa, se tiver habilidades que exijam uma arma secundária (como Estilo de Duas Armas), você pode usá-las com suas garras.',
            'Rainha da Selva': 'Você recebe deslocamento de escalada 9m, +2 em Atletismo e recupera +1 PV por nível quando descansa.',
            'Sentidos Selvagens': 'Você recebe +2 em Sobrevivência, visão na penumbra e faro (contra inimigos em alcance curto que não possa ver, você não fica desprevenido e camuflagem total lhe causa apenas 20% de chance de falha).',
        }
    },
    'Yidishan': {
        'BonusAtributos': {
            'carisma': -2
        },
        'HabilidadesRaca': {
            'Híbrido Mecânico': 'Você é uma criatura do tipo construto. Recebe visão no escuro e imunidade a cansaço, efeitos metabólicos e veneno. Além disso, não precisa respirar, alimentar-se ou dormir, mas não se beneficia de itens da categoria alimentação e efeitos de cura mundana são reduzidos pela metade em você. Você precisa ficar inerte por 8 horas por dia para recarregar suas forças. Se fizer isso, recupera PV e PM por descanso em condições normais (yidishan não são afetados por condições boas ou ruins de descanso).',
            'Natureza Orgânica': 'Você se torna treinado em uma perícia (que não precisa ser da sua classe) ou recebe um poder geral a sua escolha. Como alternativa, você pode ser um yidishan de outra raça humanoide além de humano. Neste caso, você ganha uma habilidade dessa raça a sua escolha. Se a raça era de tamanho diferente de Médio, você também possui sua categoria de tamanho.',
            'Peças Metálicas': 'As partes mecânicas que complementam seu corpo fornecem +2 na Defesa, mas impõem uma penalidade de armadura de –2.',
        }
    },
    'Moreau': {
        'BonusAtributos': { },
        'HabilidadesRaca': { }
    },
    'Elfo-do-Mar': {
        'BonusAtributos': {
            'destreza': 2,
            'constituição': 1,
            'inteligência': -1
        },
        'HabilidadesRaca': {
            'Arsenal do oceano': 'Você recebe proficiência em arpão, rede e tridente e +2 em testes de ataque com essas armas. Se receber proficiência em uma dessas armas novamente, pode considerá-la uma arma leve.',
            'Cria das Águas': 'Você possui deslocamento de natação igual a seu deslocamento em terra e visão na penumbra. Quando dentro d’água, você recebe percepção às cegas e +2 na Defesa e, em Furtividade e Sobrevivência.',
            'Dependência de Água': 'Se permanecer mais de um dia sem contato com água, você não recupera PM com descanso até voltar para a água (ou, pelo menos, tomar um bom banho!).',
        }
    },
    'Nagah': {
        'BonusAtributos': { },
        'HabilidadesRaca': {
            'Cauda': 'Você possui uma arma natural de cauda (dano 1d6, crítico x2, impacto). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com a cauda.',
            'Inocência Dissimulada': 'Você recebe +2 em Enganação e pode gastar 2 PM para substituir um teste de perícia originalmente baseada em Inteligência, Sabedoria ou Carisma por Enganação.',
            'Presentes do Deus da Traição': 'Você recebe visão na penumbra, +1 na Defesa e resistência a veneno +5.',
            'Fraquezas Ofídicas': 'Você sofre 1 ponto de dano adicional para cada dado de dano de frio e –5 em testes de resistência contra Músicas de bardo.',
        }
    },
    'Finntroll': {
        'BonusAtributos': {
            'inteligência': 2,
            'constituição': 1,
            'força': -1
        },
        'HabilidadesRaca': {
            'Corpo Vegetal': 'Você é uma criatura do tipo monstro e recebe natureza vegetal e visão no escuro.',
            'Presença ARcana': 'Você recebe +2 em Misticismo e resistência a magia +2.',
            'Regeneração Vegetal': 'Uma vez por rodada, você pode gastar 1 PM para recuperar 5 PV. Esta habilidade não cura dano de ácido ou fogo.',
            'Intolerância a Luz': 'Você recebe sensibilidade a luz e, quando exposto à luz do sol ou similar, não consegue ativar sua Regeneração Vegetal.',
        }
    },
};

module.exports = racasRPG;