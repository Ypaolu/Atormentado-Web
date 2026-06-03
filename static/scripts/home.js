async function resgatarInsignia() {
    try {
        const response = await fetch('/api/resgatar-insignia', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        });

        if (response.status === 401 || response.redirected) {
            Swal.fire({
                title: 'Opa!',
                text: 'Você precisa fazer login para resgatar a moldura!',
                icon: 'warning',
                background: '#1a1a1a',
                color: '#fff',
                customClass: {
                    popup: 'popup-borda-vermelha'
                }
            });
            return;
        }

        const data = await response.json();

        if (data.status === 'info') {
            Swal.fire({ title: 'Aí sim!', text: data.mensagem, icon: 'info', background: '#1a1a1a', color: '#fff', customClass: {popup: 'popup-borda-vermelha'}});
        } else if (data.status === 'sucesso') {
            Swal.fire({ title: 'Sucesso!', text: data.mensagem, icon: 'success', background: '#1a1a1a', color: '#fff', customClass: {popup: 'popup-borda-vermelha'}});
        } else {
            Swal.fire({ title: 'Erro!', text: data.mensagem, icon: 'error', background: '#1a1a1a', color: '#fff', customClass: {popup: 'popup-borda-vermelha'}});
        }
    } catch (error) {
        console.error(error);
        Swal.fire({ title: 'Erro!', text: 'Falha ao conectar com o servidor.', icon: 'error', background: '#1a1a1a', color: '#fff', customClass: {popup: 'popup-borda-vermelha'}});
    }
}