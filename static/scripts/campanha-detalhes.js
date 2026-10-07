window.copiarLinkConvite = function(campId) {
    const link = window.location.origin + '/campanha/' + campId + '?convite=true';
    navigator.clipboard.writeText(link).then(() => {
        Swal.fire({
            toast: true, position: 'top-end', icon: 'success', 
            title: 'Link de convite copiado!', showConfirmButton: false, timer: 2500,
            background: '#111', color: '#fff'
        });
    });
};

window.removerPersonagem = async function(campId, persId, persNome) {
    const result = await Swal.fire({
        title: 'Remover da Campanha?',
        text: `Tirar o personagem "${persNome}" da campanha? Ele não será deletado, apenas desvinculado.`,
        icon: 'warning', background: '#111', color: '#fff',
        showCancelButton: true, confirmButtonColor: '#890000', cancelButtonColor: '#333',
        confirmButtonText: 'Sim, remover', cancelButtonText: 'Cancelar'
    });

    if (result.isConfirmed) {
        const response = await fetch(`/api/campanha/${campId}/remover_personagem/${persId}`, { method: 'POST' });
        if (response.ok) {
            window.location.reload();
        } else {
            Swal.fire('Erro', 'Não foi possível remover o personagem.', 'error');
        }
    }
};

window.removerJogador = async function(campId, jogId, jogNome, isSelf) {
    const tituloAlerta = isSelf ? 'Sair da Campanha?' : 'Remover Jogador?';
    const textoAlerta = isSelf 
        ? `Você tem certeza que deseja sair desta campanha?` 
        : `Deseja remover o jogador "${jogNome}" da campanha?`;
    const textoBotao = isSelf ? 'Sim, sair' : 'Sim, remover';

    const result = await Swal.fire({
        title: tituloAlerta,
        text: textoAlerta,
        icon: 'warning', background: '#111', color: '#fff',
        showCancelButton: true, confirmButtonColor: '#890000', cancelButtonColor: '#333',
        confirmButtonText: textoBotao, cancelButtonText: 'Cancelar'
    });

    if (result.isConfirmed) {
        const response = await fetch(`/api/campanha/${campId}/remover_jogador/${jogId}`, { method: 'POST' });
        if (response.ok) {
            window.location.reload();
        } else {
            Swal.fire('Erro', 'Não foi possível concluir a ação.', 'error');
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
        
    if (urlParams.get('convite') === 'true') {
            
        window.history.replaceState({}, document.title, window.location.pathname);
        
        const pedacosUrl = window.location.pathname.split('/');
        const campId = pedacosUrl[pedacosUrl.length - 1]; 
            
        Swal.fire({
            title: 'Convite Recebido!',
            text: 'Você foi convidado para participar desta campanha. Deseja entrar?',
            icon: 'question', background: '#111', color: '#fff',
            showCancelButton: true, confirmButtonColor: '#008944', cancelButtonColor: '#333',
            confirmButtonText: 'Aceitar Convite', cancelButtonText: 'Recusar'
        }).then(async (result) => {
            if (result.isConfirmed) {
                const response = await fetch(`/api/campanha/${campId}/entrar`, { method: 'POST' });
                const data = await response.json();
                    
                if (data.status === 'sucesso') {
                    Swal.fire({ title: 'Bem-vindo!', text: 'Você agora faz parte da campanha!', icon: 'success', background: '#111', color: '#fff'})
                    .then(() => window.location.reload());
                } else {
                    Swal.fire({ title: 'Ops!', text: data.mensagem || 'Erro ao entrar.', icon: 'error', background: '#111', color: '#fff'});
                }
            }
        });
    }
});

function escapeHtml(texto) {
    return String(texto ?? '').replace(/[&<>"']/g, (c) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
}
 
window.adicionarPersonagemPopup = async function(campId) {
    Swal.fire({
        title: 'Buscando personagens...',
        background: '#111', color: '#fff',
        didOpen: () => Swal.showLoading()
    });
 
    try {
        const response = await fetch('/api/meus_personagens');
        if (!response.ok) throw new Error('Erro ao buscar personagens');
 
        const disponiveis = await response.json();
 
        if (disponiveis.length === 0) {
            Swal.fire({
                title: 'Sem personagens',
                text: 'Você não possui nenhum personagem livre. Deseja criar um?',
                icon: 'info',
                background: '#111', color: '#fff',
                showCancelButton: true,
                confirmButtonColor: '#890000', cancelButtonColor: '#333',
                confirmButtonText: 'Criar Personagem', cancelButtonText: 'Cancelar'
            }).then((result) => {
                if (result.isConfirmed) {
                    window.location.href = '/manutencao';
                }
            });
            return;
        }
 
        let htmlLista = '<div style="display: flex; flex-direction: column; gap: 10px; max-height: 350px; overflow-y: auto; text-align: left; padding-right: 5px;">';
 
        disponiveis.forEach(p => {
            htmlLista += `
                <button type="button" class="btn-escolher-personagem"
                    data-id="${escapeHtml(p.id)}" data-nome="${escapeHtml(p.nome)}"
                    style="background: #1E1E1E; border: 1px solid #890000; color: white; padding: 12px; border-radius: 8px; cursor: pointer; text-align: left; transition: all 0.2s;">
                    <strong style="font-size: 16px; display: block; margin-bottom: 4px;">${escapeHtml(p.nome.toUpperCase())}</strong>
                    <span style="font-size: 13px; color: #ccc; font-style: italic;">${escapeHtml(p.classe)}</span>
                </button>
            `;
        });
        htmlLista += '</div>';
 
        Swal.fire({
            title: 'Escolha seu personagem',
            html: htmlLista,
            background: '#111', color: '#fff',
            showConfirmButton: false,
            showCloseButton: true,
            didOpen: (popup) => {
                popup.querySelectorAll('.btn-escolher-personagem').forEach(btn => {
                    btn.addEventListener('mouseenter', () => { btn.style.background = '#890000'; });
                    btn.addEventListener('mouseleave', () => { btn.style.background = '#1E1E1E'; });
                    btn.addEventListener('click', () => {
                        window.confirmarAdicionar(campId, btn.dataset.id, btn.dataset.nome);
                    });
                });
            }
        });
 
    } catch (error) {
        console.error(error);
        Swal.fire('Erro', 'Não foi possível carregar seus personagens.', 'error');
    }
};
 
window.confirmarAdicionar = async function(campId, persId, persNome) {
    const result = await Swal.fire({
        title: 'Confirmar',
        text: `Deseja adicionar "${persNome}" à campanha?`,
        icon: 'question',
        background: '#111', color: '#fff',
        showCancelButton: true,
        confirmButtonColor: '#890000', cancelButtonColor: '#333',
        confirmButtonText: 'Adicionar', cancelButtonText: 'Cancelar'
    });
 
    if (!result.isConfirmed) return;
 
    Swal.fire({
        title: 'Adicionando...',
        background: '#111', color: '#fff',
        didOpen: () => Swal.showLoading()
    });
 
    try {
        const response = await fetch(`/api/campanha/${campId}/adicionar_personagem/${persId}`, { method: 'POST' });
        const data = await response.json().catch(() => ({}));
 
        if (response.ok) {
            window.location.reload();
        } else {
            Swal.fire('Erro', data.error || 'Não foi possível adicionar o personagem.', 'error');
        }
    } catch (e) {
        Swal.fire('Erro', 'Falha de conexão ao adicionar o personagem.', 'error');
    }
};