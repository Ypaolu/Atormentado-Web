document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.plano-imagem-container img[data-fallback]').forEach(img => {
        img.addEventListener('error', () => {
            img.src = img.dataset.fallback;
        }, { once: true });
    });
});

document.getElementById('btnCancelarAssinatura')?.addEventListener('click', () => {
    Swal.fire({
        title: 'Tem certeza?',
        text: "Você perderá os benefícios de apoiador.",
        icon: 'warning',
        background: '#111', color: '#fff',
        showCancelButton: true,
        confirmButtonColor: '#890000',
        cancelButtonColor: '#333',
        customClass: { popup: 'popup-borda-vermelha' },
        confirmButtonText: 'Sim, cancelar assinatura!',
        cancelButtonText: 'Voltar'
    }).then(async (result) => {
        if (result.isConfirmed) {
            try {
                const resposta = await fetch('/apoio/cancelar', { method: 'POST' });
                const dados = await resposta.json();

                if (dados.status === 'sucesso') {
                    Swal.fire({
                        icon: 'success',
                        title: 'Assinatura Cancelada!',
                        text: 'As mudanças podem levar alguns instantes para refletir.',
                        background: '#111', color: '#fff',
                        confirmButtonColor: '#890000',
                        customClass: { popup: 'popup-borda-vermelha' }
                    }).then(() => {
                        location.reload();
                    });
                } else {
                    Swal.fire({
                        icon: 'error',
                        title: 'Erro',
                        text: dados.mensagem || 'Erro ao cancelar.',
                        background: '#111', color: '#fff',
                        confirmButtonColor: '#890000',
                        customClass: { popup: 'popup-borda-vermelha' }
                    });
                }
            } catch (e) {
                Swal.fire({
                    icon: 'error',
                    title: 'Erro de conexão',
                    text: 'Não foi possível conectar ao servidor. Tente novamente.',
                    background: '#111', color: '#fff',
                    confirmButtonColor: '#890000',
                    customClass: { popup: 'popup-borda-vermelha' }
                });
            }
        }
    });
});