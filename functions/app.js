require('dotenv').config();
const express = require('express');
const admin = require('firebase-admin');
const session = require('cookie-session');
const axios = require('axios');
const path = require('path');
const fs = require('fs');
const { FieldValue } = require('@google-cloud/firestore');

const app = express();
app.set('trust proxy', 1);

if (!admin.apps.length) {
    if (process.env.FUNCTIONS_EMULATOR || process.env.NODE_ENV === 'production') {
        admin.initializeApp();
    } else {
        try {
            const serviceAccount = require("./atormentado-77fc9-firebase-adminsdk-fbsvc-f9096305f6.json");
            admin.initializeApp({
                credential: admin.credential.cert(serviceAccount)
            });
        } catch (e) {
            console.error("Rodando sem JSON local. Se estiver no deploy, tudo ok.");
            admin.initializeApp(); 
        }
    }
}
const serviceAccount = require("./atormentado-77fc9-firebase-adminsdk-fbsvc-f9096305f6.json");
const db = admin.firestore();
db.settings({ ignoreUndefinedProperties: true });

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, '../static')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  name: '__session',
  keys: [process.env.FLASK_SECRET_KEY || 'chave-secreta-atormentada'],
  maxAge: 24 * 60 * 60 * 1000,
  secure: false,
  sameSite: 'lax',
  httpOnly: true,
  signed: false
}));

const loginObrigatorio = (req, res, next) => {
  if (!req.session.user) {
    return res.redirect('/?abrirLogin=true');
  }
  next();
};

const garantirArray = (valor) => {
    if (!valor) return [];
    return Array.isArray(valor) ? valor : [valor];
};

const paraInt = (valor, padrao = 0) => {
    const n = parseInt(valor);
    return isNaN(n) ? padrao : n;
};

app.use((req, res, next) => {
  res.locals.session = req.session;
  res.locals.config_js = {
        apiKey: process.env.APP_API_KEY,
        authDomain: process.env.APP_AUTH_DOMAIN,
        projectId: process.env.APP_PROJECT_ID,
        appId: process.env.APP_APP_ID
    };
  next();
});

app.get('/', (req, res) => {
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    res.render('home'); 
});

app.get('/manutencao', (req, res) => {
  res.render('manutencao');
});

app.post('/login-google', async (req, res) => {
    const { uid, email, google_token, nome, foto } = req.body;
    let fotoPerfil = foto;

    if (google_token) {
        try {
            const urlPeople = "https://people.googleapis.com/v1/people/me?personFields=photos";
            const resposta = await axios.get(urlPeople, {
                headers: { Authorization: `Bearer ${google_token}` }
            });
            
            if (resposta.status === 200 && resposta.data.photos) {
                fotoPerfil = resposta.data.photos[0].url.split('=')[0] + "=s400";
            }
        } catch (e) {
            console.error("Erro People API:", e.message);
        }
    }

    const molduraPadrao = "assets/molduras/molduraVermelha.png";

    try {
        const userRef = db.collection('usuarios').doc(uid);
        const doc = await userRef.get();

        let nomeUsuario = nome;
        let molduraAtual = molduraPadrao;
        let dadosBanco = doc.exists ? doc.data() : null;

        // =============================================================
        // TRAVA DE ACESSO BETA
        // =============================================================
        const eApoiadorTier3 = dadosBanco?.apoiador?.ativo === true && String(dadosBanco?.apoiador?.tier) === '3';
        const eBetaTester = dadosBanco?.titulos?.includes("Beta Tester");

        if (!eApoiadorTier3 && !eBetaTester) {
            console.warn(`[ACESSO NEGADO] Usuário ${email} sem permissão.`);
            return res.status(403).json({ 
                status: "erro", 
                mensagem: "Acesso restrito. No momento, apenas Apoiadores do tier 3 e Beta Testers podem acessar." 
            });
        }
        // =============================================================

        if (doc.exists) {
            nomeUsuario = dadosBanco.username || nome;
            molduraAtual = dadosBanco.moldura || molduraPadrao;
            await userRef.update({ foto: fotoPerfil });
        } else {
            await userRef.set({
                username: nome,
                email: email,
                moldura: molduraPadrao,
                foto: fotoPerfil,
                titulos: [],
                insignias: [],
                apoiador: { ativo: false, tier: null }
            });
        }

        req.session.user = uid;
        req.session.email = email;
        req.session.nome = nomeUsuario;
        req.session.foto = fotoPerfil;
        req.session.moldura = molduraAtual;

        console.log(">>> Sessão gravada no servidor:", req.session);

        res.set('Cache-Control', 'private');

        return res.status(200).json({ status: "sucesso" });
    } catch (e) {
        console.error("Erro no Firestore:", e);
        res.status(500).json({ status: "erro", mensagem: e.message });
    }
});

app.get('/conta', loginObrigatorio, async (req, res) => {
    const uid = req.session.user;
    
    try {
        const userDoc = await db.collection('usuarios').doc(uid).get();
        const dados = userDoc.exists ? userDoc.data() : {};

        const insignias = dados.insignias || [];
        const apoiador = dados.apoiador || {};
        const ativo = apoiador.ativo || false;
        const tierNum = parseInt(apoiador.tier) || 0;

        const listaTitulos = dados.titulos || [];
        const tituloAtivo = dados.tituloAtivo || (listaTitulos.length > 0 ? listaTitulos[0] : "Sem Título");

        const assetsRef = await db.collection('assets').doc('YcQOSbPePDVMkvRgCiff').get();
        let todasMolduras = [];
        
        if (assetsRef.exists) {
            todasMolduras = assetsRef.data().molduras || [];
            todasMolduras = todasMolduras.map(m => m.replace(/\\/g, '/'));
        }

        const usuario = {
            foto: req.session.foto,
            email: req.session.email,
            nome: dados.username || req.session.nome,
            moldura_atual: dados.moldura || 'assets/molduras/molduraVermelha.png',
            cores: todasMolduras.filter(m => 
                !m.includes('molduraT') && 
                !m.includes('moldura_insignia_') && 
                !m.includes('moldura_')
            ),
            orgulho: todasMolduras.filter(m => m.includes('moldura_') && !m.includes('moldura_insignia_')),
            catarse: ativo ? todasMolduras.filter(m => {
                if (!m.includes('molduraT')) return false;
                const tierM = parseInt(m.split('molduraT')[1][0]);
                return tierNum >= tierM;
            }) : [],
            insignias: todasMolduras.filter(m => {
                if (!m.includes('moldura_insignia_')) return false;
                const nomeInsignia = m.split('moldura_insignia_')[1].replace('.png', '');
                return insignias.includes(nomeInsignia);
            }),
            titulos: listaTitulos,
            tier_original: tierNum,
            texto_apoio: (ativo && tierNum === 3) ? "Lorde da Tempestade" : (ativo && tierNum === 2) ? "Apóstolo da Tempestade" : ativo ? "Atormentado" : null,
        };

        res.render('conta', { usuario });
    } catch (e) {
        res.status(500).send("Erro ao carregar conta: " + e.message);
    }
});

app.post('/salvar-perfil', loginObrigatorio, async (req, res) => {
    const uid = req.session.user;
    const { username, titulo_selecionado, moldura_selecionada } = req.body;

    try {
        await db.collection('usuarios').doc(uid).set({
            username: username,
            moldura: moldura_selecionada
        }, { merge: true });

        req.session.nome = username;
        req.session.moldura = moldura_selecionada;

        res.redirect('/conta');
    } catch (e) {
        res.status(500).send("Erro ao salvar: " + e.message);
    }
});

app.get('/logout', (req, res) => {
  req.session = null;
  res.redirect('/');
});

app.get('/comunidade', loginObrigatorio, async (req, res) => {
    try {
        const snapshotAtivos = await db.collection('usuarios')
            .where('apoiador.ativo', '==', true)
            .where('email', '!=', 'golinho412@gmail.com' )
            .get();

        const snapshotAntigos = await db.collection('usuarios')
            .where('apoiador.ativo', '==', false)
            .where('titulos', 'array-contains', 'Herói do Catarse')
            .get();

        const snapshotBetaTesters = await db.collection('usuarios')
            .where('titulos', 'array-contains', 'Beta Tester')
            .get();

        const processarDocs = (snapshot) => {
            return snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
        };

        res.render('comunidade', {
            usuarios: processarDocs(snapshotAtivos),
            antigos: processarDocs(snapshotAntigos),
            apoiadores: processarDocs(snapshotAtivos),
            antigos: processarDocs(snapshotAntigos),
            betaTesters: processarDocs(snapshotBetaTesters),
        });
    } catch (e) {
        console.error("Erro na comunidade:", e);
        res.status(500).send("Erro ao carregar comunidade: " + e.message);
    }
});

app.get('/homebrews', loginObrigatorio, async (req, res) => {
    try {
        const uid = req.session.user;
        const userRef = db.collection('usuarios').doc(uid);
        const doc = await userRef.get();

        let listaHomebrews = [];

        if (doc.exists) {
            const dados = doc.data();
            const todosHomebrews = dados.homebrews || {};

            Object.entries(todosHomebrews).forEach(([categoria, itensDoTipo]) => {
                
                Object.entries(itensDoTipo).forEach(([chaveId, hbDados]) => {
                    
                    const homebrew = {
                        id_doc: chaveId,
                        categoria_origem: categoria,
                        nome: hbDados.nome || 'Sem nome',
                        tipo: hbDados.tipo || (categoria.charAt(0).toUpperCase() + categoria.slice(1)),
                        descricao: hbDados.descricao || '',
                        id: hbDados.id || '',
                        publico: hbDados.publico || false,

                        tag: hbDados.tag || '',
                        
                        devotos: hbDados.devotos || [],
                        obrigacoes: hbDados.obrigacoes || '',
                        poderes: hbDados.poderes || [],

                        habilidades: hbDados.habilidades || [],
                        mana: hbDados.mana || 0,
                        periciasOpcionais: hbDados.periciasOpcionais || [],
                        periciasTreinadas: hbDados.periciasTreinadas || [],
                        proficiencias: hbDados.proficiencias || [],
                        qntPericias: hbDados.qntPericias || 0,
                        vidaInicial: hbDados.vidaInicial || 0,
                        vidaNivel: hbDados.vidaNivel || 0,

                        categoria: hbDados.categoria || '',
                        categoriaItem: hbDados.categoriaItem || '',
                        categoriaArma: hbDados.categoriaArma || '',
                        categoriaArmadura: hbDados.categoriaArmadura || '',
                        espaco: hbDados.espaco || 0,
                        alcance: hbDados.alcance || '',
                        bonus: hbDados.bonus || 0,
                        dano: hbDados.dano || '',
                        dano2: hbDados.dano2 || '',
                        dano3: hbDados.dano3 || '',
                        danoSecundario: hbDados.danoSecundario || '',
                        empunhadura: hbDados.empunhadura || '',
                        equipado: hbDados.equipado || false,
                        margemAmeaca: hbDados.margemAmeaca || 20,
                        multiplicador: hbDados.multiplicador || 2,
                        proposito: hbDados.proposito || '',
                        tipoDano: hbDados.tipoDano || '',
                        bonusDefesa: hbDados.bonusDefesa || 0,
                        penalidadeArmadura: hbDados.penalidadeArmadura || 0,
                        quantidade: hbDados.quantidade || 0,

                        alvo: hbDados.alvo || '',
                        area: hbDados.area || '',
                        circulo: hbDados.circulo || '1°',
                        classificacao: hbDados.classificacao || 'Arcana',
                        duracao: hbDados.duracao || 'Cena',
                        efeito: hbDados.efeito || '',
                        escola: hbDados.escola || 'Abjuração',
                        execucao: hbDados.execucao || 'Padrão',
                        resistencia: hbDados.resistencia || 'Nenhuma',
                        resistenciaQntd: hbDados.resistenciaQntd || 'Parcial',

                        beneficios: hbDados.beneficios || [],

                        bonusAtributos: hbDados.bonusAtributos || {},
                        deslocamento: hbDados.deslocamento || '9m',
                        tamanho: hbDados.tamanho || 'Médio',
                    };

                    listaHomebrews.push(homebrew);
                });
            });
        }

        const total = listaHomebrews.length;

        res.render('homebrews', { 
            homebrews: listaHomebrews, 
            total: total ,
        });

    } catch (error) {
        console.error("Erro ao carregar homebrews:", error);
        res.status(500).send("Erro ao processar sua biblioteca de Homebrews.");
    }
});

app.get('/editar_criar_homebrew/:categoria/:id_doc', loginObrigatorio, async (req, res) => {
    const { categoria, id_doc } = req.params;
    
    const LISTA_PERICIAS = [
        "ACROBACIA+", "ADESTRAMENTO*", "ATLETISMO", "ATUAÇÃO", "CAVALGAR",
        "CONHECIMENTO*", "CURA", "DIPLOMACIA", "ENGANAÇÃO", "FORTITUDE",
        "FURTIVIDADE+", "GUERRA*", "INICIATIVA", "INTIMIDAÇÃO", "INTUIÇÃO",
        "INVESTIGAÇÃO", "JOGATINA*", "LADINAGEM*+", "LUTA", "MISTICISMO*",
        "NOBREZA*", "OFÍCIO*", "PERCEPÇÃO", "PILOTAGEM*", "PONTARIA",
        "REFLEXOS", "RELIGIÃO*", "SOBREVIVÊNCIA", "VONTADE"
    ];

    if (id_doc === 'novo') {
        const { v4: uuidv4 } = require('uuid');
        return res.render('ed-cr-homebrew', {
            hb: null,
            categoria: categoria,
            id_doc: uuidv4(),
            pericias: LISTA_PERICIAS,
            modo: 'criar'
        });
    }

    const uid = req.session.user;
    const userDoc = await db.collection('usuarios').doc(uid).get();
    const dadosUsuario = userDoc.data();
    const homebrewData = dadosUsuario.homebrews?.[categoria]?.[id_doc];

    if (!homebrewData) {
        return res.status(404).send("Homebrew não encontrada");
    }

    res.render('ed-cr-homebrew', {
        hb: homebrewData,
        categoria: categoria,
        id_doc: id_doc,
        pericias: LISTA_PERICIAS,
        modo: 'editar'
    });
});

app.post('/deletar-homebrew/:categoria/:id_doc', loginObrigatorio, async (req, res) => {
    const { categoria, id_doc } = req.params;
    const uid = req.session.user;

    try {
        const userRef = db.collection('usuarios').doc(uid);
        
        const campoParaRemover = `homebrews.${categoria}.${id_doc}`;

        await userRef.update({
            [campoParaRemover]: FieldValue.delete() 
        });

        console.log(`>>> Homebrew ${id_doc} deletada de ${categoria}`);
        res.status(200).json({ status: "sucesso" });
    } catch (error) {
        console.error("Erro ao deletar homebrew:", error);
        res.status(500).json({ erro: error.message });
    }
});

app.post('/salvar-homebrew/:categoria/:id_doc', loginObrigatorio, async (req, res) => {
    try {
        console.log("DEBUG FORM:", req.body);
        const uid = req.session.user;
        const formBruto = req.body;
        const { categoria: categoriaAntiga, id_doc } = req.params;
        const novaCat = req.body.nova_categoria;

        const tiposHb = {
            'habilidades': 'Habilidade',
            'magias': 'Magia',
            'itens': 'Item',
            'divindades': 'Divindade',
            'racas': 'Raça',
            'classes': 'Classe',
            'origens': 'Origem'
        };

        const tipoFormatado = tiposHb[novaCat] || (novaCat.charAt(0).toUpperCase() + novaCat.slice(1));

        let dados = {
            nome: req.body.nome,
            tipo: novaCat,
        };

        if (novaCat === 'magias') {
            dados.descricao = formBruto.descricao;
            const camposMagia = [
                'circulo', 'escola', 'alcance', 'duracao', 'execucao', 'area',
                'resistencia', 'resistenciaQntd', 'dano1', 'dano2', 'dano3', 
                'efeito', 'tamanho', 'alvo', 'classificacao'
            ];

            camposMagia.forEach(campo => {
                dados[campo] = formBruto[campo];
            });

            camposMagia.forEach(c => {
                const valorSelect = formBruto[c];
                const valorPerso = formBruto[`${c}_personalizada`] || formBruto[`${c}_personalizado`];
                
                let valorParaGravar = (['Outras', 'Outros'].includes(valorSelect) && valorPerso) 
                    ? valorPerso 
                    : valorSelect;

                if (valorParaGravar !== undefined) {
                    dados[c] = valorParaGravar;
                }
            });
        } else if (novaCat === 'itens') {
            const subCategoria = formBruto.categoria;
            dados.categoria = subCategoria;
            dados.equipado = false;
            dados.descricao = formBruto.descricao;

            const camposObrigatorios = ['espaco'];

            const dicionarioCampos = {
                'Armas': ['categoriaArma', 'proposito', 'empunhadura', 'alcance', 'dano', 'danoSecundario', 'tipoDano', 'margemAmeaca', 'multiplicador', 'bonus'],
                'Armaduras': ['categoriaArmadura', 'bonusDefesa', 'penalidadeArmadura'],
                'Escudos': ['bonusDefesa', 'penalidadeArmadura', 'dano', 'danoSecundario', 'tipoDano', 'margemAmeaca', 'multiplicador', 'bonus'],
                'Munições': ['quantidade'],
                'Gerais': ['categoriaItem'],
                'Acessórios': []
            };

            const camposEspecificos = dicionarioCampos[subCategoria] || [];
            const todosOsCampos = [...camposObrigatorios, ...camposEspecificos];

            todosOsCampos.forEach(c => {
                const valorSelect = formBruto[c];
                
                const valorPerso = 
                    formBruto[`${c}_personalizada`] || 
                    formBruto[`${c}_personalizado`] || 
                    formBruto['alcanceArma_personalizada'];

                if (['Outras', 'Outros'].includes(valorSelect) && valorPerso) {
                    dados[c] = valorPerso;
                } else {
                    dados[c] = valorSelect;
                }
            });

        } else if (novaCat === 'habilidades') {
            const tagFixa = formBruto.tag;
            const tagEscrita = formBruto.tag_personalizada;
            
            dados.tag = tagFixa === 'Outros' ? tagEscrita : tagFixa;
            dados.descricao = formBruto.descricao;

        } else if (novaCat === 'divindades') {
            dados.obrigacoes = formBruto.obrigacoes;
            
            const poderesNomes = garantirArray(formBruto['poder_nome'] || formBruto['poder_nome[]']);
            const poderesDescs = garantirArray(formBruto['poder_desc'] || formBruto['poder_desc[]']);
            
            dados.poderes = [];
            for (let i = 0; i < poderesNomes.length; i++) {
                if (poderesNomes[i] && poderesNomes[i].trim()) {
                    dados.poderes.push({ nome: poderesNomes[i], descricao: poderesDescs[i] });
                }
            }

            const devotosTipos = garantirArray(formBruto['devoto_tipo'] || formBruto['devoto_tipo[]']);
            const devotosNomes = garantirArray(formBruto['devoto_nome'] || formBruto['devoto_nome[]']);
            
            dados.devotos = [];
            for (let i = 0; i < devotosTipos.length; i++) {
                if (devotosNomes[i] && devotosNomes[i].trim()) {
                    dados.devotos.push({ tipo: devotosTipos[i], valor: devotosNomes[i] });
                }
            }
        } else if (novaCat === 'origens') {
            const tipos = garantirArray(formBruto.poder_tipo);
            const nomesForm = garantirArray(formBruto.poder_nome).filter(n => n.trim());
            const descsForm = garantirArray(formBruto.poder_desc).filter(d => d.trim());
            const periciasForm = garantirArray(formBruto.poder_pericia).filter(p => p.trim());
            
            dados.beneficios = [];
            
            tipos.forEach(tipo => {
                const t = tipo.toLowerCase();
                
                if (t === "pericia") {
                    if (periciasForm.length > 0) {
                        const val = periciasForm.shift();
                        dados.beneficios.push({ tipo: 'pericia', valor: val });
                    }
                } else {
                    if (nomesForm.length > 0) {
                        const n = nomesForm.shift();
                        const d = descsForm.length > 0 ? descsForm.shift() : "";
                        dados.beneficios.push({ tipo: 'habilidade', nome: n, descricao: d });
                    }
                }
            });

        } else if (['classes', 'racas'].includes(novaCat)) {
            const nomesHab = garantirArray(formBruto['poder_nome'] || formBruto['poder_nome[]']);
            const descsHab = garantirArray(formBruto['poder_desc'] || formBruto['poder_desc[]']);
            
            dados.habilidades = [];
            for (let i = 0; i < nomesHab.length; i++) {
                if (nomesHab[i] && nomesHab[i].trim()) {
                    dados.habilidades.push({ nome: nomesHab[i], descricao: descsHab[i] });
                }
            }

            if (novaCat === 'classes') {
                dados.vidaInicial = paraInt(formBruto.vidaInicial);
                dados.vidaNivel = paraInt(formBruto.vidaNivel);
                dados.mana = paraInt(formBruto.mana);
                dados.qntPericias = paraInt(formBruto.qntPericias);
                dados.proficiencias = garantirArray(formBruto.proficiencias);
                dados.periciasTreinadas = garantirArray(formBruto.periciasTreinadas);
                dados.periciasOpcionais = garantirArray(formBruto.periciasOpcionais);
            }

            if (novaCat === 'racas') {
                const camposRaca = ['deslocamento', 'tamanho'];
                camposRaca.forEach(campo => {
                    dados[campo] = formBruto[campo];
                });
                
                const listaAttrs = ['força', 'destreza', 'constituição', 'inteligência', 'sabedoria', 'carisma'];
                const bonusAtributos = {};
                
                listaAttrs.forEach(attr => {
                    const valor = formBruto[`attr_${attr}`] || 0;
                    const valorInt = parseInt(valor, 10);
                    if (!isNaN(valorInt) && valorInt !== 0) {
                        bonusAtributos[attr] = valorInt;
                    }
                });
                dados.bonusAtributos = bonusAtributos;
            }
        }

        const userRef = db.collection('usuarios').doc(uid);
        const batch = db.batch();
        
        if (novaCat !== categoriaAntiga && id_doc !== 'novo') {
            await userRef.update({
            [`homebrews.${categoriaAntiga}.${id_doc}`]: FieldValue.delete(),
            [`homebrews.${novaCat}.${id_doc}`]: dados
        });
        } else {
            const idFinal = id_doc; 
            await userRef.update({
                [`homebrews.${novaCat}.${idFinal}`]: dados
            });
        }

        res.redirect('/homebrews');

    } catch (error) {
        console.error("Erro ao salvar homebrew:", error);
        res.status(500).send("Erro ao salvar os dados.");
    }
});

app.get('/campanhas', loginObrigatorio, async (req, res) => {
    try {
        const uid = req.session.user;
        const mestreQuery = db.collection('campanhas').where('mestreId', '==', uid).get();
        const jogadorQuery = db.collection('campanhas').where(`jogadores.${uid}.id`, '==', uid).get();
        const [mestreSnapshot, jogadorSnapshot] = await Promise.all([mestreQuery, jogadorQuery]);

        let campanhasMap = new Map();

        const processarDoc = (doc) => {
            if (!campanhasMap.has(doc.id)) {
                const cpDados = doc.data();
                const mapaJogadores = cpDados.jogadores || {};
                const quantidadeJogadores = Object.keys(mapaJogadores).length;
                
                campanhasMap.set(doc.id, {
                    id_doc: doc.id,
                    convite: cpDados.convite || 'Inválido',
                    nome: cpDados.nome || 'Sem nome',
                    senha: cpDados.senha || 'Inválido',
                    descricao: cpDados.descricao || '',
                    id: cpDados.id || '',
                    jogadores: cpDados.jogadores || {},
                    mestreId: cpDados.mestreId,
                    isMestre: cpDados.mestreId === uid,
                    qtdJogadores: quantidadeJogadores,
                    capa: cpDados.fotoUrl || '/background.jpg',
                });
            }
        };

        mestreSnapshot.forEach(processarDoc);
        jogadorSnapshot.forEach(processarDoc);

        const listaCampanhas = Array.from(campanhasMap.values());
        const total = listaCampanhas.length;

        res.render('campanhas', { 
            campanhas: listaCampanhas, 
            total: total 
        });

    } catch (error) {
        console.error("Erro ao carregar campanhas:", error);
        res.status(500).send("Erro ao processar suas Campanhas.");
    }
});

app.get('/campanha/:id', loginObrigatorio, async (req, res) => {
    try {
        const campId = req.params.id;
        const uid = req.session.user;

        const campDoc = await db.collection('campanhas').doc(campId).get();
        if (!campDoc.exists) return res.status(404).send("Campanha não encontrada.");
        const campanha = campDoc.data();
        campanha.id_doc = campDoc.id;

        const personagensSnapshot = await db.collection('personagens').where('campanha', '==', campId).get();
        let listaPersonagens = [];
        
        let idsParaBuscar = Object.keys(campanha.jogadores || {});

        personagensSnapshot.forEach(doc => {
            const p = doc.data();
            listaPersonagens.push({ id: doc.id, ...p });
            if (!idsParaBuscar.includes(p.usuario)) idsParaBuscar.push(p.usuario);
        });

        let dadosUsuarios = {};
        if (idsParaBuscar.length > 0) {
            const usersSnap = await db.collection('usuarios').where('__name__', 'in', idsParaBuscar).get();
            usersSnap.forEach(u => {
                dadosUsuarios[u.id] = u.data();
            });
        }

        res.render('campanha-detalhes', { 
            campanha, 
            personagens: listaPersonagens, 
            usuarios: dadosUsuarios,
            userAtual: uid
        });
    } catch (e) {
        console.error(e);
        res.status(500).send("Erro ao abrir campanha.");
    }
});

app.get('/homebrews-campanha/:id', loginObrigatorio, async (req, res) => {
    try {
        const idCampanha = req.params.id;        
	const campanhaRef = db.collection('campanhas').doc(idCampanha);
        const doc = await campanhaRef.get();

        let listaHomebrews = [];

        if (doc.exists) {
            const dados = doc.data();
            const todosHomebrews = dados.homebrews || {};

            Object.entries(todosHomebrews).forEach(([categoria, itensDoTipo]) => {
                
                Object.entries(itensDoTipo).forEach(([chaveId, hbDados]) => {
                    
                    const homebrew = {
                        id_doc: chaveId,
                        categoria_origem: categoria,
                        nome: hbDados.nome || 'Sem nome',
                        tipo: hbDados.tipo || (categoria.charAt(0).toUpperCase() + categoria.slice(1)),
                        descricao: hbDados.descricao || '',
                        id: hbDados.id || '',
                        publico: hbDados.publico || false,

                        tag: hbDados.tag || '',
                        
                        devotos: hbDados.devotos || [],
                        obrigacoes: hbDados.obrigacoes || '',
                        poderes: hbDados.poderes || [],

                        habilidades: hbDados.habilidades || [],
                        mana: hbDados.mana || 0,
                        periciasOpcionais: hbDados.periciasOpcionais || [],
                        periciasTreinadas: hbDados.periciasTreinadas || [],
                        proficiencias: hbDados.proficiencias || [],
                        qntPericias: hbDados.qntPericias || 0,
                        vidaInicial: hbDados.vidaInicial || 0,
                        vidaNivel: hbDados.vidaNivel || 0,

                        categoria: hbDados.categoria || '',
                        categoriaItem: hbDados.categoriaItem || '',
                        categoriaArma: hbDados.categoriaArma || '',
                        categoriaArmadura: hbDados.categoriaArmadura || '',
                        espaco: hbDados.espaco || 0,
                        alcance: hbDados.alcance || '',
                        bonus: hbDados.bonus || 0,
                        dano: hbDados.dano || '',
                        dano2: hbDados.dano2 || '',
                        dano3: hbDados.dano3 || '',
                        danoSecundario: hbDados.danoSecundario || '',
                        empunhadura: hbDados.empunhadura || '',
                        equipado: hbDados.equipado || false,
                        margemAmeaca: hbDados.margemAmeaca || 20,
                        multiplicador: hbDados.multiplicador || 2,
                        proposito: hbDados.proposito || '',
                        tipoDano: hbDados.tipoDano || '',
                        bonusDefesa: hbDados.bonusDefesa || 0,
                        penalidadeArmadura: hbDados.penalidadeArmadura || 0,
                        quantidade: hbDados.quantidade || 0,

                        alvo: hbDados.alvo || '',
                        area: hbDados.area || '',
                        circulo: hbDados.circulo || '1°',
                        classificacao: hbDados.classificacao || 'Arcana',
                        duracao: hbDados.duracao || 'Cena',
                        efeito: hbDados.efeito || '',
                        escola: hbDados.escola || 'Abjuração',
                        execucao: hbDados.execucao || 'Padrão',
                        resistencia: hbDados.resistencia || 'Nenhuma',
                        resistenciaQntd: hbDados.resistenciaQntd || 'Parcial',

                        beneficios: hbDados.beneficios || [],

                        bonusAtributos: hbDados.bonusAtributos || {},
                        deslocamento: hbDados.deslocamento || '9m',
                        tamanho: hbDados.tamanho || 'Médio',
                    };

                    listaHomebrews.push(homebrew);
                });
            });
        }

        const total = listaHomebrews.length;

        res.render('homebrews', { 
            homebrews: listaHomebrews, 
            total: total ,
        });

    } catch (error) {
        console.error("Erro ao carregar homebrews:", error);
        res.status(500).send("Erro ao processar sua biblioteca de homebrews de sua campanha.");
    }
});



module.exports = app;