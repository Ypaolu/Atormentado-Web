function alternarComunidade(aba) {
    const secUsuarios = document.getElementById('secao-usuarios');
    const secHomebrews = document.getElementById('secao-homebrews');
    const btnU = document.getElementById('btn-show-usuarios');
    const btnH = document.getElementById('btn-show-homebrews');

    if (aba === 'usuarios') {
        secUsuarios.style.display = 'block';
        secHomebrews.style.display = 'none';
        btnU.classList.add('active');
        btnH.classList.remove('active');
    } else {
        secUsuarios.style.display = 'none';
        secHomebrews.style.display = 'block';
        btnH.classList.add('active');
        btnU.classList.remove('active');
    }
}

function verDetalhesHB(hb) {
    let badges = '';
    if (hb.categoria_hb === 'classes') {
        if (hb.mana) badges += `<span class="info-badge">Mana: ${hb.mana}</span>`;
        if (hb.vidaInicial) badges += `<span class="info-badge">Vida: ${hb.vidaInicial} (+${hb.vidaNivel}/Nvl)</span>`;
        if (hb.qntPericias) badges += `<span class="info-badge">Perícias: ${hb.qntPericias}</span>`;
    } else if (hb.categoria_hb === 'magias') {
        badges += `
        <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 4px;">
            ${hb.escola ? `<span class="info-badge">${hb.escola}</span>` : ''}
            ${hb.circulo ? `<span class="info-badge">${hb.circulo} Círculo</span>` : ''}
            ${hb.classificacao ? `<span class="info-badge">${hb.classificacao}</span>` : ''}
        </div>`;

        if (hb.duracao) badges += `<span class="info-badge">Duração: ${hb.duracao}</span>`;
        if (hb.execucao) badges += `<span class="info-badge">Execução: ${hb.execucao}</span>`;
        if (hb.alcance) badges += `<span class="info-badge">Alcance: ${hb.alcance}</span>`;
        if (hb.alvo) badges += `<span class="info-badge">Alvo: ${hb.alvo}</span>`;

        badges += `
        <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 4px;">
            ${hb.area ? `<span class="info-badge">Área: ${hb.area}</span>` : ''}
            ${hb.tamanho ? `<span class="info-badge">${hb.tamanho}</span>` : ''}
        </div>`;

        badges += `
        <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 4px;">
            ${hb.resistencia ? `<span class="info-badge">Resistência: ${hb.resistencia}</span>` : ''}
            ${hb.resistenciaQntd ? `<span class="info-badge"> ${hb.resistenciaQntd}</span>` : ''}
        </div>`;

        if (hb.dano1) badges += `<span class="info-badge">Dano: ${hb.dano1}</span>`;
        if (hb.dano2) badges += `<span class="info-badge">Dano: ${hb.dano2}</span>`;
        if (hb.dano3) badges += `<span class="info-badge">Dano: ${hb.dano3}</span>`;
        if (hb.efeito) badges += `<span class="info-badge">Efeito: ${hb.efeito}</span>`;
    } else if (hb.categoria_hb === 'itens') {
        badges += `
        <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 4px;">
            ${hb.categoriaArma ? `<span class="info-badge">${hb.categoriaArma}</span>` : ''}
            ${hb.categoriaItem ? `<span class="info-badge">${hb.categoriaItem}</span>` : ''}
            ${hb.categoriaArmadura ? `<span class="info-badge">${hb.categoriaArmadura}</span>` : ''}
            ${hb.proposito ? `<span class="info-badge"> | ${hb.proposito}</span>` : ''}
        </div>`;

        if (hb.bonusDefesa) badges += `<span class="info-badge">Bônus na Defesa: ${hb.bonusDefesa}</span>`;
        if (hb.penalidadeArmadura) badges += `<span class="info-badge">Penalidade na Armadura: ${hb.penalidadeArmadura}</span>`;

        if (hb.empunhadura) badges += `<span class="info-badge">Empunhadura: ${hb.empunhadura}</span>`;
        if (hb.dano) badges += `<span class="info-badge">Dano: ${hb.dano}</span>`;
        if (hb.danoSecundario) badges += `<span class="info-badge">Dano Secundário: ${hb.danoSecundario}</span>`;
        if (hb.tipoDano) badges += `<span class="info-badge">Tipo do Dano: ${hb.tipoDano}</span>`;
        if (hb.margemAmeaca && hb.multiplicador) badges += `<span class="info-badge">Crítico: ${hb.margemAmeaca}/x${hb.multiplicador}</span>`;
        if (hb.bonus && hb.bonus !== 0) badges += `<span class="info-badge">Bônus no Teste de Ataque: ${hb.bonus}</span>`;
        
        if (hb.quantidade) badges += `<span class="info-badge">Quantidade: ${hb.quantidade}</span>`;

        if (hb.espaco) badges += `<span class="info-badge">Espaços: ${hb.espaco}</span>`;
    } else if (hb.categoria_hb === 'racas') {
        if (hb.tamanho) badges += `<span class="info-badge">Tamanho: ${hb.tamanho}</span>`;
        if (hb.deslocamento) badges += `<span class="info-badge">Deslocamento: ${hb.deslocamento}</span>`;
    } else if (hb.categoria_hb === 'habilidades') {
            if (hb.tag) badges += `<span class="info-badge">${hb.tag}</span>`;
    }

    let atributosHtml = '';
    if (hb.bonusAtributos && Object.keys(hb.bonusAtributos).length > 0) {
        const nomesAjustados = {
            força: 'FOR',
            destreza: 'DES',
            constituição: 'CON',
            inteligência: 'INT',
            sabedoria: 'SAB',
            carisma: 'CAR'
        };

        atributosHtml = `
            <div class="hb-section">
                <div class="hb-list-header">MODIFICADORES DE ATRIBUTO:</div>
                <div class="hb-attributes-grid-v2">
                    ${Object.entries(hb.bonusAtributos).map(([attr, valor]) => `
                        <div class="atributo-item">
                            <div class="atributo-label">${nomesAjustados[attr] || attr}</div>
                            <div class="atributo-box">${valor > 0 ? '+' : ''}${valor}</div>
                        </div>
                    `).join('')}
                </div>
            </div>`;
    }

    let listasHtml = '';
    const categoriasLista = [
        { chave: 'devotos', label: 'Devotos' },
        { chave: 'poderes', label: 'Poderes' },
        { chave: 'habilidades', label: 'Habilidades' },
        { chave: 'beneficios', label: 'Benefícios' },
        { chave: 'proficiencias', label: 'Proficiências' },
        { chave: 'periciasTreinadas', label: 'Perícias Treinadas' },
        { chave: 'periciasOpcionais', label: 'Perícias Opcionais' }
    ];

    categoriasLista.forEach(cat => {
        if (hb[cat.chave] && hb[cat.chave].length > 0) {
            listasHtml += `
                <div class="hb-list-section">
                    <div class="hb-list-header">${cat.label.toUpperCase()}:</div>
                    <div class="hb-list-content">
                        ${hb[cat.chave].map(item => {
                            const isString = typeof item === 'string';
                            const titulo = isString ? item : (item.nome || item.valor);
                            const descricao = isString ? null : item.descricao;

                            return `
                                <div class="hb-sub-item">
                                    <div class="sub-title">• ${titulo}</div>
                                    ${descricao ? `<p class="sub-desc">${descricao}</p>` : ''}
                                </div>`;
                        }).join('')}
                    </div>
                </div>`;
        }
    });

    let descricaoHtml = '';
    let htmlObriga = '';
    let htmlDesc = '';
        
    if (hb.categoria_hb === 'divindades') {
        let textoObriga = hb.obrigacoes || '<p>Sem obrigações e restrições listadas.</p>';
        htmlObriga = `
            <strong class="hb-label-vermelha">Obrigações e Restrições</strong>
            <div class="hb-description">${textoObriga}</div>
        `;
    }

    let textoDesc = hb.descricao || '<p>Sem descrição disponível.</p>';
    htmlDesc = `
        <strong class="hb-label-vermelha">Descrição</strong>
        <div class="hb-description">${textoDesc}</div>
    `;

    descricaoHtml = `
        <div class="hb-description-container" style="background: rgba(0,0,0,0.2); padding: 12px; border-radius: 5px; border-left: 3px solid #890000; margin-top: 15px;">
            ${htmlObriga}
            ${htmlDesc}
        </div>
    `;

    const modalHtml = `
        <div class="hb-details" style="text-align: left; padding: 10px;">
            <div class="hb-info-groups" style="display: flex; flex-direction: column; gap: 6px; margin-bottom: 15px;">
                ${badges}
            </div>
            
            ${atributosHtml}

            <div style="margin-top: 20px;">
                ${listasHtml}
            </div>
            
            ${descricaoHtml}
            
            <p style="font-size: 0.7rem; color: #555; margin-top: 20px; text-align: center; letter-spacing: 1px;">
                CRIADO POR: <span style="color: #888;">${hb.autor_nome.toUpperCase()}</span>
            </p>
        </div>
    `;

    Swal.fire({
        title: `<span style="font-family: 'Cinzel', serif; color: #fff;">${hb.nome.toUpperCase()}</span>`,
        html: modalHtml,
        background: '#111',
        width: '500px',
        showCancelButton: true,
        confirmButtonText: '<i class="fa-solid fa-copy"></i> Copiar Homebrew',
        cancelButtonText: 'Fechar',
        confirmButtonColor: '#890000',
        cancelButtonColor: '#333',
        customClass: {
            popup: 'hb-card-popup'
        }
    }).then((result) => {
        if (result.isConfirmed) {
            copiarParaMinhasHBs(hb);
        }
    });
}

async function copiarParaMinhasHBs(hb) {
    try {
        const response = await fetch('/copiar-homebrew', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(hb)
        });

        if (response.redirected && (response.url.includes('abrirLogin') || response.url.includes('erroAcesso'))) {
            alertaPrecisaAcesso();
            return;
        }

        if (response.ok) {
            Swal.fire({
                title: 'Copiado!',
                text: 'Essa homebrew foi adicionada ao seu grimório!',
                icon: 'success',
                background: '#111',
                color: '#fff',
                confirmButtonColor: '#890000',
                customClass: { popup: 'hb-card-popup' }
            });
        } 
        else if (response.status === 403) {
            alertaLimiteHomebrew(); 
        } 
        else {
            Swal.fire('Erro', 'Não foi possível copiar no momento.', 'error');
        }
    } catch (e) {
        Swal.fire('Erro', 'Falha na conexão com o servidor.', 'error');
    }
}

function alertaLimiteHomebrew() {
    Swal.fire({
        title: '<span style="font-family: \'Cinzel\', serif; color: #fff;">LIMITE ATINGIDO!</span>',
        html: `
            <div style="color: #eee; text-align: center; padding: 10px;">
                <p>Você atingiu o limite de <b>30 homebrews</b>.</p>
                <p style="margin-top: 15px; font-size: 0.9rem; color: #aaa;">
                    Para poder criar mais, você pode <b>apagar</b> uma homebrew antiga ou 
                    se tornar um <b>Lorde da Tempestade</b> para ter espaço ilimitado!
                </p>
            </div>
        `,
        background: '#111',
        icon: 'warning',
        iconColor: '#890000',
        showCancelButton: true,
        confirmButtonText: '<i class="fa-solid fa-heart"></i> Apoiar no Catarse',
        cancelButtonText: 'Entendido',
        confirmButtonColor: '#890000',
        cancelButtonColor: '#333',
        customClass: {
            popup: 'hb-card-popup'
        }
    }).then((result) => {
        if (result.isConfirmed) {
            window.open('https://www.catarse.me/atormentado', '_blank');
        }
    });
}

function toggleSecao(idGrid, idSeta) {
    const grid = document.getElementById(idGrid);
    const seta = document.getElementById(idSeta);
    
    const displayAtual = window.getComputedStyle(grid).display;

    if (displayAtual === "none") {
        grid.style.display = "flex";
        seta.style.transform = "rotate(0deg)";
    } else {
        grid.style.display = "none";
        seta.style.transform = "rotate(-90deg)";
    }
}

let filtroAtualHb = 'todos';

function toggleFiltro() {
    const dropdown = document.getElementById("dropdownFiltro");
    dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
}

function aplicarFiltro(tipo) {
    filtroAtualHb = tipo.toLowerCase();
    document.getElementById("dropdownFiltro").style.display = "none";
    
    const btnFiltro = document.querySelector('.btn-filter-hb');
    if (btnFiltro) {
        if (filtroAtualHb !== 'todos') {
            btnFiltro.classList.add('ativo');
        } else {
            btnFiltro.classList.remove('ativo');
        }
    }

    filtrarHomebrews();
}

function filtrarHomebrews() {
    const inputBusca = document.getElementById("buscaHomebrew").value.toLowerCase();
    const cards = document.querySelectorAll("#secao-homebrews .card-hb-comunidade");
    
    let cardsVisiveis = 0;

    cards.forEach(card => {
        const nomeEl = card.querySelector(".hb-nome");
        const autorEl = card.querySelector(".link-autor-hb");
        const tipoEl = card.querySelector(".hb-tipo-tag");

        const nome = nomeEl ? nomeEl.textContent.toLowerCase() : "";
        const autor = autorEl ? autorEl.textContent.toLowerCase() : "";
        const tipoNoCard = tipoEl ? tipoEl.textContent.toLowerCase() : "";
        
        const textoBuscaCard = nome + " " + autor + " " + tipoNoCard;
        
        const passouNaBusca = textoBuscaCard.includes(inputBusca);
        const passouNoFiltro = (filtroAtualHb === 'todos') || (tipoNoCard.includes(filtroAtualHb));

        if (passouNaBusca && passouNoFiltro) {
            card.style.display = "flex"; 
            cardsVisiveis++;
        } else {
            card.style.display = "none";
        }
    });

    const msgVazio = document.getElementById("msg-sem-resultado-hb");
    if (msgVazio) {
        if (cardsVisiveis === 0 && cards.length > 0) {
            msgVazio.style.display = "block";
        } else {
            msgVazio.style.display = "none";
        }
    }
}

window.addEventListener('click', function(event) {
    if (!event.target.closest('.hb-filter-container')) {
        const dropdown = document.getElementById("dropdownFiltro");
        if (dropdown && dropdown.style.display === 'block') {
            dropdown.style.display = 'none';
        }
    }
});

async function toggleLikeHb(autorHash, categoria, hbId, btnElement) {
    const icone = btnElement.querySelector('i');
    const contadorSpan = btnElement.querySelector('.like-count');
    
    icone.style.transform = 'scale(1.2)';
    setTimeout(() => icone.style.transform = 'scale(1)', 200);

    try {
        const response = await fetch(`/api/homebrew/${autorHash}/${categoria}/${hbId}/like`, { method: 'POST' });
        const data = await response.json();

        if (data.liked) {
            icone.classList.remove('fa-regular');
            icone.classList.add('fa-solid');
            icone.style.color = '#890000';
        } else {
            icone.classList.remove('fa-solid');
            icone.classList.add('fa-regular');
            icone.style.color = '#bbb';
        }
        
        contadorSpan.innerText = data.count;
    } catch (error) {
        console.error("Erro ao dar like:", error);
    }
}

function atualizarComunidade(event) {
    const icon = event.currentTarget.querySelector('i');
    icon.classList.add('fa-spin');
    
    window.location.href = '/comunidade?refresh=true';
}

let timerBuscaUsuario;

async function filtrarUsuarios() {
    const inputBusca = document.getElementById("buscaUsuario").value.trim().toLowerCase();
    
    const divResultados = document.getElementById("grid-resultados-busca-usuarios");
    const msgVazio = document.getElementById("msg-sem-resultado-usuario");
    
    const headers = document.querySelectorAll("#secao-usuarios .secao-header");
    const gridApoiadores = document.getElementById("grid-apoiadores");
    const gridAntigos = document.getElementById("grid-antigos-apoiadores");
    const gridBeta = document.getElementById("grid-betatesters");

    if (inputBusca === '') {
        divResultados.style.display = "none";
        msgVazio.style.display = "none";
        
        headers.forEach(h => h.style.display = "flex");
        gridApoiadores.style.display = "flex";
        gridAntigos.style.display = "flex";
        gridBeta.style.display = "flex";
        return;
    }

    headers.forEach(h => h.style.display = "none");
    gridApoiadores.style.display = "none";
    gridAntigos.style.display = "none";
    gridBeta.style.display = "none";
    
    divResultados.style.display = "flex";

    clearTimeout(timerBuscaUsuario);
    timerBuscaUsuario = setTimeout(async () => {
        try {
            const response = await fetch(`/api/busca-usuarios?q=${encodeURIComponent(inputBusca)}`);
            const usuarios = await response.json();
            
            divResultados.innerHTML = ''; 
            
            if (usuarios.length === 0) {
                msgVazio.style.display = "block";
            } else {
                msgVazio.style.display = "none";
                
                usuarios.forEach(user => {
                    let tagTier = '';
                    if (user.isCriador) {
                        tagTier = `<span class="titulo-tier criador">Criador</span>`;
                    } else if (user.apoiador && user.apoiador.ativo) {
                        let nomeTier = '';
                        if (user.apoiador.tier == '1') nomeTier = 'Atormentado';
                        else if (user.apoiador.tier == '2') nomeTier = 'Apóstolo da Tempestade';
                        else if (user.apoiador.tier == '3') nomeTier = 'Lorde da Tempestade';
                        
                        if (nomeTier) {
                            tagTier = `<span class="titulo-tier tier-${user.apoiador.tier}">${nomeTier}</span>`;
                        }
                    }

                    let tagsTitulos = '';
                    if (user.titulos && user.titulos.length > 0) {
                        user.titulos.forEach(t => {
                            tagsTitulos += `<span class="titulo-badge">${t}</span>`;
                        });
                    }
                    
                    let fotoHtml = user.foto 
                        ? `<img src="${user.foto}" class="profile-image-comunidade" onerror="this.outerHTML='<i class=\\'fa-solid fa-circle-user profile-avatar-placeholder\\'></i>'">`
                        : `<i class="fa-solid fa-circle-user profile-avatar-placeholder"></i>`;

                    let tagAbre = user.publico ? `<a href="/perfil/${user.hashId}" class="link-perfil-publico">` : '';
                    let tagFecha = user.publico ? `</a>` : '';

                    const cardHtml = `
                        <div class="card-usuario-comunidade">
                            <div class="header-tier">${tagTier}</div>
                            ${tagAbre}
                                <div class="avatar-wrapper-comunidade">
                                    ${fotoHtml}
                                    <img src="/${user.moldura}" class="moldura-overlay-comunidade">
                                </div>
                                <h3 class="nome-usuario">${user.username}</h3>
                            ${tagFecha}
                            <div class="titulos-lista">
                                ${tagsTitulos}
                            </div>
                        </div>
                    `;
                    
                    divResultados.insertAdjacentHTML('beforeend', cardHtml);
                });
            }
        } catch (e) {
            console.error("Erro na busca geral:", e);
        }
    }, 300);
}

// ==========================================
// ALERTA DE ACESSO RESTRITO
// ==========================================
function alertaPrecisaAcesso() {
    Swal.fire({
        title: '<span style="font-family: \'Cinzel\', serif; color: #fff;">ACESSO RESTRITO</span>',
        html: `
            <div style="color: #eee; text-align: center; padding: 10px;">
                <p>Para copiar homebrews, você precisa estar logado e ser um <b>Beta Tester</b> ou <b>Apoiador do Catarse (Tier 3)</b>.</p>
            </div>
        `,
        background: '#111',
        icon: 'warning',
        iconColor: '#890000',
        confirmButtonText: 'Entendido',
        confirmButtonColor: '#890000',
        customClass: {
            popup: 'hb-card-popup'
        }
    });
}