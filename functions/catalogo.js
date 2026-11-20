const tabelaPrecos = {
    'Moldura': {
        'Comum': 200,
        'Incomum': 300,
        'Raro': 500,
        'Épico': 800,
        'Lendário': 1500
    },
    'Título': {
        'Comum': 100,
        'Incomum': 200,
        'Raro': 300,
        'Épico': 500,
        'Lendário': 800
    },
    'Caixa': {
        'Raro': 800,
        'Épico': 1200,
        'Lendário': 2000,
        'Paranormal': 2000
    }
};

function calcularPreco(tipo, raridade) {
    const preco = tabelaPrecos[tipo]?.[raridade];
    if (preco === undefined) {
        throw new Error(`Preço não definido para tipo "${tipo}" com raridade "${raridade}"`);
    }
    return preco;
}

const catalogoBruto = [
    { id: 'm1', tipo: 'Moldura', raridade: 'Comum', nome: 'Corolado', img: 'assets/molduras/moldura_insignia_corolado.png', criador: null, desc: 'Inspirado no Chapolin Colorado' },
    { id: 'm2', tipo: 'Moldura', raridade: 'Comum', nome: 'Gatos', img: 'assets/molduras/moldura_insignia_gatos.png', criador: null, desc: 'Inspirado em Gatos' },
    { id: 'm3', tipo: 'Moldura', raridade: 'Comum', nome: 'Kawaii', img: 'assets/molduras/moldura_insignia_kawaii.png', criador: null, desc: 'Inspirado em coisas fofas ' },
    { id: 'm4', tipo: 'Moldura', raridade: 'Comum', nome: 'Limão', img: 'assets/molduras/moldura_insignia_limao.png', criador: null, desc: 'Inspirado na fruta Limão ' },
    { id: 'm5', tipo: 'Moldura', raridade: 'Comum', nome: 'Pássaro', img: 'assets/molduras/moldura_insignia_passaro.png', criador: null, desc: 'Inspirado no Red de Angry Birds' },
    { id: 'm6', tipo: 'Moldura', raridade: 'Comum', nome: 'Yin Yang', img: 'assets/molduras/moldura_insignia_yinan.png', criador: null, desc: 'Inspirado no símbolo do Yin e Yang' },
    { id: 'm7', tipo: 'Moldura', raridade: 'Comum', nome: '5 Cabelinhos', img: 'assets/molduras/moldura_insignia_5cabelinhos.png', criador: null, desc: 'Inspirado no Cebolinha de Turma da Mônica' },
    { id: 'm8', tipo: 'Moldura', raridade: 'Comum', nome: 'Cachorro Detetive', img: 'assets/molduras/moldura_insignia_cachorroDetetive.png', criador: null, desc: 'Inspirado no Scooby-Doo' },
    { id: 't1', tipo: 'Título', raridade: 'Comum', nome: 'Voz do Além', img: null, criador: null },
    { id: 't2', tipo: 'Título', raridade: 'Comum', nome: 'Gigante', img: null, criador: null },
    { id: 't3', tipo: 'Título', raridade: 'Comum', nome: 'Poggers', img: null, criador: null },
    { id: 't4', tipo: 'Título', raridade: 'Comum', nome: 'Truco!', img: null, criador: null },

    { id: 'm9', tipo: 'Moldura', raridade: 'Incomum', nome: 'Esponja Quadrada', img: 'assets/molduras/moldura_insignia_esponjaquadrada.png', criador: null, desc: 'Inspirado no Bob Esponja' },
    { id: 'm10', tipo: 'Moldura', raridade: 'Incomum', nome: 'Maquina de Lavar', img: 'assets/molduras/moldura_insignia_maquinaLavar.png', criador: null, desc: 'Inspirado em Máquinas de Lavar Roupa ' },
    { id: 'm11', tipo: 'Moldura', raridade: 'Incomum', nome: 'Napolitano', img: 'assets/molduras/moldura_insignia_napolitano.png', criador: null, desc: 'Inspirado em Sorvetes Napolitanos ' },
    { id: 'm12', tipo: 'Moldura', raridade: 'Incomum', nome: 'Girafa', img: 'assets/molduras/moldura_insignia_girafa.png', criador: null, desc: 'Inspirado em Girafas' },
    { id: 'm13', tipo: 'Moldura', raridade: 'Incomum', nome: 'Rumble', img: 'assets/molduras/moldura_insignia_rumble.png', criador: null, desc: 'Inspirado em Massinhas de Modelar ' },
    { id: 'm14', tipo: 'Moldura', raridade: 'Incomum', nome: 'Torreta', img: 'assets/molduras/moldura_insignia_torreta.png', criador: null, desc: 'Inspirado nas Torretas de Portal ' },
    { id: 't5', tipo: 'Título', raridade: 'Incomum', nome: 'Rei Mago', img: null, criador: null },
    { id: 't6', tipo: 'Título', raridade: 'Incomum', nome: 'Barba Negra', img: null, criador: null },
    { id: 't7', tipo: 'Título', raridade: 'Incomum', nome: 'Six Seven', img: null, criador: null },
    { id: 't8', tipo: 'Título', raridade: 'Incomum', nome: 'Tempestuoso', img: null, criador: null },

    { id: 'm15', tipo: 'Moldura', raridade: 'Raro', nome: 'Glitch', img: 'assets/molduras/moldura_insignia_glitch.png', criador: null, desc: 'Inspirado em Glitches de TV\'s antigas' },
    { id: 'm16', tipo: 'Moldura', raridade: 'Raro', nome: 'Nave Extraterrestre', img: 'assets/molduras/moldura_insignia_naveExtraterrestre.png', criador: null, desc: 'Inspirado em Naves Alienígenas' },
    { id: 'm17', tipo: 'Moldura', raridade: 'Raro', nome: 'Todo Torto', img: 'assets/molduras/moldura_insignia_todotorto.png', criador: null, desc: 'Inspirado no Sr. Cabeça de Batata de Toy Story' },
    { id: 't9', tipo: 'Título', raridade: 'Raro', nome: 'Cavaleiro Vazio', img: null, criador: null },
    { id: 't10', tipo: 'Título', raridade: 'Raro', nome: 'Combeiro Safado', img: null, criador: null },
    { id: 't11', tipo: 'Título', raridade: 'Raro', nome: 'Rei dos Piratas', img: null, criador: null },

    { id: 'm18', tipo: 'Moldura', raridade: 'Épico', nome: 'Sangue Carmesin', img: 'assets/molduras/moldura_insignia_sangueCarmesin.png', criador: '9kQjGKJaMIXZlZpdRf3h3fQdsYs1' },

    { id: 'm19', tipo: 'Moldura', raridade: 'Lendário', nome: '4 Elementos', img: 'assets/molduras/moldura_insignia_4elementos.png', criador: null, desc: 'Inspirado nos elementos de Fogo, Gelo, Água e Terra' },
    { id: 'm20', tipo: 'Moldura', raridade: 'Lendário', nome: 'Empregada Azul', img: 'assets/molduras/moldura_insignia_empregadaAzul.png', criador: null, desc: 'Inspirado na Rem de Re:Zero' },
    { id: 'm21', tipo: 'Moldura', raridade: 'Lendário', nome: 'Empregada Rosa', img: 'assets/molduras/moldura_insignia_empregadaRosa.png', criador: null, desc: 'Inspirado na Ram de Re:Zero' },
    { id: 't12', tipo: 'Título', raridade: 'Lendário', nome: 'Lenda dos Campeões', img: null, criador: null },

    { id: 'c1', tipo: 'Caixa', raridade: 'Raro', nome: 'Caixa Rara', img: null, criador: null },
    { id: 'c2', tipo: 'Caixa', raridade: 'Épico', nome: 'Caixa Épica', img: null, criador: null },
    { id: 'c3', tipo: 'Caixa', raridade: 'Lendário', nome: 'Caixa Lendária', img: null, criador: null },
    { id: 'c4', tipo: 'Caixa', raridade: 'Paranormal', nome: 'Caixa Sangrenta', img: null, criador: null },
    { id: 'c5', tipo: 'Caixa', raridade: 'Paranormal', nome: 'Caixa de Lodo', img: null, criador: null },
    { id: 'c6', tipo: 'Caixa', raridade: 'Paranormal', nome: 'Caixa Dourada', img: null, criador: null },
    { id: 'c7', tipo: 'Caixa', raridade: 'Paranormal', nome: 'Caixa RGB', img: null, criador: null },
    { id: 'c8', tipo: 'Caixa', raridade: 'Paranormal', nome: 'Caixa Impossível', img: null, criador: null },
];

const catalogoCosmeticos = catalogoBruto.map(item => ({
    ...item,
    preco: calcularPreco(item.tipo, item.raridade)
}));

module.exports = catalogoCosmeticos;