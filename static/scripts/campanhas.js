function alertaLimiteCampanha() {
    Swal.fire({
        title: '<span style="font-family: \'Cinzel\', serif; color: #fff;">LIMITE ATINGIDO!</span>',
        html: `
            <div style="color: #eee; text-align: center; padding: 10px;">
                <p>Você atingiu o limite de <b>6 campanhas</b>.</p>
                <p style="margin-top: 15px; font-size: 0.9rem; color: #aaa;">
                    Para poder criar mais, você pode <b>sair</b> de uma campanha ou 
                    se tornar um <b>Apóstolo da Tempestade</b> para ter espaço ilimitado!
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