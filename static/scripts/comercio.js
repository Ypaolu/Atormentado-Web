const catalogoCosmeticos = [
    { id: 'm1', tipo: 'Moldura', raridade: 'Rara', nome: 'Corolado', preco: 100, img: 'assets/molduras/moldura_insignia_corolado.png' },
    { id: 'm2', tipo: 'Moldura', raridade: 'Rara', nome: 'Gatos', preco: 100, img: 'assets/molduras/moldura_insignia_gatos.png' },
    { id: 'm3', tipo: 'Moldura', raridade: 'Rara', nome: 'Kawaii', preco: 100, img: 'assets/molduras/moldura_insignia_kawaii.png' },
    { id: 'm4', tipo: 'Moldura', raridade: 'Rara', nome: 'Limão', preco: 100, img: 'assets/molduras/moldura_insignia_limao.png' },
    { id: 'm5', tipo: 'Moldura', raridade: 'Rara', nome: 'Pássaro', preco: 100, img: 'assets/molduras/moldura_insignia_passaro.png' },
    { id: 't1', tipo: 'Título', raridade: 'Rara', nome: 'Voz do Além', preco: 100, img: null },
    { id: 't2', tipo: 'Título', raridade: 'Rara', nome: 'Six and Seven', preco: 100, img: null },
    { id: 't3', tipo: 'Título', raridade: 'Rara', nome: 'Poggers', preco: 100, img: null },
    { id: 't4', tipo: 'Título', raridade: 'Rara', nome: 'Truco!', preco: 250, img: null },

    { id: 'm6', tipo: 'Moldura', raridade: 'Super Rara', nome: 'Esponja Quadrada', preco: 250, img: 'assets/molduras/moldura_insignia_esponjaquadrada.png' },
    { id: 'm7', tipo: 'Moldura', raridade: 'Super Rara', nome: 'Maquina de Lavar', preco: 250, img: 'assets/molduras/moldura_insignia_maquinaLavar.png' },
    { id: 'm8', tipo: 'Moldura', raridade: 'Super Rara', nome: 'Napolitano', preco: 250, img: 'assets/molduras/moldura_insignia_napolitano.png' },
    { id: 't5', tipo: 'Título', raridade: 'Super Rara', nome: 'Rei Mago', preco: 250, img: null },
    { id: 't6', tipo: 'Título', raridade: 'Super Rara', nome: 'Barba Negra', preco: 250, img: null },
    { id: 't7', tipo: 'Título', raridade: 'Super Rara', nome: 'Rei dos Piratas', preco: 250, img: null },
    { id: 't8', tipo: 'Título', raridade: 'Super Rara', nome: 'Tempestuoso', preco: 250, img: null },
    
    { id: 'm9', tipo: 'Moldura', raridade: 'Épica', nome: 'Glitch', preco: 500, img: 'assets/molduras/moldura_insignia_glitch.png' },
    { id: 'm10', tipo: 'Moldura', raridade: 'Épica', nome: 'Rumble', preco: 500, img: 'assets/molduras/moldura_insignia_rumble.png' },
    { id: 'm11', tipo: 'Moldura', raridade: 'Épica', nome: 'Todo Torto', preco: 500, img: 'assets/molduras/moldura_insignia_todotorto.png' },
    { id: 't9', tipo: 'Título', raridade: 'Épica', nome: 'Cavaleiro Vazio', preco: 500, img: null },
    { id: 't10', tipo: 'Título', raridade: 'Épica', nome: 'Combeiro Safado', preco: 500, img: null },
    
];

function usuarioJaPossuiItem(item) {
    const normalizar = (texto) =>
        texto ? String(texto).toLowerCase().trim() : '';

    if (item.tipo === 'Moldura') {
        const insigniasUsuario = (window.USUARIO_INSIGNIAS || []).map(normalizar);

        let identificadorMoldura = '';

        if (item.img) {
            const match = item.img.match(/moldura_insignia_(.+)\.png$/i);

            if (match) {
                identificadorMoldura = normalizar(match[1]);
            }
        }

        return (
            (identificadorMoldura && insigniasUsuario.includes(identificadorMoldura)) ||
            insigniasUsuario.includes(normalizar(item.id))
        );
    }

    if (item.tipo === 'Título') {
        const titulosUsuario = (window.USUARIO_TITULOS || []).map(normalizar);

        return (
            titulosUsuario.includes(normalizar(item.nome)) ||
            titulosUsuario.includes(normalizar(item.id))
        );
    }

    return false;
}

function abrirAba(raridadeDesejada) {
    document.querySelectorAll('.aba-btn').forEach(btn => {
        btn.classList.toggle('ativa', btn.innerText === raridadeDesejada);
    });

    renderizarItens(raridadeDesejada);
}

function renderizarItens(raridade) {
    const container = document.getElementById('loja-conteudo');
    
    const itensDaAba = catalogoCosmeticos.filter(item => item.raridade === raridade);
    
    const molduras = itensDaAba.filter(item => item.tipo === 'Moldura');
    const titulos = itensDaAba.filter(item => item.tipo === 'Título');

    let html = '';

    if (molduras.length > 0) {
        html += `<h2 class="categoria-titulo">Molduras</h2><div class="grid-itens">`;
        molduras.forEach(item => html += criarCardItem(item));
        html += `</div>`;
    }

    if (titulos.length > 0) {
        html += `<h2 class="categoria-titulo" style="margin-top: 30px;">Títulos</h2><div class="grid-itens">`;
        titulos.forEach(item => html += criarCardItem(item));
        html += `</div>`;
    }

    if (html === '') {
        html = '<p class="vazio">Nenhum item desta raridade disponível no momento.</p>';
    }

    container.innerHTML = html;
}

function criarCardItem(item) {
    const possui = usuarioJaPossuiItem(item);
    const semSaldo = window.USUARIO_RT < item.preco;

    let btnClass = 'btn-comprar';
    let btnTexto = 'Comprar';
    let desabilitado = false;

    if (possui) {
        btnClass = 'btn-comprar adquirido';
        btnTexto = 'Já Adquirido';
        desabilitado = true;
    } else if (semSaldo) {
        btnClass = 'btn-comprar bloqueado';
        btnTexto = 'Saldo Insuficiente';
        desabilitado = true;
    }

    const imgParam = item.img ? `'/${item.img}'` : 'null';

    let midiaHTML = '';
    let nomeHTML = '';

    if (item.tipo === 'Moldura') {
        if (item.img) {
            midiaHTML = `<img src="/${item.img}" alt="${item.nome}" class="item-img fundo-claro clicavel" onclick="abrirModalDetalhes('${item.nome}', ${imgParam}, '${item.tipo}')">`;
        } else {
            midiaHTML = `<div class="item-sem-img fundo-claro clicavel" onclick="abrirModalDetalhes('${item.nome}', null, '${item.tipo}')">M</div>`;
        }
        nomeHTML = `<h3 class="clicavel" onclick="abrirModalDetalhes('${item.nome}', ${imgParam}, '${item.tipo}')">${item.nome}</h3>`;
    } else if (item.tipo === 'Título') {
        nomeHTML = `<h3>${item.nome}</h3>`;
    }

    return `
        <div class="item-card ${item.tipo === 'Título' ? 'card-titulo' : ''}">
            ${midiaHTML}
            ${nomeHTML}
            
            <p class="item-preco">
                <img src="/iconeRT.png" alt="RT" class="rt-icone-pequeno"> ${item.preco}
            </p>
            
            <button class="${btnClass}" ${desabilitado ? 'disabled' : ''} onclick="comprarItem('${item.id}', ${item.preco})">
                ${btnTexto}
            </button>
        </div>
    `;
}

function abrirModalDetalhes(nome, img, tipo) {
    let conteudoHTML = '';

    if (tipo === 'Moldura' && img) {
        conteudoHTML = `<img src="${img}" alt="${nome}" style="width: 100%; max-width: 300px; border-radius: 8px; border: 2px solid #890000; margin: 0 auto; display: block;">`;
    }

    Swal.fire({
        title: 'Detalhes da Moldura',
        html: conteudoHTML,
        background: '#222',
        color: '#fff',
        showCloseButton: true,
        showConfirmButton: false,
        customClass: { popup: 'popup-borda-vermelha' }
    });
}

function comprarItem(id, preco) {
    alert(`Iniciando compra do item ${id} por ${preco} RT...`);
}

document.addEventListener('DOMContentLoaded', () => abrirAba('Rara'));