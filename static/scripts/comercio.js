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
            renderizarItens(abaAtiva);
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

document.addEventListener('DOMContentLoaded', () => abrirAba('Comum'));