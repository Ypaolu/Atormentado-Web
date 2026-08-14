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