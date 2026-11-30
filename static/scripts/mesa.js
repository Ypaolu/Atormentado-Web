import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { initializeAuth, inMemoryPersistence, signInWithCustomToken } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, collection, doc, onSnapshot, setDoc, updateDoc, writeBatch, serverTimestamp }
    from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { getDatabase, ref, set, push, update, remove, onChildAdded, onChildChanged, onDisconnect }
    from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";

const B = window.MESA;

const app = initializeApp(B.config);
const auth = initializeAuth(app, { persistence: inMemoryPersistence });
await signInWithCustomToken(auth, B.token);

const db = getFirestore(app);
const col = collection(db, 'campanhas', B.campId, 'mesa');
const colModelos = collection(db, 'campanhas', B.campId, 'modelos');

const rtdb = getDatabase(app);
const vivoRaiz = ref(rtdb, `mesa/${B.campId}/ao-vivo`);
const pingsRaiz = ref(rtdb, `mesa/${B.campId}/pings`);

const $ = (s) => document.querySelector(s);
const mesa = $('#mesa'), plano = $('#plano'), acoes = $('#acoes'), vazio = $('#vazio');
const painel = $('#painel'), marquee = $('#marquee');

const tokens = new Map();
const modelos = new Map();
const sel = new Set();
const view = { x: 0, y: 0, s: 1 };
const INTERVALO_VIVO = 40;
let ferramenta = 'cursor';
let maxZ = 0;
let acao = null;
let envioTimer = null;
let painelAtual = null;
let painelRaf = 0;
let colocados = 0;

const cfg = { grade: true, tamanho: 70 };
try { Object.assign(cfg, JSON.parse(localStorage.getItem('mesa-cfg') || '{}')); } catch (e) {}
const salvarCfg = () => { try { localStorage.setItem('mesa-cfg', JSON.stringify(cfg)); } catch (e) {} };

const ICONES = {
    cursor: 'fa-arrow-pointer',
    mao: 'fa-hand',
    selecao: 'fa-vector-square',
    ping: 'fa-location-crosshairs',
    sair: 'fa-door-open',
    cenas: 'fa-clapperboard',
    mapas: 'fa-map',
    personagens: 'fa-person',
    animais: 'fa-paw',
    veiculos: 'fa-car-side',
    objetos: 'fa-tree',
    gerenciar: 'fa-table-cells-large',
    config: 'fa-gear'
};
const svg = (nome) => `<i class="fa-solid ${ICONES[nome]}" aria-hidden="true"></i>`;

const FERRAMENTAS = [
    { k: 'cursor', n: 'Mover', ic: 'cursor' },
    { k: 'arrastar', n: 'Arrastar', ic: 'mao' },
    { k: 'selecionar', n: 'Selecionar', ic: 'selecao' },
    { k: 'indicar', n: 'Indicar', ic: 'ping' }
];
const CATS = [
    { k: 'cenas', n: 'Cenas' }, { k: 'mapas', n: 'Mapas' }, { k: 'personagens', n: 'Personagens' },
    { k: 'animais', n: 'Animais' }, { k: 'veiculos', n: 'Veículos' }, { k: 'objetos', n: 'Objetos' },
];
const nomeCat = (k) => CATS.find((c) => c.k === k)?.n || 'Objetos';

let avisoTimer;
function aviso(texto) {
    const e = $('#aviso');
    e.textContent = texto;
    e.classList.add('visivel');
    clearTimeout(avisoTimer);
    avisoTimer = setTimeout(() => e.classList.remove('visivel'), 2500);
}

function el(tag, classe, texto) {
    const e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto) e.textContent = texto;
    return e;
}
const paragrafo = (texto) => el('p', 'suave', texto);

const podeMexer = (d) => B.ehMestre || (d.dono === B.uid && !d.travado);
const podeMover = (d) => !d.travado && podeMexer(d);
const telaParaMundo = (cx, cy) => ({ x: (cx - view.x) / view.s, y: (cy - view.y) / view.s });
const menorZ = () => Math.min(0, ...[...tokens.values()].map((t) => t.data.z || 0));
const mexendo = (id) => !!acao && ['token', 'redim', 'gira'].includes(acao.tipo) && acao.ids.includes(id);

const alca = el('div');
alca.id = 'alca';
alca.innerHTML = ['nw', 'ne', 'sw', 'se'].map((c) => `<div class="alca-h" data-canto="${c}"></div>`).join('')
    + '<div class="alca-giro" data-dica="Girar"><i class="fa-solid fa-rotate"></i></div>';
plano.append(alca);

const selecaoMovel = () => [...sel].filter((id) => tokens.get(id) && podeMover(tokens.get(id).data));

function limitesRot(d) {
    const r = (d.rot || 0) * Math.PI / 180;
    const c = Math.abs(Math.cos(r)), s = Math.abs(Math.sin(r));
    const w = d.w * c + d.h * s, h = d.w * s + d.h * c;
    const cx = d.x + d.w / 2, cy = d.y + d.h / 2;
    return { x1: cx - w / 2, y1: cy - h / 2, x2: cx + w / 2, y2: cy + h / 2 };
}

function caixaDe(ids) {
    if (ids.length === 1) {
        const d = tokens.get(ids[0]).data;
        return { x: d.x, y: d.y, w: d.w, h: d.h };
    }
    let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
    ids.forEach((id) => {
        const l = limitesRot(tokens.get(id).data);
        x1 = Math.min(x1, l.x1); y1 = Math.min(y1, l.y1);
        x2 = Math.max(x2, l.x2); y2 = Math.max(y2, l.y2);
    });
    return { x: x1, y: y1, w: x2 - x1, h: y2 - y1 };
}

function atualizarAlca() {
    const ids = selecaoMovel();
    if (!ids.length) { alca.style.display = 'none'; return; }
    const c = caixaDe(ids);
    const rot = ids.length === 1 ? (tokens.get(ids[0]).data.rot || 0) : 0;
    alca.style.display = 'block';
    alca.classList.toggle('grupo', ids.length > 1);
    alca.style.transform = `translate(${c.x}px, ${c.y}px) rotate(${rot}deg)`;
    alca.style.width = `${c.w}px`;
    alca.style.height = `${c.h}px`;
}

function aplicarView() {
    plano.style.transform = `translate(${view.x}px, ${view.y}px) scale(${view.s})`;
    plano.style.setProperty('--s', view.s);
    mesa.style.setProperty('--grade', `${cfg.tamanho * view.s}px`);
    mesa.style.setProperty('--gx', `${view.x}px`);
    mesa.style.setProperty('--gy', `${view.y}px`);
    mesa.style.setProperty('--gcor', cfg.grade ? '#ffffff0d' : 'transparent');
}

function posicionar(t) {
    const d = t.data;
    t.el.style.transform = `translate(${d.x}px, ${d.y}px) rotate(${d.rot || 0}deg) scaleX(${d.espelho ? -1 : 1})`;
    if (sel.has(t.id)) atualizarAlca();
}

function aplicarTamanho(t) {
    t.el.style.width = `${t.data.w}px`;
    t.el.style.height = `${t.data.h}px`;
}

function centralizarEm(id) {
    const t = tokens.get(id);
    if (!t) return;
    view.x = innerWidth / 2 - (t.data.x + t.data.w / 2) * view.s;
    view.y = innerHeight / 2 - (t.data.y + t.data.h / 2) * view.s;
    aplicarView();
}

const listaItens = (v) => Array.isArray(v) ? v : Object.values(v || {});
const estaEquipado = (i) => i && (i.equipado === true || String(i.equipado).toLowerCase() === 'true');

function calcularDefesa(d) {
    const agi = parseInt(d.atributos?.destreza) || 0;
    const itens = d.inventario?.itens || {};
    let equip = 0;
    [...listaItens(itens.armaduras), ...listaItens(itens.escudos)]
        .filter(estaEquipado).forEach((i) => { equip += parseInt(i.bonusDefesa) || 0; });
    const outros = parseInt(d.defesa?.bonusOutros) || 0;

    const pen = { 'Desprevenido': -5, 'Indefeso': -10, 'Vulnerável': -2 };
    let penalidade = 0;
    (d.condicoes || []).forEach((c) => { if (pen[c] && pen[c] < penalidade) penalidade = pen[c]; });

    return 10 + agi + equip + outros + penalidade;
}

function calcularDeslocamento(d) {
    const base = parseFloat(String(d.deslocamento ?? '9').replace(/[^\d.,]/g, '').replace(',', '.')) || 9;
    const c = d.condicoes || [];
    let efetivo;
    if (c.includes('Imóvel') || c.includes('Paralisado')) efetivo = 0;
    else if (c.includes('Caído')) efetivo = 1.5;
    else {
        const lento = ['Lento', 'Cego', 'Exausto', 'Enredado'].some((x) => c.includes(x));
        const porLento = lento ? base / 2 : base;
        const porCarga = c.includes('Sobrecarregado') ? base - 3 : base;
        efetivo = Math.min(porLento, porCarga);
    }
    efetivo = Math.max(0, efetivo);
    return (Number.isInteger(efetivo) ? String(efetivo) : efetivo.toFixed(1).replace('.', ',')) + 'm';
}

function montarHud() {
    const ficha = B.personagem;
    if (B.ehMestre || !ficha) return;

    const hud = el('aside', 'hud');
    hud.id = 'hud';
    hud.setAttribute('aria-label', 'Seu personagem');
    hud.innerHTML = `
    <div class="hud-avatar">
        <img class="hud-foto" alt="" hidden>
        <i class="fa-solid fa-circle-user hud-foto-vazia" aria-hidden="true"></i>
        <img class="hud-moldura" alt="">
    </div>
    <span class="hud-titulo"></span>
    <button class="hud-min caixa-min" type="button"></button>
    <div class="hud-info">
        <a class="hud-nome" target="_blank" rel="noopener"></a>
        <div class="hud-stats">
            <span class="hud-stat" data-dica="Defesa"><i class="fa-solid fa-shield-halved"></i><b class="hud-def"></b></span>
            <span class="hud-stat" data-dica="Deslocamento"><i class="fa-solid fa-person-running"></i><b class="hud-desl"></b></span>
        </div>
        <div class="hud-barra vida" data-dica="Vida"><div class="hud-fill"></div><span class="hud-texto"></span></div>
        <div class="hud-barra mana" data-dica="Mana"><div class="hud-fill"></div><span class="hud-texto"></span></div>
    </div>`;
    document.body.append(hud);

    const minBtn = hud.querySelector('.hud-min');
    const aplicarMinHud = () => {
        hud.classList.toggle('min', !!ui.hud);
        minBtn.innerHTML = `<i class="fa-solid ${ui.hud ? 'fa-up-right-and-down-left-from-center' : 'fa-minus'}"></i>`;
        minBtn.dataset.dica = ui.hud ? 'Expandir' : 'Minimizar';
        minBtn.setAttribute('aria-label', minBtn.dataset.dica);
    };
    minBtn.addEventListener('click', () => { ui.hud = !ui.hud; salvarUi(); aplicarMinHud(); });
    aplicarMinHud();

    const q = (s) => hud.querySelector(s);
    const foto = q('.hud-foto'), fotoVazia = q('.hud-foto-vazia');
    const nome = q('.hud-nome');
    nome.href = `/personagem/${encodeURIComponent(ficha.id)}`;

    function barra(sel, atual, max, temp) {
        const b = q(sel);
        atual = parseInt(atual) || 0;
        max = Math.max(1, parseInt(max) || 1);
        temp = parseInt(temp) || 0;
        const pct = atual <= 0 ? 0 : Math.min(100, (atual / max) * 100);
        b.querySelector('.hud-fill').style.width = `${pct}%`;
        b.querySelector('.hud-texto').textContent = `${atual}/${max}` + (temp > 0 ? ` (+${temp})` : '');
        b.classList.toggle('critico', sel === '.vida' && atual <= 0);
    }

    function atualizar(d) {
        if (!d) return;
        nome.textContent = d.nome || 'Personagem';
        q('.hud-titulo').textContent = `Ficha do ${d.nome || 'Personagem'}`;

        const url = d.fotoUrl || '';
        if (url) {
            if (foto.getAttribute('src') !== url) foto.src = url;
            foto.hidden = false;
            fotoVazia.hidden = true;
        } else {
            foto.hidden = true;
            fotoVazia.hidden = false;
        }

        const moldura = '/' + (d.moldura || 'assets/molduras/molduraVermelha.png');
        const imgMoldura = q('.hud-moldura');
        if (imgMoldura.getAttribute('src') !== moldura) imgMoldura.src = moldura;

        q('.hud-def').textContent = calcularDefesa(d);
        q('.hud-desl').textContent = calcularDeslocamento(d);
        barra('.vida', d.vidaAtual, d.vida, d.vidaTemp);
        barra('.mana', d.pontosMecanicaAtual, d.pontosMecanica, d.pontosMecanicaTemp);
    }

    atualizar(ficha);

    let polling = null;
    const buscar = async () => {
        if (document.hidden) return;
        try {
            const r = await fetch(`/api/campanha/${B.campId}/mesa/personagem`);
            if (r.ok) atualizar(await r.json());
        } catch (e) {}
    };
    const iniciarPolling = () => {
        if (polling) return;
        polling = setInterval(buscar, 5000);
        buscar();
    };

    onSnapshot(doc(db, 'personagens', ficha.id),
        (snap) => { if (snap.exists()) atualizar(snap.data()); },
        () => iniciarPolling());
}

function montarUI() {
    $('#pilula').innerHTML = FERRAMENTAS.map((f) =>
        `<button class="ico" type="button" data-ferr="${f.k}" data-dica="${f.n}" aria-label="${f.n}" aria-pressed="false">${svg(f.ic)}</button>`).join('');

    const botao = (k, ic, n) =>
        `<button class="ico" type="button" data-painel="${k}" data-dica="${n}" aria-label="${n}" aria-pressed="false">${svg(ic)}</button>`;

    $('#lateral').innerHTML = [
        `<a class="ico" href="/campanha/${encodeURIComponent(B.campId)}" data-dica="Sair" aria-label="Sair">${svg('sair')}</a>`,
        ...CATS.map((c) => botao(c.k, c.k, c.n)),
        botao('gerenciar', 'gerenciar', 'Gerenciar'),
        botao('config', 'config', 'Configurações')
    ].join('');
}

const dica = el('div');
dica.id = 'dica';
document.body.append(dica);

function mostrarDica(alvo) {
    const texto = alvo.dataset.dica;
    if (!texto) return;
    dica.textContent = texto;
    const r = alvo.getBoundingClientRect();
    dica.classList.add('visivel');
    if (alvo.closest('#lateral')) {
        dica.style.left = `${r.right + 10}px`;
        dica.style.top = `${r.top + r.height / 2}px`;
        dica.dataset.pos = 'dir';
    } else if (alvo.closest('#escudo')) {
        dica.style.left = `${r.left - 10}px`;
        dica.style.top = `${r.top + r.height / 2}px`;
        dica.dataset.pos = 'esq';
    } else if (alvo.closest('#hud, #hist')) {
        dica.style.left = `${r.left + r.width / 2}px`;
        dica.style.top = `${r.top - 8}px`;
        dica.dataset.pos = 'cima';
    } else {
        dica.style.left = `${r.left + r.width / 2}px`;
        dica.style.top = `${r.bottom + 8}px`;
        dica.dataset.pos = 'baixo';
    }
}
const esconderDica = () => dica.classList.remove('visivel');

document.addEventListener('pointerover', (e) => {
    if (e.pointerType === 'touch') return;
    const alvo = e.target.closest('[data-dica]');
    if (alvo) mostrarDica(alvo); else esconderDica();
});
document.addEventListener('focusin', (e) => {
    const alvo = e.target.closest?.('[data-dica]');
    if (alvo && e.target.matches(':focus-visible')) mostrarDica(alvo);
});
document.addEventListener('focusout', esconderDica);
document.addEventListener('pointerdown', esconderDica);

function fecharPilula() {
    $('#ferr').classList.remove('aberto');
    $('#btnFerr').setAttribute('aria-expanded', 'false');
}

function definirFerramenta(k) {
    ferramenta = k;
    FERRAMENTAS.forEach((f) => mesa.classList.toggle(`t-${f.k}`, f.k === k));
    const f = FERRAMENTAS.find((x) => x.k === k);
    $('#btnFerr').innerHTML = svg(f.ic);
    $('#btnFerr').setAttribute('aria-label', `Ferramenta: ${f.n}`);
    $('#btnFerr').dataset.dica = f.n;
    document.querySelectorAll('[data-ferr]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.ferr === k)));
    fecharPilula();
}

$('#btnFerr').addEventListener('click', () => {
    const aberto = $('#ferr').classList.toggle('aberto');
    $('#btnFerr').setAttribute('aria-expanded', String(aberto));
});
$('#pilula').addEventListener('click', (e) => {
    const b = e.target.closest('[data-ferr]');
    if (b) definirFerramenta(b.dataset.ferr);
});

$('#lateral').addEventListener('click', (e) => {
    const b = e.target.closest('[data-painel]');
    if (b) abrirPainel(b.dataset.painel);
});
$('#fecharPainel').addEventListener('click', () => fecharPainel());

function abrirPainel(k) {
    if (painelAtual === k) return fecharPainel();
    painelAtual = k;
    painel.classList.add('aberto');
    marcarPaineis();
    renderPainel();
}

function ajustarPainel() {
    const l = $('#lateral').getBoundingClientRect();
    painel.style.left = `${Math.round(l.right + 12)}px`;
    painel.style.top = `${Math.round(l.top)}px`;
    painel.style.height = `${Math.round(l.height)}px`;
    painel.style.bottom = 'auto';
}

function fecharPainel() {
    painelAtual = null;
    painel.classList.remove('aberto');
    marcarPaineis();
}

function marcarPaineis() {
    document.querySelectorAll('[data-painel]').forEach((b) =>
        b.setAttribute('aria-pressed', String(b.dataset.painel === painelAtual)));
}

function atualizarPainel() {
    if (!painelAtual || painelAtual === 'config' || painelRaf) return;
    painelRaf = requestAnimationFrame(() => { painelRaf = 0; renderPainel(); });
}

function renderPainel() {
    const corpo = $('#pCorpo');
    corpo.replaceChildren();
    const k = painelAtual;
    if (!k) return;

    if (k === 'config') return renderConfig(corpo);
    if (k === 'gerenciar') return renderGerenciar(corpo);

    $('#pTitulo').textContent = nomeCat(k);

    if (k === 'cenas') {
        corpo.append(paragrafo('Em breve: várias cenas por campanha, para trocar de mapa durante a sessão.'));
        return;
    }

    if (k !== 'mapas' || B.ehMestre) {
        const rotulo = el('label', 'btn', 'Adicionar imagem');
        rotulo.htmlFor = 'arquivoCat';
        corpo.append(rotulo);
        corpo.append(paragrafo('Clique em um modelo para colocar mais uma cópia na mesa.'));
    } else {
        corpo.append(paragrafo('Só o mestre adiciona mapas.'));
    }

    const lista = [...modelos.values()].filter((m) => m.categoria === k);
    if (!lista.length) {
        corpo.append(paragrafo('Nenhum modelo aqui ainda.'));
        return;
    }

    const contagem = new Map();
    tokens.forEach((t) => contagem.set(t.data.modeloId, (contagem.get(t.data.modeloId) || 0) + 1));

    const grade = el('div', 'grade-itens');
    lista.forEach((m) => {
        const wrap = el('div', 'modelo');

        const b = el('button', 'item');
        b.type = 'button';
        b.title = 'Colocar na mesa';
        const im = document.createElement('img');
        im.src = m.src;
        im.alt = 'Modelo de imagem';
        b.append(im);
        b.addEventListener('click', () => colocarModelo(m));
        wrap.append(b);

        const n = contagem.get(m.id);
        if (n) wrap.append(el('span', 'qtd', `×${n}`));

        if (B.ehMestre || m.dono === B.uid) {
            const x = el('button', 'remover-modelo', '✕');
            x.type = 'button';
            x.title = 'Excluir modelo';
            x.setAttribute('aria-label', 'Excluir modelo');
            x.addEventListener('click', (ev) => { ev.stopPropagation(); excluirModelo(m); });
            wrap.append(x);
        }
        grade.append(wrap);
    });
    corpo.append(grade);
}

function renderGerenciar(corpo) {
    $('#pTitulo').textContent = 'Gerenciar';
    const meus = [...tokens].filter(([, t]) => B.ehMestre || t.data.dono === B.uid);
    if (!meus.length) {
        corpo.append(paragrafo(B.ehMestre ? 'A mesa está vazia.' : 'Você ainda não colocou imagens na mesa.'));
        return;
    }
    meus.forEach(([id, t]) => {
        const linha = el('div', 'linha');
        const im = document.createElement('img');
        im.src = t.data.src;
        im.alt = '';
        im.title = 'Localizar na mesa';
        im.addEventListener('click', () => { definirSelecao([id]); centralizarEm(id); });
        linha.append(im, el('span', 'grow', nomeCat(t.data.categoria || 'objetos') + (t.data.travado ? ' · travada' : '') + (t.data.escondido ? ' · escondida' : '')));

        const ex = el('button', 'btn mini perigo', 'Excluir');
        ex.type = 'button';
        ex.disabled = !podeMexer(t.data);
        ex.addEventListener('click', () => excluirToken(id));
        linha.append(ex);
        corpo.append(linha);
    });
}

function renderConfig(corpo) {
    $('#pTitulo').textContent = 'Configurações';

    const c1 = el('label', 'campo');
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = cfg.grade;
    cb.addEventListener('change', () => { cfg.grade = cb.checked; salvarCfg(); aplicarView(); });
    c1.append('Mostrar grade', cb);

    const c2 = el('label', 'campo');
    const rg = document.createElement('input');
    rg.type = 'range'; rg.min = 40; rg.max = 140; rg.step = 10; rg.value = cfg.tamanho;
    rg.addEventListener('input', () => { cfg.tamanho = Number(rg.value); salvarCfg(); aplicarView(); });
    c2.append('Tamanho da grade', rg);

    const bt = el('button', 'btn', 'Centralizar visão');
    bt.type = 'button';
    bt.addEventListener('click', () => { view.x = 0; view.y = 0; view.s = 1; aplicarView(); });

    corpo.append(c1, c2, bt);
}

onSnapshot(colModelos, (snap) => {
    snap.docChanges().forEach((ch) => {
        if (ch.type === 'removed') modelos.delete(ch.doc.id);
        else modelos.set(ch.doc.id, { id: ch.doc.id, ...ch.doc.data() });
    });
    atualizarPainel();
}, (erro) => {
    console.error(erro);
    aviso('Sem acesso aos modelos.');
});

function desenhar(id, d) {
    let t = tokens.get(id);
    const novo = !t;

    if (novo) {
        const e = document.createElement('img');
        e.className = 'token local';       
        e.dataset.id = id;
        e.draggable = false;
        e.alt = '';
        plano.append(e);
        t = { id, el: e, data: d };
        tokens.set(id, t);
    }

    t.data = d;
    if (t.el.getAttribute('src') !== d.src) t.el.src = d.src;
    aplicarTamanho(t);
    t.el.style.zIndex = d.z || 0;
    t.el.classList.toggle('travado', !!d.travado);
    t.el.classList.toggle('escondido', !!d.escondido);
    posicionar(t);
    maxZ = Math.max(maxZ, d.z || 0);

    if (novo) {
        requestAnimationFrame(() => requestAnimationFrame(() => {
            if (!mexendo(id)) t.el.classList.remove('local');
        }));
    }
    if (sel.has(id)) { atualizarAcoes(); atualizarAlca(); }
    atualizarPainel();
}

function remover(id) {
    const t = tokens.get(id);
    if (!t) return;
    t.el.remove();
    tokens.delete(id);
    if (sel.delete(id)) { atualizarAcoes(); atualizarAlca(); }
    atualizarPainel();
}

onSnapshot(col, (snap) => {
    snap.docChanges().forEach((ch) => {
        if (ch.type === 'removed') return remover(ch.doc.id);

        const d = ch.doc.data();
        if (d.escondido && !B.ehMestre) return remover(ch.doc.id);

        if (mexendo(ch.doc.id)) return;
        desenhar(ch.doc.id, d);
    });
    vazio.hidden = tokens.size > 0;
}, (erro) => {
    console.error(erro);
    aviso('Sem conexão com a mesa.');
});

function aplicarVivo(id, v) {
    const t = tokens.get(id);
    if (!t || !v || v.uid === B.uid) return;
    if (mexendo(id) || t.data.travado) return;
    t.data = { ...t.data, x: v.x, y: v.y, ...(v.w ? { w: v.w, h: v.h } : {}), ...(v.rot !== undefined ? { rot: v.rot } : {}) };
    if (v.w) aplicarTamanho(t);
    posicionar(t);
}
onChildAdded(vivoRaiz, (s) => aplicarVivo(s.key, s.val()));
onChildChanged(vivoRaiz, (s) => aplicarVivo(s.key, s.val()));

function mostrarPing(x, y) {
    const d = el('div', 'ping');
    d.style.transform = `translate(${x}px, ${y}px)`;
    plano.append(d);
    setTimeout(() => d.remove(), 2200);
}

function indicar(e) {
    const p = telaParaMundo(e.clientX, e.clientY);
    mostrarPing(p.x, p.y);
    const r = push(pingsRaiz);
    set(r, { x: Math.round(p.x), y: Math.round(p.y), uid: B.uid, t: Date.now() }).catch(() => {});
    setTimeout(() => remove(r).catch(() => {}), 4000);
}

onChildAdded(pingsRaiz, (s) => {
    const v = s.val();
    if (!v || v.uid === B.uid) return;
    if (Math.abs(Date.now() - v.t) > 6000) return;
    mostrarPing(v.x, v.y);
});

function enviarAoVivo() {
    if (!acao || !['token', 'redim', 'gira'].includes(acao.tipo)) return;
    const upd = {};
    acao.ids.forEach((id) => {
        const t = tokens.get(id);
        if (!t) return;
        const d = t.data;
        upd[id] = acao.tipo === 'redim'
            ? { x: d.x, y: d.y, w: d.w, h: d.h, uid: B.uid }
            : acao.tipo === 'gira'
                ? { x: d.x, y: d.y, rot: d.rot || 0, uid: B.uid }
                : { x: d.x, y: d.y, uid: B.uid };
    });
    update(vivoRaiz, upd).catch(() => {});
}

function agendarEnvio() {
    if (envioTimer) return;
    envioTimer = setTimeout(() => { envioTimer = null; enviarAoVivo(); }, INTERVALO_VIVO);
}

async function gravarFinal(ids) {
    const lote = writeBatch(db);
    let n = 0;
    ids.forEach((id) => {
        const t = tokens.get(id);
        if (!t) return;
        lote.update(doc(col, id), { x: t.data.x, y: t.data.y, w: t.data.w, h: t.data.h, z: t.data.z || 0, rot: t.data.rot || 0 });
        n++;
    });
    if (n) {
        try { await lote.commit(); }
        catch (e) { console.error(e); aviso('Sem permissão para alterar esta imagem.'); }
    }
    const limpa = {};
    ids.forEach((id) => { limpa[id] = null; });
    update(vivoRaiz, limpa).catch(() => {});
}

function definirSelecao(ids) {
    sel.forEach((id) => tokens.get(id)?.el.classList.remove('sel'));
    sel.clear();
    ids.forEach((id) => {
        if (tokens.has(id)) { sel.add(id); tokens.get(id).el.classList.add('sel'); }
    });
    atualizarAcoes();
    atualizarAlca();
}

function alternar(id) {
    const novo = new Set(sel);
    if (!novo.delete(id)) novo.add(id);
    definirSelecao([...novo]);
}

function atualizarAcoes() {
    const itens = [...sel].map((id) => tokens.get(id)).filter(Boolean);
    if (!itens.length || (!B.ehMestre && !itens.some((t) => podeMexer(t.data)))) {
        return acoes.classList.remove('aberto');
    }
    acoes.classList.add('aberto');
    $('#btnTravar').hidden = !B.ehMestre;
    $('#btnTravar').textContent = itens.every((t) => t.data.travado) ? 'Destravar' : 'Travar';
    $('#nSel').textContent = itens.length > 1 ? `${itens.length} selecionadas` : '';
    const btnEsc = acoes.querySelector('[data-acao="esconder"]');
    btnEsc.hidden = !B.ehMestre;
    btnEsc.textContent = itens.every((t) => t.data.escondido) ? 'Mostrar' : 'Esconder';
}

function gravar(id, mudancas) {
    const t = tokens.get(id);
    if (!t) return;
    desenhar(id, { ...t.data, ...mudancas });
    updateDoc(doc(col, id), mudancas).catch((e) => {
        console.error(e);
        aviso('Sem permissão para alterar esta imagem.');
    });
}

async function excluirToken(id) {
    try {
        const r = await fetch(`/api/campanha/${B.campId}/mesa/${id}/remover`, { method: 'POST' });
        if (!r.ok) {
            const j = await r.json().catch(() => ({}));
            return aviso(j.mensagem || 'Não foi possível excluir a imagem.');
        }
        remove(ref(rtdb, `mesa/${B.campId}/ao-vivo/${id}`)).catch(() => {});
    } catch (e) {
        console.error(e);
        aviso('Não foi possível excluir a imagem.');
    }
}

async function excluirModelo(m) {
    if (!confirm('Excluir este modelo? Todas as cópias dele na mesa também serão removidas.')) return;
    try {
        const r = await fetch(`/api/campanha/${B.campId}/mesa/modelos/${m.id}/remover`, { method: 'POST' });
        if (!r.ok) {
            const j = await r.json().catch(() => ({}));
            aviso(j.mensagem || 'Não foi possível excluir o modelo.');
        }
    } catch (e) {
        console.error(e);
        aviso('Não foi possível excluir o modelo.');
    }
}

function excluirSelecao() {
    const alvos = [...sel].filter((id) => tokens.get(id) && podeMexer(tokens.get(id).data));
    if (!alvos.length) return;
    if (alvos.length > 1 && !confirm(`Excluir ${alvos.length} imagens da mesa?`)) return;
    alvos.forEach(excluirToken);
}

async function duplicarSelecao(alvos) {
    const novos = [];
    try {
        await Promise.all(alvos.map(async (id) => {
            const d = tokens.get(id).data;
            if (d.categoria === 'mapas' && !B.ehMestre) return;

            const novoId = crypto.randomUUID();
            novos.push(novoId);
            await setDoc(doc(col, novoId), {
                ...(d.modeloId ? { modeloId: d.modeloId } : {}),
                src: d.src,
                categoria: d.categoria || 'objetos',
                rot: d.rot || 0,
                espelho: !!d.espelho,
                x: d.x + 30,
                y: d.y + 30,
                w: d.w,
                h: d.h,
                z: ++maxZ,
                dono: B.uid,
                travado: B.ehMestre ? !!d.travado : false,
                escondido: B.ehMestre ? !!d.escondido : false,
                criadoEm: serverTimestamp()
            });
        }));
        definirSelecao(novos);
    } catch (e) {
        console.error(e);
        aviso('Não foi possível duplicar.');
    }
}

acoes.addEventListener('click', (e) => {
    const botao = e.target.closest('[data-acao]');
    if (!botao) return;
    const alvos = [...sel].filter((id) => tokens.get(id) && podeMexer(tokens.get(id).data));
    if (!alvos.length) return;

    switch (botao.dataset.acao) {
        case 'esconder': {
            const esconder = !alvos.every((id) => tokens.get(id).data.escondido);
            alvos.forEach((id) => gravar(id, { escondido: esconder }));
            break;
        }
        case 'duplicar':
            duplicarSelecao(alvos);
            break;
        case 'virar': {
            const virar = !alvos.every((id) => tokens.get(id).data.espelho);
            alvos.forEach((id) => gravar(id, { espelho: virar }));
            break;
        }
        case 'frente':
            alvos.forEach((id) => gravar(id, { z: ++maxZ }));
            break;
        case 'fundo': {
            let z = menorZ();
            alvos.forEach((id) => { z -= 1; gravar(id, { z }); });
            break;
        }
        case 'travar': {
            const travar = !alvos.every((id) => tokens.get(id).data.travado);
            alvos.forEach((id) => gravar(id, { travado: travar }));
            break;
        }
        case 'excluir':
            excluirSelecao();
            break;
    }
});

window.addEventListener('keydown', (e) => {
    if (/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (e.key === 'Delete') excluirSelecao();
    if (e.key === 'Escape') { definirSelecao([]); fecharPilula(); }
});

function iniciarPan(e) {
    acao = { tipo: 'pan', px: e.clientX, py: e.clientY, ox: view.x, oy: view.y };
    mesa.classList.add('pan');
}

mesa.addEventListener('pointerdown', (e) => {
    if (e.button > 1) return;
    mesa.setPointerCapture(e.pointerId);
    fecharPilula();

    if (e.button === 1 || ferramenta === 'arrastar') return iniciarPan(e);
    if (ferramenta === 'indicar') return indicar(e);

    const alvoGiro = e.target.closest('.alca-giro');
    if (alvoGiro) {
        const ids = selecaoMovel();
        if (!ids.length) return;
        ids.forEach((id) => {
            tokens.get(id).el.classList.add('local');
            onDisconnect(ref(rtdb, `mesa/${B.campId}/ao-vivo/${id}`)).remove().catch(() => {});
        });
        const c = caixaDe(ids);
        const cx = c.x + c.w / 2, cy = c.y + c.h / 2;
        const p = telaParaMundo(e.clientX, e.clientY);
        acao = {
            tipo: 'gira', ids, moveu: false,
            px: e.clientX, py: e.clientY,
            cx, cy, a0: Math.atan2(p.y - cy, p.x - cx),
            orig: new Map(ids.map((id) => {
                const d = tokens.get(id).data;
                return [id, { x: d.x, y: d.y, w: d.w, h: d.h, rot: d.rot || 0 }];
            }))
        };
        return;
    }

    const alvoAlca = e.target.closest('.alca-h');
    if (alvoAlca) {
        const ids = selecaoMovel();
        if (!ids.length) return;
        ids.forEach((id) => {
            tokens.get(id).el.classList.add('local');
            onDisconnect(ref(rtdb, `mesa/${B.campId}/ao-vivo/${id}`)).remove().catch(() => {});
        });
        const orig = new Map(ids.map((id) => {
            const d = tokens.get(id).data;
            return [id, { x: d.x, y: d.y, w: d.w, h: d.h }];
        }));
        const caixa = caixaDe(ids);
        const canto = alvoAlca.dataset.canto;
        const r = (ids.length === 1 ? (tokens.get(ids[0]).data.rot || 0) : 0) * Math.PI / 180;
        const lx = canto.includes('w') ? caixa.w / 2 : -caixa.w / 2;
        const ly = canto.includes('n') ? caixa.h / 2 : -caixa.h / 2;
        const ancora = {
            x: caixa.x + caixa.w / 2 + lx * Math.cos(r) - ly * Math.sin(r),
            y: caixa.y + caixa.h / 2 + lx * Math.sin(r) + ly * Math.cos(r)
        };
        acao = {
            tipo: 'redim', ids, canto, moveu: false,
            px: e.clientX, py: e.clientY,
            caixa, orig, rot: r, ancora,
            kMin: Math.max(...ids.map((id) => 24 / Math.min(orig.get(id).w, orig.get(id).h)))
        };
        return;
    }

    const alvo = e.target.closest('.token');
    if (alvo) {
        const id = alvo.dataset.id;
        if (e.shiftKey) { alternar(id); acao = null; return; }
        if (!sel.has(id)) definirSelecao([id]);

        const mover = [...sel].filter((i) => tokens.get(i) && podeMover(tokens.get(i).data));
        if (!mover.includes(id)) { acao = null; return; }

        mover.forEach((i) => {
            const t = tokens.get(i);
            t.data = { ...t.data, z: ++maxZ };
            t.el.style.zIndex = t.data.z;
            t.el.classList.add('local');
            onDisconnect(ref(rtdb, `mesa/${B.campId}/ao-vivo/${i}`)).remove().catch(() => {});
        });
        acao = {
            tipo: 'token', ids: mover, clicado: id, moveu: false,
            px: e.clientX, py: e.clientY,
            orig: new Map(mover.map((i) => [i, { x: tokens.get(i).data.x, y: tokens.get(i).data.y }]))
        };
        return;
    }

    if (ferramenta === 'selecionar') {
        if (!e.shiftKey) definirSelecao([]);
        acao = { tipo: 'caixa', px: e.clientX, py: e.clientY, base: new Set(sel), shift: e.shiftKey };
        return;
    }
    definirSelecao([]);
    iniciarPan(e);
});

mesa.addEventListener('pointermove', (e) => {
    if (!acao) return;
    const dx = e.clientX - acao.px, dy = e.clientY - acao.py;

    if (acao.tipo === 'pan') {
        view.x = acao.ox + dx;
        view.y = acao.oy + dy;
        return aplicarView();
    }

    if (acao.tipo === 'caixa') {
        Object.assign(marquee.style, {
            display: 'block',
            left: `${Math.min(acao.px, e.clientX)}px`, top: `${Math.min(acao.py, e.clientY)}px`,
            width: `${Math.abs(dx)}px`, height: `${Math.abs(dy)}px`
        });
        return;
    }

    if (acao.tipo === 'redim') {
        acao.moveu = true;
        const b = acao.caixa, c = acao.canto, r = acao.rot, A = acao.ancora;
        const wx = dx / view.s, wy = dy / view.s;
        const lx = wx * Math.cos(r) + wy * Math.sin(r);
        const ly = -wx * Math.sin(r) + wy * Math.cos(r);
        const sx = (c.includes('e') ? b.w + lx : b.w - lx) / b.w;
        const sy = (c.includes('s') ? b.h + ly : b.h - ly) / b.h;
        const k = Math.max(sx, sy, acao.kMin);

        acao.ids.forEach((id) => {
            const t = tokens.get(id), o = acao.orig.get(id);
            if (!t) return;
            const w = Math.round(o.w * k), h = Math.round(o.h * k);
            const cx = A.x + (o.x + o.w / 2 - A.x) * k;
            const cy = A.y + (o.y + o.h / 2 - A.y) * k;
            t.data = { ...t.data, x: Math.round(cx - w / 2), y: Math.round(cy - h / 2), w, h };
            aplicarTamanho(t);
            posicionar(t);
        });
        agendarEnvio();
        return;
    }

    if (acao.tipo === 'gira') {
        acao.moveu = true;
        const p = telaParaMundo(e.clientX, e.clientY);
        let graus = (Math.atan2(p.y - acao.cy, p.x - acao.cx) - acao.a0) * 180 / Math.PI;
        if (e.shiftKey) {
            const ref0 = acao.ids.length === 1 ? acao.orig.get(acao.ids[0]).rot : 0;
            graus = Math.round((ref0 + graus) / 15) * 15 - ref0;
        }
        const r = graus * Math.PI / 180, cos = Math.cos(r), sin = Math.sin(r);

        acao.ids.forEach((id) => {
            const t = tokens.get(id), o = acao.orig.get(id);
            if (!t) return;
            const ox = o.x + o.w / 2 - acao.cx, oy = o.y + o.h / 2 - acao.cy;
            const nx = acao.cx + ox * cos - oy * sin;
            const ny = acao.cy + ox * sin + oy * cos;
            t.data = { ...t.data, x: Math.round(nx - o.w / 2), y: Math.round(ny - o.h / 2), rot: Math.round(o.rot + graus) };
            posicionar(t);
        });
        agendarEnvio();
        return;
    }

    if (!acao.moveu && Math.hypot(dx, dy) < 3) return;
    acao.moveu = true;
    acao.ids.forEach((id) => {
        const t = tokens.get(id), o = acao.orig.get(id);
        if (!t) return;
        t.data = { ...t.data, x: Math.round(o.x + dx / view.s), y: Math.round(o.y + dy / view.s) };
        posicionar(t);
    });
    agendarEnvio();
});

function soltar(e) {
    if (!acao) return;
    const a = acao;
    acao = null;
    mesa.classList.remove('pan');

    if (a.tipo === 'token' || a.tipo === 'redim' || a.tipo === 'gira') {
        clearTimeout(envioTimer);
        envioTimer = null;
        a.ids.forEach((id) => tokens.get(id)?.el.classList.remove('local'));
        if (a.moveu) gravarFinal(a.ids);
        else if (a.tipo === 'token' && sel.size > 1 && !e.shiftKey) definirSelecao([a.clicado]);
    } else if (a.tipo === 'caixa') {
        marquee.style.display = 'none';
        const x1 = Math.min(a.px, e.clientX), x2 = Math.max(a.px, e.clientX);
        const y1 = Math.min(a.py, e.clientY), y2 = Math.max(a.py, e.clientY);
        const dentro = [];
        tokens.forEach((t, id) => {
            const r = t.el.getBoundingClientRect();
            if (r.right >= x1 && r.left <= x2 && r.bottom >= y1 && r.top <= y2) dentro.push(id);
        });
        definirSelecao([...new Set([...(a.shift ? a.base : []), ...dentro])]);
    }
}
mesa.addEventListener('pointerup', soltar);
mesa.addEventListener('pointercancel', soltar);

window.addEventListener('pagehide', () => {
    if (acao && ['token', 'redim', 'gira'].includes(acao.tipo) && acao.moveu) gravarFinal(acao.ids);
});

mesa.addEventListener('wheel', (e) => {
    e.preventDefault();
    const s = Math.min(4, Math.max(0.15, view.s * Math.exp(-e.deltaY * 0.0015)));
    const k = s / view.s;
    view.x = e.clientX - (e.clientX - view.x) * k;
    view.y = e.clientY - (e.clientY - view.y) * k;
    view.s = s;
    aplicarView();
}, { passive: false });

async function adicionarCopia(m, cx, cy) {
    const ehMapa = m.categoria === 'mapas';
    if (ehMapa && !B.ehMestre) return aviso('Só o mestre coloca mapas na mesa.');

    const escala = Math.min(1, (ehMapa ? 1400 : 300) / Math.max(m.w, m.h));
    const w = Math.round(m.w * escala), h = Math.round(m.h * escala);
    const p = telaParaMundo(cx, cy);

    try {
        await setDoc(doc(col, crypto.randomUUID()), {
            modeloId: m.id,
            src: m.src,
            categoria: m.categoria,
            x: Math.round(p.x - w / 2),
            y: Math.round(p.y - h / 2),
            w, h,
            z: ehMapa ? menorZ() - 1 : ++maxZ, 
            dono: B.uid,
            travado: ehMapa,
            criadoEm: serverTimestamp()
        });
    } catch (e) {
        console.error(e);
        aviso('Não foi possível colocar a imagem na mesa.');
    }
}

function colocarModelo(m) {
    const desloc = (colocados++ % 6) * 24; 
    adicionarCopia(m, innerWidth / 2 + 120 + desloc, innerHeight / 2 + desloc);
}

const categoriaAberta = () =>
    CATS.some((c) => c.k === painelAtual && c.k !== 'cenas') ? painelAtual : null;

function perguntarCategoria(qtd) {
    return new Promise((resolve) => {
        const fundo = el('div', 'dialogo-fundo');
        const caixa = el('div', 'dialogo');
        caixa.setAttribute('role', 'dialog');
        caixa.setAttribute('aria-modal', 'true');
        caixa.append(el('h3', null, qtd > 1 ? `Em qual categoria colocar as ${qtd} imagens?` : 'Em qual categoria colocar a imagem?'));

        const grade = el('div', 'dialogo-cats');
        CATS.filter((c) => c.k !== 'cenas' && (c.k !== 'mapas' || B.ehMestre)).forEach((c) => {
            const b = el('button', 'btn');
            b.type = 'button';
            b.innerHTML = `${svg(c.k)} <span></span>`;
            b.querySelector('span').textContent = c.n;
            b.addEventListener('click', () => fechar(c.k));
            grade.append(b);
        });
        caixa.append(grade);

        const cancelar = el('button', 'btn mini', 'Cancelar');
        cancelar.type = 'button';
        cancelar.addEventListener('click', () => fechar(null));
        caixa.append(cancelar);

        function fechar(valor) {
            window.removeEventListener('keydown', tecla, true);
            fundo.remove();
            resolve(valor);
        }
        function tecla(e) {
            if (e.key === 'Escape') { e.stopPropagation(); fechar(null); }
        }
        window.addEventListener('keydown', tecla, true);
        fundo.addEventListener('pointerdown', (e) => { if (e.target === fundo) fechar(null); });

        fundo.append(caixa);
        document.body.append(fundo);
        grade.querySelector('button')?.focus();
    });
}

async function receberArquivos(arquivos, cx, cy) {
    const imagens = [...arquivos].filter((f) => f.type.startsWith('image/'));
    if (!imagens.length) return;

    const categoria = categoriaAberta() || await perguntarCategoria(imagens.length);
    if (!categoria) return;

    imagens.forEach((f, i) => enviarImagem(f, cx + i * 30, cy + i * 30, categoria));
}

async function enviarImagem(file, cx, cy, categoria) {
    if (!file || !file.type.startsWith('image/')) return;
    if (file.size > 6 * 1024 * 1024) return aviso('A imagem passa de 6 MB.');
    if (categoria === 'mapas' && !B.ehMestre) return aviso('Só o mestre adiciona mapas.');

    aviso('Enviando imagem…');
    try {
        const fd = new FormData();
        fd.append('imagem', file);
        fd.append('categoria', categoria);

        const r = await fetch(`/api/campanha/${B.campId}/mesa/imagem`, { method: 'POST', body: fd });
        const j = await r.json();
        if (!r.ok) return aviso(j.mensagem || 'Falha no envio.');

        await adicionarCopia({ id: j.id, src: j.src, categoria: j.categoria, w: j.w, h: j.h }, cx, cy);
    } catch (e) {
        console.error(e);
        aviso('Não foi possível adicionar a imagem.');
    }
}

$('#arquivoCat').addEventListener('change', (e) => {
    const arquivos = [...e.target.files];
    e.target.value = '';
    receberArquivos(arquivos, innerWidth / 2 + 120, innerHeight / 2);
});

mesa.addEventListener('dragover', (e) => e.preventDefault());
mesa.addEventListener('drop', (e) => {
    e.preventDefault();
    receberArquivos(e.dataTransfer.files, e.clientX, e.clientY);
});

window.addEventListener('paste', (e) => {
    receberArquivos(e.clipboardData?.files || [], innerWidth / 2 + 120, innerHeight / 2);
});

const ui = { hist: true, hud: false, escudo: 'personagens', histW: 260, histH: 250, escW: 640, escH: 360, ...(() => { try { return JSON.parse(localStorage.getItem('mesa-ui') || '{}'); } catch (e) { return {}; } })() };
const salvarUi = () => { try { localStorage.setItem('mesa-ui', JSON.stringify(ui)); } catch (e) {} };

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const textoPuro = (s) => String(s ?? '').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]*>/g, '').trim();
const msRolagem = (t) => {
    if (!t) return 0;
    if (typeof t === 'object') return (t.seconds ?? t._seconds ?? 0) * 1000;
    const p = String(t).split(/[\s/:]+/);
    return p.length >= 5 ? new Date(p[2], p[1] - 1, p[0], p[3], p[4], p[5] || 0).getTime() : 0;
};
const dataAgora = () => {
    const d = new Date(), z = (n) => String(n).padStart(2, '0');
    return `${z(d.getDate())}/${z(d.getMonth() + 1)}/${d.getFullYear()} ${z(d.getHours())}:${z(d.getMinutes())}:${z(d.getSeconds())}`;
};

function interpretarRolagem(expressao) {
    const termos = expressao.replace(/\s+/g, '').toLowerCase().replace(/-/g, '+-').split('+');
    let total = 0;
    const partes = [];
    for (let termo of termos) {
        if (!termo) continue;
        let sinal = 1;
        if (termo.startsWith('-')) { sinal = -1; termo = termo.slice(1); }
        const m = termo.match(/^(\d*)d(\d+)(k(\d+))?$/);
        if (m) {
            const qtd = parseInt(m[1]) || 1, faces = parseInt(m[2]), keep = m[4] ? parseInt(m[4]) : qtd;
            if (qtd > 100 || faces > 1000) throw new Error('grande');
            const rolls = Array.from({ length: qtd }, () => Math.floor(Math.random() * faces) + 1);
            const usados = [...rolls].sort((a, b) => b - a).slice(0, keep);
            total += usados.reduce((a, b) => a + b, 0) * sinal;
            partes.push(`${sinal < 0 ? '-' : '+'} ${rolls.join(', ')}${keep < qtd ? `k${keep}` : ''}`);
        } else if (termo !== '' && !isNaN(termo)) {
            const v = parseInt(termo) * sinal;
            total += v;
            partes.push(`${v < 0 ? '-' : '+'} ${Math.abs(v)}`);
        } else throw new Error('formato');
    }
    return { total, textoFinal: `${partes.join(' ').replace(/^\+\s*/, '')} = ${total}` };
}

let painelDados = null;
async function buscarPainel() {
    if (document.hidden) return;
    try {
        const r = await fetch(`/api/campanha/${B.campId}/mesa/painel`);
        if (!r.ok) return;
        painelDados = await r.json();
        aplicarPainel();
    } catch (e) {}
}

async function mestrePost(acao, corpo) {
    try {
        const r = await fetch(`/api/campanha/${B.campId}/mesa/mestre/${acao}`, {
            method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corpo || {})
        });
        if (!r.ok) { aviso('Não foi possível concluir a ação.'); return false; }
        await buscarPainel();
        return true;
    } catch (e) { console.error(e); aviso('Não foi possível concluir a ação.'); return false; }
}

function criarHistorico() {
    const w = el('aside', 'hist');
    w.id = 'hist';
    w.innerHTML = `<header><h3>Histórico</h3><div class="hist-acoes"></div></header><div class="hist-lista"></div>`;
    const acoes = w.querySelector('.hist-acoes');

    if (B.ehMestre) {
        const lixo = el('button', 'caixa-min');
        lixo.type = 'button';
        lixo.dataset.dica = 'Limpar histórico';
        lixo.setAttribute('aria-label', 'Limpar histórico');
        lixo.innerHTML = '<i class="fa-solid fa-trash"></i>';
        lixo.addEventListener('click', () => { if (confirm('Apagar o histórico de rolagens da campanha?')) mestrePost('limpar-historico'); });
        acoes.append(lixo);
    }

    const bMin = el('button', 'caixa-min');
    bMin.type = 'button';
    acoes.append(bMin);
    document.body.append(w);

    const alca = el('div', 'hist-alca');
    alca.dataset.dica = 'Arraste para redimensionar';
    w.append(alca);

    const MIN_W = 200, MIN_H = 120;
    const aplicarTam = () => {
        const maxW = innerWidth - 24, maxH = innerHeight - 100;
        ui.histW = Math.min(maxW, Math.max(MIN_W, ui.histW));
        ui.histH = Math.min(maxH, Math.max(MIN_H, ui.histH));
        w.style.setProperty('--hist-w', `${ui.histW}px`);
        w.style.setProperty('--hist-h', `${ui.histH}px`);
        document.body.style.setProperty('--hist-h', `${ui.histH}px`);
    };
    aplicarTam();
    window.addEventListener('resize', aplicarTam);

    let redim = null;
    alca.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        alca.setPointerCapture(e.pointerId);
        redim = { x: e.clientX, y: e.clientY, w: ui.histW, h: ui.histH };
        document.body.classList.add('hist-redim');
    });
    alca.addEventListener('pointermove', (e) => {
        if (!redim) return;
        ui.histW = redim.w + (e.clientX - redim.x);
        ui.histH = redim.h - (e.clientY - redim.y);
        aplicarTam();
    });
    const fimRedim = () => {
        if (!redim) return;
        redim = null;
        document.body.classList.remove('hist-redim');
        salvarUi();
    };
    alca.addEventListener('pointerup', fimRedim);
    alca.addEventListener('pointercancel', fimRedim);

    const aplicar = () => {
        w.classList.toggle('min', !ui.hist);
        document.body.classList.toggle('hist-aberto', !!ui.hist);
        bMin.innerHTML = `<i class="fa-solid ${ui.hist ? 'fa-minus' : 'fa-up-right-and-down-left-from-center'}"></i>`;
        bMin.dataset.dica = ui.hist ? 'Minimizar' : 'Expandir';
        bMin.setAttribute('aria-label', bMin.dataset.dica);
    };
    bMin.addEventListener('click', () => { ui.hist = !ui.hist; salvarUi(); aplicar(); });
    aplicar();

    let assinatura = null;
    return {
        render(lista) {
            const itens = [...(lista || [])].sort((a, b) => msRolagem(a.timestamp) - msRolagem(b.timestamp)).slice(-50);
            const ass = itens.length + '|' + (itens.length ? JSON.stringify(itens[itens.length - 1]) : '');
            if (ass === assinatura) return;
            const primeira = assinatura === null;
            assinatura = ass;

            const box = w.querySelector('.hist-lista');
            const noFim = primeira || box.scrollTop + box.clientHeight >= box.scrollHeight - 24;
            box.replaceChildren();
            if (!itens.length) { box.append(paragrafo('Nenhuma rolagem registrada.')); return; }

            itens.forEach((rol) => {
                const it = el('div', 'rol');
                if (rol.personagem) it.append(el('span', 'rol-quem', textoPuro(rol.personagem)));
                const caixa = el('div', 'rol-caixa');
                caixa.append(el('strong', null, textoPuro(rol.nome)), el('p', null, textoPuro(rol.detalhes)));
                it.append(caixa, el('span', 'rol-hora', typeof rol.timestamp === 'string' ? rol.timestamp : ''));
                box.append(it);
            });
            if (noFim) box.scrollTop = box.scrollHeight;
        }
    };
}

function carregarQuill() {
    if (window.Quill) return Promise.resolve();
    return new Promise((ok, falha) => {
        const css = document.createElement('link');
        css.rel = 'stylesheet';
        css.href = 'https://cdn.quilljs.com/1.3.6/quill.snow.css';
        document.head.append(css);
        const s = document.createElement('script');
        s.src = 'https://cdn.quilljs.com/1.3.6/quill.min.js';
        s.onload = ok; s.onerror = falha;
        document.head.append(s);
    });
}

const barraMini = (cls, rotulo, atual, max, temp) => {
    atual = parseInt(atual) || 0; max = Math.max(1, parseInt(max) || 1); temp = parseInt(temp) || 0;
    const pct = atual <= 0 ? 0 : Math.min(100, (atual / max) * 100);
    return `<div class="mini-barra ${cls}"><div class="mini-fill" style="width:${pct}%"></div><span>${rotulo} ${atual}/${max}${temp > 0 ? ` (+${temp})` : ''}</span></div>`;
};

function cartaoPersonagem(p) {
    const a = p.atributos || {};
    const attrs = [['FOR', a['força'] ?? a.forca], ['DES', a.destreza], ['CON', a['constituição'] ?? a.constituicao],
                   ['INT', a['inteligência'] ?? a.inteligencia], ['SAB', a.sabedoria], ['CAR', a.carisma]];
    const classes = [p.classe, ...(p.multiclasses || []).map((m) => m.classe)].filter(Boolean).join(', ');
    return `
        <div class="card-pers">
            <div class="card-topo">
                <div class="card-avatar">
                    ${p.fotoUrl ? `<img class="card-foto" src="${esc(p.fotoUrl)}" alt="">` : '<i class="fa-solid fa-circle-user card-foto-vazia"></i>'}
                    <img class="card-moldura" src="/${esc(p.moldura)}" alt="">
                </div>
                <div class="card-nome">
                    <h4>${esc(p.nome)}</h4>
                    <small>${esc(p.jogador)}</small>
                    <span>${esc(p.raca)}</span>
                    <span>${esc(classes)}</span>
                </div>
            </div>
            <div class="card-attrs">${attrs.map(([s, v]) => `<div><b>${esc(v ?? 0)}</b><i>${s}</i></div>`).join('')}</div>
            ${barraMini('vida', 'Vida', p.vidaAtual, p.vida, p.vidaTemp)}
            ${barraMini('mana', 'Mana', p.pontosMecanicaAtual, p.pontosMecanica, p.pontosMecanicaTemp)}
            <div class="card-base">
                <span>Nível: ${esc(p.nivelPersonagem)}</span>
                <span>Defesa: ${calcularDefesa(p)}</span>
                <span>Desloc: ${calcularDeslocamento(p)}</span>
            </div>
        </div>`;
}

function pedirDado(inicial) {
    return new Promise((resolve) => {
        const fundo = el('div', 'dialogo-fundo');
        const caixa = el('div', 'dialogo');
        caixa.append(el('h3', null, inicial ? 'Editar dado' : 'Novo dado personalizado'));
        const iNome = document.createElement('input');
        iNome.placeholder = 'Nome (Ex: Ataque Espada)'; iNome.value = inicial?.nome || ''; iNome.className = 'campo-texto';
        const iExpr = document.createElement('input');
        iExpr.placeholder = 'Rolagem (Ex: 1d20+7)'; iExpr.value = inicial?.expr || ''; iExpr.className = 'campo-texto';
        const linha = el('div', 'dialogo-linha');
        const cancelar = el('button', 'btn', 'Cancelar'); cancelar.type = 'button';
        const salvar = el('button', 'btn', 'Salvar'); salvar.type = 'button';
        linha.append(cancelar, salvar);
        caixa.append(iNome, iExpr, linha);

        const fechar = (v) => { window.removeEventListener('keydown', tecla, true); fundo.remove(); resolve(v); };
        const tecla = (e) => { if (e.key === 'Escape') { e.stopPropagation(); fechar(null); } };
        window.addEventListener('keydown', tecla, true);
        cancelar.addEventListener('click', () => fechar(null));
        salvar.addEventListener('click', () => {
            const nome = iNome.value.trim(), expr = iExpr.value.trim();
            if (!nome || !expr) return;
            try { interpretarRolagem(expr); } catch (e) { return aviso('Rolagem inválida.'); }
            fechar({ nome, expr });
        });
        fundo.addEventListener('pointerdown', (e) => { if (e.target === fundo) fechar(null); });
        fundo.append(caixa);
        document.body.append(fundo);
        iNome.focus();
    });
}

async function rolarMestre(expr, nome) {
    let r;
    try { r = interpretarRolagem(expr); } catch (e) { return aviso('Formato inválido. Use 1d20+5 ou 3d20k1'); }
    aviso(`${nome}: ${r.total}`);
    try {
        await fetch(`/api/campanha/${B.campId}/rolagem`, {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nome, personagem: 'Mestre', detalhes: `${expr}: ${r.textoFinal}`, timestamp: dataAgora() })
        });
    } catch (e) { console.error(e); }
    buscarPainel();
}

function criarEscudo() {
    const d = el('aside', 'escudo');
    d.id = 'escudo';
    d.innerHTML = `
        <nav class="esc-abas" aria-label="Escudo do mestre"></nav>
        <section class="esc-corpo">
            <header><h3></h3><button class="caixa-min" type="button" data-dica="Minimizar" aria-label="Minimizar"><i class="fa-solid fa-minus"></i></button></header>
            <div class="esc-conteudo"></div>
        </section>`;
    document.body.append(d);

    const ABAS = [
        { k: 'personagens', n: 'Personagens', ic: 'fa-people-group' },
        { k: 'dados', n: 'Dados personalizados', ic: 'fa-dice-d20' },
        { k: 'notas', n: 'Anotações', ic: 'fa-clipboard-list' }
    ];
    const nav = d.querySelector('.esc-abas');
    nav.innerHTML = ABAS.map((a) =>
        `<button class="ico" type="button" data-aba="${a.k}" data-dica="${a.n}" aria-label="${a.n}" aria-pressed="false"><i class="fa-solid ${a.ic}"></i></button>`).join('');
    const titulo = d.querySelector('h3');
    const conteudo = d.querySelector('.esc-conteudo');

    const alcaEsc = el('div', 'esc-alca');
    alcaEsc.dataset.dica = 'Arraste para redimensionar';
    d.append(alcaEsc);

    const ESC_MIN_W = 320, ESC_MIN_H = 160;
    const aplicarTamEsc = () => {
        const maxW = innerWidth - 110, maxH = innerHeight - 100;
        ui.escW = Math.min(maxW, Math.max(ESC_MIN_W, ui.escW));
        ui.escH = Math.min(maxH, Math.max(ESC_MIN_H, ui.escH));
        d.style.setProperty('--esc-w', `${ui.escW}px`);
        d.style.setProperty('--esc-h', `${ui.escH}px`);
    };
    aplicarTamEsc();
    window.addEventListener('resize', aplicarTamEsc);

    let redimEsc = null;
    alcaEsc.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        alcaEsc.setPointerCapture(e.pointerId);
        redimEsc = { x: e.clientX, y: e.clientY, w: ui.escW, h: ui.escH };
        document.body.classList.add('esc-redim');
    });
    alcaEsc.addEventListener('pointermove', (e) => {
        if (!redimEsc) return;
        ui.escW = redimEsc.w - (e.clientX - redimEsc.x);
        ui.escH = redimEsc.h - (e.clientY - redimEsc.y);
        aplicarTamEsc();
    });
    const fimRedimEsc = () => {
        if (!redimEsc) return;
        redimEsc = null;
        document.body.classList.remove('esc-redim');
        salvarUi();
    };
    alcaEsc.addEventListener('pointerup', fimRedimEsc);
    alcaEsc.addEventListener('pointercancel', fimRedimEsc);

    const gridEl = el('div', 'esc-grid');

    const dadosEl = el('div', 'esc-dados');
    const linha = el('div', 'dados-linha');
    const input = document.createElement('input');
    input.className = 'campo-texto'; input.placeholder = 'Ex: 1d20+5 ou 3d20k1+2';
    const bRolar = el('button', 'btn', 'Rolar'); bRolar.type = 'button';
    const rolarCampo = () => { const v = input.value.trim(); if (!v) return; input.value = ''; rolarMestre(v, 'Rolagem Personalizada'); };
    bRolar.addEventListener('click', rolarCampo);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') rolarCampo(); });
    linha.append(input, bRolar);

    const rapidos = el('div', 'dados-rapidos');
    ['1d4', '1d6', '1d8', '1d10', '1d12', '1d20', '1d100'].forEach((x) => {
        const b = el('button', 'btn', x); b.type = 'button';
        b.addEventListener('click', () => rolarMestre(x, x));
        rapidos.append(b);
    });

    const cab = el('div', 'dados-cab', 'Dados personalizados');
    const bAdd = el('button', 'btn mini', '+ Adicionar'); bAdd.type = 'button';
    bAdd.addEventListener('click', async () => { const n = await pedirDado(); if (n) mestrePost('dado-add', n); });
    cab.append(bAdd);
    const listaCustom = el('div', 'dados-custom');
    dadosEl.append(linha, rapidos, cab, listaCustom);

    function renderCustom() {
        listaCustom.replaceChildren();
        const lista = painelDados?.dadosPersonalizados || [];
        if (!lista.length) { listaCustom.append(paragrafo('Nenhum dado personalizado.')); return; }
        lista.forEach((dado) => {
            const c = el('div', 'dado-card');
            const info = el('div', 'dado-info');
            info.append(el('strong', null, dado.nome), el('small', null, `Rolagem: ${dado.expr}`));
            const bR = el('button', 'btn mini', 'Rolar'); bR.type = 'button';
            bR.addEventListener('click', () => rolarMestre(dado.expr, dado.nome));
            const bE = el('button', 'btn mini', 'Editar'); bE.type = 'button';
            bE.addEventListener('click', async () => {
                const novo = await pedirDado(dado);
                if (novo) mestrePost('dado-editar', { antigo: dado, novo });
            });
            const bX = el('button', 'btn mini perigo', 'Apagar'); bX.type = 'button';
            bX.addEventListener('click', () => { if (confirm(`Remover o dado "${dado.nome}"?`)) mestrePost('dado-remover', dado); });
            const ac = el('div', 'dado-acoes'); ac.append(bR, bE, bX);
            c.append(info, ac);
            listaCustom.append(c);
        });
    }

    const notasEl = el('div', 'esc-notas');
    const editorEl = el('div', 'editor-notas');
    const bSalvar = el('button', 'btn', 'Salvar anotações'); bSalvar.type = 'button';
    notasEl.append(editorEl, bSalvar);
    let quill = null, notasIniciadas = false, notasSujas = false;

    async function iniciarNotas() {
        if (quill || !painelDados) return;
        try { await carregarQuill(); } catch (e) { aviso('Não foi possível carregar o editor.'); return; }
        quill = new Quill(editorEl, {
            theme: 'snow', placeholder: 'Anotações da campanha...',
            modules: { toolbar: [['bold', 'italic', 'underline', 'strike'], [{ list: 'ordered' }, { list: 'bullet' }], ['clean']] }
        });
        quill.clipboard.dangerouslyPasteHTML(painelDados.anotacoes || '');
        notasIniciadas = true;
        quill.on('text-change', (_d, _o, origem) => { if (origem === 'user') notasSujas = true; });
    }
    bSalvar.addEventListener('click', async () => {
        if (!quill) return;
        if (await mestrePost('anotacoes', { texto: quill.root.innerHTML })) { notasSujas = false; aviso('Anotações salvas!'); }
    });

    function render() {
        const aba = ui.escudo;
        d.classList.toggle('min', !aba);
        nav.querySelectorAll('[data-aba]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.aba === aba)));
        if (!aba) return;
        titulo.textContent = ABAS.find((a) => a.k === aba)?.n || '';

        if (aba === 'personagens') {
            const lista = painelDados?.personagens || [];
            gridEl.innerHTML = lista.length ? lista.map(cartaoPersonagem).join('') : '<p class="suave">Nenhum personagem na campanha.</p>';
            if (conteudo.firstChild !== gridEl) conteudo.replaceChildren(gridEl);
        } else if (aba === 'dados') {
            renderCustom();
            if (conteudo.firstChild !== dadosEl) conteudo.replaceChildren(dadosEl);
        } else {
            if (conteudo.firstChild !== notasEl) conteudo.replaceChildren(notasEl);
            iniciarNotas();
        }
    }

    nav.addEventListener('click', (e) => {
        const b = e.target.closest('[data-aba]');
        if (!b) return;
        ui.escudo = ui.escudo === b.dataset.aba ? null : b.dataset.aba;
        salvarUi(); render();
    });
    d.querySelector('.esc-corpo .caixa-min').addEventListener('click', () => { ui.escudo = null; salvarUi(); render(); });

    return {
        atualizar() {
            if (ui.escudo === 'notas') {
                if (quill && !notasSujas && notasIniciadas) {}
                return;
            }
            render();
        },
        render
    };
}

let histUi = null, escudoUi = null;
function aplicarPainel() {
    if (!painelDados) return;
    histUi?.render(painelDados.historico);
    escudoUi?.atualizar();
}

function criarPaineis() {
    histUi = criarHistorico();
    if (B.ehMestre) { escudoUi = criarEscudo(); escudoUi.render(); }
    buscarPainel();
    setInterval(buscarPainel, 4000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) buscarPainel(); });
}

montarUI();
new ResizeObserver(ajustarPainel).observe($('#lateral'));
window.addEventListener('resize', ajustarPainel);
ajustarPainel();
montarHud();
criarPaineis();
definirFerramenta('cursor');
aplicarView();