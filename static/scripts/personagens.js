function toggleMenuConfig(event, persoId) {
    event.stopPropagation();
    
    document.querySelectorAll('.dropdown-config-menu').forEach(menu => {
        if (menu.id !== 'menu-config-' + persoId) {
            menu.style.display = 'none';
        }
    });

    const menuAtual = document.getElementById('menu-config-' + persoId);
    if (menuAtual.style.display === 'none') {
        menuAtual.style.display = 'block';
    } else {
        menuAtual.style.display = 'none';
    }
}

document.addEventListener('click', function() {
    document.querySelectorAll('.dropdown-config-menu').forEach(menu => {
        menu.style.display = 'none';
    });
});

async function excluirPersonagem(idDocPersonagem) {
    const confirmacao = await Swal.fire({
        title: 'Tem certeza?',
        text: "Essa ação não poderá ser desfeita! Seu personagem será apagado.",
        icon: 'warning',
        showCancelButton: true,
        background: '#111',
        confirmButtonColor: '#890000',
        color: '#fff',
        cancelButtonColor: '#333',
        confirmButtonText: 'Sim, excluir!',
        customClass: { popup: 'popup-borda-vermelha' },
        cancelButtonText: 'Cancelar'
    });

    if (confirmacao.isConfirmed) {
        try {
            const response = await fetch(`/api/personagem/${idDocPersonagem}/excluir`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            const result = await response.json();

            if (result.success) {
                await Swal.fire({
                title: 'Excluído!',
                text: result.message,
                icon: 'success',
                background: '#111',
                color: '#fff',
                confirmButtonColor: '#890000',
                customClass: { popup: 'popup-borda-vermelha' }
            });
                window.location.href = '/personagens'; 
            } else {
                Swal.fire('Erro', result.message, 'error');
            }
        } catch (error) {
            console.error('Erro na requisição de exclusão:', error);
            Swal.fire('Erro', 'Falha ao conectar com o servidor.', 'error');
        }
    }
}

async function duplicarPersonagem(idDocPersonagem, nomePersonagem) {
    const confirmacao = await Swal.fire({
        title: 'Duplicar Personagem?',
        text: `Deseja criar uma cópia de "${nomePersonagem}"?`,
        icon: 'question',
        showCancelButton: true,
        background: '#111',
        confirmButtonColor: '#890000',
        cancelButtonColor: '#333',
        color: '#fff',
        confirmButtonText: 'Sim, duplicar!',
        cancelButtonText: 'Cancelar',
        customClass: { popup: 'popup-borda-vermelha' }
    });

    if (confirmacao.isConfirmed) {
        try {
            const response = await fetch(`/api/personagem/${idDocPersonagem}/duplicar`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
            });

            const result = await response.json();

            if (result.success) {
                await Swal.fire({
                    title: 'Duplicado!',
                    text: result.message,
                    icon: 'success',
                    background: '#111',
                    color: '#fff',
                    confirmButtonColor: '#890000',
                    customClass: { popup: 'popup-borda-vermelha' }
                });
                window.location.reload();
            } else {
                Swal.fire({
                    title: 'Erro',
                    text: result.message,
                    icon: 'error',
                    background: '#111',
                    color: '#fff',
                    customClass: { popup: 'popup-borda-vermelha' }
                });
            }
        } catch (error) {
            console.error('Erro ao duplicar personagem:', error);
            Swal.fire({
                title: 'Erro',
                text: 'Falha ao conectar com o servidor.',
                icon: 'error',
                background: '#111',
                color: '#fff',
                customClass: { popup: 'popup-borda-vermelha' }
            });
        }
    }
}

window.copiarLinkPersonagem = function(idDocPersonagem, nomePersonagem) {
    const link = `${window.location.origin}/personagem/${idDocPersonagem}`;
    
    navigator.clipboard.writeText(link).then(() => {
        Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'success', 
            title: `Link de "${nomePersonagem}" copiado!`,
            showConfirmButton: false,
            timer: 2500,
            background: '#111',
            color: '#fff',
            customClass: { popup: 'popup-borda-vermelha' }
        });
    }).catch(err => {
        console.error('Erro ao copiar link:', err);
        Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'error',
            title: 'Não foi possível copiar o link.',
            showConfirmButton: false,
            timer: 2500,
            background: '#111',
            color: '#fff'
        });
    });
};