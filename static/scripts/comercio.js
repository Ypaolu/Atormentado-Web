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

let filtroTipoAtual = 'Moldura'; 
let raridadeAtual = 'Comum';

function abrirAba(raridadeDesejada) {
    raridadeAtual = raridadeDesejada;
    
    document.querySelectorAll('.aba-btn').forEach(btn => {
        btn.classList.toggle('ativa', btn.innerText === raridadeDesejada);
    });

    renderizarLoja();
}

function ativarFiltro(tipoDesejado) {
    filtroTipoAtual = tipoDesejado;

    document.querySelectorAll('.filtro-btn').forEach(btn => {
        btn.classList.toggle('ativo', btn.innerText.includes(tipoDesejado));
    });

    const abas = document.querySelector('.abas-container');
    if (abas) abas.style.display = tipoDesejado === 'Resgate' ? 'none' : 'flex';

    renderizarLoja();
}

function renderizarLoja() {
    if (filtroTipoAtual === 'Resgate') {
        renderizarResgate();
        return;
    }
    const container = document.getElementById('loja-conteudo');
    
    const itensFiltrados = catalogoCosmeticos.filter(item => {
        const correspondeTipo = item.tipo === filtroTipoAtual;
        const correspondeRaridade = item.raridade === raridadeAtual;
        return correspondeTipo && correspondeRaridade;
    });

    let html = '';

    if (itensFiltrados.length > 0) {
        html += `<h2 class="categoria-titulo">${filtroTipoAtual}s</h2><div class="grid-itens">`;
        itensFiltrados.forEach(item => html += criarCardItem(item));
        html += `</div>`;
    } else {
        html = `<p class="vazio">Nenhum item do tipo "${filtroTipoAtual}" com raridade "${raridadeAtual}" disponível no momento.</p>`;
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

    let nomeCriadorHTML = '';
    if (item.criador && window.MAPA_CRIADORES[item.criador]) {
        const criadorInfo = window.MAPA_CRIADORES[item.criador];
        
        if (criadorInfo.publico && criadorInfo.hashId) {
            nomeCriadorHTML = `<p class="item-criador">Feito por <a href="/perfil/${criadorInfo.hashId}" class="link-perfil-publico" target="_blank">${criadorInfo.username}</a></p>`;
        } else {
            nomeCriadorHTML = `<p class="item-criador">Feito por ${criadorInfo.username}</p>`;
        }
    }

    let midiaHTML = '';
    let nomeHTML = '';

    if (item.tipo === 'Moldura') {
        if (item.img) {
            midiaHTML = `<img src="/${item.img}" alt="${item.nome}" class="item-img fundo-claro clicavel" onclick="abrirModalDetalhes('${item.id}')">`;
        } else {
            midiaHTML = `<div class="item-sem-img fundo-claro clicavel" onclick="abrirModalDetalhes('${item.id}')">M</div>`;
        }
        nomeHTML = `<h3 class="clicavel" onclick="abrirModalDetalhes('${item.id}')">${item.nome}</h3>`;
    } else if (item.tipo === 'Título') {
        nomeHTML = `<h3>${item.nome}</h3>`;
    }

    return `
        <div class="item-card ${item.tipo === 'Título' ? 'card-titulo' : ''}">
            ${nomeCriadorHTML}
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

function abrirModalDetalhes(itemId) {
    const item = catalogoCosmeticos.find(i => i.id === itemId);
    if (!item) return;

    let conteudoHTML = '';

    if (item.tipo === 'Moldura' && item.img) {
        conteudoHTML += `<img src="/${item.img}" alt="${item.nome}" style="width: 100%; max-width: 300px; border-radius: 8px; border: 2px solid #890000; margin: 0 auto; display: block; margin-bottom: 15px;">`;
    }

    if (item.desc) {
        conteudoHTML += `<p style="font-size: 15px; font-style: italic; color: #ccc; margin-bottom: 15px;">"${item.desc}"</p>`;
    }

    if (item.criador && window.MAPA_CRIADORES[item.criador]) {
        const criadorInfo = window.MAPA_CRIADORES[item.criador];
        let nomeHtmlFormatado = `<span style="color: #fff;">${criadorInfo.username}</span>`;
        
        if (criadorInfo.publico && criadorInfo.hashId) {
            nomeHtmlFormatado = `<a href="/perfil/${criadorInfo.hashId}" class="link-perfil-publico" target="_blank" style="color: #fff;">${criadorInfo.username}</a>`;
        }
        
        conteudoHTML += `<p style="font-size: 0.8rem; font-weight: bold; color: #890000; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; width: 100%; max-width: 300px; margin: 0 auto;">Feito por: ${nomeHtmlFormatado}</p>`;
    }

    Swal.fire({
        title: item.nome,
        html: conteudoHTML,
        background: '#222',
        color: '#fff',
        showCloseButton: true,
        showConfirmButton: false,
        customClass: { popup: 'popup-borda-vermelha' }
    });
}

async function comprarItem(id, preco) {
    const item = catalogoCosmeticos.find(i => i.id === id);
    if (!item) return;

    const confirmar = await Swal.fire({
        icon: 'question',
        title: `Comprar "${item.nome}"?`,
        text: `Isso vai custar ${preco} RT.`,
        showCancelButton: true,
        confirmButtonText: 'Comprar',
        cancelButtonText: 'Cancelar',
        background: '#222', color: '#fff', confirmButtonColor: '#890000',
        customClass: { popup: 'popup-borda-vermelha' }
    });

    if (!confirmar.isConfirmed) return;

    try {
        const resposta = await fetch('/api/comercio/comprar', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ itemId: id })
        });
        const data = await resposta.json();

        if (data.status === 'sucesso') {
            window.USUARIO_RT = data.novoSaldo;
            document.getElementById('rt-valor-display').textContent = data.novoSaldo;

            if (item.tipo === 'Moldura') {
                const match = item.img.match(/moldura_insignia_(.+)\.png$/i);
                if (match) window.USUARIO_INSIGNIAS.push(match[1]);
            } else {
                window.USUARIO_TITULOS.push(item.nome);
            }

            await Swal.fire({
                icon: 'success',
                title: 'Compra realizada!',
                background: '#222', color: '#fff', confirmButtonColor: '#890000',
                customClass: { popup: 'popup-borda-vermelha' },
                timer: 1500, timerProgressBar: true
            });

            const abaAtiva = document.querySelector('.aba-btn.ativa')?.innerText || 'Rara';
            renderizarLoja(); 
        } else {
            Swal.fire({
                icon: 'error', title: 'Não foi possível comprar', text: data.mensagem,
                background: '#222', color: '#fff', confirmButtonColor: '#890000',
                customClass: { popup: 'popup-borda-vermelha' }
            });
        }
    } catch (e) {
        Swal.fire({
            icon: 'error', title: 'Erro de conexão', text: 'Tente novamente.',
            background: '#222', color: '#fff', confirmButtonColor: '#890000',
            customClass: { popup: 'popup-borda-vermelha' }
        });
    }
}

const estiloSwal = {
    background: '#222',
    color: '#fff',
    confirmButtonColor: '#890000',
    customClass: { popup: 'popup-borda-vermelha' }
};

function escaparHTML(texto) {
    const div = document.createElement('div');
    div.textContent = texto;
    return div.innerHTML;
}

function atualizarSaldoNaTela(saldo) {
    window.USUARIO_RT = saldo;
    document.getElementById('rt-valor-display').textContent = `${saldo} RT`;
}

function renderizarResgate() {
    const container = document.getElementById('loja-conteudo');
    container.innerHTML = `
        <h2 class="categoria-titulo">Resgatar código</h2>
        <p class="resgate-texto">Tem um código? Digite abaixo para receber sua recompensa.</p>
        <form class="resgate-box" onsubmit="event.preventDefault(); resgatarCodigo();">
            <input type="text" id="codigo-resgate" class="resgate-input"
                   placeholder="Digite seu código" maxlength="100"
                   autocomplete="off" autocapitalize="off" spellcheck="false">
            <button type="submit" id="btn-resgatar" class="btn-comprar">Resgatar</button>
        </form>
    `;
}

async function resgatarCodigo() {
    const input = document.getElementById('codigo-resgate');
    const btn = document.getElementById('btn-resgatar');
    const codigo = input.value.trim();
    if (!codigo) return;

    btn.disabled = true;

    try {
        const resposta = await fetch('/api/comercio/resgatar', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ codigo })
        });
        const data = await resposta.json();

        if (data.status !== 'sucesso') {
            await Swal.fire({
                icon: 'error',
                title: 'Não foi possível resgatar',
                text: data.mensagem,
                ...estiloSwal
            });
            return;
        }

        const { insignias = [], titulos = [], rt = 0 } = data.recompensas;

        insignias.forEach(i => window.USUARIO_INSIGNIAS.push(i));
        titulos.forEach(t => window.USUARIO_TITULOS.push(t));
        if (rt > 0) atualizarSaldoNaTela(data.novoSaldo);

        const linhas = [];
        if (rt > 0) linhas.push(`+${rt} RT`);
        insignias.forEach(i => linhas.push(`Moldura: ${escaparHTML(i)}`));
        titulos.forEach(t => linhas.push(`Título: ${escaparHTML(t)}`));

        input.value = '';

        await Swal.fire({
            icon: 'success',
            title: 'Código resgatado!',
            html: linhas.map(l => `<p>${l}</p>`).join(''),
            ...estiloSwal
        });
    } catch (e) {
        Swal.fire({
            icon: 'error',
            title: 'Erro de conexão',
            text: 'Tente novamente.',
            ...estiloSwal
        });
    } finally {
        btn.disabled = false;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    ativarFiltro('Moldura');
    abrirAba('Comum');
});