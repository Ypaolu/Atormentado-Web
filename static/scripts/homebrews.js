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

function toggleCard(element) {
    const content = element.nextElementSibling;
    const icon = element.querySelector('.toggle-icon');
    
    if (content.style.display === "block") {
        content.style.display = "none";
        icon.style.transform = "rotate(0deg)";
    } else {
        content.style.display = "block";
        icon.style.transform = "rotate(180deg)";
    }
}

function filtrarHomebrews() {
    let input = document.getElementById('buscaHomebrew').value.toLowerCase();
    let cards = document.getElementsByClassName('hb-card');
    let container = document.getElementById('listaHomebrews');
    let encontrou = 0;

    const msgAntiga = document.getElementById('msg-vazia');
    if (msgAntiga) msgAntiga.remove();

    for (let card of cards) {
        let nome = card.querySelector('.hb-name').innerText.toLowerCase();
        let tipo = card.querySelector('.hb-subtitle').innerText.toLowerCase();
        
        if (nome.includes(input) || tipo.includes(input)) {
            card.style.display = "block";
            encontrou++;
        } else {
            card.style.display = "none";
        }
    }

    if (encontrou === 0) {
        let msg = document.createElement('p');
        msg.id = 'msg-vazia';
        msg.style.textAlign = 'center';
        msg.style.marginTop = '50px';
        msg.style.color = '#888';
        msg.innerText = 'Nenhuma homebrew encontrada.';
        container.appendChild(msg);
    }
}

function toggleFiltro() {
    document.getElementById("dropdownFiltro").classList.toggle("show");
}

window.onclick = function(event) {
    if (!event.target.matches('.btn-filter-hb') && !event.target.matches('.fa-filter')) {
        var dropdowns = document.getElementsByClassName("hb-dropdown-content");
        for (var i = 0; i < dropdowns.length; i++) {
            var openDropdown = dropdowns[i];
            if (openDropdown.classList.contains('show')) {
                openDropdown.classList.remove('show');
            }
        }
    }
}

function aplicarFiltro(tipo) {
    let cards = document.getElementsByClassName('hb-card');
    let container = document.getElementById('listaHomebrews');
    tipo = tipo.toLowerCase();
    let encontrou = 0;

    const msgAntiga = document.getElementById('msg-vazia');
    if (msgAntiga) msgAntiga.remove();

    for (let card of cards) {
        let subtitulo = card.querySelector('.hb-subtitle').innerText.toLowerCase().trim();
        
        if (tipo === 'todos' || subtitulo === tipo || subtitulo.includes(tipo)) {
            card.style.display = "block";
            encontrou++;
        } else {
            card.style.display = "none";
        }
    }

    if (encontrou === 0) {
        let msg = document.createElement('p');
        msg.id = 'msg-vazia';
        msg.style.textAlign = 'center';
        msg.style.marginTop = '50px';
        msg.style.color = '#888';
        msg.innerText = 'Nenhuma homebrew encontrada.';
        container.appendChild(msg);
    }

    toggleFiltro();
}

function deletarHomebrew(categoria, id, contexto, campanhaId) {
    let url = `/deletar-homebrew/${categoria}/${id}`;
    
    if (contexto === 'campanha') {
        url += `?campanha=${campanhaId}`;
    }
    
    Swal.fire({
        title: 'Tem certeza?',
        text: "Você não poderá reverter isso!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#890000',
        cancelButtonColor: '#333',
        customClass: { popup: 'popup-borda-vermelha' },
        confirmButtonText: 'Sim, deletar!',
        cancelButtonText: 'Cancelar',
        background: '#1e1e1e',
        color: '#fff'
    }).then((result) => {
        if (result.isConfirmed) {
            fetch(url, { method: 'POST' })
            .then(response => {
                if (response.ok) {
                    Swal.fire({
                        title: 'Deletado!',
                        text: 'Sua homebrew foi removida.',
                        icon: 'success',
                        background: '#1e1e1e',
                        confirmButtonColor: '#890000',
                        customClass: { popup: 'popup-borda-vermelha' },
                        color: '#fff'
                    }).then(() => {
                        location.reload();
                    });
                } else {
                    Swal.fire('Erro!', 'Não foi possível deletar.', 'error');
                }
            })
            .catch(err => console.error("Erro no fetch:", err));
        }
    });
}

async function iniciarImportacao(contexto, campanhaId) {
    try {
        if (contexto === 'campanha') {
            const res = await fetch('/api/minhas-homebrews');
            if (res.redirected) { Swal.fire('Aviso', 'Sessão expirada ou sem permissão.', 'warning'); return; }
            
            const hbs = await res.json();
            mostrarModalSelecaoHomebrew(hbs, 'campanha', campanhaId, null);
            
        } else {
            const res = await fetch('/api/minhas-campanhas-mestre');
            if (res.redirected) { Swal.fire('Aviso', 'Sessão expirada ou sem permissão.', 'warning'); return; }
            
            const campanhas = await res.json();
            
            if (campanhas.length === 0) {
                Swal.fire({
                    title: 'Aviso', 
                    text: 'Você não é mestre de nenhuma campanha para importar homebrews.', 
                    icon: 'info',
                    background: '#111', color: '#fff', confirmButtonColor: '#890000', customClass: { popup: 'popup-borda-vermelha' },
                });
                return;
            }

            let options = campanhas.map(c => `<option value="${c.id}">${c.nome}</option>`).join('');
            
            const { value: campIdSelecionada } = await Swal.fire({
                title: '<span style="font-family: \'Cinzel\', serif; color: #fff;">ESCOLHA A CAMPANHA</span>',
                html: `<select id="swal-camp-select" style="width: 100%; padding: 10px; background: #222; color: #fff; border: 1px solid #890000; border-radius: 5px;">${options}</select>`,
                background: '#111', color: '#fff',
                confirmButtonColor: '#890000',
                showCancelButton: true,
                cancelButtonText: 'Cancelar',
                cancelButtonColor: '#333',
                customClass: { popup: 'popup-borda-vermelha' },
                preConfirm: () => document.getElementById('swal-camp-select').value
            });

            if (campIdSelecionada) {
                const resHb = await fetch(`/api/homebrews-campanha/${campIdSelecionada}/json`);
                const hbsCampanha = await resHb.json();
                mostrarModalSelecaoHomebrew(hbsCampanha, 'usuario', null, campIdSelecionada);
            }
        }
    } catch(e) {
        Swal.fire('Erro', 'Erro ao carregar os dados. Verifique sua conexão.', 'error');
    }
}

function mostrarModalSelecaoHomebrew(hbs, destino, campanhaIdDestino, campanhaIdOrigem) {
    if (hbs.length === 0) {
        Swal.fire({
            title: 'Vazio', 
            text: 'Nenhuma homebrew foi encontrada na origem selecionada.', 
            icon: 'info',
            background: '#111', color: '#fff', confirmButtonColor: '#890000', customClass: { popup: 'popup-borda-vermelha' }
        });
        return;
    }

    const homebrewsAgrupadas = {};
    hbs.forEach(hb => {
        const cat = hb.categoria_origem || 'outros';
        if (!homebrewsAgrupadas[cat]) {
            homebrewsAgrupadas[cat] = [];
        }
        homebrewsAgrupadas[cat].push(hb);
    });

    const titulosCategorias = {
        'classes': 'Classes',
        'racas': 'Raças',
        'origens': 'Origens',
        'divindades': 'Divindades',
        'habilidades': 'Habilidades',
        'magias': 'Magias',
        'itens': 'Itens',
    };

    let htmlLista = '<div style="max-height: 400px; overflow-y: auto; text-align: left; padding: 10px; padding-right: 15px;">';

    Object.keys(homebrewsAgrupadas).sort().forEach(categoriaChave => {
        const nomeCategoria = titulosCategorias[categoriaChave] || categoriaChave.toUpperCase();
        
        htmlLista += `
            <h4 style="color: #890000; margin: 15px 0 10px 0; border-bottom: 1px solid #333; padding-bottom: 5px; font-family: 'Cinzel', serif; letter-spacing: 1px;">
                ${nomeCategoria}
            </h4>
        `;

        homebrewsAgrupadas[categoriaChave].forEach(hb => {
            const idDoc = hb.id_doc || hb.id;
            htmlLista += `
                <div style="background: #222; padding: 10px; margin-bottom: 10px; border-radius: 5px; border-left: 3px solid #890000; display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <strong style="color: #fff;">${hb.nome}</strong><br>
                        <span style="font-size: 0.8rem; color: #aaa;">${hb.tipo || hb.categoria_origem.toUpperCase()}</span>
                    </div>
                    <button style="background: #890000; color: white; border: none; padding: 5px 15px; border-radius: 3px; cursor: pointer; font-weight: bold; display: flex; align-items: center; gap: 5px;" 
                            onclick="executarTransferenciaHb('${idDoc}', '${hb.categoria_origem}', '${destino}', '${campanhaIdDestino || ''}', '${campanhaIdOrigem || ''}')">
                        <i class="fa-solid fa-download"></i> Copiar
                    </button>
                </div>
            `;
        });
    });

    htmlLista += '</div>';

    Swal.fire({
        title: '<span style="font-family: \'Cinzel\', serif; color: #fff;">SELECIONE A HOMEBREW</span>',
        html: htmlLista,
        background: '#111', color: '#fff',
        showConfirmButton: false,
        showCloseButton: true,
        customClass: { popup: 'popup-borda-vermelha' },
    });
}

async function executarTransferenciaHb(hbId, categoria, destino, campDestino, campOrigem) {
    try {
        Swal.fire({
            title: 'Copiando...',
            allowOutsideClick: false,
            background: '#111', color: '#fff',
            customClass: { popup: 'popup-borda-vermelha' },
            didOpen: () => { Swal.showLoading(); }
        });

        const response = await fetch('/api/transferir-homebrew', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ hbId, categoria, destino, campDestino, campOrigem })
        });

        if (response.redirected) { Swal.fire('Aviso', 'Sessão expirada.', 'warning'); return; }

        if (response.ok) {
            Swal.fire({
                title: 'Copiado!',
                text: 'A homebrew foi importada com sucesso!',
                icon: 'success',
                background: '#111', color: '#fff', confirmButtonColor: '#890000', customClass: { popup: 'popup-borda-vermelha' },
            }).then(() => {
                location.reload(); 
            });
        } else if (response.status === 403) {
            alertaLimiteHomebrew();
        } else {
            Swal.fire('Erro', 'Não foi possível copiar a homebrew.', 'error');
        }
    } catch (e) {
        Swal.fire('Erro', 'Falha na conexão com o servidor.', 'error');
    }
}