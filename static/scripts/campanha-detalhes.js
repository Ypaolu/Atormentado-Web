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