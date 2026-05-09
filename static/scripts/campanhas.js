window.confirmarExclusao = function(id) {
    Swal.fire({
        title: 'Apagar Campanha?',
        text: "Isso apagará permanentemente todos os dados da campanha!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#890000', 
        cancelButtonColor: '#333',
        confirmButtonText: 'Sim, apagar tudo!',
        cancelButtonText: 'Cancelar',
        background: '#1e1e1e',
        color: '#fff'
    }).then((result) => {
        if (result.isConfirmed) {
            fetch(`/excluir-campanha/${id}`, { method: 'POST' })
            .then(response => {
                if (response.ok) {
                    Swal.fire({
                        title: 'Apagada!',
                        text: 'A campanha se perdeu na tempestade.',
                        icon: 'success',
                        background: '#1e1e1e',
                        color: '#fff'
                    }).then(() => {
                        location.reload();
                    });
                } else {
                    Swal.fire({
                        title: 'Erro!',
                        text: 'Não foi possível deletar a campanha.',
                        icon: 'error',
                        background: '#1e1e1e',
                        color: '#fff'
                    });
                }
            })
            .catch(err => console.error("Erro no fetch:", err));
        }
    });
};

window.confirmarSaida = function(id) {
    Swal.fire({
        title: 'Sair da Campanha?',
        text: "Você será removido e seu personagem será desvinculado desta mesa.",
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#333',
        confirmButtonText: 'Sim, quero sair',
        cancelButtonText: 'Ficar na mesa',
        background: '#1e1e1e',
        color: '#fff'
    }).then((result) => {
        if (result.isConfirmed) {
            fetch(`/sair-campanha/${id}`, { method: 'POST' })
            .then(response => {
                if (response.ok) {
                    Swal.fire({
                        title: 'Sucesso!',
                        text: 'Você não faz mais parte desta aventura.',
                        icon: 'success',
                        background: '#1e1e1e',
                        color: '#fff'
                    }).then(() => {
                        location.reload();
                    });
                } else {
                    Swal.fire({
                        title: 'Erro!',
                        text: 'Erro ao tentar sair da campanha.',
                        icon: 'error',
                        background: '#1e1e1e',
                        color: '#fff'
                    });
                }
            })
            .catch(err => console.error("Erro no fetch:", err));
        }
    });
};