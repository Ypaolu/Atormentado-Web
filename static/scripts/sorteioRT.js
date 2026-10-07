async function sortearRT() {
    const now = Date.now();
    let bloqueioAte = parseInt(localStorage.getItem('bloqueio_sorteio')) || 0;

    if (now < bloqueioAte) {
        console.log(`[Anti-Spam] Sorteio pausado. Faltam ${Math.ceil((bloqueioAte - now) / 1000)}s`);
        return;
    }

    let cliques = parseInt(localStorage.getItem('cliques_sorteio')) || 0;
    let inicioJanela = parseInt(localStorage.getItem('inicio_janela_sorteio')) || now;

    if (now - inicioJanela > 5000) {
        cliques = 0;
        inicioJanela = now;
    }

    cliques++;
    localStorage.setItem('cliques_sorteio', cliques);
    localStorage.setItem('inicio_janela_sorteio', inicioJanela);

    if (cliques > 5) {
        localStorage.setItem('bloqueio_sorteio', now + 300000);
        localStorage.setItem('cliques_sorteio', 0);
        
        console.warn('🛑 BARRADO: Jogador bloqueado por 5 minutos por excesso de cliques.');
        
        if (typeof Swal !== 'undefined') {
            Swal.fire({
                toast: true,
                position: 'top-end',
                icon: 'warning',
                title: 'Você está rolando rápido demais!',
                text: 'O sorteio de RT foi pausado por 5 minutos.',
                showConfirmButton: false,
                timer: 4000,
                background: '#111',
                color: '#fff',
                iconColor: '#ffcc00'
            });
        }
        return;
    }

    try {
        const response = await fetch('/api/sortear_rt', { 
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        });
        
        const data = await response.json();

        if (data.status === 'sucesso') {
            console.log(`Você encontrou +${data.ganho} Resquícios da Tempestade! (Total: ${data.novoTotal})`);
            
            const snackbar = document.createElement('div');
            snackbar.innerHTML = `🌟 <b>+${data.ganho} Resquícios da Tempestade!</b><br><span style="color: #aaa; font-size: 0.9em;">Total: ${data.novoTotal}</span>`;
            
            Object.assign(snackbar.style, {
                position: 'fixed',
                top: '20px',
                right: '20px',
                backgroundColor: '#111',
                color: '#fff',
                borderLeft: '5px solid #890000',
                padding: '12px 20px',
                borderRadius: '6px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.6)',
                zIndex: '99999', 
                fontFamily: 'inherit',
                opacity: '0',
                transform: 'translateX(50px)',
                transition: 'all 0.3s ease',
                pointerEvents: 'none'
            });

            document.body.appendChild(snackbar);

            requestAnimationFrame(() => {
                snackbar.style.opacity = '1';
                snackbar.style.transform = 'translateX(0)';
            });

            setTimeout(() => {
                snackbar.style.opacity = '0';
                snackbar.style.transform = 'translateX(50px)';
                setTimeout(() => snackbar.remove(), 300);
            }, 3000);
        }
    } catch (e) {
        console.error('Erro no sorteio do site:', e);
    }
}